export function createInitialState(){return{heaps:[3,5,7],player:"P1",outcome:null}}
export function applyMove(state,heap,count){
 if(state.outcome)throw new Error("Game over");
 if(!Number.isInteger(heap)||heap<0||heap>=state.heaps.length)throw new Error("Invalid heap");
 if(!Number.isInteger(count)||count<1||count>state.heaps[heap])throw new Error("Invalid count");
 const heaps=[...state.heaps];heaps[heap]-=count;
 const outcome=heaps.every(n=>n===0)?"win":null;
 return{heaps,player:state.player==="P1"?"P2":"P1",outcome,winner:outcome?state.player:null};
}
export function nimSum(heaps){return heaps.reduce((n,v)=>n^v,0)}
