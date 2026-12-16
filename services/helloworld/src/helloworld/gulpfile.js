/// <binding Clean='clean' />
"use strict";

const { src, dest, series, parallel } = require("gulp");
const { rm } = require("node:fs/promises");
const concat = require("gulp-concat");
const cleanCss = require("gulp-clean-css");
const uglify = require("gulp-uglify");

const paths = {
    webroot: "./wwwroot/"
};

paths.js = paths.webroot + "js/**/*.js";
paths.minJs = paths.webroot + "js/**/*.min.js";
paths.css = paths.webroot + "css/**/*.css";
paths.minCss = paths.webroot + "css/**/*.min.css";
paths.concatJsDest = paths.webroot + "js/site.min.js";
paths.concatCssDest = paths.webroot + "css/site.min.css";

function cleanJs() {
    return rm(paths.concatJsDest, { force: true });
}

function cleanCssFile() {
    return rm(paths.concatCssDest, { force: true });
}

function minJs() {
    return src([paths.js, "!" + paths.minJs], { base: "." })
        .pipe(concat(paths.concatJsDest))
        .pipe(uglify())
        .pipe(dest("."));
}

function minCss() {
    return src([paths.css, "!" + paths.minCss])
        .pipe(concat("site.min.css"))
        .pipe(cleanCss())
        .pipe(dest(paths.webroot + "css"));
}

exports["clean:js"] = cleanJs;
exports["clean:css"] = cleanCssFile;
exports["clean"] = parallel(cleanJs, cleanCssFile);
exports["min:js"] = minJs;
exports["min:css"] = minCss;
exports["min"] = parallel(minJs, minCss);
