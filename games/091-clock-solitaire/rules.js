export function createInitialState(){return{piles:[["1"],["2"],["3"],["4"],["5"],["6"],["7"],["8"],["9"],["10"],["11"],["12"]],revealed:0,outcome:null}}
export function reveal(state,index){if(state.outcome)throw new Error("Game over");if(index<0||index>11)throw new Error("Invalid clock");const revealed=state.revealed+1;return{...state,revealed,outcome:revealed===12?"win":null}}
