export function createInitialState(){return{heaps:[8,13],player:"P1",outcome:null}}
export function applyMove(state,mode,count){
 if(state.outcome)throw new Error("Game over");
 if(!Number.isInteger(count)||count<1)throw new Error("Invalid count");
 const heaps=[...state.heaps];
 if(mode==="first"){if(count>heaps[0])throw new Error("Invalid count");heaps[0]-=count}
 else if(mode==="second"){if(count>heaps[1])throw new Error("Invalid count");heaps[1]-=count}
 else if(mode==="both"){if(count>heaps[0]||count>heaps[1])throw new Error("Invalid count");heaps[0]-=count;heaps[1]-=count}
 else throw new Error("Invalid move");
 const outcome=heaps.every(n=>n===0)?"win":null;
 return{heaps,player:state.player==="P1"?"P2":"P1",outcome,winner:outcome?state.player:null};
}
