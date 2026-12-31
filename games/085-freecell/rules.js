export function createInitialState(){return{tableau:[["AS"],["2S"],["3H"],["4H"],["5D"],["6D"],["7C"],["8C"]],free:[null,null,null,null],foundation:{S:0,H:0,D:0,C:0},outcome:null}}
export function moveTop(state,column){
 const card=state.tableau[column]?.at(-1);if(!card||state.outcome)throw new Error("Invalid move");
 const suit=card.at(-1),rank=card.startsWith("A")?1:Number.parseInt(card,10)||0;if(rank!==state.foundation[suit]+1)throw new Error("Invalid foundation move");
 const tableau=state.tableau.map((pile,i)=>i===column?pile.slice(0,-1):pile);
 const foundation={...state.foundation,[suit]:rank};
 const outcome=tableau.every(p=>p.length===0)? "win":null;
 return{...state,tableau,foundation,outcome};
}
