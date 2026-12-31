export function createInitialState(){return{pairs:[["0-1","1-2","2-3"],["1-1","2-2","3-3"]],selected:[],outcome:null}}
export function select(state,index){const selected=[...state.selected,index];return{selected,outcome:selected.length===6?"win":null}}
