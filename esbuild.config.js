const esbuild = require('esbuild');
const { sassPlugin } = require('esbuild-sass-plugin');
const svgrPlugin = require('esbuild-plugin-svgr');
const aliasPlugin = require('esbuild-plugin-alias');
const dotenv = require('dotenv');
const path = require('path');
const fs = require('fs-extra');

// Загружаем переменные окружения из .env
dotenv.config({ path: path.resolve(__dirname, '.env') });

const isProd = process.env.NODE_ENV === 'production';

// Плагины
const plugins = [
    aliasPlugin({
        '@': path.resolve(__dirname, 'src'),
    }),
        svgrPlugin({
        svgrOptions: {
            icon: true,
        },
        exportType: 'named',
    }),
    sassPlugin({
        type: 'css-text', // генерирует CSS как текст, затем вставляется через style
    }),
];

// Опции сборки
const buildOptions = {
    entryPoints: ['src/index.tsx'],
    bundle: true,
    minify: isProd,
    sourcemap: !isProd && 'linked',
    target: ['es2020'],
    outdir: 'dist',
    publicPath: '/',
    loader: {
        '.png': 'file',
        '.jpg': 'file',
        '.jpeg': 'file',
        '.gif': 'file',
        '.webp': 'file',
        '.woff': 'file',
        '.woff2': 'file',
        '.eot': 'file',
        '.ttf': 'file',
        '.otf': 'file',
        '.svg': 'file', // для файловых svg (кроме импорта как ReactComponent)
    },
    assetNames: 'static/images/[name]-[hash]',
    // Можно настроить имена для шрифтов, но esbuild не поддерживает разделение assetNames по типу.
    // Вместо этого используем плагин или копирование.
    plugins,
    define: {
        'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV || 'development'),
        'process.env': JSON.stringify(process.env),
    },
};

// Для копирования public/index.html и других статических файлов используем отдельный шаг
async function copyPublic() {
    await fs.ensureDir('dist');
    await fs.copy('public', 'dist', { overwrite: true });
    console.log('📁 Public files copied');
}

// Запуск сборки
async function build() {
    console.time('⏱️ Build time');
    await copyPublic();

    if (isProd) {
        await esbuild.build(buildOptions);
    } else {
        // Режим разработки с вотчером
        const ctx = await esbuild.context(buildOptions);
        await ctx.watch();
        console.log('👀 Watching for changes...');
        // Сервер разработки можно запустить отдельно (например, через serve)
    }
    console.timeEnd('⏱️ Build time');
}

build().catch((e) => {
    console.error(e);
    process.exit(1);
});