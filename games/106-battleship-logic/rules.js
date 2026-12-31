export const SHIP=new Set([0,1,2]);export function createInitialState(){return{revealed:new Set(),outcome:null}}
export function reveal(state,index){if(state.revealed.has(index))throw new Error("Already revealed");const revealed=new Set([...state.revealed,index]);const outcome=SHIP.has(index)&&revealed.size>=3?"win":null;return{revealed,outcome}}
