var container = document.querySelector('.photos-content');
var msnry = new Masonry( container, {
    "percentPosition": true,
    itemSelector: 'li',
    "isOriginLeft": false
});


new slider('.slider');