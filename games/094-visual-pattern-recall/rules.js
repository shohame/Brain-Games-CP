export const PATTERN=[0,2,4,6,8];export function createInitialState(){return{selected:[],outcome:null}}
export function toggle(state,index){if(state.selected.includes(index))return state;const selected=[...state.selected,index];const outcome=selected.length===PATTERN.length&&PATTERN.every(n=>selected.includes(n))?"win":selected.length===PATTERN.length?"loss":null;return{selected,outcome}}
