/* CREATE BOARD */
function createBoard(){

let name = prompt("Board name:");
if(!name) return;

name = name.trim();
if(name==="") return;

const newBoard={
id:Date.now(),
name,
columns:[
{id:"todo",name:"To Do",color:"#60a5fa",tasks:[]},
{id:"progress",name:"In Progress",color:"#f59e0b",tasks:[]},
{id:"done",name:"Done",color:"#22c55e",tasks:[]}
]
};

boards.push(newBoard);
activeBoard=newBoard;

saveAll();
renderBoards();   // FIRST
render();         // SECOND
}

/* RENDER */
function render(){

/* EMPTY STATE */
if(!activeBoard){

welcome.style.display="flex";
board.style.display="none";
boardTitle.innerText="No Board Selected";

board.innerHTML = `
<div style="opacity:.6;padding:40px;text-align:center;">
No boards yet.<br>
Click <b>+ Board</b> to create one.
</div>`;
return;
}

/* HAS BOARD */
welcome.style.display="none";
board.style.display="flex";

/* ORIGINAL CODE CONTINUES */
board.innerHTML="";
boardTitle.innerText=activeBoard.name;
boardTitle.ondblclick=()=>renameBoard(activeBoard.id);


activeBoard.columns.forEach(col => {

const column = document.createElement("div");
column.className = "column";

column.style.borderTop = "4px solid " + col.color;

column.innerHTML = `
<h3 class="column-title" ondblclick="renameColumn('${col.id}')">
${col.name}
<div>
<button onclick="openModal('${col.id}')">+</button>
<button onclick="deleteColumn('${col.id}')">🗑</button>
</div>
</h3>

<div class="task-list" id="${col.id}" style="min-height:250px;"></div>
`;

board.appendChild(column);

const list=document.getElementById(col.id);

list.addEventListener("dragover",e=>e.preventDefault());
list.addEventListener("drop",(e)=>{
e.preventDefault();
moveTask(col.id);
});

col.tasks.forEach(task=>{
createTask(task,col.id);
});

});

saveAll();
}

/* BOARD LIST + DRAG SORT */
function renderBoards(){

boardList.innerHTML="";

boards.forEach(b=>{

const div=document.createElement("div");
div.className="board-item";

if(activeBoard && activeBoard.id===b.id){
div.classList.add("active-board");
}

div.innerHTML=`
<span>${b.name}</span>
<div class="board-actions">
<button onclick="renameBoard(${b.id})">✏️</button>
<button onclick="deleteBoard(${b.id})">🗑</button>
</div>
`;

div.onclick=(e)=>{
if(e.target.tagName==="BUTTON") return;

activeBoard = b;

render();   // render first
saveAll();
};

boardList.appendChild(div);

});
}

/* FLIP DRAG */
function moveTask(targetColumn){

if(!draggedTask) return;

const source = activeBoard.columns.find(c=>c.id===sourceColumn);
const target = activeBoard.columns.find(c=>c.id===targetColumn);

const taskIndex = source.tasks.findIndex(t=>t.id===draggedTask);
if(taskIndex === -1) return;

const task = source.tasks.splice(taskIndex,1)[0];
target.tasks.push(task);

draggedTask=null;

render();
}

/* Rename Board*/
function renameBoard(id){

let board=boards.find(b=>b.id===id);

let newName=prompt("Rename board:",board.name);

if(!newName) return;

board.name=newName;

saveAll();
renderBoards();
render();
}

function deleteBoard(id){

// allow deleting last board

boards = boards.filter(b=>b.id!==id);

activeBoard = boards[0] || null;

saveAll();
renderBoards();

if(activeBoard){
render();
}else{
board.innerHTML = `
<div style="opacity:.6;padding:40px;text-align:center;">
No boards left.<br>
Create a new board.
</div>`;
}
}

/* ADD COLUMN BUTTON */
const addCol = document.createElement("div");
addCol.className="column";
addCol.style.cursor="pointer";
addCol.style.opacity=".6";

addCol.innerHTML = `
<h3 style="text-align:center">+ Add Column</h3>
`;

addCol.onclick = addColumn;

board.appendChild(addCol);


function deleteColumn(id){

if(activeBoard.columns.length <= 1){
alert("You must keep at least one column.");
return;
}

if(!confirm("Delete this column and all tasks?")) return;

activeBoard.columns =
activeBoard.columns.filter(c=>c.id!==id);

render();
}

function renameColumn(id){

const col = activeBoard.columns.find(c=>c.id===id);
if(!col) return;

let newName = prompt("Rename column:", col.name);
if(!newName) return;

col.name = newName;

saveAll();
render();
}

/* CSV */
function exportCSV(){

let rows=["Title,Column,Date"];

activeBoard.columns.forEach(col=>{
col.tasks.forEach(t=>{
rows.push(`${t.title},${col.name},${t.date || ""}`);
});
});

const blob=new Blob([rows.join("\n")],{type:"text/csv"});
const url=URL.createObjectURL(blob);

const a=document.createElement("a");
a.href=url;
a.download="kanban.csv";
a.click();
}

/* ADD COLUMN */
function addColumn(){

if(!activeBoard) return;

let name = prompt("Column name:");
if(!name) return;

name = name.trim();
if(name==="") return;

activeBoard.columns.push({
id:"col_"+Date.now(),
name,
color:"#a78bfa",
tasks:[]
});

saveAll();
render();
}