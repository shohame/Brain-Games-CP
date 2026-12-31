export const SIZE=8;
export function createInitialState(){const visited=Array(64).fill(false);visited[0]=true;return{visited,position:0,outcome:null,winner:null}}
export function getLegalActions(state){if(state.outcome)return[];const r=Math.floor(state.position/SIZE),c=state.position%SIZE,actions=[];for(const[dr,dc]of[[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]]){const rr=r+dr,cc=c+dc;if(rr>=0&&rr<SIZE&&cc>=0&&cc<SIZE){const to=rr*SIZE+cc;if(!state.visited[to])actions.push(to)}}return actions}
export function applyAction(state,to){if(!getLegalActions(state).includes(to))throw new Error("Illegal move");const visited=state.visited.slice();visited[to]=true;const count=visited.filter(Boolean).length;const outcome=count===64?"win":null;return{visited,position:to,outcome,winner:outcome?"player":null}}
export function evaluateState(state){return state.visited.filter(Boolean).length===64?{outcome:"win",winner:"player"}:{outcome:null,winner:null}}
