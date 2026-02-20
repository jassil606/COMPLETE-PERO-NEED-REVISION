function setTheme(theme){

const themes={
indigo:["#1e293b","#312e81"],
blue:["#0f172a","#1e40af"],
green:["#052e16","#14532d"],
sunset:["#2b0a0a","#7c2d12"]
};

document.documentElement.style.setProperty("--bg1",themes[theme][0]);
document.documentElement.style.setProperty("--bg2",themes[theme][1]);
}

function toggleTheme(){
document.body.classList.toggle("dark");
}

function applyBoardCover(cover){

const covers={
gradient1:"linear-gradient(135deg,#1e293b,#312e81)",
gradient2:"linear-gradient(135deg,#0f172a,#1e40af)",
gradient3:"linear-gradient(135deg,#052e16,#14532d)",
gradient4:"linear-gradient(135deg,#2b0a0a,#7c2d12)"
};

document.body.style.background = covers[cover];
}