export const SIZE=4;
export const SOLUTION=[[0,0,1,1],[0,0,1,1],[2,2,3,3],[2,2,3,3]];
export function createInitialState(){return{regions:Array(16).fill(null),outcome:null,winner:null}}
export function toggleRegion(state,index){if(!Number.isInteger(index)||index<0||index>=16)throw new RangeError("Invalid cell");const regions=state.regions.slice();regions[index]=regions[index]===null?0:(regions[index]+1)%4;const solved=regions.every((v,i)=>v===SOLUTION[Math.floor(i/4)][i%4]);return{regions,outcome:solved?"win":null,winner:solved?"player":null}}
export function evaluateState(state){const solved=state.regions.every((v,i)=>v===SOLUTION[Math.floor(i/4)][i%4]);return solved?{outcome:"win",winner:"player"}:{outcome:null,winner:null}}
