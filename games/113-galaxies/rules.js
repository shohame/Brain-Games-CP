export function createInitialState(){return{cells:new Set([0,1,4,5]),outcome:null}}
export function toggle(state,index){const cells=new Set(state.cells);cells.has(index)?cells.delete(index):cells.add(index);return{cells,outcome:cells.size===4?"win":null}}
