export const SOLUTION=[[1,1,2,2,2],[1,1,2,2,2],[3,3,3,4,4],[3,3,3,4,4]];
export function createInitialState(){return{regions:Array(20).fill(0),outcome:null,winner:null}}
export function toggleRegion(state,index){if(!Number.isInteger(index)||index<0||index>=20)throw new RangeError("Invalid cell");const regions=state.regions.slice();regions[index]=(regions[index]+1)%5;const solved=regions.every((v,i)=>v===SOLUTION[Math.floor(i/5)][i%5]);return{regions,outcome:solved?"win":null,winner:solved?"player":null}}
export function evaluateState(state){const solved=state.regions.every((v,i)=>v===SOLUTION[Math.floor(i/5)][i%5]);return solved?{outcome:"win",winner:"player"}:{outcome:null,winner:null}}
