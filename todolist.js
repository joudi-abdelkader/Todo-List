function addTask(){
    const taskRead = document.getElementById('taskText');
    const taskname = taskRead.value.trim();

    if(taskname == ''){
        alert('please enter a text firstly!');

        return;
    }

    const spantext= document.createElement('span');
    const listRead = document.getElementById('listread');
    const listElemnt = document.createElement('li');
    spantext.textContent = taskname;
    const verifiedButton = document.createElement('button');
    verifiedButton.innerHTML= '✔';
    verifiedButton.onclick = ()=>{
        spantext.classList.toggle('completed');
    }

    const removeButton= document.createElement('button');
    removeButton.textContent = 'Remove';
    removeButton.className ='remove-btn';
    removeButton.onclick = ()=>{
        listRead.removeChild(listElemnt);
    }
    
    listElemnt.appendChild(verifiedButton);
    listElemnt.appendChild(spantext);
    listElemnt.appendChild(removeButton);
    listRead.appendChild(listElemnt);
    taskRead.value ="";
    




}