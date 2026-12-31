export function createInitialState(){return{nodes:[{id:1,degree:0,x:35,y:50},{id:2,degree:0,x:65,y:50}],edges:[],player:"P1",outcome:null}}
export function applyMove(state,from,to){
 if(state.outcome)throw new Error("Game over");
 const a=state.nodes.find(n=>n.id===from),b=state.nodes.find(n=>n.id===to);
 if(!a||!b||from===to||a.degree>=3||b.degree>=3)throw new Error("Invalid move");
 const key=[from,to].sort((x,y)=>x-y).join("-");
 if(state.edges.some(edge=>edge.key===key))throw new Error("Edge already exists");
 const nodes=state.nodes.map(n=>n.id===from||n.id===to?{...n,degree:n.degree+1}:n);
 const id=Math.max(...nodes.map(n=>n.id))+1;
 nodes.push({id,degree:2,x:(a.x+b.x)/2,y:(a.y+b.y)/2});
 const edges=[...state.edges,{from,to,key}];
 const outcome=nodes.every(n=>n.degree>=3)&&edges.length>0?"win":null;
 return{nodes,edges,player:state.player==="P1"?"P2":"P1",outcome,winner:outcome?state.player:null};
}
