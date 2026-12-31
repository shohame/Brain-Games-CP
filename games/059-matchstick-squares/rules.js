export const SOLUTION=new Set([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23]);
export function createInitialState(){return{sticks:Array(24).fill(false),outcome:null,winner:null}}
export function toggleStick(state,index){if(!Number.isInteger(index)||index<0||index>=24)throw new RangeError("Invalid stick");const sticks=state.sticks.slice();sticks[index]=!sticks[index];const solved=sticks.every((v,i)=>SOLUTION.has(i)?v:!v);return{sticks,outcome:solved?"win":null,winner:solved?"player":null}}
export function evaluateState(state){const solved=state.sticks.every((v,i)=>SOLUTION.has(i)?v:!v);return solved?{outcome:"win",winner:"player"}:{outcome:null,winner:null}}
