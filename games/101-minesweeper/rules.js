export const MINES=new Set([2,7,12,18,23]);
export function createInitialState(){return{revealed:new Set(),outcome:null}}
export function reveal(state,index){if(state.outcome)throw new Error("Game over");if(MINES.has(index))return{revealed:new Set(state.revealed),outcome:"loss"};const revealed=new Set([...state.revealed,index]);const outcome=revealed.size===25-MINES.size?"win":null;return{revealed,outcome}}
export function neighbors(index){const r=Math.floor(index/5),c=index%5;let n=0;for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){if(!dr&&!dc)continue;const rr=r+dr,cc=c+dc;if(rr>=0&&rr<5&&cc>=0&&cc<5&&MINES.has(rr*5+cc))n++}return n}
