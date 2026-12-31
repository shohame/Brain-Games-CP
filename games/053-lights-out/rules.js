export const SIZE=5;
export function createInitialState(){const lights=Array(25).fill(false);for(const i of[1,2,6,7,12,16,18,20,22,23])lights[i]=true;return{lights,outcome:null,winner:null}}
export function toggleCell(state,index){if(!Number.isInteger(index)||index<0||index>=25)throw new RangeError("Invalid cell");const lights=state.lights.slice(),r=Math.floor(index/SIZE),c=index%SIZE;for(const[dr,dc]of[[0,0],[-1,0],[1,0],[0,-1],[0,1]]){const rr=r+dr,cc=c+dc;if(rr>=0&&rr<SIZE&&cc>=0&&cc<SIZE){const i=rr*SIZE+cc;lights[i]=!lights[i]}}const outcome=lights.every(v=>v===false)?"win":null;return{lights,outcome,winner:outcome?"player":null}}
export function evaluateState(state){return state.lights.every(v=>v===false)?{outcome:"win",winner:"player"}:{outcome:null,winner:null}}
