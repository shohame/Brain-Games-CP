export function createInitialState(){return{grid:[1,2,3,2,3,1,3,1,2],outcome:null}}
export function setCell(state,index,value){const grid=[...state.grid];grid[index]=value;const win=[1,2,3,2,3,1,3,1,2].every((v,i)=>grid[i]===v);return{grid,outcome:win?"win":null}}
