document.querySelector('.ca_moreBTN').onclick = function(){
	if( hasClass(this,'ca_moreBTN_active') ){
		document.querySelector('.ca_more').style.display = 'none';
		this.querySelector('span').textContent = 'بیشتر';
		this.classList.remove('ca_moreBTN_active');
	}
	else{
		document.querySelector('.ca_more').style.display = 'block';
		this.querySelector('span').textContent = 'کمتر';		
		this.classList.add('ca_moreBTN_active');
	}
	return false;
}