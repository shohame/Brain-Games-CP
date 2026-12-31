export const SIZE=5,TREE=new Set([0,6,12,18,24]),TENT=new Set([1,3,10,13,23]);
export function createInitialState(){return{tents:Array(25).fill(false),outcome:null,winner:null}}
export function toggleTent(state,index){if(!Number.isInteger(index)||index<0||index>=25)throw new RangeError("Invalid cell");if(TREE.has(index))throw new Error("Tree");const tents=state.tents.slice();tents[index]=!tents[index];const result=evaluateState({tents,outcome:null,winner:null});return{tents,outcome:result.outcome,winner:result.winner}}
export function evaluateState(state){const exact=state.tents.every((v,i)=>TENT.has(i)?v:!v);return exact?{outcome:"win",winner:"player"}:{outcome:null,winner:null}}
