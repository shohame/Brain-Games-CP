export function createInitialState(){return{run:["KS","QS","JS","10S","9S","8S","7S","6S","5S","4S","3S","2S","AS"],removed:0,outcome:null}}
export function removeRun(state){if(state.outcome)throw new Error("Game over");if(state.run.length!==13)throw new Error("Run incomplete");return{run:[],removed:1,outcome:"win"}}
