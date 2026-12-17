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
		hideBTN(document.querySelector('.deleteBTN'));
		hideBTN(document.querySelector('.moreBTN'));

		showBTN(document.querySelector('.pageBTN'));
	}
	else{				
		showBTN(document.querySelector('.moveToBTN'));
		showBTN(document.querySelector('.deleteBTN'));

		hideBTN(document.querySelector('.pageBTN'));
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
	showBTN(document.querySelector('.deleteBTN'));
	hideBTN(document.querySelector('.pageBTN'));
}

function deSelectAllEmails(){
	[].forEach.call(document.querySelectorAll('.emails li'), function(element) {
		element.classList.remove('selected');
		element.querySelector('.check input').checked = false;					
	});
	hideBTN(document.querySelector('.moveToBTN'));
	hideBTN(document.querySelector('.deleteBTN'));
	showBTN(document.querySelector('.pageBTN'));
}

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