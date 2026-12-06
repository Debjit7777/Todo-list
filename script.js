// select dom element
const input = document.getElementById('todo-input')
const addbtn = document.getElementById('todo-btn')
const list = document.getElementById('todo-list')

// try to save todos from local storage
const saved = localStorage.getItem('todos');
const todos = saved? JSON.parse(saved): [];



function savetodos() {

    localStorage.setItem('todos',JSON.stringify(todos));

    
}

// create a dom node for a todo object and append it to the list
function createTodoNode(todo, index){
    const li = document.createElement('li');

    //checkbox to toggle completion

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = !!todo.completed;
    checkbox.addEventListener("change",  ()=>{
        todo.completed = checkbox.checked;

        // todo visual feedback: strike- through when completed
        textSpan.style.textDecoration = todo.completwd?'line-through':"";
        saveTodos();
})

//text of the todo
const textSpan = document.createElement("span");
textSpan.textContent = todo.text;
textSpan.style.margin = '0 8px';
if(todo.completed){
    textSpan.style.textDecoration = 'line-through';
}
    textSpan.addEnentListener("dblclick",()=>{
        const newText = prompt("Edit todo", todotext);
        if(newText !== null){
            todo.text = newText.trim()
            textSpan.textContent  = todo.text;
            saveTodos();
        }
    })

    //delete todo
    const delBtn = document.createElement('button');
    delBtn.textContent = "Delete";
    delBtn.addEventListener('click', ()=>{
        todos.splice(index,1);
        render();
        savetodos();

    })

    li.appendChild(checkbox);
    li.appendChild(textSpan);
    li.appendChild(delBtn);
    return li


    } 




function render(){
list.innerHTML = '';

// recreate each item

todos.forEach((todo,index) => {
    const node = createTodoNode(todo, index); 
    list.appendChild(node);
});



}

function addTodo(){
    const text = input.value.trim();
    if(!text){
        return
    }

    //push a new todo
    todos.push({text, completed: false});
    input.value = '';
    render()
    saveTodo()
}

addBtn.addEventListener("click", addTodo);
render();
