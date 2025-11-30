let taskArray =JSON.parse(localStorage.getItem('tasks')) || [];

const addButton = document.getElementById('create');
const taskContainer = document.getElementById('task-list');
let isformOpen = false;

// Function to save tasks in Local Storage
function saveTasks(){
  localStorage.setItem('tasks', JSON.stringify(taskArray));
}

// new form
function newInputForm(){
  if(isformOpen) return;
  isformOpen = true;

  let newForm = document.createElement('form');
  let inputField = document.createElement('textarea');
  let submit = document.createElement('button');

  submit.setAttribute('type', 'Submit');
  submit.textContent = 'Submit';

  // auto expand text area
  inputField.addEventListener('input', () => {
    inputField.style.height = 'auto';
    inputField.style.height = inputField.scrollHeight + 'px';
  });
  
  newForm.appendChild(inputField);
  newForm.appendChild(submit);
  taskContainer.appendChild(newForm);

  inputField.focus();
  
   newForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let newTask = inputField.value;
    if(newTask && newTask.trim() !== ''){
      taskArray.push(newTask);
      saveTasks();
      newForm.remove();
      displayTasks();
      isformOpen = false;
    }
  });
 }

// Function to display tasks
function displayTasks(){
  taskContainer.innerHTML = '';
  taskArray.forEach((task, index , array) => {
    const li = document.createElement('li');
    const taskText = document.createElement('span');
    taskText.textContent = task;    
    li.appendChild(taskText);
    //Edit task
    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.addEventListener('click', () =>{
      
      const editForm = document.createElement('form');
      const editInput = document.createElement('textarea');
      const saveBtn = document.createElement('button');
      const cancelBtn = document.createElement('button');

      taskText.style.display = 'none';
      editBtn.style.display = 'none';
      deleteBtn.style.display = 'none';

      // auto expanding textarea
      editInput.addEventListener('input', () => {
        editInput.style.height = 'auto';
        editInput.style.height = editInput.scrollHeight + 'px';
      });

      editForm.appendChild(editInput);
      editForm.appendChild(saveBtn);
      editForm.appendChild(cancelBtn);
      li.appendChild(editForm);
      
      editInput.value = task;

      saveBtn.textContent = 'Save';
      saveBtn.type = 'submit';
      cancelBtn.textContent = 'Cancel';
      cancelBtn.type = 'button';

      editInput.focus();
      editInput.select();

      editForm.addEventListener('submit', (e) =>{
        e.preventDefault();
        const newValue = editInput.value.trim();
        if(newValue !== ''){
          array[index] = newValue;
          saveTasks();
          displayTasks();
        }
      });

      cancelBtn.addEventListener('click', () => {
        editForm.remove();
        taskText.style.display = '';
        editBtn.style.display = '';
        deleteBtn.style.display = '';
      });
     });
    li.appendChild(editBtn);
    
    // Delete button for each task
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', () =>{
     taskArray.splice(index,1);
     saveTasks();
     displayTasks();
    });
    li.appendChild(deleteBtn);
    taskContainer.appendChild(li);    
  })
}

// Adding Event Listener to Add button
addButton.addEventListener('click', () =>{
  displayTasks();
  newInputForm();
});


// On load
displayTasks();
