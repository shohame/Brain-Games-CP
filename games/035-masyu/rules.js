export const SIZE=5;
export const CIRCLES={6:"b",18:"w",8:"w",16:"b"};
export const SOLUTION=new Set([0,1,2,3,4,5,9,10,14,15,19,20,21,22,23,24]);
export function createInitialState(){return{loop:Array(25).fill(false),outcome:null,winner:null}}
export function toggleCell(state,index){if(!Number.isInteger(index)||index<0||index>=25)throw new RangeError("Invalid cell");const loop=state.loop.slice();loop[index]=!loop[index];const solved=loop.every((v,i)=>SOLUTION.has(i)?v:!v);return{loop,outcome:solved?"win":null,winner:solved?"player":null}}
export function evaluateState(state){const solved=state.loop.every((v,i)=>SOLUTION.has(i)?v:!v);return solved?{outcome:"win",winner:"player"}:{outcome:null,winner:null}}
