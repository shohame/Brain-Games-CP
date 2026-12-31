export function createInitialState(){return{waste:5,peaks:[4,6,7,8],outcome:null}}
export function playCard(state,index){
 if(state.outcome)throw new Error("Game over");
 const card=state.peaks[index];if(!card||Math.abs(card-state.waste)!==1)throw new Error("Not adjacent");
 const peaks=state.peaks.map((v,i)=>i===index?null:v);
 return{waste:card,peaks,outcome:peaks.every(v=>v===null)? "win":null};
}
