export function createInitialState(){return{size:3,target:15,outcome:null}}
export function validateSolution(values){
 if(values.length!==9)throw new Error("Enter nine values");
 if(values.some(v=>!Number.isInteger(v)||v<1||v>9))throw new Error("Values must be integers from 1 to 9");
 if(new Set(values).size!==9)throw new Error("Use every number once");
 for(let r=0;r<3;r++)if(values[r*3]+values[r*3+1]+values[r*3+2]!==15)throw new Error("A row is not 15");
 for(let c=0;c<3;c++)if(values[c]+values[c+3]+values[c+6]!==15)throw new Error("A column is not 15");
 if(values[0]+values[4]+values[8]!==15||values[2]+values[4]+values[6]!==15)throw new Error("A diagonal is not 15");
 return true;
}
export function applyAttempt(state,values){if(state.outcome)throw new Error("Game over");try{validateSolution(values);return{...state,outcome:"win",error:null}}catch(error){return{...state,error:error.message}}}
