export const PEOPLE=["A","a","B","b","C","c"];
export const PARTNER={A:"a",a:"A",B:"b",b:"B",C:"c",c:"C"};
export function createInitialState(){return{left:[...PEOPLE],right:[],boat:"left",outcome:null}}
export function isSafeBank(bank){
 for(const person of bank){
 if(person===person.toUpperCase())continue;
 const wife=person,husband=PARTNER[wife];
 if(!bank.includes(husband)&&bank.some(p=>p!==wife&&p===p.toUpperCase()))return false;
 }
 return true;
}
export function getLegalActions(state){
 if(state.outcome)return[];
 const source=state.boat==="left"?state.left:state.right,actions=[];
 for(let i=0;i<source.length;i++){actions.push([source[i]]);for(let j=i+1;j<source.length;j++)actions.push([source[i],source[j]])}
 return actions;
}
export function applyAction(state,ids){
 if(state.outcome)throw new Error("Game over");
 if(!Array.isArray(ids)||ids.length<1||ids.length>2||new Set(ids).size!==ids.length)throw new Error("Invalid boat load");
 const source=state.boat==="left"?state.left:state.right;
 if(ids.some(id=>!source.includes(id)))throw new Error("Person unavailable");
 let left=[...state.left],right=[...state.right];
 if(state.boat==="left"){for(const id of ids){left=left.filter(v=>v!==id);right.push(id)}}
 else{for(const id of ids){right=right.filter(v=>v!==id);left.push(id)}}
 if(!isSafeBank(left)||!isSafeBank(right))throw new Error("Unsafe state");
 const outcome=right.length===6?"win":null;
 return{left,right,boat:state.boat==="left"?"right":"left",outcome};
}
