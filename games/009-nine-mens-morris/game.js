import {createInitialState,getLegalActions,applyAction,chooseComputerMove,getPieceCount} from "./rules.js";
import {gameTranslations} from "./i18n.js";
import {safeRead,safeWrite,SETTINGS_KEY,getGameKey} from "../../shared/js/storage.js";
const settings=safeRead(SETTINGS_KEY,{});let language=settings.language==="he"?"he":"en",mode="computer",state=createInitialState(),selected=null,aiTimer=null;
function t(k){return gameTranslations[language][k]}function applyTheme(theme){document.documentElement.dataset.theme=theme==="system"?(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"):theme}
const coordinates=[
[5,5],[50,5],[95,5],[95,50],[95,95],[50,95],[5,95],[5,50],
[25,25],[50,25],[75,25],[75,50],[75,75],[50,75],[25,75],[25,50],
[38,38],[50,38],[62,38],[62,50],[62,62],[50,62],[38,62],[38,50]];
const points=document.querySelector("#points");
for(let i=0;i<24;i++){const b=document.createElement("button");b.className="point";b.type="button";b.dataset.point=i;b.style.left=`${coordinates[i][0]}%`;b.style.top=`${coordinates[i][1]}%`;b.addEventListener("click",()=>clickPoint(i));points.append(b)}
function statusText(){if(state.outcome==="win")return t(state.winner==="b"?"winBlack":"winWhite");if(state.removeRequired)return t("remove");if(state.unplaced[state.turn]>0)return t("place");return t("move")}
function render(){
 document.querySelectorAll("[data-i18n]").forEach(n=>n.textContent=t(n.dataset.i18n));document.querySelector("#language-select").value=language;document.querySelector("#theme-select").value=settings.theme||"system";
 const actions=getLegalActions(state);document.querySelectorAll(".point").forEach((b,i)=>{b.replaceChildren();b.classList.toggle("selected",selected===i);b.classList.toggle("legal",actions.some(a=>(a.to===i)||(a.from===i)||(a.type==="remove"&&a.from===i)));const p=state.board[i];if(p){const d=document.createElement("span");d.className=`piece ${p}`;b.append(d)}});
 document.querySelector("#status").textContent=state.outcome?`${t(state.winner==="b"?"winBlack":"winWhite")} · ${t(state.turn==="b"?"turnBlack":"turnWhite")}`:`${t(state.turn==="b"?"turnBlack":"turnWhite")} · ${statusText()}`;safeWrite(getGameKey("009"),state)
}
function apply(action){state=applyAction(state,action);selected=null;render();scheduleAi()}
function clickPoint(point){
 if(state.outcome)return;if(mode==="computer"&&state.turn==="w")return;
 if(state.removeRequired){const action=getLegalActions(state).find(a=>a.type==="remove"&&a.from===point);if(action)apply(action);return}
 if(state.unplaced[state.turn]>0){const action=getLegalActions(state).find(a=>a.type==="place"&&a.to===point);if(action)apply(action);return}
 if(selected===null){if(state.board[point]===state.turn){selected=point;render()}return}
 const action=getLegalActions(state).find(a=>a.type==="move"&&a.from===selected&&a.to===point);if(action)apply(action);else if(state.board[point]===state.turn){selected=point;render()}
}
function scheduleAi(){if(aiTimer)clearTimeout(aiTimer);if(mode!=="computer"||state.turn==="b"||state.outcome)return;aiTimer=setTimeout(()=>{aiTimer=null;const action=chooseComputerMove(state,"medium");if(action)apply(action)},320)}
document.querySelector("#restart").addEventListener("click",()=>{state=createInitialState();selected=null;render();scheduleAi()});document.querySelector("#mode").addEventListener("change",e=>{mode=e.target.value;state=createInitialState();selected=null;render();scheduleAi()});document.querySelector("#language-select").addEventListener("change",e=>{language=e.target.value;settings.language=language;safeWrite(SETTINGS_KEY,settings);document.documentElement.lang=language;document.documentElement.dir=language==="he"?"rtl":"ltr";render()});document.querySelector("#theme-select").addEventListener("change",e=>{settings.theme=e.target.value;safeWrite(SETTINGS_KEY,settings);applyTheme(settings.theme)});
document.documentElement.lang=language;document.documentElement.dir=language==="he"?"rtl":"ltr";applyTheme(settings.theme||"system");render();
