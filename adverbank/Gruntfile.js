module.exports = function(grunt) {
	
	require('load-grunt-tasks')(grunt); 
	
	grunt.initConfig({
	  watch: {
		/*css: {
			
			files: 'dev/sass/*.scss',
			tasks: ['sass:dist']
		},*/
		images: {
		
			files: 'dev/images/*',
			tasks: ['imagemin']
		},
		
		livereload: {
		  // Here we watch the files the sass task will compile to 
		  // These files are sent to the live reload server after sass compiles to them 
		  options: { livereload: true },
		  files: ['css/*']
		}
	  },

	  sass: {
		dist:{
			options: {
				
				outputStyle: 'compressed',
				sourcemap: true
			},
			files: [{
				expand: true,
				cwd: 'dev/sass/',
				src: ['*.scss'],
				dest: 'css/',
				ext: '.css'
			}]
		}
	  },
	  
	  autoprefixer: {
	  
			css:{
				src: 'css/*.css'
			}
	  },
	  
	  imagemin:{
	  
		dynamic: {
		
		  files: [{
		  
			expand: true,
			cwd: 'dev/images',
			src: ['*.{png,jpg,gif}'],
			dest: 'images/'
		  }]
		  
		}
		
	  },
	  	  
	  concat: {
		js_componets: {
			expand: true,
			cwd: 'dev/js',
			src: ['*/*.js'],
			dest: 'js/',
			rename: function(dest, src) {
			
				return dest + src.substring(0, src.indexOf('/')) + '.js';
			}
		},
		
		js_main: {
		
			src: ['dev/js/*.js'],	
			dest: 'js/main.js'
		}
		
	  }
	});

	
	grunt.registerTask('default', ['watch']);
	grunt.registerTask('con', ['concat']);
	grunt.registerTask('s', ['sass','autoprefixer:css']);
	grunt.registerTask('i', ['imagemin']);
};