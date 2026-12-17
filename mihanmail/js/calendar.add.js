document.querySelector('#wholeDay').onclick = function(){
	if(this.checked){
		document.querySelector('.cala_duration').style.display = 'none';
		document.querySelector('.cala_repeating').style.display = 'none';
	}
	else{
		document.querySelector('.cala_duration').style.display = '';
		document.querySelector('.cala_repeating').style.display = '';
	}
}
document.querySelector('#repeating').onclick = function(){
	
	if(this.checked){
		document.querySelector('.cala_repeating').style.display = 'block';
	}
	else{
		document.querySelector('.cala_repeating').style.display = '';
	}
}
document.querySelector('#customRepeat').onclick = function(){
	
	if(this.checked){
		document.querySelector('.cala_customRepeat').style.display = 'block';
	}
	else{
		document.querySelector('.cala_customRepeat').style.display = '';
	}
}
document.querySelector('#custom').onclick = function(){
	
	if(this.checked){
		document.querySelector('.cala_repeating_custom').style.display = 'block';
	}
	else{
		document.querySelector('.cala_repeating_custom').style.display = '';
	}
}
function close_calaCustom(){
	document.querySelector('.cala_repeating_custom').style.display = '';
}
document.querySelector('#everyMonth').onclick = close_calaCustom;
document.querySelector('#everyWeek').onclick = close_calaCustom;
document.querySelector('#everyDay').onclick = close_calaCustom;