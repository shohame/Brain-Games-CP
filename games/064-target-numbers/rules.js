export function createInitialState(){return{numbers:[100,25,10,5,3,1],target:462,attempts:0,outcome:null}}
export function evaluateExpression(expression){
 const text=String(expression).replace(/\s+/g,"");
 if(!text||/[^0-9+\-*/().]/.test(text))throw new Error("Invalid characters");
 let i=0;
 const number=()=>{const start=i;while(i<text.length&&/[0-9.]/.test(text[i]))i++;if(start===i)throw new Error("Invalid expression");const value=Number(text.slice(start,i));if(!Number.isFinite(value))throw new Error("Invalid number");return value};
 const factor=()=>{if(text[i]==="-"){i++;return-factor()}if(text[i]==="+"){i++;return factor()}if(text[i]==="("){i++;const value=sum();if(text[i]!==")")throw new Error("Missing parenthesis");i++;return value}return number()};
 const product=()=>{let value=factor();while(text[i]==="*"||text[i]==="/"){const op=text[i++];const next=factor();if(op==="*")value*=next;else{if(next===0)throw new Error("Division by zero");value/=next}}return value};
 const sum=()=>{let value=product();while(text[i]==="+"||text[i]==="-"){const op=text[i++];const next=product();value=op==="+"?value+next:value-next}return value};
 const value=sum();if(i!==text.length)throw new Error("Invalid expression");return value;
}
export function validateSolution(expression,numbers,target){
 const text=String(expression).replace(/\s+/g,"");
 const used=(text.match(/\d+(?:\.\d+)?/g)||[]).map(Number);
 const available=[...numbers].map(String);
 for(const number of used){const index=available.indexOf(String(number));if(index<0)throw new Error("A number was used that is not available");available.splice(index,1)}
 const value=evaluateExpression(text);
 if(Math.abs(value-target)>1e-9)throw new Error("Expression does not reach the target");
 return true;
}
export function applyAttempt(state,expression){if(state.outcome)throw new Error("Game over");try{validateSolution(expression,state.numbers,state.target);return{...state,attempts:state.attempts+1,outcome:"win"}}catch(error){return{...state,attempts:state.attempts+1,error:error.message}}}
