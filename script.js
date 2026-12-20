const addTask=document.getElementById("addTask");
const taskInput = document.getElementById("taskInput");
const category = document.getElementById("category");
const priority = document.getElementById("priority");
const dueDate = document.getElementById("dueDate");
const tasksContainer = document.getElementById("taskContainer");

const taskCounter=
document.getElementById("taskCounter");


let total=0;
taskInput.maxLength=500;

addTask.addEventListener("click",createTask);


function createTask(){
    let taskText = taskInput.value.trim();
    
    if(taskText===""){
        alert("Enter a task");
        return;
    }
    
    if(taskText.length>500 || total>=1000){ alert("Task limit: 500 characters and 1000 tasks."); return; }
    total++;
    
    taskCounter.textContent = `${total} Tasks`;
    
    const card = document.createElement("div");
    card.classList.add("task-card");
    card.innerHTML=`
    <div class="task-top">
    
    <h3></h3>
    <div class="priority"></div>
    
    </div>

    <p class="task-category"></p>
    <p class="task-date"></p>
    
    <div class="actions">
    
    <button class="complete">Done</button>
    <button class="delete">Delete</button>
    
    </div>
    `;
    
    card.querySelector("h3").textContent = taskText;
    const priorityLabel = card.querySelector(".priority");
    priorityLabel.textContent = priority.value;
    if (/^[a-zA-Z0-9_-]{1,32}$/.test(priority.value)) priorityLabel.classList.add(priority.value);
    card.querySelector(".task-category").textContent = "📂 " + category.value;
    card.querySelector(".task-date").textContent = "📅 " + (dueDate?.value || "No due date");
    tasksContainer.appendChild(card);
    taskInput.value="";
    if (dueDate) dueDate.value="";
    
    const deleteBtn = card.querySelector(".delete");
    deleteBtn.addEventListener("click",()=>{
        card.remove();
        total--;
        taskCounter.textContent=`${total} Tasks`;
    });
    
    const completeBtn = card.querySelector(".complete");
    completeBtn.addEventListener("click",()=>{
        card.style.opacity=".6";
        card.style.textDecoration="line-through";
    });

}