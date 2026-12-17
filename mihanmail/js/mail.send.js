
multipleValueInput('.to');

function searchInContact(contacts,search) {

	var output = [];
	for(ii=0; ii< contacts.length; ii++){
		
		if( contacts[ii]['email'].indexOf(search) != -1 ){
			output[output.length] = contacts[ii];
		}
	}

    return output;
}

function closeSuggestion(){
	var to = document.querySelector('.to');
	var old = to.querySelector('.ms_suggestion');
	if( old ){
		to.removeChild(old);
	}
}

document.querySelector('.to [name=to]').onkeyup = function(){
	
	var val = this.value;
	closeSuggestion();
	
	if(val != ''){
	
		var search = searchInContact(contacts, val);
		var to = this.parentNode;				
		
		if( search.length != 0 ){		
			
			var suggestion = document.createElement('div');
			suggestion.className = 'ms_suggestion';
			to.appendChild(suggestion);
			
			var text = '';
			for(i= 0; i< search.length; i++){			
			
				var img = search[i]['pp'];
				var email = search[i]['email'];
				
				text += '<a href="#"><img src="'+img+'"><span>'+email+'</span></a>';
			}
			
			suggestion.innerHTML = text;
			
		}
		
	}
}

live('.to .ms_suggestion a','click',function(e){

	var contact =  e.target;
	
	if(!contact.href){
		contact = contact.parentNode;
	}
	
	var span = contact.querySelector('span').textContent;
	var to = document.querySelector('.to');
	addValueToMultipleInput(to,span);
	closeSuggestion();
	
	e.preventDefault();
});
document.querySelector('.bar .bar_more').onclick = function(){
	if( hasClass(this,'bar_more_clicked') ){
		this.classList.remove('bar_more_clicked');
		document.querySelector('.bar2').style.display = 'none';		
	}
	else{
		this.classList.add('bar_more_clicked');
		document.querySelector('.bar2').style.display = 'block';
	}
}