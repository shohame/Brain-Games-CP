export const SEQUENCE=[1,3,5];export function createInitialState(){return{input:[],outcome:null}}
export function enter(state,n){const input=[...state.input,n];const expected=SEQUENCE[input.length-1];const outcome=expected!==n?"loss":input.length===SEQUENCE.length?"win":null;return{input,outcome}}
