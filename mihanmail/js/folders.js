document.querySelector('.f_input').addEventListener('keydown',function(e){

	if(e.keyCode == 13){
		
		var inp_value = cleanAvalue(this.value);
		
		if( inp_value == '' ){
			return false;
		}
		var li = document.createElement('li');
		li.innerHTML = '<div class="name">'+inp_value+'</div><div class="star">0</div><div class="count">0</div><div class="space">0</div>';
		document.querySelector('.f_folders').appendChild(li);
		
		this.value = '';
	}
	
});

// delete folder
document.querySelectorAll('.left .f_folders .f_deleteFolder').forEach(function(element) {
	
	element.onclick = function(){
		
		// send
		
		// delete element
		parent = element.parentNode.parentNode;
		parent.parentNode.removeChild(parent);
		
		showNotification('پوشه‌ی مورد نظر حذف شد.','icon-cross', '#FFAEAE','#F12323');
		return false;
	}
	
});

// setting

function closeAllSettingsFolder(){
	document.querySelectorAll('.f_row').forEach(function(el){
		el.parentNode.removeChild(el);
	});
}
document.querySelectorAll('.left .f_folders .f_settingFolder').forEach(function(element){
	
	element.onclick = function(){
	
		closeAllSettingsFolder();
		
		var parent = element.parentNode.parentNode;
		var li = document.createElement('li');
		li.className = 'f_row';
		
		var title = '<div class="f_title"><span>فیلترگذاری:</span><span class="btn"><a href="#" class="f_save">ذخیره</a><a href="#" class="f_cancel">انصراف</a></span></div>';
		var sel1 = '<select><option value="1">موضوع</option><option value="2" selected="selected">فرستنده</option><option value="3">گیرنده</option><option value="4">Cc</option><option value="6">خواندن</option><option value="7">پاسخ داده شده</option><option value="8">ارجاع داده شده</option><option value="9">اولویت</option><option value="10">پیوست</option><option value="11">علامت گذاری شده</option><option value="12">پوشه</option><option value="14">رنگ</option></select>';
		var sel2 = '<select><option value="1" selected="selected">برابر است با</option><option value="2">برابر نیست با</option><option value="3">شامل</option><option value="4">شامل نباشد</option><option value="5">شروع با</option><option value="6">پایان با</option></select>';				
		var content = '<div class="f_content"><span>'+sel1+'</span><span>'+sel2+'</span><span><input type="text" name="inp"></span></div>';

		li.innerHTML = title+content;
		
		parent.after(li);
		return false;
	}
	
});


live('.f_row .f_save','click',function(e){
	e.preventDefault();
	
	var inp = this.parentNode.parentNode.parentNode.querySelector('[name=inp]');
	
	if( inp.value == ''){
	
		return false;
	}
	
	var inpValue = cleanAvalue(inp.value);
	
	// send
	
	closeAllSettingsFolder();
	showNotification('تنظیمات مورد نظر به پوشه افزوده شد.','icon-check', '#83DA62','green');
	
});

live('.f_row .f_cancel','click',function(e){

	closeAllSettingsFolder();
	e.preventDefault();
});

function editFolderName(el){
		parent = el.parentNode.parentNode;
		// Get text
		var span = parent.querySelector('.name span');
		var getTXT = span.textContent;
		
		// Hide text for show input
		span.style.display = 'none';
		
		// Create Input
		var input = document.createElement('input');
		input.type = 'text';
		input.className = 'editFolderName';
		input.value = getTXT;
		parent.querySelector('.name').appendChild(input);
		parent.querySelector('.name input').focus();
		
		// Hide edit button
		parent.querySelector('.f_editFolder').style.display = 'none';
}
document.querySelectorAll('.left .f_folders .f_editFolder').forEach(function(element){
	
	element.onclick = function(){
		editFolderName(element);
		return false;
	}
});

function changeFolderName(e){
	
	// get elements
	var input = e.target;
	var parent = input.parentNode.parentNode;
	var nameCol = input.parentNode;
	var span = parent.querySelector('.name span');
	var notEditedText = span.textContent;

	if( !input ){
		e.preventDefault();
		return false;
	}
	// Get Value
	var getValue = e.target.value;
		
	// Set text
	span.textContent = cleanAvalue(getValue);
	span.style.display = 'block';
	
	// Remove input	
	nameCol.removeChild(input);
	
	// Show loading
	parent.querySelector('.f_editFolder').style.display = '';
	
	// Send
	
	// Remove loading
	
	// if send was ok
	
	
	// if  send wasn't good
	// span.textContent = cleanAvalue(notEditedText); 
	
}

var error = 0;

live('.f_folders .editFolderName','keydown',function(e){
	if(e.keyCode == 13){
		error = 1;
		changeFolderName(e);
	}
},true);

live('.f_folders .editFolderName','blur',function(e){
	
	if( error == 1){
		error = 0;
		return false
	}
	else{
	
		changeFolderName(e);
	}
},true);
