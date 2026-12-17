live('.n_note_content','blur',function(e){
	var element = e.target;
	var note = element.parentNode.parentNode;

	if( hasClass(note,'n_form') ){
		note = note.parentNode;
		var type= 'add';
	}
	else{
		var type = 'edit';
	}
	
	var getPriority = note.querySelector('.n_priorityNote').getAttribute('pr');
	
	if( getPriority != 1 && getPriority != 2 && getPriority != 3 ){
	
		return false;
	}
	
	if(	type == 'add' ){
		
		var content = note.querySelector('.n_note_content').innerHTML;
		content = strip_tags(content,'<div><br><br/><span></span>');
		
		if( note.querySelector('.n_note_content').textContent == '' ){
		
			return false;
		}		
		
		// send
		
		var nid = 1; // set this from callback send
		var newNote = document.createElement('div');
		newNote.id = nid;
		newNote.className = 'n_note n_'+getPriority;
		
		var output = '<div class="n_note_head group"><span class="n_deleteNote"><i class="icon-cross"></i></span><span class="n_priorityNote"  pr="1">اولویت<div class="n_priorityNote_menu"><a href="#" pr="1">مهم</a><a href="#" pr="2">معمولی</a><a href="#" pr="3">کم</a></div></span><span class="n_editNote" title="در حال ویرایش"><i class="icon-pencil"></i></span></div>'
					+'<div class="n_note_content_scroll"><div class="n_note_content" contentEditable="true">'+content+'</div></div>';
		newNote.innerHTML = output;
		console.log(newNote);
		
		note.parentNode.insertBefore(newNote,note)
		
		note.querySelector('.n_note_content').innerHTML = '';
		note.querySelector('.n_priorityNote').setAttribute('pr','3');

		note.classList.remove('n_3');
		note.querySelector('.n_form').style.opacity = '0';
		note.querySelector('.n_add_frame').style.display = 'block';
	}
	else if(type == 'edit'){
		// send
	}
	note.querySelector('.n_editNote').style.opacity = '0';
	
},true);

live('.n_note_content','focus',function(e){

	var element = e.target;
	var note = element.parentNode.parentNode;
	
	if( hasClass(note,'n_form') ){
		note = note.parentNode;
		var type= 'add';
	}
	else{
		var type = 'edit';
	}
		
	note.querySelector('.n_editNote').style.opacity = '0.7';
},true);

document.querySelector('.n_add_frame').onclick = function(){

	var note = this.parentNode;
	
	note.classList.add('n_3');
	note.querySelector('.n_form').style.opacity = '1';
	this.style.display = 'none';
	
	return false;
}

function changePriority(e){

	var head = e.parentNode.parentNode.parentNode;
	var note = head.parentNode;
	
	if( hasClass(note,'n_form') ){
		note = note.parentNode;
	}
	
	var getPriority = e.getAttribute('pr');
	
	if( getPriority != 1 && getPriority != 2 && getPriority != 3 ){
	
		return false;
	}
	
	note.querySelector('.n_priorityNote').setAttribute('pr', getPriority);
	
	note.classList.remove('n_1');
	note.classList.remove('n_2');
	note.classList.remove('n_3');
	note.classList.add('n_'+getPriority);
}

live('.n_priorityNote_menu a','click',function(e){

	var element = e.target;
	changePriority(element);
	e.preventDefault();
});

function deleteNote(e){

	var note = e.parentNode.parentNode;
	
	// send
	
	note.parentNode.removeChild(note);
}
live('.n_deleteNote','click',function(e){

	var element = e.target;
	
	if( !hasClass(element,'n_deleteNote') ){
		element = element.parentNode;
	}
	
	deleteNote(element);
	e.preventDefault();
});