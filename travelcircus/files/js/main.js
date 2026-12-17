function convertToTimeFormat(sec) {

    var h = 0;
    var m = 0;
    sec = Math.floor(sec);

    function minute() {

        if (sec >= 60) {
            sec -= 60;
            m += 1;

            return minute();
        }
        return true;
    }

    function hour() {

        if (m >= 60) {
            m -= 60;
            m += 1;

            return hour();
        }
        return true;
    }

    minute();
    hour();

    if (h == 0)
        h = '';
    else if (h < 10)
        h = '0' + h + ':';

    if (m < 10)
        m = '0' + m + ':';

    if (sec < 10)
        sec = '0' + sec;

    return h + m + sec;
}

var Intro = function () {

    this.data = {

        video_el: document.querySelector('.intro video'),
        barCurrentTimeElement: document.querySelector('.intro .current'),
        bar_endTime: document.querySelector('.intro .all'),
        play_button: document.querySelector('.intro .left .icon'),
        barLineElement: document.querySelector('.intro .bar-pos'),
        videoURL: 'files/videos/bavaria.mp4',
        introElement: document.querySelector('.intro'),
        skipElement: document.querySelector('.intro .skip'),
    };

    this.init();
};

Intro.prototype.end = function () {

    document.body.classList.add('run');
    this.data.video_el.pause();

    setTimeout(function () {


        window.scrollTo(0, 0);
        document.body.classList.remove('init');
        document.body.removeChild(document.querySelector('.intro'))
    }, 1250);
};
Intro.prototype.play = function () {

    var that = this;
    var btn = this.data.play_button;

    if (btn.classList.contains('pause')) {

        btn.classList.add('play');
        btn.classList.remove('pause');

        //Pause
        this.data.video_el.pause();
    }
    else {


        btn.classList.add('pause');
        btn.classList.remove('play');

        //Play
        this.data.video_el.play();
    }
};

Intro.prototype.updateTimer = function () {

    var all = this.data.video_el.duration;
    var current = this.data.video_el.currentTime;

    // Percentage
    var percentage = Math.floor((100 / all) * current);
    this.data.barLineElement.style.width = percentage + '%';

    // Timer
    this.data.barCurrentTimeElement.innerHTML = convertToTimeFormat(current);


    if (this.data.video_el.ended) {

        this.end();
    }
};
Intro.prototype.init = function () {

    // Events
    var __ = this;

    this.data.video_el.addEventListener('loadedmetadata', function () {

        __.data.bar_endTime.innerHTML = convertToTimeFormat(__.data.video_el.duration);
    });

    this.data.video_el.addEventListener('timeupdate', function () {

        __.updateTimer();
    });


    this.data.play_button.addEventListener('click', function () {

        __.play();
    });

    this.data.skipElement.addEventListener('click', function () {

        __.end();
    });

};


new Intro();