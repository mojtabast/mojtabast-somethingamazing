
var setEventsSize = function(){
    var title_size = document.querySelector('.events_title').scrollHeight;
    var events_size = document.querySelector('.events_ratio_content ').offsetHeight;
    document.querySelector('.events_content').style.height = events_size-title_size+'px';
};

(function(window){

    events = function(element){
        this.el = element;
        this._events();
    };
    events.prototype.create = function(direction,content){

        var ev_data = document.createElement('div');
        ev_data.className = 'events_data';
        ev_data.innerHTML = '<div class="events_data_content">'+content+'</div><div class="events_data_btns"><i class="icon-arrow-left"></i></div>';
        document.querySelector('.events_content').appendChild(ev_data);

        if( direction == 'top'){
            var direction_class = 'ev_top';
            document.querySelector('.events_data').style.top = '100%';
        }
        else{
            var direction_class = 'ev_bottom';
            document.querySelector('.events_data').style.top = '-100%';
        }
        setTimeout(function(){
            document.querySelector('.events_content').classList.add(direction_class);
        },50);
    };
    events.prototype.start = function(el){
        if(document.querySelector('.events_data')){
            document.querySelector('.events_content').removeChild(document.querySelector('.events_data'));
        }
        var con = el.getAttribute('data-content');

        if( el.classList.contains('event_expired') ){
            this.create('bottom',con);
        }
        else{
            this.create('top',con);
        }
    };
    events.prototype.back = function(){
        document.querySelector('.events_content').setAttribute('class','events_content');

    };
    events.prototype._events = function(){
        var self = this;
        live('click','.events_content a',function(e){
            self.start(this);
            e.preventDefault();
        });
        live('click','.events_data_btns',function(e){
            self.back();
            e.preventDefault();
        });
    };

})(window);

setEventsSize();
window.onresize = setEventsSize;
new events();
live('click','.events_content a',function(){
    new events(this);
});

document.querySelector(".menu").onclick = function(){
    openMenu();
    return false;
};

window.onscroll = function(){
    fixedHeader();
};

(function(window){

    news = function(el){
        this.el = el;
        this.init();
        this._events();
    };

    news.prototype.createPost = function(img,title,content){

        var scrollDiv = document.createElement("div");
        scrollDiv.className = "scrollbar-measure";
        document.body.appendChild(scrollDiv);
        var scrollbarWidth = scrollDiv.offsetWidth - scrollDiv.clientWidth;
        document.body.removeChild(scrollDiv);
        var mgl = scrollbarWidth/2;

        var more = document.createElement('div');
        more.className = 'news_more';
        more.innerHTML = '<div class="news_more_more"> <div class="news_more_header" style="margin-left: -'+mgl+'px "><a href="#" class="news_more_back"><i class="icon-arrow-left"></i> Back</a></div> <div class="news_more_thumbnail"><img src="'+img+'"></div><div class="news_more_title">'+title+'</div> <div class="news_more_time"><i class="icon-clock"></i> About 1 Month Ago</div>  <div class="news_more_content">'+content+'</div></div>';
        document.querySelector('.news_square').appendChild(more);

        // Start Animations on Content

        setTimeout(function(){
            document.querySelector('.news_more').classList.add('news_more_start');
            enable_scroll();
        },25);

    };

    news.prototype.init = function(){
        var self = this;
        var content = 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Beatae in magnam magni perferendis sed tenetur voluptates! Ab cupiditate deleniti earum eveniet ex, illum possimus repellat soluta, tenetur totam veniam voluptas.</span><span>Alias consequatur, culpa eligendi expedita laborum libero, magni molestias nostrum odio pariatur placeat quas tempora ullam, ut veniam. Aliquid earum eius incidunt inventore laboriosam numquam qui quos recusandae reiciendis repudiandae.</span><span>Aperiam assumenda consectetur, debitis deleniti dignissimos distinctio eaque esse facilis fuga fugiat hic illo itaque minima nam neque nisi non nostrum odio pariatur perspiciatis quas qui quod sapiente ut voluptatibus?</span><span>Cum deleniti ea error, est facilis iure laboriosam modi nobis odit officiis porro reprehenderit, saepe sed tenetur ullam ut veritatis voluptates. Architecto eum labore placeat reiciendis sunt temporibus. Aliquid, ex.</span><span>Architecto cupiditate delectus deserunt dolores doloribus eligendi enim eos ex itaque mollitia nisi recusandae tenetur, voluptatem. Aut consequatur dolores iure officiis, quam quisquam unde? Deleniti dolorem error eum minus voluptas!</span><span>A amet beatae commodi culpa doloremque nobis, possimus quia quod sequi. Accusamus aspernatur delectus, dolorem fugit illo incidunt, maxime nisi reprehenderit sunt velit veniam voluptatibus! Dolore error inventore quos velit!</span><span>Animi, consequatur dolore dolores eaque et eveniet impedit ipsam laborum nemo non perspiciatis porro quae, quisquam quo repudiandae, sunt voluptas? Accusantium beatae enim error fuga fugit hic libero quas quo?</span><span>Id, itaque, quaerat. Assumenda autem consequatur doloribus enim eveniet, laborum odio odit quaerat voluptates? Adipisci aperiam assumenda beatae est, excepturi fugiat magnam pariatur praesentium, quaerat ratione suscipit veniam voluptas voluptatum!</span><span>Animi aut consequuntur itaque iure reprehenderit. Architecto blanditiis, cumque illum natus nesciunt quibusdam quod repellendus vel. Accusantium dicta dolor doloremque doloribus, nulla obcaecati officia, perferendis placeat quod vel velit voluptate?</span><span>At, doloremque, repudiandae? Consequatur consequuntur dolorum id iusto laborum natus placeat sit. Aliquid aspernatur, assumenda debitis eaque eum, hic ipsa ipsam itaque praesentium quaerat quod reprehenderit similique voluptas voluptate voluptatibus!</span><span>Animi aut, consectetur cumque ea eveniet laudantium magni natus neque, nesciunt, pariatur perferendis provident quas repellat! Ad ea id inventore nostrum quasi quisquam repellat repudiandae sunt unde velit, vitae voluptate.</span><span>Asperiores assumenda, beatae corporis cumque dolorem doloremque ea, illum obcaecati officiis pariatur placeat quidem voluptates voluptatibus? Laudantium molestias repudiandae sequi suscipit vitae? At ipsum, laborum nostrum quibusdam quo repellendus soluta.</span><span>Animi architecto atque blanditiis eum ex exercitationem fuga inventore iusto laudantium molestiae nam, nostrum nulla numquam obcaecati odit officiis pariatur perspiciatis praesentium quae quasi quidem quis quod, sunt tempore totam.</span><span>Ad eum eveniet explicabo, fuga libero mollitia quam ullam. Beatae excepturi exercitationem hic illo in, ipsam ipsum laudantium minima molestiae neque numquam quis quos similique tenetur vero voluptatem voluptates, voluptatibus?</span><span>Accusantium aperiam aut perspiciatis velit veniam? Accusamus consequatur dolorem eligendi expedita odio odit vel. Asperiores consequuntur doloremque ea, ex ipsa minima nam odit optio perspiciatis provident quae quisquam rem sapiente.</span><span>A assumenda at culpa doloremque est excepturi illo, laudantium molestiae nostrum provident quae, ratione suscipit tenetur unde vero voluptates voluptatibus. Culpa dolorem ipsam iure laborum maxime quod repudiandae vitae. Ipsam.</span><span>Asperiores atque doloribus ipsum laborum maxime officiis omnis provident sunt velit. Asperiores blanditiis consequuntur facilis impedit tenetur. Corporis enim neque officia quaerat quam quasi, sunt suscipit? Ipsam iusto quam tenetur?</span><span>Adipisci animi beatae corporis culpa eaque id maiores maxime nemo. Ab corporis cupiditate, eius eum illo tenetur. Accusamus beatae dolorum earum eius enim eveniet molestiae nesciunt recusandae sapiente voluptas, voluptatum.</span><span>A assumenda dicta et hic illum labore laudantium magni maiores natus perferendis perspiciatis, placeat praesentium quo sunt tempore temporibus voluptas. Assumenda beatae cupiditate debitis enim exercitationem optio, quae quibusdam sunt?</span><span>Adipisci aliquam beatae deleniti facilis illo magni repellendus sapiente, velit! Cumque debitis distinctio ducimus expedita fuga, ipsa laudantium magni maxime minima neque officiis perferendis quisquam quo sequi, sit suscipit voluptatum!';
        disable_scroll();
        if( document.querySelector('.news_square') ) {
            document.querySelector('.news_square').parentNode.removeChild(document.querySelector('.news_square')); // destruct old opened news
        }

        var pos = this.el.getBoundingClientRect();
        var Y = pos.top;
        var X = pos.left;

        var width = this.el.offsetWidth;
        var height = this.el.offsetHeight;

        var square = document.createElement('div');
        square.className = 'news_square';
        square.style.width = width+'px';
        square.style.height = height+'px';
        square.style.top = Y+'px';
        square.style.left = X+'px';
        this.el.appendChild(square);

        setTimeout(function(){
            self.el.classList.add('news_selected');
        },25);

        setTimeout(function(){
            self.el.classList.add('news_run');
        },1300);


        setTimeout(function(){
            document.querySelector('body').classList.add('no-scroll');
            self.createPost('img/gallery/1/9.jpg','this is a title',content);

        },2000);
    };

    news.prototype.close = function(){
        document.querySelector('.news_more').classList.remove('news_more_start');
        setTimeout(function(){
            document.querySelector('.news_square').parentNode.classList.remove('news_run');
            if(document.querySelector('.news_more_content')){
                document.querySelector('.news_more_content').parentNode.removeChild(document.querySelector('.news_more_content')); // remove content for remove scrollbar
            }
            document.querySelector('body').classList.remove('no-scroll');
        },1000);
        setTimeout(function(){
            document.querySelector('.news_square').parentNode.classList.remove('news_selected');
        },1500);

        setTimeout(function(){
            if(document.querySelector('.news_square')) {
                document.querySelector('.news_square').parentNode.removeChild(document.querySelector('.news_square')); // destruct old opened news
            }

        },2000);

    };

    news.prototype._events = function(){
        var self = this;
        live('click','.news_more_back',function(e){
            self.close();
            e.preventDefault();
        });

    };

})(window);

live('click','.news_title',function(e){
    var el = this.parentNode.parentNode.parentNode;
    new news(el);
    e.preventDefault();
});