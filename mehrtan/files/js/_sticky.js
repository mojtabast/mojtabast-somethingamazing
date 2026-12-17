var mojtabast = (function(window){

    var API = {} // define an object for return at end
        ,doc = window.document.documentElement, test; // Get root element (ex: html)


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
        var y =window.pageYOffset || doc.scrollTop;

        return y;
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

;(function(window){



    var mojtabast_sticky = function(element){

        var options = {};

        // Check parameter
        if( !!element == false || (element.constructor != Array && element.constructor != Object ) ) return;

        if( !!element.length == false ) {
            options = [element];
        }
        else{
            options = element;
        }

        // default values


        var el, op_id=[], op_id_s;
        this.config=[]; // this will keep configure data

        var that = this;

        for(var id= 0; id< options.length; id++){

            op_id = options[id]; // option id

            el = document.querySelector(options[id]['selector']);

            if( !!el == false ) return;

            var values = {
                wrapClass: '', // set wrapper class if you need
                classes: ['fixedHeader'], // Set a/multiple class to element when sticky menu run on it
                fixed: 'onElement', // always: run sticky menu on element when plugin called. onElement: when scroll arrive to element, sticky menu will run
                stopOn: '', // sticky menu will be stop on this element
                direction: 'both' // sticky menu will be stop on this element
            };

            that.config[id] = {};
            that.config[id].el = el; // global

            // initial variables
            that.config[id].data = {};
            that.config[id].options = {};
            that.config[id].options = !!options[id] ? mojtabast.extend( values, options[id]) : values;



            that.setData(id);
            that.init(id);


            (function(i,that) {

                window.onresize = function(){
                    that.setData(i);
                    that.init(i);
                };

            })(id,that);



        }



    };

    mojtabast_sticky.prototype = {
        setData: function(id){

            //scroll
            this.config[id].data.lastScroll = 0;
            this.config[id].data.directionStatus = false; // when 'fixed_direction' add to element, this var will be true

            // elements
            this.config[id].data.elementW = mojtabast.w(this.config[id].el);
            this.config[id].data.elementH = mojtabast.h(this.config[id].el);
            this.config[id].data.pos = mojtabast.pos(this.config[id].el);
            this.config[id].data.startPos = this.config[id].data.pos.y;
            var stop_el = document.querySelectorAll(this.config[id].options.stopOn)[0];
            this.config[id].data.stopPos = mojtabast.pos(stop_el).y - this.config[id].data.elementH;
            //console.log( this.config[id].data.stopPos );
            //console.log(mojtabast.pos(this.options.stop).y );

        },
        updateData: function(id){
            var stop_el = document.querySelectorAll(this.config[id].options.stopOn)[0];
            this.config[id].data.stopPos = mojtabast.pos(stop_el).y - this.config[id].data.elementH;
        },
        init: function(id){

            var that = this;

            if( this.config[id].options.fixed == 'always'){

                this.show(id);
            }

            if( this.config[id].options.fixed == 'onElement'){


                var pos = this.config[id].data.pos;
                //var pos_x = pos.x;
                var pos_y = pos.y;

                window.addEventListener('scroll', function(){
                    //var scroll_x = mojtabast.scroll.x();
                    var scroll_y = mojtabast.scroll.y();



                    if( !!that.config[id].options.stopOn){
                        // Start And End Mode

                        that.stopMode(id, scroll_y);
                    }
                    else{
                        // Only Start Mode
                        if(scroll_y > pos_y){

                            if( that.config[id].data.nav == false ){
                                that.show(id);
                                that.config[id].data.nav = true;
                            }
                        }
                        else{

                            that.hide(id);
                            that.config[id].data.nav = false;
                        }
                    }

                });

            }



        },
        setClass: function(id) {

            // Add classes to element
            for(var i=0; i< this.config[id].options.classes.length; i++){

                this.config[id].el.classList.add(this.config[id].options.classes[i]);
            }
        },
        resetClass: function(id) {

            // Add classes to element
            for(var i=0; i< this.config[id].options.classes.length; i++){

                this.config[id].el.classList.remove(this.config[id].options.classes[i]);
            }
        },
        wrap: function(id){

            // Wrap
            var div = document.createElement('div');
            if( !!this.config[id].options.wrapClass ){
                div.classList.add(this.config[id].options.wrapClass);
            }
            div.classList.add('wrapper_wrapper_wrapper'); // this will use for identify

            // Set width and height

            div.style.width = this.config[id].data.elementW+'px';
            div.style.height = this.config[id].data.elementH+'px';

            mojtabast.wrap(div,this.config[id].el);
        },
        unwrap: function(id){

            // Wrapper
            var wrapper =  this.config[id].el.parentNode;
            if( wrapper.classList.contains('wrapper_wrapper_wrapper') ){

                mojtabast.unwrap(this.config[id].el);
            }

        },
        scrollDirection: function(id,scrollY){
            var output;

            if( scrollY < this.config[id].data.lastScroll ){
                output = 'up';
            }else{
                output =  'down';
            }

            this.config[id].data.lastScroll = scrollY;

            return output;
        },
        stopMode: function(id, scrollY){
            var that = this;
            var start = this.config[id].data.startPos;
            var stop = this.config[id].data.stopPos;
            //console.log(start);
            this.updateData(id);

            //console.log(start+' < '+scrollY);
            if( start < scrollY){

                if(  stop  >  scrollY ){
                    // On

                    if( !!this.config[id].data.nav === false ){

                        // Direction
                        if( this.config[id].options.direction == 'both' || this.scrollDirection(id,scrollY) == this.config[id].options.direction ){
                            this.config[id].data.nav = true;
                            this.show(id);

                            if( !this.config[id].data.directionStatus && this.config[id].options.direction != 'both' ) {
                                this.config[id].el.classList.add('fixed_direction');

                                setTimeout(function () {
                                    that.config[id].el.classList.remove('fixed_direction');
                                }, 30);

                                this.config[id].data.directionStatus = true;
                            }


                        }

                    }
                    else{

                        if( this.config[id].options.direction != 'both' && this.scrollDirection(id,scrollY) != this.config[id].options.direction ){
                            this.config[id].data.nav = false;
                            this.config[id].data.directionStatus = false;
                            this.config[id].el.classList.add('fixed_direction');
                            //this.hide()
                        }

                    }

                    //console.log(this.scrollDirection(scrollY));

                }
                else{
                    // bottom
                    if( !!this.config[id].data.nav === true ) {


                        this.config[id].data.nav = false;
                        //console.log('1: '+stop);
                        this.pause(id);
                    }

                    //console.log(this.config[id].options);
                }

            }
            else{

                // top
                if( !!this.config[id].data.nav){
                    this.config[id].data.nav = false;
                    //console.log('top');
                    this.hide(id);
                }

            }
            //console.log(scrollY + '>' + start + ' - '+ stop + '<'+ scrollY);
            return true;
        },
        show: function(id){

            var w = this.config[id].data.elementW;
            this.config[id].el.setAttribute('style','width:'+w+'px');
            this.unwrap(id);
            this.setClass(id);
            this.wrap(id);

            var action = this.config[id].options.onShow;
            if( typeof action == "function")
                action();
            //console.log(mojtabast.w(document.querySelector('.info .title')));


        },
        hide: function(id){
            this.config[id].el.setAttribute('style','');
            this.resetClass(id);
            this.unwrap(id);
        },
        pause: function(id){
            var stop_el = document.querySelectorAll(this.config[id].options.stopOn)[0];

            if( !!stop_el ){
                var stopPos = this.config[id].data.stopPos;
                var H = this.config[id].data.elementH;
                this.config[id].el.style.top = stopPos+'px';
                this.config[id].el.style.position = 'absolute';
                //console.log('2: '+stopPos);
            }

        }
    };


    window.mojtabast_sticky = mojtabast_sticky;
})(window);