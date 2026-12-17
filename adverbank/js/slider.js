// Slider
;(function(window) {
    'use strict';

    var slider = function(container){

        this.el = document.querySelector(container);
        this.init();
    };

    slider.prototype = {
        options: {
            'timer': 6000
        },
        init : function(){
            var _this = this;

            var inter = setInterval(function(){

                _this.next();
            }, this.options.timer );

            // Events
            var _this = this;
            mojtabast.live('click','.slider-title li',function(e){

                var nodeList = Array.prototype.slice.call( _this.el.querySelectorAll('.slider-title li') );
                var nodeIndex = nodeList.indexOf( this ) ;
                _this.change(nodeIndex+1);
                clearInterval(inter);

                inter = setInterval(function(){

                    _this.next();
                }, _this.options.timer );
            });
        },
        next: function(){

            var on = parseInt(this.el.getAttribute('data-on'));
            var next = on+1;
            var count = this.el.querySelectorAll('.slider-title li').length;

            if( next > count ){

                next = 1;
            }

            this.change(next);

        },
        change: function(slide_id){

            // Change index ID
            this.el.setAttribute('data-on', slide_id);

            // Remove classes from old slide
            [].slice.call(this.el.querySelectorAll('.slider-title li')).forEach(function(element){

                element.classList.remove('current');
            });

            [].slice.call(this.el.querySelectorAll('.slider-content li')).forEach(function(element){

                element.classList.remove('current');
            });

            // Add classes to new slide
            this.el.querySelectorAll('.slider-title li')[slide_id-1].classList.add('current');
            this.el.querySelectorAll('.slider-content li')[slide_id-1].classList.add('current');

        }
    };

    window.slider = slider;
})(window);


