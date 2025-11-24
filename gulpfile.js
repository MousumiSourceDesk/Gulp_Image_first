// Gulpfile:
// - SVG symbol sprite via svgstore
// - JPG/PNG -> WebP into dist/storewebp
// - BrowserSync dev server, live reload of HTML + WebP
/* eslint-disable */
const fs = require('fs');
const path = require('path');
const { src, dest, watch, series, parallel } = require('gulp');
const plumber = require('gulp-plumber');
const svgmin = require('gulp-svgmin');
const svgstore = require('gulp-svgstore');
const rename = require('gulp-rename');
const newer = require('gulp-newer');
const webp = require('gulp-webp');
const bs = require('browser-sync').create();
const fileInclude = require('gulp-file-include');

const isProd = process.env.NODE_ENV === 'production';

const paths = {
  html: {
    src: 'src/**/*.html',
    dest: 'dist',
  },
  svg: {
    src: 'src/svg/**/*.svg',
    dest: 'dist/svg',
    spriteName: 'sprite.svg',
  },
  images: {
    src: 'src/images/**/*.{png,jpg,jpeg,gif}',
    dest: 'dist/images', // <-- requested "storewebp" folder
  },
  css: 
  { 
    src: 'src/styles/**/*.css', 
    dest: 'dist/styles' },
  js:   
  { 
    src: 'src/scripts/**/*.js',  
    dest: 'dist/scripts' },
  fonts: { 
    src: 'src/fonts/**/*.{woff,woff2,ttf}', 
    dest: 'dist/fonts' },
};

// Clean 'dist' folder using Node's fs.rm (no external dependency)
async function clean() {
  await fs.promises.rm('dist', { recursive: true, force: true }).catch(() => {});
  await fs.promises.mkdir('dist', { recursive: true });
}

// Copy HTML files
/*function html() {
  return src(paths.html.src).pipe(dest(paths.html.dest));
}*/
// Copy HTML files
function html() {
  return src(['src/**/*.html', '!src/static/**']) // exclude partials
    .pipe(plumber())
    .pipe(fileInclude({
      prefix: '@@',
      basepath: 'src/static_page'   // includes relative to current file
    }))
    .pipe(dest(paths.html.dest));
}


// CSS -> dist/css (with live injection)
function styles() {
  return src(paths.css.src)
    .pipe(plumber())
    .pipe(newer(paths.css.dest))
    .pipe(dest(paths.css.dest))
    .pipe(bs.stream()); // inject CSS without reloading the page
}

// JS -> dist/js
function scripts() {
  return src(paths.js.src)
    .pipe(plumber())
    .pipe(newer(paths.js.dest))
    .pipe(dest(paths.js.dest));
}
// JS -> dist/font
function fonts(){
  return src(paths.fonts.src)
    .pipe(plumber())
    .pipe(newer(paths.fonts.dest))
    .pipe(dest(paths.fonts.dest));
}

function gifs() {
  return src('src/images/**/*.gif')
    .pipe(plumber())
    .pipe(newer('dist/images'))  // only copy changed/new files
    .pipe(dest('dist/images'));
}

// Build an inline symbol sprite: dist/svg/sprite.svg
function svgSprite() {
  return src(paths.svg.src, { sourcemaps: false })
    .pipe(plumber())
    .pipe(svgmin(file => ({
      plugins: [
        {
          name: 'preset-default',
          params: {
            overrides: {
              removeViewBox: false,
              cleanupIds: false,
            },
          },
        },
        {
          name: 'cleanupIds',
          params: {
            prefix: path.basename(file.relative, path.extname(file.relative)) + '-',
            minify: true,
          },
        },
      ],
    })))
    .pipe(svgstore({ inlineSvg: true }))
    .pipe(rename(paths.svg.spriteName))
    .pipe(dest(paths.svg.dest));
}

// Convert JPEGs to WebP (lossy, good quality)
function webpFromJpg() {
  return src('src/images/**/*.{jpg,jpeg}')
    .pipe(plumber())
    .pipe(newer({ dest: paths.images.dest, ext: '.webp' }))
    .pipe(webp({ quality: isProd ? 25 : 50, method: 6 }))
    .pipe(dest(paths.images.dest));
}

// Convert PNGs to WebP (lossless so pixel art/logos stay crisp)
function webpFromPng() {
  return src('src/images/**/*.png')
    .pipe(plumber())
    .pipe(newer({ dest: paths.images.dest, ext: '.webp' }))
    .pipe(webp({ lossless: true, method: 6 }))
    .pipe(dest(paths.images.dest));
}

const imagesWebp = parallel(webpFromJpg, webpFromPng);

// (Optional) also copy the original individual SVGs for reference
function copySvgStandalone() {
  return src(paths.svg.src).pipe(plumber()).pipe(dest(`${paths.svg.dest}/icons`));
}

function serve(done) {
  /*bs.init({
    server: {
      baseDir: 'dist',
      routes: {
        "/service": "dist/pages/service.html"  // 👈 maps /service to that file
      }
    },
    
    port: 4000,     // <--- change this
    host: "localhost", // or custom hostname
    open: false,
    notify: false,
    // files can also be watched by BrowserSync directly,
    // but we mostly trigger reloads via tasks below.
  });
  done();*/
   /*bs.init({
    server: {
      baseDir: "dist",
      routes: {
        "/service": "dist/pages/service.html",
      },
      middleware: function (req, res, next) {
        const filePath = "dist" + req.url;
        fs.access(filePath, fs.constants.F_OK, (err) => {
          if (err) {
            res.writeHead(404, { "Content-Type": "text/html" });
            res.end(fs.readFileSync("dist/nopage/ 404.html"));
          } else {
            next();
          }
        });
      },
    },
    port: 4000,
    host: "localhost",
    open: false,
    notify: false,
  });
  done();*/
  bs.init({
    server: {
      baseDir: "dist",
      middleware: function (req, res, next) {
        // Simple URL rewrite rules
        if (req.url === "/service") req.url = "/pages/service.html";

        // 404 fallback
        const filePath = "dist" + req.url;
        fs.access(filePath, fs.constants.F_OK, (err) => {
          if (err) {
            res.writeHead(404, { "Content-Type": "text/html" });
            res.end(fs.readFileSync("dist/nopage/404.html"));
          } else {
            next();
          }
        });
      },
    },
    port: 4000,
    host: "localhost",
    open: false,
    notify: false,
  });
  done();
}
function reload(done) {
  bs.reload();
  done();
}

function watchAll() {
  watch(paths.html.src, series(html, reload));
  watch(paths.css.src, styles);                    // injects CSS
  watch(paths.js.src, series(scripts, reload));    // reload on JS
  watch(paths.fonts.src, series(fonts, reload)); // reload so updated fonts apply
  watch(paths.svg.src, series(svgSprite, copySvgStandalone, reload));
  watch(paths.images.src, series(imagesWebp, reload));
  watch('src/images/**/*.gif', series(gifs, reload));   // <--- added
  // In case something else writes .webp files, also watch the output dir
  watch('dist/storewebp/**/*.webp', reload);
}

const build = series(clean, parallel(html, svgSprite, imagesWebp, copySvgStandalone, fonts, styles, scripts,  gifs));//fonts, styles.... always show in dist

exports.clean = clean;
exports.html = html;
exports.fonts = fonts;// for show font in dist always
exports.styles = styles;
exports.scripts = scripts;
exports.svg = svgSprite;
exports['images:webp'] = imagesWebp;
exports.build = build;
exports.serve = series(build, serve, watchAll);
exports.default = exports.serve;
