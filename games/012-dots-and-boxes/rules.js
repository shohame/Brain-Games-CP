export const BLACK="b",WHITE="w";
export function createInitialState(){return{h:Array(12).fill(false),v:Array(12).fill(false),owners:Array(9).fill(null),turn:BLACK,outcome:null,winner:null}}
export function getLegalActions(state){if(state.outcome)return[];const actions=[];for(let i=0;i<state.h.length;i++)if(!state.h[i])actions.push({type:"h",index:i});for(let i=0;i<state.v.length;i++)if(!state.v[i])actions.push({type:"v",index:i});return actions}
function boxEdges(r,c){
 return {top:{type:"h",index:r*3+c},bottom:{type:"h",index:(r+1)*3+c},left:{type:"v",index:r*4+c},right:{type:"v",index:r*4+c+1}}
}
function edgeDrawn(state,edge){return edge.type==="h"?state.h[edge.index]:state.v[edge.index]}
export function evaluateState(state){const allDrawn=state.h.length===12&&state.h.every(Boolean)&&state.v.length===12&&state.v.every(Boolean);if(!allDrawn)return{outcome:null,winner:null};const counts={b:0,w:0};for(const owner of state.owners)if(owner)counts[owner]++;if(counts.b===counts.w)return{outcome:"draw",winner:null};return{outcome:"win",winner:counts.b>counts.w?BLACK:WHITE}}
export function applyAction(state,action){
 if(state.outcome)throw new Error("Game over");const legal=getLegalActions(state).some(a=>a.type===action?.type&&a.index===action?.index);if(!legal)throw new Error("Illegal edge");
 const h=state.h.slice(),v=state.v.slice(),owners=state.owners.slice();if(action.type==="h")h[action.index]=true;else v[action.index]=true;
 let closed=0;for(let r=0;r<3;r++)for(let c=0;c<3;c++){const box=r*3+c;if(owners[box])continue;const edges=boxEdges(r,c);if(Object.values(edges).every(edge=>edge.type==="h"?h[edge.index]:v[edge.index])){owners[box]=state.turn;closed++}}
 const next={h,v,owners,turn:closed>0?state.turn:state.turn===BLACK?WHITE:BLACK,outcome:null,winner:null};const result=evaluateState(next);return{...next,outcome:result.outcome,winner:result.winner}
}
export function chooseComputerMove(state,difficulty="easy",random=Math.random){const actions=getLegalActions(state);if(!actions.length)return null;for(const action of actions){const next=applyAction(state,action);if(next.owners.some((owner,i)=>owner===state.turn&&state.owners[i]!==state.turn))return action}if(difficulty==="easy")return actions[Math.floor(random()*actions.length)];return actions[Math.floor(random()*actions.length)]}
