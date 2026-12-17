document.querySelector('.addToContacts').onclick = function(){
	var c_name = document.querySelector('.contact-name').textContent;
	var c_mail = document.querySelector('.contact-mail').textContent;
	var txt = c_name+' به مخاطبان شما اضافه شد';
	var icon = 'icon-check';
	var bgColor = '#61D879';
	var iconColor = '#fff';
	
	showNotification(txt,icon,bgColor,iconColor);
	return false;
}

multipleValueInput('.to');

document.querySelectorAll('.star').forEach(function(element) {
  element.onclick = function() {
	star(element);
	return false;				
  };
});


document.querySelectorAll('.color .txt').forEach(function(e){
	e.onclick = function(){
		openColors(e);
		return false;
	}
});

document.querySelectorAll('.color .colors div').forEach(function(e){
	e.onclick = function(){
		chooseColor(e);
		return false;
	}
});

live('.overlayColors','click',function(){
	closeColors();
});