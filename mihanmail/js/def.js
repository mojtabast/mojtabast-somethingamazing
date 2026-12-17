// Defaults

NodeList.prototype.forEach = Array.prototype.forEach;
var notificationNum = 0;

function validateEmail(email) { 
    var em = /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return em.test(email);
} 

function strip_tags(input, allowed) {
  allowed = (((allowed || '') + '')
    .toLowerCase()
    .match(/<[a-z][a-z0-9]*>/g) || [])
    .join(''); // making sure the allowed arg is a string containing only tags in lowercase (<a><b><c>)
  var tags = /<\/?([a-z][a-z0-9]*)\b[^>]*>/gi,
    commentsAndPhpTags = /<!--[\s\S]*?-->|<\?(?:php)?[\s\S]*?\?>/gi;
  return input.replace(commentsAndPhpTags, '')
    .replace(tags, function($0, $1) {
      return allowed.indexOf('<' + $1.toLowerCase() + '>') > -1 ? $0 : '';
    });
}

function addEvent(elm, evt, fn, capture) {

	// capture is optional. true is needed for blur event
	
	if(capture != true){
		capture = false;
	}
	
	elm.addEventListener(evt, fn, capture);
	
}
function matches(elm, selectors, nodeORselector) {

	if(nodeORselector != 'node'){
		var possibles = document.querySelectorAll(selectors);
		var i = possibles.length;
	}

	if( nodeORselector == 'node' ){
		if( elm === selectors){
		
			return true;
		}
	}
	
	while (i) {
		
		i -= 1;
		
		
		if (elm === possibles[i]) {
			return true;
		}
		
	}
	
}
function getAncestors(elm) {

	var bucket = [];
	
	do {
	
		bucket[bucket.length] = elm;
		elm = elm.parentNode;
		
	} while (elm);
	
	return bucket;
}
function liveWrapper(selector, method, node) {

	return function (e) {
		var target = e.target,
			ancestors = getAncestors(target),
			i = 0,
			l = ancestors.length,
			elem;		
		while (i < l) {
			elem = ancestors[i];				
			if (matches(elem, selector, node)) {
				method.call(elem, e);
				break;
			}
			i += 1;
		}
	};
}
function live(items, evt, fn, capture, node) {

	var callback2 = liveWrapper(items, fn, node);
	addEvent(document, evt, callback2, capture);
	

}

// after function
HTMLElement.prototype.after = function(newNode){
    // 'this' refers to the DOM node to which this method is chained:
    this.parentNode.insertBefore(newNode, this.nextSibling);
}

// Find Position of an object
function findPosition(obj) {

	var curleft = 0;
	var curtop = 0;
	if (obj.offsetParent) {
		do {
			  curleft += obj.offsetLeft;
			  curtop += obj.offsetTop;
		} while (obj = obj.offsetParent);
	}
	
	return [curtop, curleft];
}

// Check an element for specific class
function hasClass(el, selector) {

	var className = " " + selector + " ";

	if ((" " + el.className + " ").replace(/[\n\t]/g, " ").indexOf(className) > -1) {
		return true;
	}

	return false;
	
}

// Create a notification box in page and show something to user
function showNotification(txt,icon,bgColor,iconColor){
	if( bgColor == '' ){
		bgColor = '#f5f5f5';
	}
	if(iconColor == ''){
		bgColor = '#333';
	}

	var notificationNum = notificationNum+1;
	var notification = document.createElement('div');
	notification.className = 'notification mmmm'+notificationNum;
	notification.innerHTML = '<div class="icon" style="background: '+bgColor+'; color: '+iconColor+'"><i class="'+icon+'"></i></div><div class="text">'+txt+'</div>';
	document.body.appendChild(notification);
	setTimeout(function(){
		document.querySelector('.mmmm'+notificationNum).parentNode.removeChild(document.querySelector('.mmmm'+notificationNum));
	},5000);
}

// Open left menu when click on menu icon on top left of page
function openMenu(){
	document.querySelector('.header .user').classList.add('openSidebar');
	document.querySelector('.base').classList.add('openSidebar');
	document.querySelector('.sidebar-bg').classList.add('openSidebar');
	document.querySelector('.sidebar').classList.add('openSidebar');
}

// Close menu
function closeMenu(){
	document.querySelector('.header .user').classList.remove('openSidebar');
	document.querySelector('.base').classList.remove('openSidebar');
	document.querySelector('.sidebar-bg').classList.remove('openSidebar');
	document.querySelector('.sidebar').classList.remove('openSidebar');
}

// Add star to email
function star(e){
	e.classList.add('s-loading')

	if( hasClass(e,'stared') ){
		
		// send
		e.classList.remove('s-loading')
		e.classList.remove('stared');
		
	}
	else{
		// send
		e.classList.remove('s-loading')
		e.classList.add('stared');
	
	}
	
}

// Open a menu for choose color for email
function openColors(e){
	e.parentNode.querySelector('.colors').classList.add('show');
	var overlay= document.createElement('div');
	overlay.className = 'overlay overlayColors';
	document.body.appendChild(overlay);				
}
// Close colors' menu
function closeColors(){
	document.querySelectorAll('.color .colors').forEach(function(e){
		e.classList.remove('show');
	});
	document.querySelector('.overlayColors').parentNode.removeChild(document.querySelector('.overlayColors'));
}
document.querySelector('.header .user').onclick = function(){
	if( hasClass(document.querySelector('.header .user'),'openSidebar') ){
		closeMenu();
	}
	else{
		openMenu();
	}
}

// Choose a color for emails by user
function chooseColor(e){
	var val = e.getAttribute('val');
	var status = 0;
	
	var colors = [{color:"noColor",name: "بی‌رنگ"},{color:"blue",name: "آبی"},{color:"red",name: "قرمز"},{color:"green",name: "سبز"},{color:"orange",name: "نارنجی"},{color:"violet",name: "بنفش"},{color:"violet2",name: "بنفش پررنگ"}];
	
	for(i=0; i< colors.length; i++){
		if(colors[i]['color'] == val){
			status = 1;
			var name = colors[i]['name'];
		}
	}
	
	if( status == 0){
		return false;
	}
	
	var parent = e.parentNode.parentNode.parentNode.parentNode;
	// send
	
	for(i=0; i< colors.length; i++){
	
		if( hasClass(parent,colors[i]['color']) ){
			parent.classList.remove(colors[i]['color']);
		}
		
		if(colors[i]['color'] == val){
		
			if( hasClass(parent.querySelector('[val='+colors[i]['color']+']'),'block') ){
				parent.querySelector('[val='+colors[i]['color']+']').classList.remove('block');
			}
			parent.querySelector('[val='+colors[i]['color']+']').classList.add('none');
			
		}
		else{
		
			if( hasClass(parent.querySelector('[val='+colors[i]['color']+']'),'none') ){
				parent.querySelector('[val='+colors[i]['color']+']').classList.remove('none');
			}
			parent.querySelector('[val='+colors[i]['color']+']').classList.add('block');
		
		}
	}
	parent.classList.add(val);
	
	// close
	parent.querySelector('.color .txt span').innerHTML = name;
	parent.querySelector('.colors').classList.remove('show');
	document.querySelector('.overlayColors').parentNode.removeChild(document.querySelector('.overlayColors'));
}

// Add a value to input
function addValueToMultipleInput(e,opt){

	if( opt ){
		var input = opt;
	}
	else{
		var input = e.querySelector('[type=text]').value;		
	}
	
	var val = input.replace(/(<([^>]+)>)/ig,"");
	
	if(val != '' && validateEmail(val)){
		
		var data = e.querySelector('[type=hidden]').value; //string
		var splitData = data.split("%"); // array
		
		if( splitData.indexOf(val) == -1 ){
		
			var span = document.createElement('span');
			span.innerHTML = val+'<i class="icon-cross"></i>';
			e.querySelector('.emailTo').appendChild(span);
			e.querySelector('[type=text]').value = '';
			
			if( data == '' ){
				e.querySelector('[type=hidden]').value = val;
			}
			else{
				e.querySelector('[type=hidden]').value = e.querySelector('[type=hidden]').value+'%'+val;
			}
		}
	}
	
}

// Delete a value from input
function deleteValueFromMultipleInput(e){

	var span = e.parentNode;
	var txt = span.textContent;
	txt = txt.trim();
	var input = span.parentNode.parentNode.querySelector('[type=hidden]').value;
	input = input.trim();
	
	//replace
	var output = input.replace(txt,'');
	output = output.replace('%%','%');
	var firstChar = output.substr(0,1);
	var lastChar = output.substr(output.length-1, 1);
	if( firstChar == '%'){
		output = output.substr(1, output.length-1);
	}
	
	if( lastChar == '%'){
		output = output.substr(0, output.length-1);
	}
	span.parentNode.parentNode.querySelector('[type=hidden]').value = output;
	span.parentNode.removeChild(span);
}

// choose an element for multiple value
function multipleValueInput(el_name){

	el = document.querySelector(el_name);
	
	el.querySelector('[type=text]').addEventListener('keydown',function(e){
		if(e.keyCode == 13){
			addValueToMultipleInput(el);
		}
		return false;
	});
	

	live(el_name+' .emailTo span i', 'click', function(e){
		deleteValueFromMultipleInput(e.target);
	});

	el.onclick = function(){
		el.querySelector('[type=text]').focus();
	}
	
}

function cleanAvalue(input){

	var output = input.replace(/(<([^>]+)>)/ig,"");
	
	return output;
}		

// Add a folder
function addFolder(name){
	
	var name = cleanAvalue(name);
	
	document.querySelector('.right .addFolder').classList.add('loading');
	
	// send
	
	document.querySelector('.right .addFolder').classList.remove('loading');
	
	var href = "#"; // Get from response
	var links = document.querySelector('.right .folders-link');
	links.innerHTML  = links.innerHTML  + '<a href="'+href+'">'+name+'</a>';
	document.querySelector('.addFolder input').value = '';
}
if(document.querySelector('.addFolder input')){
	document.querySelector('.addFolder input').addEventListener('keydown',function(e){
		if(e.keyCode == 13){
			var name = this.value;
			addFolder(name);
		}
		return false;
	});
	document.querySelector('.addFolder .add').onclick = function(){
		var name = document.querySelector('.addFolder input').value;
		addFolder(name);				
	}	
}

// Clean spam or trash folder
function trash(e){
	var type = e.getAttribute('type');
	if( hasClass(e,'loading') ){
		return false;
	}
	
	// Loading
	e.className += ' loading';
	e.querySelector('i').setAttribute('class','icon-repeat');
	
	// if spam or trash, send data
	
	// End loading
	e.classList.remove('loading');
	e.querySelector('i').setAttribute('class','icon-trash');
	
	// Notification
	if( type == 'trash'){
		showNotification('پوشه‌ي زباله خالی شد.','icon-trash', '#FFAEAE','#F12323');
	}

	if( type == 'spam'){
		showNotification('پوشه‌ی جفنگ خالی شد.','icon-trash', '#FFAEAE','#F12323');
	}
	
}
document.querySelectorAll('.folders a .trash').forEach(function(element) {

  element.addEventListener('click', function(ev) {
		trash(element);
		ev.preventDefault();	
  });
});