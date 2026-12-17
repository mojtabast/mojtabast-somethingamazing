
(function(window){

    videoSlider = function (selector){
        this.selector = selector;
        this.height = selector.offsetHeight;
        this.status = this.selector.offsetTop;
        this._events();
    };

    videoSlider.prototype.scrollToBottom = function(){
        var toBottom = this.height+( (this.height*2.5)/100 );
        this.selector.setAttribute('style','top:-'+toBottom+'px');
        document.querySelector('.latest_videos_down i').classList.add('rotate');
    };

    videoSlider.prototype.scrollToTop = function(){
        this.selector.setAttribute('style','top: 0px');
        document.querySelector('.latest_videos_down i').classList.remove('rotate');
    };

    videoSlider.prototype._events = function(){
        var self = this;
        live('click', '.latest_videos_down', function(){
            if(this.querySelector('i').classList.contains('rotate'))
            {
                self.scrollToTop();
            }
            else{
                self.scrollToBottom();
            }
        });
    };

    window.videoSlider = videoSlider;
})(window);

new videoSlider(document.querySelector('.latest_videos_scroll'));

(function(window){

    videoMore = function(){
        this._events();
    };

    videoMore.prototype.makeVideo = function(info,container){

        var element = document.createElement('a');
        element.href = '#';
        element.className = 'vcc_video vcc_effect';
        element.id = info['id'];
        element.setAttribute('data-poster',info['img']);
        element.setAttribute('data-title',info['title']);
        element.setAttribute('data-time',info['date']);
        element.setAttribute('data-desc',info['desc']);
        element.setAttribute('data-video',info['video']);
        var content = '<div class="vcc_video_time"><i class="icon-clock"></i>'+info['date']+'</div><img src="'+info['img']+'" alt="" class="vcc_video_thumbnail"/><div class="vcc_video_title"><i class="icon-play"></i>'+info['title']+'</div>';
        element.innerHTML = content;
        container.appendChild(element);

    };

    videoMore.prototype.loadVideos = function(selector){
        var parent = selector.parentNode.parentNode;
        var content = parent.querySelector('.videos_category_content');
        var height = content.offsetHeight;
        var position = findPosition(content);
        var Y = position[0]+height-(height/4);
        selector.style.display = 'none';

        smoothScrollTo(Y, 500);
        //TODO: Ajax Request
        var data = [
            {id: 0, img: 'img/video/10.jpg', title : 'Title is here', date: '1 day ago', desc: 'Lorem ipsum dolor sit amet.', video: 'video2.mp4'},
            {id: 1, img: 'img/video/1.jpg', title: 'aaa', date: '1 day ago', desc: 'Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet.', video: 'video.mp4'},
            {id: 2, img: 'img/video/3.jpg', title: 'bbb', date: '2 day ago', desc: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Fuga fugiat id provident reiciendis similique voluptatibus?', video: 'video.mp4'},
            {id: 3, img: 'img/video/9.jpg', title: 'ccc', date: '2 day ago', desc: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ab, numquam, quam? Cupiditate.', video: 'video2.mp4'},
            {id: 4, img: 'img/video/7.jpg', title: 'ddd', date: '3 day ago', desc: 'Lorem ipsum dolor sit amet.', video: 'video.mp4'},
            {id: 5, img: 'img/video/8.jpg', title: 'fff', date: '4 day ago', desc: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Fuga fugiat id provident reiciendis similique voluptatibus?', video: 'video2.mp4'},
            {id: 6, img: 'img/video/13.jpg', title: 'ggg', date: '5 day ago', desc: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ab, numquam, quam? Cupiditate.', video: 'video.mp4'},
            {id: 7, img: 'img/video/6.jpg', title: 'kkk', date: '6 day ago', desc: 'Lorem ipsum dolor sit amet.', video: 'video.mp4'},
            {id: 8, img: 'img/video/5.jpg', title: 'mmm', date: '7 day ago', desc: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Fuga fugiat id provident reiciendis similique voluptatibus?', video: 'video.mp4'},
            {id: 9, img: 'img/video/4.jpg', title: 'nnn', date: '9 day ago', desc: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. At dolor error id molestias odit, voluptatibus. Atque, nam.', video: 'video2.mp4'}
        ];

        pointer = 0;
        var count = data.length;

        var loadedVideos = document.createElement('div');
        loadedVideos.className = 'loadedVideos';
        content.appendChild(loadedVideos);

        for(pointer; pointer < count; pointer++){
            var video = data[pointer];
            this.makeVideo(video,loadedVideos);
        }

    };

    videoMore.prototype._events = function(){
        var self = this;

        live('click','.videos_category_more',function(e){
            self.loadVideos(this);
            e.preventDefault();
        });

    };

    window.videoMore = videoMore;
})(window);

new videoMore();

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


document.querySelector(".menu").onclick = function(){
    openMenu();

    return false;
};

window.onscroll = function(){
    fixedHeader();
};

(function(window){
    showVideo = function(element){
        this.element = element;
        this.data = this.fetchData();
        this.start();
    };

    showVideo.prototype.fetchData = function(){
        var poster = this.element.getAttribute('data-poster');
        var title = this.element.getAttribute('data-title');
        var time = this.element.getAttribute('data-time');
        var desc = this.element.getAttribute('data-desc');
        var video = this.element.getAttribute('data-video');
        var output = {'poster': poster, 'title': title, 'time': time, 'desc': desc, 'video': video};
        return output;
    };

    showVideo.prototype.make = function(){
        var self = this;
        if(document.querySelector('.latest_videos_right .ratio .video')){
            document.querySelector('.latest_videos_right .ratio').removeChild(document.querySelector('.video'));
        }
        setTimeout(function(){
            var video = document.createElement('div');
            video.className = 'video';
            video.innerHTML = '<div class="video-title">'+self.data['title']+'</div><div class="video-content">'+self.data['desc']+'</div><div class="video-time"><i class="icon-clock"></i> '+self.data['time']+'</div>';
            document.querySelector('.latest_videos_right .ratio').appendChild(video);
        },10);
    };

    showVideo.prototype.player = function(){
        var set = videojs("player");
        set.src(this.data['video']);
        document.querySelector('#player').setAttribute('src',this.data['video']);
        set.poster(this.data['poster']);
        document.querySelector('#player').setAttribute('poster',this.data['poster']);
        if( document.querySelector('#player video') ){
            document.querySelector('#player video').setAttribute('poster',this.data['poster']);
        }

    };

    showVideo.prototype.start = function(){
        smoothScrollTo(0,500);
        this.player();
        this.make();
        setTimeout(function(){document.querySelector('.latest_videos_right .ratio').classList.add('showVideo');},50)

    };

    window.showVideo = showVideo;
})(window);

live('click','.vcc_video', function(e){
    new showVideo(this);
    e.preventDefault();
});
live('click','.latest_videos_video', function(e){
    new showVideo(this);
    e.preventDefault();
});