export const PEOPLE=[{id:"A",time:1},{id:"B",time:2},{id:"C",time:5},{id:"D",time:10}];
export function createInitialState(){return{left:["A","B","C","D"],right:[],torch:"left",elapsed:0,outcome:null}}
export function getLegalActions(state){
 if(state.outcome)return[];
 const source=state.torch==="left"?state.left:state.right;
 if(state.torch==="left"){
 const actions=[];for(let i=0;i<source.length;i++)actions.push([source[i]]);for(let i=0;i<source.length;i++)for(let j=i+1;j<source.length;j++)actions.push([source[i],source[j]]);return actions;
 }
 return source.map(id=>[id]);
}
export function applyAction(state,ids){
 if(state.outcome)throw new Error("Game over");
 if(!Array.isArray(ids)||ids.length<1||(state.torch==="left"&&ids.length>2)||(state.torch==="right"&&ids.length!==1))throw new Error("Invalid crossing");
 const source=state.torch==="left"?state.left:state.right;
 if(ids.some(id=>!source.includes(id))||new Set(ids).size!==ids.length)throw new Error("Invalid people");
 const times=ids.map(id=>PEOPLE.find(p=>p.id===id).time);
 const elapsed=state.elapsed+Math.max(...times);
 let left=[...state.left],right=[...state.right];
 if(state.torch==="left"){for(const id of ids){left=left.filter(v=>v!==id);right.push(id)}}
 else{for(const id of ids){right=right.filter(v=>v!==id);left.push(id)}}
 left.sort((a,b)=>PEOPLE.findIndex(p=>p.id===a)-PEOPLE.findIndex(p=>p.id===b));right.sort((a,b)=>PEOPLE.findIndex(p=>p.id===a)-PEOPLE.findIndex(p=>p.id===b));
 const outcome=right.length===4?"win":null;
 return{left,right,torch:state.torch==="left"?"right":"left",elapsed,outcome};
}
