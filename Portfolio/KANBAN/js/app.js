const board = document.getElementById("board");
const boardTitle = document.getElementById("boardTitle");
const boardList = document.getElementById("boardList");
const welcome = document.getElementById("welcome");
const newBoard = document.getElementById("new board");

const modal = document.getElementById("modal");
const taskTitle = document.getElementById("taskTitle");
const taskDesc = document.getElementById("taskDesc");
const taskPriority = document.getElementById("taskPriority");
const taskDate = document.getElementById("taskDate");

const drawer = document.getElementById("drawer");
const drawerTitle = document.getElementById("drawerTitle");
const drawerDesc = document.getElementById("drawerDesc");
const drawerMeta = document.getElementById("drawerMeta");

function init(){
loadAll();
renderBoards();
renderDashboard();
render();
}

init();
