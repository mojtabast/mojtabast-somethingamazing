(function(window){

    var Indicator = function(){

        this.options = {
            'current': 0,
            'pageClass': '.sec',
            'data': [],
            'lastScroll': 0,
            'disableScroll': false
        };

        var that = this;

        DOMReady(function(){

            that.init();
            that._events();
        });

    };

    Indicator.prototype.init = function () {

        var that = this;
        var sections = document.querySelectorAll(this.options.pageClass);
        var data = this.options.data;

        [].slice.call(sections).forEach(function(section){


            var pid = section.getAttribute('data-pid');
            var Y = mojtabast.pos(section).y;
            var h = section.offsetHeight;
            var end = Y+h;
            var generate = {'pid': pid, 'y': Y, 'end': end};

            data.push(generate);
        });
    };
    Indicator.prototype.change = function (){

        [].slice.call( document.querySelectorAll(".sec") ).forEach(function(el){

            el.classList.remove('on')
        });
        [].slice.call( document.querySelectorAll(".indicator li") ).forEach(function(el){

            el.classList.remove('selected')
        });
        document.querySelector(".indicator li[data-pid='"+this.options.current+"']").classList.add('selected');
        document.querySelector(".sec[data-pid='"+this.options.current+"']").classList.add('on');
    };

    Indicator.prototype.check = function () {

        var scrollTp = mojtabast.scroll.y(); // top
        var scrollBtm = scrollTp + (document.body.clientHeight) -1 ; // Bottom

        var direction = 'down';

        if(this.options.lastScroll > scrollTp ){

            direction = 'up';

        }

        var changed = false;

        for(var i = 0; i< this.options.data.length; i++){

            var sec = this.options.data[i];

            if( direction == 'up' ){

                if( sec.y <= scrollTp && sec.end >= scrollTp ){

                    this.options.current = sec.pid;

                    if( !document.querySelector(".sec[data-pid='"+this.options.current+"']").classList.contains('on') ){

                        changed = true;
                    }
                }
            }
            else{

                if( sec.y <= scrollBtm &&  sec.end >= scrollBtm ){

                    this.options.current = sec.pid;

                    if( !document.querySelector(".sec[data-pid='"+this.options.current+"']").classList.contains('on') ){

                        changed = true;
                    }
                }
            }

        }
        if(changed){

            this.change();
        }

        this.options.lastScroll = scrollTp;
    };

    Indicator.prototype.jumpTo = function (page){
        var that = this;
        this.options.disableScroll = true;
        this.options.current = page;
        this.change();

        var Y = mojtabast.pos(document.querySelector(".sec[data-pid='"+page+"']")).y;
        mojtabast.scrollTo(Y, 500);

        setTimeout(function(){

            that.options.disableScroll = false;
        }, 500);
    };

    Indicator.prototype._events = function () {
        var that = this;

        window.addEventListener('scroll', function(){
            if( !that.options.data.disableScroll ){

                that.check();
            }

        });

        [].slice.call(document.querySelectorAll('.indicator a')).forEach(function(el){

            el.addEventListener('click',function(e){

                var selected_page = this.parentNode.getAttribute('data-pid');
                that.jumpTo(selected_page);
                e.preventDefault();
            });
        });


    };

    window.Indicator = Indicator;
})(window);