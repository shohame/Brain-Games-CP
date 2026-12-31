export const SIZE=5;
export const WALLS=new Map([[4,1],[9,1],[20,1]]);
export const SOLUTION=new Set([0,6,12,18,24]);
export function createInitialState(){return{lamps:Array(25).fill(false),outcome:null,winner:null}}
export function toggleLamp(state,index){if(!Number.isInteger(index)||index<0||index>=25)throw new RangeError("Invalid cell");if(WALLS.has(index))throw new Error("Wall");const lamps=state.lamps.slice();lamps[index]=!lamps[index];const solved=lamps.every((v,i)=>SOLUTION.has(i)?v:!v);return{lamps,outcome:solved?"win":null,winner:solved?"player":null}}
export function evaluateState(state){const solved=state.lamps.every((v,i)=>SOLUTION.has(i)?v:!v);return solved?{outcome:"win",winner:"player"}:{outcome:null,winner:null}}
