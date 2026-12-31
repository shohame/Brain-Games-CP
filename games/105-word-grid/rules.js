export const GRID=["C","A","T","D","O","G","B","I","R"];export function createInitialState(){return{path:[],outcome:null}}
export function select(state,index){if(index<0||index>=9||state.path.includes(index))throw new Error("Invalid cell");const path=[...state.path,index],word=path.map(i=>GRID[i]).join("");const outcome=word==="CAT"?"win":null;return{path,outcome}}
