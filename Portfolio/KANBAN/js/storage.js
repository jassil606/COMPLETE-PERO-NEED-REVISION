function saveAll(){
localStorage.setItem("boards",JSON.stringify(boards));
}

function loadAll(){
boards = JSON.parse(localStorage.getItem("boards")) || [];
activeBoard = boards.find(b=>b.id===localStorage.getItem("activeBoard")) || boards[0] || null;
localStorage.setItem("activeBoard", b.id);
}

function resetWorkspace(){
if(!confirm("Reset ALL boards?")) return;
localStorage.clear();
location.reload();
}
