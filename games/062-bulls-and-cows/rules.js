export const SECRET=[1,2,3,4];
export function createInitialState(){return{guesses:[],outcome:null,winner:null}}
export function evaluateGuess(secret,guess){if(guess.length!==4||new Set(guess).size!==4)throw new RangeError("Guess must have four distinct digits");const bulls=guess.reduce((n,v,i)=>n+(v===secret[i]?1:0),0);let cows=0;for(let i=0;i<4;i++)if(guess[i]!==secret[i]&&secret.includes(guess[i]))cows++;return{bulls,cows}}
export function applyGuess(state,guess){if(state.outcome)throw new Error("Game over");const feedback=evaluateGuess(SECRET,guess);const guesses=[...state.guesses,{guess,feedback}];const outcome=feedback.bulls===4?"win":guesses.length>=10?"draw":null;return{guesses,outcome,winner:outcome==="win"?"player":null}}
