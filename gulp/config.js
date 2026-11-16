const isProd = process.env.NODE_ENV === 'production';
const BUILD_DIR = isProd ? 'build' : 'dist';

const paths = {
    html: { src: ['src/*.html', '!src/favicon.html'], dest: `${BUILD_DIR}/` },
    styles:  { src: 'src/scss/style.scss', dest: `${BUILD_DIR}/css/` },
    scripts: { src: 'src/js/main.js',      dest: `${BUILD_DIR}/js/` },
    images:  { src: 'src/img/**/*.{jpg,jpeg,png,webp,avif}', dest: `${BUILD_DIR}/img/` },
    fonts: {
        src: 'src/fonts/**/*.{ttf,otf}',
        srcWoff2: 'src/fonts/**/*.woff2',
        dest: `${BUILD_DIR}/fonts/`
    },
    svg: {
        iconsMono:   'src/svg/icons/mono/**/*.svg',
        iconsMulti:  'src/svg/icons/multi/**/*.svg',
        content:     'src/svg/content/**/*.svg',
        iconsDest:   `${BUILD_DIR}/svg/icons/`,
        contentDest: `${BUILD_DIR}/svg/content/`
    }
};

const imageSizes = [
    { width: 320,  suffix: '-xs' },
    { width: 640,  suffix: '-sm' },
    { width: 960,  suffix: '-md' },
    { width: 1280, suffix: '-lg' },
    { width: 1920, suffix: '-xl' }
];

const imageFormats = ['webp', 'avif'];
const retinaMultiplier = 2;

const preloadFonts = {
    enabled: true,
    mainFamily: 'Inter', // Если будешь использовать другой шрифт, поменяй тут
    weights: [400, 700]
}

const criticalCss = {
    enabled: false, // Оставляем выключенным, чтобы не мешало
    mode: 'manual'
};

const site = {
    url: 'https://vetrovtimur.github.io/Prime-Form',
    name: 'Prime Form',
    description: 'Трекер тренировок для достижения пиковой формы.',
    ogImage: 'og-image.jpg',
    priorities: {
        'index.html': 1.0,
        default: 0.6
    }
};

const schema = {
    enabled: true,
    organization: {
        name: 'Prime Form',
        url: 'https://vetrovtimur.github.io/Prime-Form',
        logo: 'https://vetrovtimur.github.io/Prime-Form/icon.svg',
        description: 'Трекер тренировок Prime Form',
        sameAs: [
            // 'https://t.me/yourchannel',
        ]
    },
    website: {
        name: 'Prime Form',
        url: 'https://vetrovtimur.github.io/Prime-Form',
        searchUrl: 'https://vetrovtimur.github.io/Prime-Form/search?q={search_term_string}'
    }
};

const faviconsConfig = {
    appName: 'Prime Form',
    appShortName: 'Prime',
    appDescription: 'Трекер тренировок Prime Form',
    developerName: 'Timur',
    background: '#0a0a0a', // Темный фон
    theme_color: '#ff4500', // Оранжевый/красный цвет (ассоциация со спортом и энергией)
    display: 'standalone',
    orientation: 'portrait',
    scope: '/Prime-Form/',
    start_url: '/Prime-Form/',
    version: 1.0,
    path: '/Prime-Form/favicon'
};

module.exports = {
    paths,
    imageSizes,
    imageFormats,
    retinaMultiplier,
    isProd,
    BUILD_DIR,
    preloadFonts,
    criticalCss,
    site,
    schema,
    faviconsConfig
};
