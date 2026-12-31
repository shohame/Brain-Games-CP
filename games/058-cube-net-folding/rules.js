export const SOLUTION=new Set([0,1,2,7,8,13]);
export function createInitialState(){return{faces:Array(16).fill(false),outcome:null,winner:null}}
export function toggleFace(state,index){if(!Number.isInteger(index)||index<0||index>=16)throw new RangeError("Invalid face");const faces=state.faces.slice();faces[index]=!faces[index];const solved=faces.every((v,i)=>SOLUTION.has(i)?v:!v);return{faces,outcome:solved?"win":null,winner:solved?"player":null}}
export function evaluateState(state){const solved=state.faces.every((v,i)=>SOLUTION.has(i)?v:!v);return solved?{outcome:"win",winner:"player"}:{outcome:null,winner:null}}
