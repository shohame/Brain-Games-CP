export function createInitialState(){return{bottom:[3,4,5],targetMiddle:[7,9],targetTop:16,outcome:null}}
export function validateSolution(values){
 if(values.length!==3)throw new Error("Enter three values");
 if(values.some(v=>!Number.isInteger(v)))throw new Error("Values must be integers");
 const [a,b,c]=[3,4,5];
 if(values[0]!==a+b||values[1]!==b+c)throw new Error("A middle value is incorrect");
 if(values[2]!==values[0]+values[1])throw new Error("The top value is incorrect");
 return true;
}
export function applyAttempt(state,values){if(state.outcome)throw new Error("Game over");try{validateSolution(values);return{...state,outcome:"win",error:null}}catch(error){return{...state,error:error.message}}}
