;(function(window){
    'use strict';


    /**
     * based on from https://github.com/inuyaksa/jquery.nicescroll/blob/master/jquery.nicescroll.js
     */
    function hasParent( e, p ) {
        if (!e) return false;
        var el = e.target||e.srcElement||e||false;
        while (el && el != p) {
            el = el.parentNode||false;
        }
        return (el!==false);
    }


    var selectBox = function(el, options, fallback) {

        this.el = document.querySelector(el);

        if( typeof fallback == 'function' ){

            this.fallback = fallback;
        }

        this.options = mojtabast.extend(this.options, options);
        this.initEvents();
    };

    selectBox.prototype = {
        options: {
            'open_class' : 'cs_open',
            'selectedOption_class' : 'cs_selected'
        },
        toggle: function(){

            this.el.classList.toggle(this.options.open_class);
        },
        isOpen: function(){

            if( this.el.classList.contains(this.options.open_class) ){

                return true;
            }

            return false;
        },
        setValue: function(opt){

            var that = this;
            var txt = opt.textContent;
            this.el.querySelector('.cs_value').innerText = txt;

            [].slice.call(this.el.querySelectorAll('ul li')).forEach(function(element){

                element.classList.remove(that.options.selectedOption_class);
            });
            opt.classList.add(this.options.selectedOption_class);

        },
        initEvents: function(){
          var that = this;

          // Open/Close Select box
          this.el.addEventListener('click', function(){

              that.toggle();
          });

          // Select an option
          mojtabast.live('click', '.cs_options ul li', function(){

              that.setValue(this);

              if( !!that.fallback ){

                  that.fallback(this);
              }

          });

          // Close the select element if the target it´s not the select element or one of its descendants..
          document.addEventListener( 'click', function(ev) {

              var target = ev.target;
              if( that.isOpen() && target !== that.el && !hasParent( target, that.el ) ) {

                  that.toggle();
              }
          } );


        }
    };

    window.selectBox = selectBox;
})(window);

new selectBox('.custom_selectbox', {'open_class': 'cs_open_s1'}, function(opt){

    console.log(opt);
});