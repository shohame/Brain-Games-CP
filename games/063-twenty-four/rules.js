export function createInitialState(){return{numbers:[3,3,8,8],target:24,attempts:0,outcome:null}}
export function evaluateExpression(expression){
 const text=String(expression).replace(/\s+/g,"");
 if(!text||/[^0-9+\-*/().]/.test(text))throw new Error("Invalid characters");
 let i=0;
 const number=()=>{let start=i;while(i<text.length&&/[0-9.]/.test(text[i]))i++;if(start===i)throw new Error("Invalid expression");const value=Number(text.slice(start,i));if(!Number.isFinite(value))throw new Error("Invalid number");return value};
 const parseFactor=()=>{if(text[i]==="-"){i++;return-parseFactor()}if(text[i]==="+"){i++;return parseFactor()}if(text[i]==="("){i++;const value=parseSum();if(text[i]!==")")throw new Error("Missing parenthesis");i++;return value}return number()};
 const parseProduct=()=>{let value=parseFactor();while(text[i]==="*"||text[i]==="/"){const op=text[i++];const next=parseFactor();if(op==="*" )value*=next;else{if(next===0)throw new Error("Division by zero");value/=next}}return value};
 const parseSum=()=>{let value=parseProduct();while(text[i]==="+"||text[i]==="-"){const op=text[i++];const next=parseProduct();value=op==="+"?value+next:value-next}return value};
 const value=parseSum();if(i!==text.length)throw new Error("Invalid expression");return value;
}
export function validateSolution(expression,numbers,target=24){
 const text=String(expression).replace(/\s+/g,"");
 const used=(text.match(/\d+(?:\.\d+)?/g)||[]).map(Number).sort((a,b)=>a-b);
 const required=[...numbers].sort((a,b)=>a-b);
 if(used.length!==required.length||used.some((n,i)=>n!==required[i]))throw new Error("Use each supplied number exactly once");
 const value=evaluateExpression(text);
 if(Math.abs(value-target)>1e-9)throw new Error("Expression does not reach the target");
 return true;
}
export function applyAttempt(state,expression){if(state.outcome)throw new Error("Game over");const attempts=state.attempts+1;try{validateSolution(expression,state.numbers,state.target);return{...state,attempts,outcome:"win"}}catch(error){return{...state,attempts,outcome:attempts>=10?"draw":null,error:error.message}}}
