// Init
var gulp = require('gulp');
var sass = require('gulp-sass');
var uglify = require('gulp-uglify');
var autoprefixer = require('gulp-autoprefixer');
var concat = require('gulp-concat');


// Sass Task
gulp.task('sass', function () {

    return gulp.src('dev/sass/**/*.scss')
        .pipe(sass({outputStyle: 'compressed'}).on('error', sass.logError))
        .pipe(gulp.dest('files/css'))
        .pipe(autoprefixer({ browsers: '> 1%' }))
        .pipe(gulp.dest('files/css'));
});

// Concat Task
gulp.task('mainConcat', function () {

    return gulp.src(['dev/js/functions.js', 'dev/js/general.js'])
        .pipe(concat('main.js'))
        .pipe(uglify())
        .pipe(gulp.dest('files/js'));
});

gulp.task('videosConcat', function () {

    return gulp.src(['dev/js/videos/*.js'])
        .pipe(concat('videos.js'))
        .pipe(uglify())
        .pipe(gulp.dest('files/js'));
});

gulp.task('radioConcat', function () {

    return gulp.src(['dev/js/libs/sine-waves.js' , 'dev/js/radio/*.js'])
        .pipe(concat('radio.js'))
        .pipe(uglify())
        .pipe(gulp.dest('files/js'));
});

gulp.task('homeConcat', function () {

    return gulp.src(['dev/js/home/*.js'])
        .pipe(concat('home.js'))
        .pipe(uglify())
        .pipe(gulp.dest('files/js'));
});

gulp.task('modulesConcat', function () {

    return gulp.src(['dev/js/modules/*.js'])
        .pipe(concat('modules.js'))
        .pipe(uglify())
        .pipe(gulp.dest('files/js'));
});


// Default Task
gulp.task('default', ['sass', 'mainConcat', 'videosConcat', 'radioConcat', 'homeConcat']);

// Watchers
gulp.task('sass:watch', function(){

    gulp.watch('dev/sass/**/*.scss', ['sass']);
});




gulp.task('concat:watch', function(){

    gulp.watch('dev/js/*.js',['mainConcat']);
    gulp.watch('dev/js/videos/*.js',['videosConcat']);
    gulp.watch('dev/js/radio/*.js',['radioConcat']);
    gulp.watch('dev/js/home/*.js',['homeConcat']);
    gulp.watch('dev/js/modules/*.js',['modulesConcat']);
});
