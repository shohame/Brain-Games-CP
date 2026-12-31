export const ATOMS=new Set([0,8]);export function createInitialState(){return{guesses:new Set(),outcome:null}}
export function guess(state,index){if(ATOMS.has(index)){const guesses=new Set([...state.guesses,index]);return{guesses,outcome:guesses.size===ATOMS.size?"win":null}}return{...state,outcome:"loss"}}
