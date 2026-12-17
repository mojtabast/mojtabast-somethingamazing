
// Navigation
function check_subcat(){
    var header = document.querySelector('.header');

    if( header.classList.contains('subcat') ){

        return true;
    }

    return false;
}

mojtabast.live('click','.cat>li>a', function(e){

    var li = this.parentNode;
    var cat_child = document.querySelectorAll('.cat>li');

    if( check_subcat() ){

        [].slice.call(cat_child).forEach(function(el){

            el.classList.remove('show-subcat');
        });

        li.classList.add('show-subcat');
    }
    else{

        document.querySelector('.header').classList.add('subcat');

        setTimeout(function(){

            li.classList.add('show-subcat');
        }, 500);
    }

    e.preventDefault();
});

window.onscroll = function(){

    if(check_subcat()){

        document.querySelector('.header').classList.remove('subcat');

        var cat_child = document.querySelectorAll('.cat>li');
        [].slice.call(cat_child).forEach(function(el){

            el.classList.remove('show-subcat');
        });
    }
};

// Register
mojtabast.live('click','.register', function(e){

    if( !this.classList.contains('register-open')){

        this.classList.add('register-open');
        var that = this;
        setTimeout(function(){

            that.querySelector('.register-btn a').classList.add('register-enable');
        }, 100);

    }

    e.preventDefault();
});

mojtabast.live('click','.register-enable', function(e){
    var parent = this.parentNode.parentNode.parentNode;
    var success_msg = 'تبریک! نام نویسی شما انجام شد. لطفا ایمیل خود را چک کنید.';
    var existence_msg = 'متاسفیم! این ایمیل قبلا استفاده شده است.';

    if( parent.classList.contains('register-open')){
        // clicked on register when field loaded for user

        var email_inp = parent.querySelector('[name=email]');
        var email = email_inp.value;

        var password_inp = parent.querySelector('[name=password]');
        var password = password_inp.value;

        if( !mojtabast.validate.email(email) ){

            email_inp.classList.remove('wrong');
            setTimeout(function(){
                email_inp.classList.add('wrong');
            }, 40);
        }
        else if( !mojtabast.validate.password(password) ) {

            email_inp.classList.remove('wrong'); // remove wrong class if in previous step user was entered an incorrect email
            password_inp.classList.remove('wrong');
            setTimeout(function(){
                password_inp.classList.add('wrong');
            }, 40);
        }
        else{

            email_inp.classList.remove('wrong');
            password_inp.classList.remove('wrong');

            parent.classList.add('register-loading');

            // Send data

            // This is a city mode
            if( email == 'mojtabastt@gmail.com'){

                setTimeout(function(){

                    parent.classList.remove('register-loading');
                    parent.classList.add('register-success');
                },2500);

                setTimeout(function(){

                    parent.classList.remove('register-success');
                    parent.querySelector('.register-message').textContent = success_msg;
                    parent.classList.add('register-show-message');
                    parent.classList.add('register-show-success-message');
                },4500);
            }
            else{
                setTimeout(function(){

                    parent.classList.remove('register-loading');
                    parent.classList.add('register-failed');
                },2500);

                setTimeout(function(){

                    parent.classList.remove('register-failed');
                    parent.querySelector('.register-message').textContent = existence_msg;
                    parent.classList.add('register-show-message');
                    parent.classList.add('register-show-failed-message');
                },4500);

                setTimeout(function(){

                    parent.classList.remove('register-show-message');
                    parent.classList.remove('register-show-failed-message');
                },8500);
            }

        }


    }

    e.preventDefault();
});