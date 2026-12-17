function editCalendarGroup(e){
	
	// Get text
	var span = e.querySelector('.c_title');
	var getTXT = span.textContent;
	
	// Hide text for show input
	span.style.display = 'none';
	
	// Create Input
	var input = document.createElement('input');
	input.type = 'text';
	input.className = 'editField';
	input.value = getTXT;
	e.appendChild(input);
	e.querySelector('input').focus();
	
	// Hide edit button
	e.querySelector('div.edit').style.display = 'none';
	
	
}

function changeCalendarGroup(e){
	
	// get elements
	var input = e.target;
	var parent = input.parentNode;
	var span = parent.querySelector('.c_title');
	var notEditedText = span.textContent;
	
	// Get Value
	var getValue = e.target.value;
	
	// Get group id
	var gid = parent.getAttribute('id');
	
	// Set text
	span.textContent = cleanAvalue(getValue);
	span.style.display = 'inline-block';
	
	// Remove input
	parent.removeChild(input);
	
	// Show loading
	parent.querySelector('div.edit').style.display = '';
	parent.querySelector('i.icon-pencil').setAttribute('class','icon-repeat');
	
	// Send
	
	// Remove loading
	
	// if send was ok
	parent.querySelector('i.icon-repeat').setAttribute('class','icon-pencil');
	
	// if  send wasn't good
	// span.textContent = cleanAvalue(notEditedText); 
	
}

function deleteCalendarGroup(e){
	var id = e.getAttribute('id');
	if( hasClass(e,'loading') ){
		return false;
	}
	
	// Loading
	e.className += ' loading';
	e.querySelector('i.icon-cross').setAttribute('class','icon-repeat');
	
	// if id is valid, send data
	
	// End loading
	
	// if error
	e.classList.remove('loading');
	e.querySelector('i.icon-repeat').setAttribute('class','icon-cross');

	//if ok
	e.parentNode.removeChild(e)	
	// Notification
	showNotification('گروه مورد نظر با موفقیت پاک شد.','icon-cross', '#FFAEAE','#F12323');

}


live('.deleteCalendarGroup','click',function(ev){
		var target = ev.target;
		if( !hasClass(target,'deleteCalendarGroup') ){
			target = target.parentNode;
		}
		
		deleteCalendarGroup(target.parentNode);
		ev.preventDefault();		
});

live('.editCalendarGroup','click',function(ev){
		var target = ev.target;
		if( !hasClass(target,'editCalendarGroup') ){
			target = target.parentNode;
		}
		
		editCalendarGroup(target.parentNode);
		ev.preventDefault();		
});

live('.cal-groups-group .editField','blur',function(e){
	changeCalendarGroup(e);
},true);

// Add a contact group
function addCalendarGroup(name){
	
	var name = cleanAvalue(name);
	
	if(name == ''){
	
		return false;
	}
	
	document.querySelector('.right .addCalendarGroup').classList.add('loading');
	
	// send
	
	document.querySelector('.right .addCalendarGroup').classList.remove('loading');
	
	var link = document.createElement('div');
	link.id = '11111'; // Group ID
	link.innerHTML = '<div class="color"><span class="txt RED"></span><div class="colors"><div class="BLUE" val="blue"><span>آبی</span></div><div class="GREEN" val="green"><span>سبز</span></div><div class="RED" val="red"><span>قرمز</span></div><div class="ORANGE" val="orange"><span>نارنجی</span></div><div class="VIOLET" val="violet"><span>بنفش</span></div><div class="VIOLET2" val="violet2"><span>بنفش پررنگ</span></div></div></div><span class="c_title"> '+name+'</span><div class="edit editCalendarGroup" title="ویرایش"><i class="icon-pencil"></i></div><div class="delete deleteCalendarGroup" title="حذف این گروه"><i class="icon-cross"></i></div>';
	
	document.querySelector('.right .cal-groups-group').appendChild(link);

	document.querySelector('.addCalendarGroup input').value = '';
	
}
if(document.querySelector('.addCalendarGroup input')){
	document.querySelector('.addCalendarGroup input').addEventListener('keydown',function(e){
		if(e.keyCode == 13){
			var name = this.value;
			addCalendarGroup(name);
		}
		return false;
	});
	document.querySelector('.addCalendarGroup .add').onclick = function(){
		var name = document.querySelector('.addCalendarGroup input').value;
		addCalendarGroup(name);				
	}	
}

// colors

function chooseColorForCal(e){
	var val = e.getAttribute('val');
	var status = 0;
	
	var colors = [{color:"blue",name: "آبی"},{color:"red",name: "قرمز"},{color:"green",name: "سبز"},{color:"orange",name: "نارنجی"},{color:"violet",name: "بنفش"},{color:"violet2",name: "بنفش پررنگ"}];
	
	for(i=0; i< colors.length; i++){
		if(colors[i]['color'] == val){
			status = 1;
			var name = colors[i]['name'];
		}
	}
	
	if( status == 0){
		return false;
	}
	
	var parent = e.parentNode.parentNode;
	// send
	
	for(i=0; i< colors.length; i++){
	
		if( hasClass(parent,colors[i]['color']) ){
			parent.classList.remove(colors[i]['color']);
		}
		
	}
	var upper = val.toUpperCase();
	parent.querySelector('.txt').classList.add(upper);
	//close
	parent.querySelector('.colors').classList.remove('show');
}

live('.right .color .txt','click',function(ev){
		var target = ev.target;
		target.parentNode.querySelector('.colors').classList.add('show');		
		ev.preventDefault();		
});

live('.right .color .colors div','click',function(ev){
		var target = ev.target;
		if( !hasClass(target.parentNode,'colors') ){
			target = target.parentNode;
		}

		chooseColorForCal(target);		
		ev.preventDefault();		
});
	var pos = findPosition(document.querySelector('.aa'));
	console.log(pos);
live('.showLightbox','click',function(e){
	var pos = findPosition(this);
	var x = pos[1]+this.clientWidth-10;
	var y = pos[0]; 
	var box = document.createElement('div');
	box.className = 'lightbox';
	document.body.appendChild(box)
	
	var content = this.querySelector('.cal_table_events_content').innerHTML;
	
	var contentBox = document.createElement('div');
	contentBox.className = 'lightbox-content';
	contentBox.style.width = '1rem'; 
	contentBox.style.height = '1rem'; 
	contentBox.style.top = y+'px';
	contentBox.style.left = x+'px';
	box.appendChild(contentBox)

	var contentContent = document.createElement('div');
	contentContent.className = 'lightbox-content-content';
	contentContent.innerHTML = content;
	contentBox.appendChild(contentContent)
	
	setTimeout(function(){
		box.classList.add('show');
	}, 10);
	
	e.preventDefault();
});

live('.cal_lb_btns_cancel','click',function(e){

	// lb: lightbox
	var lb = this.parentNode.parentNode.parentNode.parentNode;
	lb.parentNode.removeChild(lb);
	
	e.preventDefault();
});