export const SIZE=5;
export const OPEN=new Set([0,1,2,3,4,5,10,15,20,21,22,23,24]);
export function createInitialState(){return{player:0,exit:24,outcome:null,winner:null}}
export function getLegalActions(state){if(state.outcome)return[];const r=Math.floor(state.player/SIZE),c=state.player%SIZE,actions=[];for(const[dr,dc]of[[-1,0],[1,0],[0,-1],[0,1]]){const rr=r+dr,cc=c+dc;if(rr>=0&&rr<SIZE&&cc>=0&&cc<SIZE){const to=rr*SIZE+cc;if(OPEN.has(to))actions.push(to)}}return actions}
export function applyAction(state,to){if(!getLegalActions(state).includes(to))throw new Error("Wall or illegal move");const outcome=to===state.exit?"win":null;return{player:to,exit:state.exit,outcome,winner:outcome?"player":null}}
export function evaluateState(state){return state.player===state.exit?{outcome:"win",winner:"player"}:{outcome:null,winner:null}}
