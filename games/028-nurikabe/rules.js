export const SIZE=5;
export const CLUES={0:3,5:2,12:4,19:1,24:2};
export const SOLUTION=new Set([1,2,6,8,13,16,18,21,22]);
export function createInitialState(){return{shaded:Array(25).fill(false),outcome:null,winner:null}}
export function toggleCell(state,index){if(!Number.isInteger(index)||index<0||index>=25)throw new RangeError("Invalid cell");const shaded=state.shaded.slice();shaded[index]=!shaded[index];return{shaded,outcome:null,winner:null}}
export function evaluateState(state){const exact=state.shaded.every((v,i)=>SOLUTION.has(i)?v:!v);return exact?{outcome:"win",winner:"player"}:{outcome:null,winner:null}}
