export const LADDER=["CAT","COT","DOT"];export function createInitialState(){return{step:0,outcome:null}}
export function step(state,word){if(state.outcome)throw new Error("Game over");if(word!==LADDER[state.step+1])throw new Error("Invalid step");const step=state.step+1;return{step,outcome:step===LADDER.length-1?"win":null}}
