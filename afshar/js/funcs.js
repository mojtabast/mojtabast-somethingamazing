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
function live(evt, items, fn, capture, node) {

    var callback2 = liveWrapper(items, fn, node);
    addEvent(document, evt, callback2, capture);


}

function findPosition(obj) {

    var curleft = 0;
    var curtop = 0;
    if (obj.offsetParent) {
        do {
            curleft += obj.offsetLeft;
            curtop += obj.offsetTop;
        } while (obj = obj.offsetParent);
    }

    return [curtop, curleft];
}


function fixedHeader(){

    if(document.body.scrollTop > 60){
        document.querySelector(".header").classList.add('fixedHeader');
        document.querySelector(".more").classList.add('fixedMore');
    }
    else{
        document.querySelector(".header").classList.remove('fixedHeader');
        document.querySelector(".more").classList.remove('fixedMore');
    }
}

function openMenu(){
    if(document.querySelector(".menu").classList.contains('menuOpen')){
        document.querySelector('.menuArrow').parentNode.removeChild(document.querySelector('.menuArrow'))
    }
    else{
        var span = document.createElement('span');
        span.className = "menuArrow";
        document.querySelector('header').appendChild(span);
    }
    document.querySelector(".menu").classList.toggle('menuOpen');
    document.querySelector(".more").classList.toggle('moreOpen');
}

// source: http://jsfiddle.net/DruwJ/1/
window.smoothScrollTo = (function () {
    var timer, start, factor;

    return function (target, duration) {
        var offset = window.pageYOffset,
            delta  = target - window.pageYOffset; // Y-offset difference
        duration = duration || 1000;              // default 1 sec animation
        start = Date.now();                       // get start time
        factor = 0;

        if( timer ) {
            clearInterval(timer); // stop any running animations
        }

        function step() {
            var y;
            factor = (Date.now() - start) / duration; // get interpolation factor
            if( factor >= 1 ) {
                clearInterval(timer); // stop animation
                factor = 1;           // clip to max 1.0
            }
            y = factor * delta + offset;
            window.scrollBy(0, y - window.pageYOffset);
        }

        timer = setInterval(step, 10);
        return timer;
    };
}());


// left: 37, up: 38, right: 39, down: 40,
// spacebar: 32, pageup: 33, pagedown: 34, end: 35, home: 36
var keys = [37, 38, 39, 40];

function preventDefault(e) {
    e = e || window.event;
    if (e.preventDefault)
        e.preventDefault();
    e.returnValue = false;
}

function keydown(e) {
    for (var i = keys.length; i--;) {
        if (e.keyCode === keys[i]) {
            preventDefault(e);
            return;
        }
    }
}

function wheel(e) {
    preventDefault(e);
}

function disable_scroll() {
    if (window.addEventListener) {
        window.addEventListener('DOMMouseScroll', wheel, false);
    }
    window.onmousewheel = document.onmousewheel = wheel;
    document.onkeydown = keydown;
}

function enable_scroll() {
    if (window.removeEventListener) {
        window.removeEventListener('DOMMouseScroll', wheel, false);
    }
    window.onmousewheel = document.onmousewheel = document.onkeydown = null;
}


(function(){
    // feature detection
    // use previousElementSibling where available, IE <=8 can safely use previousSibling
    var prop = document.body.previousElementSibling ? 'previousElementSibling' : 'previousSibling';

    getElementIndex = function(node) {
        var i = 1;
        while (node = node[prop]) { ++i }
        return i;
    };
})();
