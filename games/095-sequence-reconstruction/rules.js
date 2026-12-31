export const TARGET=["A","B","C","D"];export function createInitialState(){return{order:["D","A","C","B"],selected:[],outcome:null}}
export function choose(state,symbol){const selected=[...state.selected,symbol];const index=selected.length-1;const outcome=selected[index]!==TARGET[index]?"loss":selected.length===TARGET.length?"win":null;return{...state,selected,outcome}}
