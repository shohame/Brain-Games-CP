export const SOLUTION={Red:"A",Blue:"B",Green:"C"};export function createInitialState(){return{answer:{},outcome:null}}
export function assign(state,color,letter){const answer={...state.answer,[color]:letter};const outcome=Object.keys(SOLUTION).every(c=>answer[c]===SOLUTION[c])?"win":Object.keys(answer).length===3?"loss":null;return{answer,outcome}}
