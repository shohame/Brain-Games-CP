export function createInitialState(){return{pegs:[[ "R","B"],["G"],[]],outcome:null}}
export function move(state,from,to){if(!state.pegs[from]?.length||state.pegs[to].length>=3)throw new Error("Invalid move");const pegs=state.pegs.map(p=>[...p]);const ball=pegs[from].pop();pegs[to].push(ball);const target=pegs[0].join("")==="RGB"?true:false;return{pegs,outcome:target?"win":null}}
