export function createInitialState(){return{pins:[true,true,true,true,true,true,true,true,true,true],player:"P1",outcome:null}}
export function applyMove(state,index,count){
 if(state.outcome)throw new Error("Game over");
 if(!Number.isInteger(index)||index<0||index>=state.pins.length)throw new Error("Invalid pin");
 if(count!==1&&count!==2)throw new Error("Invalid count");
 if(count===2&&(!state.pins[index]||index+1>=state.pins.length||!state.pins[index+1]))throw new Error("Invalid pair");
 if(count===1&&!state.pins[index])throw new Error("Pin already down");
 const pins=[...state.pins];pins[index]=false;if(count===2)pins[index+1]=false;
 const outcome=pins.every(pin=>!pin)? "win":null;
 return{pins,player:state.player==="P1"?"P2":"P1",outcome,winner:outcome?state.player:null};
}
