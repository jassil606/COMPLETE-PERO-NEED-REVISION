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
