export const EDGES=[{id:"R",from:"g",to:"A",color:"red"},{id:"B",from:"A",to:"B",color:"blue"},{id:"G",from:"g",to:"C",color:"green"},{id:"Y",from:"C",to:"A",color:"yellow"}];
export function createInitialState(){return{active:["R","B","G","Y"],player:"P1",outcome:null}}
export function applyMove(state,id){
 if(state.outcome)throw new Error("Game over");
 if(!state.active.includes(id))throw new Error("Edge unavailable");
 let active=state.active.filter(v=>v!==id);
 let reachable=new Set(["g"]);let changed=true;
 while(changed){
  changed=false;
  for(const edge of EDGES){
   if(!active.includes(edge.id))continue;
   if(reachable.has(edge.from)){if(!reachable.has(edge.to)){reachable.add(edge.to);changed=true}}
   else if(reachable.has(edge.to)){if(!reachable.has(edge.from)){reachable.add(edge.from);changed=true}}
  }
 }
 active=active.filter(edgeId=>{const edge=EDGES.find(e=>e.id===edgeId);return reachable.has(edge.from)&&reachable.has(edge.to)});
 const outcome=active.length===0?"win":null;
 return{active,player:state.player==="P1"?"P2":"P1",outcome,winner:outcome?state.player:null};
}
