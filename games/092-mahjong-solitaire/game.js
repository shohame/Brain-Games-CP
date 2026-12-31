import{createInitialState,selectTile}from"./rules.js";import{gameTranslations}from"./i18n.js";
let state=createInitialState(),language="en";const t=k=>gameTranslations[language][k];
function render(){document.querySelectorAll("[data-i18n]").forEach(n=>n.textContent=t(n.dataset.i18n));const div=document.querySelector("#tiles");div.replaceChildren();state.tiles.forEach((tile,i)=>{if(state.removed.includes(i))return;const b=document.createElement("button");b.className="tile";b.textContent=tile;b.addEventListener("click",()=>{try{state=selectTile(state,i)}catch{}render()});div.append(b)});document.querySelector("#status").textContent=state.outcome==="win"?t("win"):""}
document.querySelector("#restart").addEventListener("click",()=>{state=createInitialState();render()});render();
