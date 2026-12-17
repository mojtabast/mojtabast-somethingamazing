;(function(window){
    'use strict';

    var Tabs = function(el,data,callback){
        el = document.querySelectorAll(el);
        this.el = el[0];
        this.data = data;
        this.targetData = [];
        this.callback = callback;

        this._initEvents();
    };

    Tabs.prototype._initEvents = function(){
        var that = this;

        [].slice.call(this.el.querySelectorAll('a')).forEach(function(e){

            mojtabast.live( 'click', e, function(ev){
                var url = this.getAttribute('data-source');
                that.loadContent(url);
                that.output(that.callback);
                that.changeSelectedTab(this);
                ev.preventDefault();
            }, false, 'node');
        });

    };
    Tabs.prototype.changeSelectedTab = function(a_node){

        this.el.querySelector('a.selected').classList.remove('selected');
        a_node.classList.add('selected');
    };
    Tabs.prototype.loadContent = function(url){
        // this will replace with an ajax request for get data
        // we use default data for city


        this.targetData = this.data[url];
    };
    Tabs.prototype.output = function(callback){
        if( typeof this.callback === 'function' ){

            callback(this.targetData);
        }
    };

    window.Tabs = Tabs;
})(window);

var photos_data = [
    [
        { img: 'images/d34-6.jpg', title: 'عنوان اینجاست', cat: 'آگهی‌نامه', dim: '34'},
        { img: 'images/d44-1.jpg', title: 'بانک اطلاعات ساختمان', cat: 'تیزر', dim: '44'},
        { img: 'images/d34-2.jpg', title: 'پیک برتر', cat: 'روزنامه', dim: '34'},
        { img: 'images/d44-2.jpg', title: ' قاصدک شهر', cat: 'برنامه‌ی تلویزیونی', dim: '44'},
        { img: 'images/d34-3.jpg', title: 'مترونوم', cat: 'آگهی‌نامه', dim: '34'},
        { img: 'images/d34-4.jpg', title: 'کالانمای برتر', cat: 'مجله', dim: '34'},
        { img: 'images/d44-3.jpg', title: 'موفقیت', cat: 'تیزر', dim: '44'},
        { img: 'images/d44-4.jpg', title: 'زندگی سبز', cat: 'برنامه‌ی تلویزیونی', dim: '44'},
        { img: 'images/d34-5.jpg', title: 'این یک نوشته‌ی طولانی است', cat: 'وب‌سایت', dim: '34'},
        { img: 'images/d44-5.jpg', title: 'بروز', cat: 'تیزر', dim: '44'},
        { img: 'images/d34-1.jpg', title: 'نی نی بان', cat: 'آگهی‌نامه', dim: '34'},
        { img: 'images/d44-6.jpg', title: 'چاشنیک', cat: 'آگهی‌نامه', dim: '44'}
    ],
    [
        { img: 'images/d44-2.jpg', title: ' قاصدک شهر', cat: 'برنامه‌ی تلویزیونی', dim: '44'},
        { img: 'images/d34-4.jpg', title: 'کالانمای برتر', cat: 'مجله', dim: '34'},
        { img: 'images/d44-1.jpg', title: 'بانک اطلاعات ساختمان', cat: 'تیزر', dim: '44'},
        { img: 'images/d44-3.jpg', title: 'موفقیت', cat: 'تیزر', dim: '44'},
        { img: 'images/d44-4.jpg', title: 'زندگی سبز', cat: 'برنامه‌ی تلویزیونی', dim: '44'},
        { img: 'images/d34-3.jpg', title: 'مترونوم', cat: 'آگهی‌نامه', dim: '34'},
        { img: 'images/d34-1.jpg', title: 'نی نی بان', cat: 'آگهی‌نامه', dim: '34'},
        { img: 'images/d34-2.jpg', title: 'پیک برتر', cat: 'روزنامه', dim: '34'},
        { img: 'images/d34-5.jpg', title: 'این یک نوشته‌ی طولانی است', cat: 'وب‌سایت', dim: '34'},
        { img: 'images/d44-5.jpg', title: 'بروز', cat: 'تیزر', dim: '44'},
        { img: 'images/d34-6.jpg', title: 'عنوان اینجاست', cat: 'آگهی‌نامه', dim: '34'},
        { img: 'images/d44-6.jpg', title: 'چاشنیک', cat: 'آگهی‌نامه', dim: '44'}
    ],
    [
        { img: 'images/d34-2.jpg', title: 'پیک برتر', cat: 'روزنامه', dim: '34'},
        { img: 'images/d44-2.jpg', title: ' قاصدک شهر', cat: 'برنامه‌ی تلویزیونی', dim: '44'},
        { img: 'images/d34-4.jpg', title: 'کالانمای برتر', cat: 'مجله', dim: '34'},
        { img: 'images/d44-1.jpg', title: 'بانک اطلاعات ساختمان', cat: 'تیزر', dim: '44'},
        { img: 'images/d34-6.jpg', title: 'عنوان اینجاست', cat: 'آگهی‌نامه', dim: '34'},
        { img: 'images/d44-4.jpg', title: 'زندگی سبز', cat: 'برنامه‌ی تلویزیونی', dim: '44'},
        { img: 'images/d34-3.jpg', title: 'مترونوم', cat: 'آگهی‌نامه', dim: '34'},
        { img: 'images/d34-1.jpg', title: 'نی نی بان', cat: 'آگهی‌نامه', dim: '34'},
        { img: 'images/d34-5.jpg', title: 'این یک نوشته‌ی طولانی است', cat: 'وب‌سایت', dim: '34'},
        { img: 'images/d44-5.jpg', title: 'بروز', cat: 'تیزر', dim: '44'},
        { img: 'images/d44-6.jpg', title: 'چاشنیک', cat: 'آگهی‌نامه', dim: '44'},
        { img: 'images/d44-3.jpg', title: 'موفقیت', cat: 'تیزر', dim: '44'}
    ],
    [
        { img: 'images/d44-2.jpg', title: ' قاصدک شهر', cat: 'برنامه‌ی تلویزیونی', dim: '44'},
        { img: 'images/d34-4.jpg', title: 'کالانمای برتر', cat: 'مجله', dim: '34'},
        { img: 'images/d44-1.jpg', title: 'بانک اطلاعات ساختمان', cat: 'تیزر', dim: '44'},
        { img: 'images/d34-6.jpg', title: 'عنوان اینجاست', cat: 'آگهی‌نامه', dim: '34'},
        { img: 'images/d44-4.jpg', title: 'زندگی سبز', cat: 'برنامه‌ی تلویزیونی', dim: '44'},
        { img: 'images/d34-2.jpg', title: 'پیک برتر', cat: 'روزنامه', dim: '34'},
        { img: 'images/d34-1.jpg', title: 'نی نی بان', cat: 'آگهی‌نامه', dim: '34'},
        { img: 'images/d34-5.jpg', title: 'این یک نوشته‌ی طولانی است', cat: 'وب‌سایت', dim: '34'},
        { img: 'images/d34-3.jpg', title: 'مترونوم', cat: 'آگهی‌نامه', dim: '34'},
        { img: 'images/d44-6.jpg', title: 'چاشنیک', cat: 'آگهی‌نامه', dim: '44'},
        { img: 'images/d44-3.jpg', title: 'موفقیت', cat: 'تیزر', dim: '44'},
        { img: 'images/d44-5.jpg', title: 'بروز', cat: 'تیزر', dim: '44'}
    ],
    [
        { img: 'images/d44-1.jpg', title: 'بانک اطلاعات ساختمان', cat: 'تیزر', dim: '44'},
        { img: 'images/d34-4.jpg', title: 'کالانمای برتر', cat: 'مجله', dim: '34'},
        { img: 'images/d44-6.jpg', title: 'چاشنیک', cat: 'آگهی‌نامه', dim: '44'},
        { img: 'images/d44-2.jpg', title: ' قاصدک شهر', cat: 'برنامه‌ی تلویزیونی', dim: '44'},
        { img: 'images/d34-6.jpg', title: 'عنوان اینجاست', cat: 'آگهی‌نامه', dim: '34'},
        { img: 'images/d34-2.jpg', title: 'پیک برتر', cat: 'روزنامه', dim: '34'},
        { img: 'images/d44-4.jpg', title: 'زندگی سبز', cat: 'برنامه‌ی تلویزیونی', dim: '44'},
        { img: 'images/d34-5.jpg', title: 'این یک نوشته‌ی طولانی است', cat: 'وب‌سایت', dim: '34'},
        { img: 'images/d34-1.jpg', title: 'نی نی بان', cat: 'آگهی‌نامه', dim: '34'},
        { img: 'images/d34-3.jpg', title: 'مترونوم', cat: 'آگهی‌نامه', dim: '34'},
        { img: 'images/d44-5.jpg', title: 'بروز', cat: 'تیزر', dim: '44'},
        { img: 'images/d44-3.jpg', title: 'موفقیت', cat: 'تیزر', dim: '44'}
    ],
    [
        { img: 'images/d44-5.jpg', title: 'بروز', cat: 'تیزر', dim: '44'},
        { img: 'images/d34-5.jpg', title: 'این یک نوشته‌ی طولانی است', cat: 'وب‌سایت', dim: '34'},
        { img: 'images/d44-1.jpg', title: 'بانک اطلاعات ساختمان', cat: 'تیزر', dim: '44'},
        { img: 'images/d34-4.jpg', title: 'کالانمای برتر', cat: 'مجله', dim: '34'},
        { img: 'images/d34-6.jpg', title: 'عنوان اینجاست', cat: 'آگهی‌نامه', dim: '34'},
        { img: 'images/d44-6.jpg', title: 'چاشنیک', cat: 'آگهی‌نامه', dim: '44'},
        { img: 'images/d34-2.jpg', title: 'پیک برتر', cat: 'روزنامه', dim: '34'},
        { img: 'images/d44-4.jpg', title: 'زندگی سبز', cat: 'برنامه‌ی تلویزیونی', dim: '44'},
        { img: 'images/d34-1.jpg', title: 'نی نی بان', cat: 'آگهی‌نامه', dim: '34'},
        { img: 'images/d34-3.jpg', title: 'مترونوم', cat: 'آگهی‌نامه', dim: '34'},
        { img: 'images/d44-2.jpg', title: ' قاصدک شهر', cat: 'برنامه‌ی تلویزیونی', dim: '44'},
        { img: 'images/d44-3.jpg', title: 'موفقیت', cat: 'تیزر', dim: '44'}
    ],
    [
        { img: 'images/d34-6.jpg', title: 'عنوان اینجاست', cat: 'آگهی‌نامه', dim: '34'},
        { img: 'images/d44-5.jpg', title: 'بروز', cat: 'تیزر', dim: '44'},
        { img: 'images/d34-5.jpg', title: 'این یک نوشته‌ی طولانی است', cat: 'وب‌سایت', dim: '34'},
        { img: 'images/d34-2.jpg', title: 'پیک برتر', cat: 'روزنامه', dim: '34'},
        { img: 'images/d44-1.jpg', title: 'بانک اطلاعات ساختمان', cat: 'تیزر', dim: '44'},
        { img: 'images/d44-4.jpg', title: 'زندگی سبز', cat: 'برنامه‌ی تلویزیونی', dim: '44'},
        { img: 'images/d34-1.jpg', title: 'نی نی بان', cat: 'آگهی‌نامه', dim: '34'},
        { img: 'images/d34-4.jpg', title: 'کالانمای برتر', cat: 'مجله', dim: '34'},
        { img: 'images/d34-3.jpg', title: 'مترونوم', cat: 'آگهی‌نامه', dim: '34'},
        { img: 'images/d44-6.jpg', title: 'چاشنیک', cat: 'آگهی‌نامه', dim: '44'},
        { img: 'images/d44-3.jpg', title: 'موفقیت', cat: 'تیزر', dim: '44'},
        { img: 'images/d44-2.jpg', title: ' قاصدک شهر', cat: 'برنامه‌ی تلویزیونی', dim: '44'}
    ],
    [
        { img: 'images/d44-2.jpg', title: ' قاصدک شهر', cat: 'برنامه‌ی تلویزیونی', dim: '44'},
        { img: 'images/d34-4.jpg', title: 'کالانمای برتر', cat: 'مجله', dim: '34'},
        { img: 'images/d44-1.jpg', title: 'بانک اطلاعات ساختمان', cat: 'تیزر', dim: '44'},
        { img: 'images/d44-3.jpg', title: 'موفقیت', cat: 'تیزر', dim: '44'},
        { img: 'images/d44-4.jpg', title: 'زندگی سبز', cat: 'برنامه‌ی تلویزیونی', dim: '44'},
        { img: 'images/d34-3.jpg', title: 'مترونوم', cat: 'آگهی‌نامه', dim: '34'},
        { img: 'images/d34-1.jpg', title: 'نی نی بان', cat: 'آگهی‌نامه', dim: '34'},
        { img: 'images/d34-2.jpg', title: 'پیک برتر', cat: 'روزنامه', dim: '34'},
        { img: 'images/d34-5.jpg', title: 'این یک نوشته‌ی طولانی است', cat: 'وب‌سایت', dim: '34'},
        { img: 'images/d44-5.jpg', title: 'بروز', cat: 'تیزر', dim: '44'},
        { img: 'images/d34-6.jpg', title: 'عنوان اینجاست', cat: 'آگهی‌نامه', dim: '34'},
        { img: 'images/d44-6.jpg', title: 'چاشنیک', cat: 'آگهی‌نامه', dim: '44'}
    ]
];
new Tabs('.tab-a', photos_data, function(data){

    // scroll
    var search_container = document.querySelector('.search');
    var y = mojtabast.pos(search_container).y;
    var h = mojtabast.h(search_container);
    mojtabast.scrollTo(y+h, 500);

    var photos_container = document.querySelector('.photos-content');
    photos_container.classList.add('photos-old');

    setTimeout(function() {
        photos_container.innerHTML = '';
        for( var i= 0; i< data.length; i++){
            var img_url = data[i]['img'];
            var title = data[i]['title'];
            var cat = data[i]['cat'];
            var dim = data[i]['dim'];

            photos_container.appendChild(satisfy('li.d'+dim+'>a[href="#"]>img[src='+img_url+']+div.p-title[innerHTML="'+title+'"]+div.p-cat[innerHTML="'+cat+'"]')[0]);
            msnry.destroy();
        }

        photos_container.classList.remove('photos-old');
        msnry = new Masonry( photos_container, {
            "percentPosition": true,
            itemSelector: 'li',
            "isOriginLeft": false
        });
    }, 400);


});


var text_data = [
    [
        {"location": ' لورم ایپسورم فلان', "city": 'تهران'},
        {"location": ' به متنی آزمایشی و بی‌معنی در صنعت چاپ، صفحه‌آرایی و طراحی گرافیک گفته می‌شود', "city": 'سمنان'},
        {"location": 'حال و آینده شناخت فراوان جامعه و متخصصان را می طلبد ', "city": 'سمنان'},
        {"location": 'لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ', "city": 'لرستان'},
        {"location": ' در این صورت می توان امید داشت که تمام و دشواری موجود در ارائه راهکارها و شرایط سخت تایپ به پایان رسد وزمان مورد نیاز شامل حروفچین', "city": 'کردستان'},
        {"location": 'تا با نرم افزارها شناخت بیستری را برای طراحان رایانه ای و فرهنگ پیشرو در زبان فارسی ایجاد کرد.', "city": 'سیستان'},
        {"location": 'تابهای زیادی در شصت و سه درصد گذشته، حال و آینده شناخت فراوان جامعه و متخصصان را می طلبد', "city": 'بلوچستان'},
        {"location": 'برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد', "city": 'همدان'},
        {"location": ' چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است ', "city": 'گیلان'},
    ],
    [
        {"location": 'لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ', "city": 'لرستان'},
        {"location": ' در این صورت می توان امید داشت که تمام و دشواری موجود در ارائه راهکارها و شرایط سخت تایپ به پایان رسد وزمان مورد نیاز شامل حروفچین', "city": 'کردستان'},
        {"location": ' به متنی آزمایشی و بی‌معنی در صنعت چاپ، صفحه‌آرایی و طراحی گرافیک گفته می‌شود', "city": 'سمنان'},
        {"location": 'تابهای زیادی در شصت و سه درصد گذشته، حال و آینده شناخت فراوان جامعه و متخصصان را می طلبد', "city": 'بلوچستان'},
        {"location": ' لورم ایپسورم فلان', "city": 'تهران'},
        {"location": 'برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد', "city": 'همدان'},
        {"location": 'حال و آینده شناخت فراوان جامعه و متخصصان را می طلبد ', "city": 'سمنان'},
        {"location": 'تا با نرم افزارها شناخت بیستری را برای طراحان رایانه ای و فرهنگ پیشرو در زبان فارسی ایجاد کرد.', "city": 'سیستان'},
        {"location": ' چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است ', "city": 'گیلان'},
    ],
    [
        {"location": 'حال و آینده شناخت فراوان جامعه و متخصصان را می طلبد ', "city": 'سمنان'},
        {"location": ' به متنی آزمایشی و بی‌معنی در صنعت چاپ، صفحه‌آرایی و طراحی گرافیک گفته می‌شود', "city": 'سمنان'},
        {"location": ' در این صورت می توان امید داشت که تمام و دشواری موجود در ارائه راهکارها و شرایط سخت تایپ به پایان رسد وزمان مورد نیاز شامل حروفچین', "city": 'کردستان'},
        {"location": 'لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ', "city": 'لرستان'},
        {"location": ' لورم ایپسورم فلان', "city": 'تهران'},
        {"location": 'تابهای زیادی در شصت و سه درصد گذشته، حال و آینده شناخت فراوان جامعه و متخصصان را می طلبد', "city": 'بلوچستان'},
        {"location": ' چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است ', "city": 'گیلان'},
        {"location": 'برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد', "city": 'همدان'},
        {"location": 'تا با نرم افزارها شناخت بیستری را برای طراحان رایانه ای و فرهنگ پیشرو در زبان فارسی ایجاد کرد.', "city": 'سیستان'},
    ],
    [
        {"location": 'لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ', "city": 'لرستان'},
        {"location": ' به متنی آزمایشی و بی‌معنی در صنعت چاپ، صفحه‌آرایی و طراحی گرافیک گفته می‌شود', "city": 'سمنان'},
        {"location": ' در این صورت می توان امید داشت که تمام و دشواری موجود در ارائه راهکارها و شرایط سخت تایپ به پایان رسد وزمان مورد نیاز شامل حروفچین', "city": 'کردستان'},
        {"location": 'برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد', "city": 'همدان'},
        {"location": 'تابهای زیادی در شصت و سه درصد گذشته، حال و آینده شناخت فراوان جامعه و متخصصان را می طلبد', "city": 'بلوچستان'},
        {"location": 'حال و آینده شناخت فراوان جامعه و متخصصان را می طلبد ', "city": 'سمنان'},
        {"location": ' چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است ', "city": 'گیلان'},
        {"location": 'تا با نرم افزارها شناخت بیستری را برای طراحان رایانه ای و فرهنگ پیشرو در زبان فارسی ایجاد کرد.', "city": 'سیستان'},
        {"location": ' لورم ایپسورم فلان', "city": 'تهران'},
    ]
];
new Tabs('.tab-b', text_data, function(data){
    // scroll
    var flow_container = document.querySelector('.flow');
    var y = mojtabast.pos(flow_container).y;
    var h = mojtabast.h(flow_container);
    mojtabast.scrollTo(y+h, 500);

    var text_container = document.querySelector('.text-content');
    text_container.classList.add('text-old');

    setTimeout(function() {
        var tbl = document.querySelector('.text-content .table');
        var tbl_row = document.querySelectorAll('.text-content .table-row');
        console.log(data);
        [].slice.call(tbl_row).forEach(function(el){
            tbl.removeChild(el);
        });

        for( var i= 0; i< data.length; i++){
            var city = data[i]['city'];
            var location = data[i]['location'];

            tbl.appendChild(satisfy('a.table-row[href="#"]>div.table-location[innerHTML="'+city+'"]+div[innerHTML="'+location+'"]+div')[0]);
        }

        text_container.classList.remove('text-old');
    }, 400);

    console.log('a');
});
