export const SIZE=5;
export const CLUES={0:3,6:2,12:4,18:1,24:2};
export const SOLUTION=new Set([2,8,16,21,23]);
export function createInitialState(){return{shaded:Array(25).fill(false),outcome:null,winner:null}}
export function toggleCell(state,index){if(!Number.isInteger(index)||index<0||index>=25)throw new RangeError("Invalid cell");const shaded=state.shaded.slice();shaded[index]=!shaded[index];const solved=shaded.every((v,i)=>SOLUTION.has(i)?v:!v);return{shaded,outcome:solved?"win":null,winner:solved?"player":null}}
export function evaluateState(state){const solved=state.shaded.every((v,i)=>SOLUTION.has(i)?v:!v);return solved?{outcome:"win",winner:"player"}:{outcome:null,winner:null}}
