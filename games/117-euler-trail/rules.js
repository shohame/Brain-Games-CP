export function createInitialState(){return{edges:["A-B","B-C","C-D","D-A"],used:[],outcome:null}}
export function use(state,index){if(state.used.includes(index))throw new Error("Already used");const used=[...state.used,index];return{edges:state.edges,used,outcome:used.length===4?"win":null}}
