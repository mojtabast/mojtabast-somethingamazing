function editCantactGroup(e){
	
	// Get text
	var span = e.querySelector('span');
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

function changeCantactGroup(e){
	
	// get elements
	var input = e.target;
	var parent = input.parentNode;
	var span = parent.querySelector('span');
	var notEditedText = span.textContent;
	
	// Get Value
	var getValue = e.target.value;
	
	// Get group id
	var gid = parent.getAttribute('id');
	
	// Set text
	span.textContent = cleanAvalue(getValue);
	span.style.display = 'block';
	
	// Remove input
	parent.removeChild(input);
	
	// Show loading
	parent.querySelector('div.edit').style.display = '';
	parent.querySelector('i.icon-pencil').setAttribute('class','icon-repeat');
	
	// Send
	
	// Remove loading
	
	// if send was ok
	parent.querySelector('i.icon-repeat').setAttribute('class','icon-pencil editCantactGroup');
	
	// if  send wasn't good
	// span.textContent = cleanAvalue(notEditedText); 
	
}

function deleteCantactGroup(e){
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

document.querySelectorAll('.contact-groups-group a').forEach(function(e){

	live(e,'click',function(ev){
		var target = ev.target;

		if( hasClass(target,'editCantactGroup') ){
			// edit
			editCantactGroup(e);
			ev.preventDefault();		
		}
		else if( hasClass(target,'deleteCantactGroup') ){
			// delete
			deleteCantactGroup(e);
			ev.preventDefault();
		}
		
	}, false, 'node');	
	
});
live('.contact-groups-group .editField','blur',function(e){
	changeCantactGroup(e);
},true);

// Add a contact group
function addContactGroup(name){
	
	var name = cleanAvalue(name);
	
	if(name == ''){
	
		return false;
	}
	
	document.querySelector('.right .addContactGroup').classList.add('loading');
	
	// send
	
	document.querySelector('.right .addContactGroup').classList.remove('loading');
	
	var link = document.createElement('a');
	link.href = '#';
	link.id = '11111'; // Group ID
	link.innerHTML = name;
	
	document.querySelector('.right .contact-groups-group').appendChild(link);

	document.querySelector('.addContactGroup input').value = '';
	
}
if(document.querySelector('.addContactGroup input')){
	document.querySelector('.addContactGroup input').addEventListener('keydown',function(e){
		if(e.keyCode == 13){
			var name = this.value;
			addContactGroup(name);
		}
		return false;
	});
	document.querySelector('.addContactGroup .add').onclick = function(){
		var name = document.querySelector('.addContactGroup input').value;
		addContactGroup(name);				
	}	
}

// Buttons
function hideBTN(e){
	setTimeout(function(){
		if( hasClass(e,'showw') ){
			e.classList.remove('showw');
		}
	},10);
	setTimeout(function(){
		if( hasClass(e,'block') ){
			e.classList.remove('block');
		}
	},450);
}

function showBTN(e){
	if( hasClass(e,'block') ){
		// nothing yet
	}
	else{
		e.classList.add('block');
	}
	setTimeout(function(){
		if( hasClass(e,'showw') ){
			// nothing yet
		}
		else{
			e.classList.add('showw');
		}

	},50);
}

function ContactButtons(){
	var count = document.querySelectorAll('.left .contacts .selected').length;
	if( count == 0){
		hideBTN(document.querySelector('.moveToBTN'));
		hideBTN(document.querySelector('.deleteBTN'));
	}
	else{				
		showBTN(document.querySelector('.moveToBTN'));
		showBTN(document.querySelector('.deleteBTN'));
	}
}
// Select a mail
function selectContact(e){

	if( hasClass(e.parentNode, 'selected') ){
		e.parentNode.classList.remove('selected');
		e.querySelector('input').checked = false;
	}
	else{
		e.parentNode.classList.add('selected');
		e.querySelector('input').checked = true;
	}
	
}
document.querySelectorAll('.left .contacts .check').forEach(function(element) {
	element.addEventListener('click', function() {
		selectContact(element);
		ContactButtons();
	});
});

// Delete contact

document.querySelectorAll('.left .contacts .deleteContact').forEach(function(element) {
	
	element.onclick = function(){
		
		// send
		
		// delete element
		parent = element.parentNode.parentNode;
		parent.parentNode.removeChild(parent);
		
		showNotification('مخاطب از دفترچه تماس شما پاک شد.','icon-cross', '#FFAEAE','#F12323');
		return false;
	}
	
});