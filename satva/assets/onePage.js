
/*
 Author: Mojtaba Esparipour
 2015
 */
var mojtabast = (function(window){
    
        var API = {} // define an object for return at end
            ,doc = window.document.documentElement; // Get root element (ex: html)
    
    
        // Extend Two object
        function extend(a, b){
            var k;
    
            for(k in b){
    
                if(b.hasOwnProperty(k) ){
    
                    a[k] = b[k];
                }
            }
    
            return a;
        }
    
        // Get client width of an element, default is on document root
        function w(el) {
            var target,inner;
    
            if(!!el) {
                target = el;
                inner = target['innerWidth'];
            }
            else{
                target = doc;
                inner = window['innerWidth'];
            }
    
            var client = target['clientWidth'];
    
            if( client < inner )
                return inner;
            else
                return client;
        }
    
        // Get client height of an element, default is on document root
        function h(el) {
            var target, inner;
    
            if(!!el) {
                target = el;
                inner = target['innerHeight'];
            }
            else{
                target = doc;
                inner = window['innerHeight'];
            }
    
            var client = target['clientHeight'];
    
            if( client < inner )
                return inner;
            else
                return client;
        }
    
        // Get X position of scroll
        function scrollX() {
            return window.pageXOffset || doc.scrollLeft;
        }
    
        // Get Y position of scroll
    
        function scrollY() {
    
            return window.pageYOffset || doc.scrollTop;
        }
    
        // Wrap an HTMLElement around another HTMLElement or an array of them.
        // Source: http://stackoverflow.com/questions/3337587/wrapping-a-set-of-dom-elements-using-javascript
        function wrapAll(wrap,elms) {
            var el = elms.length ? elms[0] : elms;
    
            // Cache the current parent and sibling of the first element.
            var parent  = el.parentNode;
            var sibling = el.nextSibling;
    
            // Wrap the first element (is automatically removed from its
            // current parent).
            wrap.appendChild(el);
    
            // Wrap all other elements (if applicable). Each element is
            // automatically removed from its current parent and from the elms
            // array.
            while (elms.length) {
                wrap.appendChild(elms[0]);
            }
    
            // If the first element had a sibling, insert the wrapper before the
            // sibling to maintain the HTML structure; otherwise, just append it
            // to the parent.
            if (sibling) {
                parent.insertBefore(wrap, sibling);
            } else {
                parent.appendChild(wrap);
            }
        }
    
        // Remove wrap
        function unwrap(el) {
            var wrapper = el.parentNode;
            // return if wrapper already been unwrapped
            if ( !!wrapper == false ) return false;
            // remove the wrapper from img
    
            var newNode = el;
            var oldNode = wrapper;
    
            wrapper.parentNode ? wrapper.parentNode.replaceChild(newNode,oldNode) : document.body.replaceChild(newNode,oldNode);
    
            return true;
        }
    
        // Find element position
        function position(obj) {
    
            var curleft = 0;
            var curtop = 0;
            if (obj.offsetParent) {
                do {
                    curleft += obj.offsetLeft;
                    curtop += obj.offsetTop;
                } while (obj = obj.offsetParent);
            }
    
            return {'y': curtop ,'x': curleft};
        }
    
        // Check element class
        //function hasClass(el, selector) {
        //
        //    var className = " " + selector + " ";
        //
        //    if( (" " + el.className + " ").replace(/[\n\t]/g, " ").indexOf(className) > -1) {
        //
        //        return true;
        //    }
        //
        //    return false;
        //}
    
        // live events
        function live(evt, items, fn, capture, node) {
    
            function addEvent(elm, evt, fn, capture) {
    
                // capture is optional. true is needed for blur event
    
                if(capture != true){
                    capture = false;
                }
    
                elm.addEventListener(evt, fn, capture);
    
            }
            function matches(elm, selectors, nodeORselector) {
    
                if(nodeORselector != 'node'){
                    var possibles = document.querySelectorAll(selectors);
                    var i = possibles.length;
                }
    
                if( nodeORselector == 'node' ){
                    if( elm === selectors){
    
                        return true;
                    }
                }
    
                while (i) {
    
                    i -= 1;
    
    
                    if (elm === possibles[i]) {
                        return true;
                    }
    
                }
    
            }
            function getAncestors(elm) {
    
                var bucket = [];
    
                do {
    
                    bucket[bucket.length] = elm;
                    elm = elm.parentNode;
    
                } while (elm);
    
                return bucket;
            }
            function liveWrapper(selector, method, node) {
    
                return function (e) {
                    var target = e.target,
                        ancestors = getAncestors(target),
                        i = 0,
                        l = ancestors.length,
                        elem;
                    while (i < l) {
                        elem = ancestors[i];
                        if (matches(elem, selector, node)) {
                            method.call(elem, e);
                            break;
                        }
                        i += 1;
                    }
                };
            }
    
    
            var callback2 = liveWrapper(items, fn, node);
            addEvent(document, evt, callback2, capture);
    
        }
    
        function validateEmail(email) {
            var re = /^([\w-]+(?:\.[\w-]+)*)@((?:[\w-]+\.)*\w[\w-]{0,66})\.([a-z]{2,6}(?:\.[a-z]{2})?)$/i;
            return re.test(email);
        }
    
        function validatePassword(password){
            if( password.length < 6 ){
                return false;
            }
    
            return true;
        }
    
        function scrollTo(target, duration) {
            var offset = window.pageYOffset,
                delta = target - window.pageYOffset; // Y-offset difference
            duration = duration || 1000;              // default 1 sec animation
            var start = Date.now();                       // get start time
            var factor = 0;
    
            if (timer) {
                clearInterval(timer); // stop any running animations
            }
    
            function step() {
                var y;
                factor = (Date.now() - start) / duration; // get interpolation factor
                if (factor >= 1) {
                    clearInterval(timer); // stop animation
                    factor = 1;           // clip to max 1.0
                }
                y = factor * delta + offset;
                window.scrollBy(0, y - window.pageYOffset);
            }
    
            var timer = setInterval(step, 10);
            return timer;
        }
    
            // Public APIs
    
        API = {
            extend:  extend,
            w: w,
            h: h,
            wrap: wrapAll,
            unwrap: unwrap,
            scroll: {x: scrollX, y: scrollY},
            scrollTo: scrollTo,
            pos: position,
            live: live,
            validate: {
                email: validateEmail,
                password: validatePassword
            }
        };
    
    
        return API;
    })(window);


;(function(window) {
    'use strict';

    var onePage = function(el){

        this.el = document.querySelector(el);
        this.options.pages = this.el.querySelectorAll('section').length;

        this.init();
        this._events();
    };

    onePage.prototype = {

        options: {

            'scroll_locked': false,
            'transition_time': 500, // Lock out scroll
            'pages': 1, // this value set above
            'currentPage': 1,
            'docH': mojtabast.h(document.body), // Calculate height of user screen
            'lastVal': 0, // Get 'top' value from container
            'indicatorClass': 'indicator'
        },
        'init': function(){},
        'indicator': function(){

            var indicator = '.'+this.options.indicatorClass;
            var indicator_child = document.querySelector(indicator).querySelectorAll('a');
            var selected_child = this.options.currentPage-1;

            [].slice.call(indicator_child).forEach(function(el){

                el.classList.remove('selected');
            });

            indicator_child[selected_child].classList.add('selected');
        },
        'update': function(){ // Update values and indicator

            // Update indicator
            // this.indicator();

            // Last value update
            this.options.lastVal = !!(parseInt(this.el.querySelector('.product-info-container').style.top)) ? parseInt(this.el.querySelector('.product-info-container').style.top) : 0;

            // Update nav visibility
            if( this.options.currentPage == 1){

                document.querySelector('.product-nav').classList.remove('product-nav-hide');
            }
            else{

                document.querySelector('.product-nav').classList.add('product-nav-hide');
            }

        },
        'next': function(){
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
            this.el.querySelector('.product-info-container').style.top = this.options.lastVal-this.options.docH;
            this.update();
        },
        'prev': function(){
            var that = this;
            var prevPage = this.options.currentPage-1;

            if( prevPage == 1){

                document.querySelector('.product-nav').classList.remove('product-nav-hide');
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
            this.el.querySelector('.product-info-container').style.top = this.options.lastVal+this.options.docH;
            this.update();
        },
        'goTo': function(page){

            if(page > this.options.pages || page <= 0 || page == this.options.currentPage ){

                return false;
            }

            this.options.currentPage = page;
            this.el.querySelector('.product-info-container').style.top = -(this.options.docH*(page-1));
            this.update();
        },
        'scrollVertically': function(e){

            if( this.options.scroll_locked ){

                return false;
            }
            this.options.scroll_locked = true;

            e = window.event || e;
            var delta = Math.max(-1, Math.min(1, (e.wheelDelta || -e.detail)));
            var scrolled = (delta*40);

            if( scrolled> 0){

                this.prev();
            }
            else{

                this.next();
            }

            var that = this;
            setTimeout(function(){

                that.options.scroll_locked = false;
            }, this.options.transition_time);

            e.preventDefault();
        },
        '_events': function(){

            var that = this;

            // var indicator = '.'+this.options.indicatorClass;
            // var indicator_child = document.querySelector(indicator).querySelectorAll('a');

            // [].slice.call(indicator_child).forEach(function(el){

            //    var nodeList = Array.prototype.slice.call( indicator_child );
            //    var nodeIndex = nodeList.indexOf( el ) ;

            //    el.addEventListener('click', function(e){

            //        that.goTo(nodeIndex+1);

            //        e.preventDefault();
            //    });

            // });


            if (window.addEventListener) {
                // IE9, Chrome, Safari, Opera
                window.addEventListener("mousewheel", function(){ that.scrollVertically() }, false);
                // Firefox
                window.addEventListener("DOMMouseScroll", function(){ that.scrollVertically() }, false);
            } else {
                // IE 6/7/8
                window.attachEvent("onmousewheel", function(){ that.scrollVertically() });
            }
        }
    };

    window.onePage = onePage;
})(window);


