const CACHE_NAME = 'prime-form-v2';
const isDev = self.location.hostname === 'localhost' || self.location.hostname === '127.0.0.1';

const APP_SHELL = [
    './',
    './index.html',
    './app.html',
    './calendar.html',
    './library.html',
    './stats.html',
    './workout.html',
    './favicon.ico',
    './favicon/favicon-16x16.png',
    './favicon/favicon-32x32.png',
    './favicon/apple-touch-icon.png',
    './favicon/android-chrome-192x192.png',
    './favicon/android-chrome-512x512.png'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => Promise.allSettled(APP_SHELL.map((url) => cache.add(url))))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys()
            .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
            .then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (event) => {
    const { request } = event;
    if (request.method !== 'GET') return;

    const url = new URL(request.url);
    if (url.origin !== self.location.origin) return; // не трогаем Firebase/Google Fonts
    if (url.pathname.includes('/browser-sync')) return; // не мешаем dev-серверу

    // Навигация (HTML): сеть → кэш (с ignoreSearch) → app.html/index.html
    if (request.mode === 'navigate') {
        event.respondWith(
            fetch(request)
                .then((response) => {
                    if (!url.search) {
                        const copy = response.clone();
                        caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
                    }
                    return response;
                })
                .catch(async () => {
                    const cached = await caches.match(request, { ignoreSearch: true });
                    if (cached) return cached;
                    return (await caches.match('./app.html')) || (await caches.match('./index.html')) || Response.error();
                })
        );
        return;
    }

    // В dev: network-first, чтобы не залипали старые css/js при hot-reload
    if (isDev) {
        event.respondWith(
            fetch(request)
                .then((response) => {
                    if (response && response.status === 200) {
                        const copy = response.clone();
                        caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
                    }
                    return response;
                })
                .catch(() => caches.match(request))
        );
        return;
    }

    // Prod: stale-while-revalidate для статики (css/js с хэшами, иконки, svg)
    event.respondWith(
        caches.match(request).then((cached) => {
            const fetchPromise = fetch(request)
                .then((response) => {
                    if (response && response.status === 200) {
                        const copy = response.clone();
                        caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
                    }
                    return response;
                })
                .catch(() => cached);

            return cached || fetchPromise;
        })
    );
});
