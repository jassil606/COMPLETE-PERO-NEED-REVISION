/* TASK */
function createTask(task,columnId){

const list=document.getElementById(columnId);

const div=document.createElement("div");
div.className="task "+task.priority;
div.draggable=true;

div.innerHTML=`
<strong>${task.title}</strong>
<div>${task.date || ""}</div>

<div class="label">${task.priority}</div>

<div class="task-preview">
${task.desc ? task.desc.substring(0,60) + "..." : ""}
</div>

<div class="task-actions">
<button onclick="editTask('${columnId}',${task.id})">✏️</button>
<button onclick="deleteTask('${columnId}',${task.id})">🗑</button>
</div>
`;

div.addEventListener("click",()=>openDrawer(task));

div.addEventListener("dragstart",(e)=>{
draggedTask = task.id;
sourceColumn = columnId;
e.dataTransfer.setData("text/plain", task.id);
});

/* ADD THIS */
div.addEventListener("dragend",()=>{
draggedTask=null;
sourceColumn=null;
});

list.appendChild(div);
}

/* DELETE */
function deleteTask(column,id){

if(!confirm("Delete this task?")) return;

const col=activeBoard.columns.find(c=>c.id===column);
col.tasks=col.tasks.filter(t=>t.id!==id);

render();
}

/* EDIT */
function editTask(column,id){

editing=true;
editColumn=column;
editTaskId=id;

const col=activeBoard.columns.find(c=>c.id===column);
const task=col.tasks.find(t=>t.id===id);

taskTitle.value=task.title;
taskDesc.value=task.desc || "";
taskPriority.value=task.priority;
taskDate.value=task.date || "";

modal.style.display="flex";
}

/* SAVE */
function saveTask(){

const title=taskTitle.value.trim();
if(!title) return;

if(editing){

const col=activeBoard.columns.find(c=>c.id===editColumn);
const task=col.tasks.find(t=>t.id===editTaskId);

task.title=title;
task.desc=taskDesc.value;
task.priority=taskPriority.value;
task.date=taskDate.value;

editing=false;

}else{

const col=activeBoard.columns.find(c=>c.id===currentColumn);

col.tasks.push({
id:Date.now(),
title,
desc:taskDesc.value,
priority:taskPriority.value,
date:taskDate.value
});
}

closeModal();
render();
}

/* MODAL */
function openModal(col){
currentColumn=col;
modal.style.display="flex";
}

function closeModal(){
modal.style.display="none";
editing=false;

taskTitle.value="";
taskDesc.value="";
taskDate.value="";
}


/* DRAWER */
function openDrawer(task){

drawer.classList.add("open");

drawerTitle.innerText=task.title;
drawerDesc.innerText=task.desc || "No description";

drawerMeta.innerHTML=`
Priority: ${task.priority}<br>
Date: ${task.date || "None"}
`;
}

function closeDrawer(){
drawer.classList.remove("open");
}

