import { createInitialState,getLegalActions,applyAction,chooseComputerMove } from "./rules.js";
import { gameTranslations } from "./i18n.js";
import { safeRead,safeWrite,SETTINGS_KEY,getGameKey } from "../../shared/js/storage.js";
const settings=safeRead(SETTINGS_KEY,{});
let language=settings.language==="he"?"he":"en";
let mode="computer",difficulty="medium",state=createInitialState(),selected=null,aiTimer=null;
function t(key){return gameTranslations[language][key]}
function applyTheme(theme){const resolved=theme==="system"?(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"):theme;document.documentElement.dataset.theme=resolved}
const symbols={wK:"♔",wQ:"♕",wR:"♖",wB:"♗",wN:"♘",wP:"♙",bK:"♚",bQ:"♛",bR:"♜",bB:"♝",bN:"♞",bP:"♟"};
const boardElement=document.querySelector(".board");
for(let index=0;index<64;index+=1){const square=document.createElement("button");square.className="square";square.type="button";square.dataset.index=String(index);square.setAttribute("role","gridcell");boardElement.append(square)}
function statusText(){if(state.outcome==="win")return t(state.winner==="w"?"winWhite":"winBlack");if(state.outcome==="draw")return t("draw");return t(state.turn==="w"?"turnWhite":"turnBlack")}
function render(){
 document.querySelectorAll("[data-i18n]").forEach(node=>node.textContent=t(node.dataset.i18n));
 document.querySelector("#language-select").value=language;document.querySelector("#theme-select").value=settings.theme||"system";document.querySelector("#difficulty").disabled=mode!=="computer";
 const legal=getLegalActions(state);
 document.querySelectorAll(".square").forEach((square,index)=>{
  const row=Math.floor(index/8),column=index%8;square.className=`square ${(row+column)%2?"dark":"light"}${selected===index?" selected":""}`;
  square.replaceChildren();const piece=state.board[index];
  if(piece){square.classList.add(piece[0]==="w"?"white-piece":"black-piece");square.textContent=symbols[piece]}
  square.classList.toggle("legal",selected!==null&&legal.some(action=>action.from===selected&&action.to===index));
 });
 document.querySelector("#status").textContent=statusText();safeWrite(getGameKey("006"),state);
}
function cancelAi(){if(aiTimer)clearTimeout(aiTimer);aiTimer=null}
function scheduleAi(){cancelAi();if(mode!=="computer"||state.turn!== "b"||state.outcome)return;aiTimer=setTimeout(()=>{aiTimer=null;const action=chooseComputerMove(state,difficulty);if(action){state=applyAction(state,action);selected=null;render()}},320)}
function restart(){cancelAi();state=createInitialState();selected=null;render()}
document.querySelectorAll(".square").forEach(square=>square.addEventListener("click",()=>{
 const index=Number(square.dataset.index);if(state.outcome)return;if(mode==="computer"&&state.turn!=="w")return;
 if(selected===null){const piece=state.board[index];if(piece?.[0]===state.turn)selected=index;render();return}
 const action=getLegalActions(state).find(candidate=>candidate.from===selected&&candidate.to===index);
 if(action){try{state=applyAction(state,{...action,promotion:action.promotion||null});selected=null;render();scheduleAi()}catch{selected=null;render()}}
 else if(state.board[index]?.[0]===state.turn){selected=index;render()}
}));
document.querySelector("#restart").addEventListener("click",()=>{restart();scheduleAi()});
document.querySelector("#mode").addEventListener("change",event=>{mode=event.target.value;restart();scheduleAi()});
document.querySelector("#difficulty").addEventListener("change",event=>{difficulty=event.target.value});
document.querySelector("#language-select").addEventListener("change",event=>{language=event.target.value;settings.language=language;safeWrite(SETTINGS_KEY,settings);document.documentElement.lang=language;document.documentElement.dir=language==="he"?"rtl":"ltr";render()});
document.querySelector("#theme-select").addEventListener("change",event=>{settings.theme=event.target.value;safeWrite(SETTINGS_KEY,settings);applyTheme(settings.theme)});
document.documentElement.lang=language;document.documentElement.dir=language==="he"?"rtl":"ltr";applyTheme(settings.theme||"system");render();
