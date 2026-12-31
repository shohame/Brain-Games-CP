export const TRIPLES=[[1,5,9],[1,6,8],[2,4,9],[2,5,8],[2,6,7],[3,4,8],[3,5,7],[4,5,6]];
export function createInitialState(){return{available:[1,2,3,4,5,6,7,8,9],owner:{P1:[],P2:[]},player:"P1",outcome:null}}
export function applyMove(state,value){
 if(state.outcome)throw new Error("Game over");
 if(!state.available.includes(value))throw new Error("Number unavailable");
 const available=state.available.filter(n=>n!==value),owner={...state.owner,[state.player]:[...state.owner[state.player],value]};
 const won=TRIPLES.some(t=>t.every(n=>owner[state.player].includes(n)));
 const outcome=won?"win":available.length===0?"draw":null;
 return{available,owner,player:state.player==="P1"?"P2":"P1",outcome,winner:won?state.player:null};
}
