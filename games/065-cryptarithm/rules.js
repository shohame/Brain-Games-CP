export function createInitialState(){return{letters:["S","E","N","D","M","O","R","Y"],equation:"SEND + MORE = MONEY",outcome:null}}
export function validateSolution(mapping){
 const letters=["S","E","N","D","M","O","R","Y"];
 for(const letter of letters){if(!Number.isInteger(mapping[letter])||mapping[letter]<0||mapping[letter]>9)throw new Error("Every letter needs a digit")}
 if(new Set(letters.map(l=>mapping[l])).size!==letters.length)throw new Error("Digits must be distinct");
 if(mapping.S===0||mapping.M===0)throw new Error("Leading letters cannot be zero");
 const word=(...letters)=>letters.reduce((n,l)=>n*10+mapping[l],0);
 if(word("S","E","N","D")+word("M","O","R","E")!==word("M","O","N","E","Y"))throw new Error("Equation does not balance");
 return true;
}
export function applyAttempt(state,mapping){if(state.outcome)throw new Error("Game over");try{validateSolution(mapping);return{...state,outcome:"win",error:null}}catch(error){return{...state,error:error.message}}}
