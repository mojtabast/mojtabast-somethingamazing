
document.querySelector(".search-container .search-link").addEventListener('click', function () {

    if( this.classList.contains('open') ){

        // search
    }
    else{

        var container = this.parentNode;
        container.classList.add('open');
        container.querySelector('input').focus();
        detectOutsideClick('.search-container', function(){

            container.classList.remove('open');
        });
    }

    console.log(typeof this)
});