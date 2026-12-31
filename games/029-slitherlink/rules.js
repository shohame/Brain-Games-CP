export const SIZE=4;
export const CLUES=[[1,2,1,1],[2,3,2,1],[1,2,2,1],[2,1,1,2]];
export const SOLUTION=new Set([0,1,2,3,4,7,8,11,12,13,14,15]);
export function createInitialState(){return{loop:Array(SIZE*SIZE).fill(false),outcome:null,winner:null}}
export function toggleCell(state,index){if(!Number.isInteger(index)||index<0||index>=SIZE*SIZE)throw new RangeError("Invalid cell");const loop=state.loop.slice();loop[index]=!loop[index];const solved=loop.every((v,i)=>SOLUTION.has(i)?v:!v);return{loop,outcome:solved?"win":null,winner:solved?"player":null}}
export function evaluateState(state){const solved=state.loop.every((v,i)=>SOLUTION.has(i)?v:!v);return solved?{outcome:"win",winner:"player"}:{outcome:null,winner:null}}
