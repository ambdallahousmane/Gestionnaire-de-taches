const input = document.getElementById("taskInput")
const priority = document.getElementById("priority")
const addBtn = document.getElementById("addBtn")
const list = document.getElementById("taskList")
const counter = document.getElementById("counter")

let tasks = JSON.parse(localStorage.getItem("tasks")) || []

function saveTasks(){
localStorage.setItem("tasks", JSON.stringify(tasks))
}

function displayTasks(filter="all"){

list.innerHTML=""

let filtered = tasks.filter(task=>{

if(filter==="active") return !task.completed
if(filter==="completed") return task.completed

return true

})

filtered.forEach((task,index)=>{

let li=document.createElement("li")

li.classList.add(task.priority)

if(task.completed){
li.classList.add("completed")
}

li.innerHTML=`

<span>
${task.text}
<br>
<small>${task.date}</small>
</span>

<div>

<button onclick="completeTask(${index})">Terminer</button>

<button onclick="deleteTask(${index})">Supprimer</button>

</div>

`

list.appendChild(li)

})

updateCounter()
}

function addTask(){

let text=input.value.trim()

if(text==="") return

let task={

text:text,
priority:priority.value,
completed:false,
date:new Date().toLocaleDateString()

}

tasks.push(task)

saveTasks()

displayTasks()

input.value=""

}

function deleteTask(index){

tasks.splice(index,1)

saveTasks()

displayTasks()

}

function completeTask(index){

tasks[index].completed=!tasks[index].completed

saveTasks()

displayTasks()

}

function updateCounter(){

let remaining=tasks.filter(t=>!t.completed).length

counter.innerText=remaining+" tâche(s) restante(s)"

}

function filterTasks(type){

displayTasks(type)

}

addBtn.addEventListener("click",addTask)

displayTasks()
