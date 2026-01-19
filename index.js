//Alert message with no characters
//
//selectors 
const taskInput = document.getElementById("taskInput");//that inpiut box where you will type a task
const taskList = document.getElementById("taskList");//where task will appear
const taskCount = document.getElementById("taskCount");//text that shows 3 of 5 task

function addTask() {
  if (taskInput.value.trim() === "") {
   alert("Empty space is not a valid task");//alert message when no characters are typed
   return;
  }
    

  const li = document.createElement("li"); //create 

  const leftDiv = document.createElement("div");
  leftDiv.className = "task-left"; //add classname for css styling

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  
  checkbox.onclick = updateStatus;//it keeps my to do list updating

  
  const span = document.createElement("span");
  span.textContent = taskInput.value;

  leftDiv.appendChild(checkbox);
  leftDiv.appendChild(span);

  const icons = document.createElement("div");
  icons.className = "icons";

  const editBtn = document.createElement("button");
  editBtn.innerHTML = "✏";
  editBtn.onclick = () => editTask(span);

  const deleteBtn = document.createElement("button");
  deleteBtn.innerHTML = "✖";
  deleteBtn.onclick = () => {
    li.remove();
    updateStatus();
  };

  icons.appendChild(editBtn);
  icons.appendChild(deleteBtn);

  li.appendChild(leftDiv);
  li.appendChild(icons);
  taskList.appendChild(li);

  taskInput.value = "";
  updateStatus();
}

function editTask(span) {
  const newText = prompt("Edit task:", span.textContent);
  if (newText !== null) {
    span.textContent = newText;
  }
}

function updateStatus() {
  const tasks = document.querySelectorAll("li");
  const checked = document.querySelectorAll("li input:checked");

  tasks.forEach(task => {
    const checkbox = task.querySelector("input");
    task.classList.toggle("completed", checkbox.checked);
  });

  taskCount.textContent = `${checked.length} of ${tasks.length} tasks done`;
}

function removeChecked() {
  const checkedTasks = document.querySelectorAll("li input:checked");
  checkedTasks.forEach(task => task.parentElement.parentElement.remove());
  updateStatus();
  
}const footer = document.querySelector(".footer");

const removeBtn = document.createElement("button");
removeBtn.textContent = "Remove Completed";

removeBtn.addEventListener("click", removeChecked);//when clicked it will remove all completed tasks

footer.appendChild(removeBtn);


