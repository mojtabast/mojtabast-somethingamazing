var container = document.querySelector('#gallery-photos-container');
var msnry = new Masonry( container, {"itemSelector": ".photo"} );

function makeIMG(info,options){

    var element = document.createElement('a');
    element.href = '#';
    element.className = 'photo';
    element.id = info['id'];
    var content = '<img src="'+info['img']+'"><div class="photo-details"><div class="photo-details-date">'+info['date']+'</div><div class="photo-details-title">'+info['title']+'</div></div>';
    element.innerHTML = content;
    document.querySelector('#gallery-photos-container').appendChild(element);

    if( options == 'masonry'){
        msnry.appended( element );
        imagesLoaded( element, function() {
            msnry.layout();
        });
    }
}

function images(){
    //TODO:  پنجاه تا عکس آخر گرفته می‌شه تو اولین در خواست٬ تو درخواست‌های بعدی هم پنجاه‌تا پنجاه‌تا میگیریم.
    pointer = 0;
    var count = imgs.length;
    var get = pointer+9;

    if( get > count ){
        var get = pointer + (count-pointer);
    }

    for(pointer; pointer < get; pointer++){
        var img = imgs[pointer];
        makeIMG(img,'masonry');
    }
}
(function(window){

    var showPicture = function(pic){

        this.pic = pic;
        this.hideGallery();
    };

    showPicture.prototype.hideGallery = function(){

        disable_scroll();
        // Disable loader
        var loader = document.querySelector('.loader');
        loader.style.display = 'none';

        var id = this.pic.getAttribute('id');
        var photos = document.querySelectorAll('.photo');

        for(var p=0; p< photos.length; p++ ){

            var photo = photos[p];
            photo.classList.remove('opacity5');

            if( photo.getAttribute('id') != id ){
                photo.classList.add('opacity5');
            }
        }

        document.querySelector('.gallery-all-photos').classList.add('hide_gpc');

        setTimeout(function(){

            document.querySelector('.gallery-all-photos').style.display = 'none';
            enable_scroll();
        },1600);

    };

    window.showPicture = showPicture;
})(window);


function showJumpToTop(){

    var loader = document.querySelector('.loader');
    loader.innerHTML = '';

    var jump = document.createElement('i');
    jump.className = 'icon-arrow-up jumpToTop';

    loader.appendChild(jump);
}

function loadonscroll(){

    scrollBtm = (document.body.scrollTop) + (window.innerHeight) ; // Bottom
    ElementPosition = findPosition(document.querySelector(".loader"))[0];
    if(scrollBtm >= ElementPosition ){

        var count = imgs.length;
        var get = pointer+9;


        if( pointer == count){
            showJumpToTop();
        }

        if( get > count ){
            var get = pointer + (count-pointer);
        }

        for(pointer; pointer< imgs.length; pointer++){

            makeIMG(imgs[pointer],'masonry');

        }

    }
}


images();

live('click', '.jumpToTop', function(){

    smoothScrollTo(0,500)
});

document.querySelector(".menu").onclick = function(){

    openMenu();
    return false;
};

live('click', '.photo', function(e){

    e.preventDefault();
    new showPicture(this);
});

window.onscroll = function(){

    loadonscroll();
    fixedHeader();
};