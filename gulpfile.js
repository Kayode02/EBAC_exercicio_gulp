const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'))
const uglify = require('gulp-uglify');
const imagemin = require('gulp-imagemin');

function comprimeimg() {
    return gulp.src('./source/imagens/*')
    .pipe(imagemin())
    .pipe(gulp.dest('./build/imagens'))
}

function comprimejs() {
    return gulp.src('./source/scripts/*js')
    .pipe(uglify())
    .pipe(gulp.dest('./build/scripts'))
}

function CompilaSass() {
    return gulp.src('./source/styles/main.scss')
    .pipe(sass())
    .pipe(gulp.dest('./build/styles'))
}

exports.javascript = comprimejs;
exports.sass = CompilaSass;
exports.imagens = comprimeimg;

exports.default = gulp.parallel(comprimejs, CompilaSass, comprimeimg);