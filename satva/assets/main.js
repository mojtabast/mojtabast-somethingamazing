(function(window){

    var OnePage = function(el){

        this.el = document.querySelector(el);
        this.options = {

            'scroll_locked': false,
            'transition_time': 1000, // Lock out scroll
            'pages': this.el.querySelectorAll('section').length, // this value set above
            'currentPage': 1,
            'docH': document.body.getBoundingClientRect().height, // Calculate height of user screen
            'lastVal': 0, // Get 'top' value from container
        };

        this._events();
    };

    OnePage.prototype.updateClassess = function(){

        // this.options.currentPage = '';

        var __ = this;

        [].slice.call(this.el.querySelectorAll('section')).forEach( function( section, i ){

            section.classList.remove('out');

            if( i == __.options.currentPage-1 ) section.classList.add('on');
            else section.classList.remove('on');
        } );
    };

    OnePage.prototype.update = function(){
        this.options.lastVal = !!(parseInt(this.el.style.top)) ? parseInt(this.el.style.top) : 0;

        this.updateClassess();
        

        // Indicator
        var indcator_items = [].slice.call(document.querySelectorAll('.guide li')),
            index = this.options.currentPage-1;

        if( indcator_items.length >= index ){

            indcator_items.forEach( function(item){ item.classList.remove('on') })

            if(indcator_items[index]) indcator_items[index].classList.add('on');
        }

        // Update nav visibility
        if( this.options.currentPage == 1){

            // document.querySelector('.product-nav').classList.remove('product-nav-hide');
        }
        else{

            // document.querySelector('.product-nav').classList.add('product-nav-hide');
        }
    };

    OnePage.prototype.changePage = function(type){


        const currentSection = [].slice.call(this.el.querySelectorAll('section'))[this.options.currentPage-1];

        currentSection.classList.add('out');

        setTimeout( function(){

            if( type == 'next' ) this.next();
            else this.prev(); 

        }.bind(this), 1000 );
        
    }


    OnePage.prototype.goTo = function(page){

        if(page > this.options.pages || page <= 0 || page == this.options.currentPage ){

            return false;
        }

        this.options.currentPage = page;
        this.el.style.top = -(this.options.docH*(page-1));
        this.update();
    };

    OnePage.prototype.prev = function(){

        var that = this;
        var prevPage = this.options.currentPage-1;

        if( prevPage == 1){

            // document.querySelector('.product-nav').classList.remove('product-nav-hide');
        }

        if(  prevPage == 0 ){

            this.options.scroll_locked = true;
            this.el.classList.add('noMoreAtTop');

            setTimeout(function(){

                that.el.classList.remove('noMoreAtTop');
            }, 650);

            return false;
        }


        this.options.currentPage = prevPage;
        this.el.style.top = this.options.lastVal+this.options.docH;
        this.update();
    };

    OnePage.prototype.next = function(){

        var that = this;
        var nextPage = this.options.currentPage+1;

        if( this.options.pages < nextPage){

            this.options.scroll_locked = true;
            this.el.classList.add('noMoreAtBottom');

            setTimeout(function(){

                that.el.classList.remove('noMoreAtBottom');
            }, 650);

            return false;
        }

        this.options.currentPage = nextPage;
        this.el.style.top = this.options.lastVal-this.options.docH;
        this.update();
    }        


    OnePage.prototype.handleScroll = function(e){

        
        console.log('test scroll');
        if( this.options.scroll_locked ){

            return false;
        }
        this.options.scroll_locked = true;

        e = window.event || e;
        var delta = Math.max(-1, Math.min(1, (e.wheelDelta || -e.detail)));
        var scrolled = (delta*40);

        if( scrolled> 0){

            this.changePage('prev');
            // this.prev();
        }
        else{

            this.changePage('next');            
            // this.next();
        }

        var that = this;
        setTimeout(function(){

            that.options.scroll_locked = false;
        }, this.options.transition_time);

        e.preventDefault();
    }

    OnePage.prototype._events = function(){


        if (window.addEventListener) {
            // IE9, Chrome, Safari, Opera
            window.addEventListener("mousewheel", this.handleScroll.bind(this), false);
            // Firefox
            window.addEventListener("DOMMouseScroll", this.handleScroll.bind(this), false);
        } else {
            // IE 6/7/8
            window.attachEvent("onmousewheel", this.handleScroll.bind(this));
        }


        [].slice.call(document.body.querySelectorAll( '.guide li' )).forEach( function(item){
            
            item.addEventListener('click', this.next.bind(this));
        }.bind(this) );

    }

    window.OnePage = OnePage;
})(window)