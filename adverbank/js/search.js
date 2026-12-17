;(function(window){

    var search = function(el){

        this.el = document.querySelector(el);
        this.initEvents();
    };

    search.prototype.toggle = function(){

        this.el.classList.toggle('search_opened');
        document.querySelector('.sort').classList.toggle('sort_close');
        document.querySelector('.searchBox').classList.toggle('searchBox_opened');
    };
    search.prototype.initEvents = function(){
        var that = this;

        this.el.addEventListener('click', function(e){

            that.toggle();
            e.preventDefault();
        });
    };
    window.search = search;
})(window);

new search('.search');