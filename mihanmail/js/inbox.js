// Systems
function addFolder(name){
	
	var name = name.replace(/(<([^>]+)>)/ig,"");
	
	document.querySelector('.right .addFolder').classList.add('loading');
	
	// send
	
	document.querySelector('.right .addFolder').classList.remove('loading');
	
	var href = "#"; // Get from response
	var links = document.querySelector('.right .folders-link');
	links.innerHTML  = links.innerHTML  + '<a href="'+href+'">'+name+'</a>';
	document.querySelector('.addFolder input').value = '';
}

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

function interactionWithButtons(){
	var count = document.querySelectorAll('.emails .selected').length;
	if( count == 0){
		hideBTN(document.querySelector('.moveToBTN'));
		hideBTN(document.querySelector('.spamBTN'));
		hideBTN(document.querySelector('.deleteBTN'));
		hideBTN(document.querySelector('.moreBTN'));

		showBTN(document.querySelector('.pageBTN'));
		showBTN(document.querySelector('.r_allBTN'));
	}
	else{				
		showBTN(document.querySelector('.moveToBTN'));
		showBTN(document.querySelector('.spamBTN'));
		showBTN(document.querySelector('.deleteBTN'));
		showBTN(document.querySelector('.moreBTN'));

		hideBTN(document.querySelector('.pageBTN'));
		hideBTN(document.querySelector('.r_allBTN'));					
	}
}

function selectEmail(e){

	if( hasClass(e.parentNode, 'selected') ){
		e.parentNode.classList.remove('selected');
		e.querySelector('input').checked = false;
	}
	else{
		e.parentNode.classList.add('selected');
		e.querySelector('input').checked = true;
	}
	
}

function selectAllEmails(){
	[].forEach.call(document.querySelectorAll('.emails li'), function(element) {
		element.classList.add('selected');
		element.querySelector('.check input').checked = true;					
	});
	showBTN(document.querySelector('.moveToBTN'));
	showBTN(document.querySelector('.spamBTN'));
	showBTN(document.querySelector('.deleteBTN'));
	showBTN(document.querySelector('.moreBTN'));
	hideBTN(document.querySelector('.pageBTN'));
	hideBTN(document.querySelector('.r_allBTN'));	
}

function deSelectAllEmails(){
	[].forEach.call(document.querySelectorAll('.emails li'), function(element) {
		element.classList.remove('selected');
		element.querySelector('.check input').checked = false;					
	});
	hideBTN(document.querySelector('.moveToBTN'));
	hideBTN(document.querySelector('.spamBTN'));
	hideBTN(document.querySelector('.deleteBTN'));
	hideBTN(document.querySelector('.moreBTN'));
	showBTN(document.querySelector('.pageBTN'));
	showBTN(document.querySelector('.r_allBTN'));
}

function readAll(){
	document.querySelector('.email-list').classList.add('e-loading');
	// send
	document.querySelector('.email-list').classList.remove('e-loading');
	
	document.querySelectorAll('.emails li').forEach(function(e){
		e.classList.add('read');
	});
	
	document.querySelector('.r_allBTN').style.display = 'none';
}


// Events
document.querySelectorAll('.emails .check').forEach(function(element) {
	element.addEventListener('click', function() {
		selectEmail(element);
		interactionWithButtons();
	});
});

document.querySelector('.selectAllBTN').onclick = function(){
	if( hasClass(document.querySelector('.selectAllBTN .s1'),'show') ){
		selectAllEmails();
		document.querySelector('.selectAllBTN .s1').classList.remove('show');
		document.querySelector('.selectAllBTN .s2').classList.add('show');
	}
	else{
		deSelectAllEmails();
		document.querySelector('.selectAllBTN .s2').classList.remove('show');
		document.querySelector('.selectAllBTN .s1').classList.add('show');					
	}
}

document.querySelector('.r_allBTN').onclick = function(){
	readAll();
}

document.querySelectorAll('.tool .star').forEach(function(element) {
  element.onclick = function() {
	star(element);
	return false;				
  };
});
			
document.querySelectorAll('.tool .color .txt').forEach(function(e){
	e.onclick = function(){
		openColors(e);
		return false;
	}
});

document.querySelectorAll('.tool .color .colors div').forEach(function(e){
	e.onclick = function(){
		chooseColor(e);
		return false;
	}
});

live('.overlayColors','click',function(){
	closeColors();
});
