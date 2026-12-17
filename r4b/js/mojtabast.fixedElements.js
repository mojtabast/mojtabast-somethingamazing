(function(window){

    var Fixed = function(){


        var that = this;

        DOMReady(function(){

            that._events();
        });

    };


    Fixed.prototype.indicator = function(){

        var startPos = mojtabast.pos(document.querySelector('.page')).y;
        var s_y = mojtabast.scroll.y();

        if(s_y > startPos){

            document.querySelector('.indicator').classList.add('fixed');
        }
        else{

            document.querySelector('.indicator').classList.remove('fixed');
        }
    };
    Fixed.prototype._events = function(){

        var that = this;

        window.addEventListener('scroll', function(){

            that.indicator();
        });
    };

    window.Fixed = Fixed;
})(window);