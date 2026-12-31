export const SEQUENCE=["A","B","C","D"];
export function createInitialState(){return{sequence:[...SEQUENCE],input:[],outcome:null}}
export function submitSymbol(state,symbol){if(state.outcome)throw new Error("Game over");const input=[...state.input,symbol];const index=input.length-1;if(input[index]!==state.sequence[index])return{...state,input,outcome:"loss"};const outcome=input.length===state.sequence.length?"win":null;return{...state,input,outcome}}
export function resetInput(state){return{...state,input:[],outcome:null}}
