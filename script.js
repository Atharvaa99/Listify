let taskArray =JSON.parse(localStorage.getItem('tasks')) || [];

const addButton = document.getElementById('create');
const deleteButton = document.getElementById('delete');
const taskContainer = document.getElementById('task-list');

// Function to save tasks in Local Storage
function saveTasks(){
  localStorage.setItem('tasks', JSON.stringify(taskArray));
}

// Function to display tasks
function displayTasks(){
  taskContainer.innerHTML = '';
  taskArray.forEach((task) => {
    const li = document.createElement('li');
    li.textContent = `${task}`;
    taskContainer.appendChild(li);    
  })
}

// Adding Event Listener to Add button
addButton.addEventListener('click', () =>{
  let newTask = (prompt('Task Description'));
  if(newTask && newTask.trim() !== ''){
    taskArray.push(newTask);
    saveTasks();
    displayTasks();
  }
});

//Adding Event Listener to Delete Button
deleteButton.addEventListener('click', () =>{

  if(taskArray.length ===0){
    alert('There are no tasks to delete');
    return;
  }
  let elementToRemove = prompt('Index of Task to delete');
  elementToRemove--;
  if(elementToRemove > taskArray.length || elementToRemove < 0){
    alert('Enter valid Index');
    return;
  }
  taskArray.splice(elementToRemove,1);
  saveTasks();
  displayTasks();
});

// On load
displayTasks();
