export function createInitialState(){return{path:[],outcome:null}}
export function visit(state,node){if(state.path.includes(node))throw new Error("Already visited");const path=[...state.path,node];return{path,outcome:path.length===5?"win":null}}
