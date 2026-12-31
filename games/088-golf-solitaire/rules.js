export function createInitialState(){return{waste:5,tableau:[4,6,7,8],outcome:null}}
export function playCard(state,index){
 if(state.outcome)throw new Error("Game over");
 const card=state.tableau[index];if(!card||Math.abs(card-state.waste)!==1)throw new Error("Card not adjacent");
 const tableau=state.tableau.map((v,i)=>i===index?null:v);
 const outcome=tableau.every(v=>v===null)? "win":null;
 return{waste:card,tableau,outcome};
}
