export const SIZE=15,BLACK="b",WHITE="w";
export function createInitialState(){return {board:Array(SIZE*SIZE).fill(null),turn:BLACK,outcome:null,winner:null}}
export function evaluateState(state){
 for(let r=0;r<SIZE;r++)for(let c=0;c<SIZE;c++){const p=state.board[r*SIZE+c];if(!p)continue;for(const[dr,dc]of[[0,1],[1,0],[1,1],[1,-1]]){let count=1;for(let k=1;k<5;k++){const rr=r+dr*k,cc=c+dc*k;if(rr<0||rr>=SIZE||cc<0||cc>=SIZE||state.board[rr*SIZE+cc]!==p)break;count++}if(count>=5)return{outcome:"win",winner:p}}}
 if(state.board.every(Boolean))return{outcome:"draw",winner:null};return{outcome:null,winner:null}
}
export function getLegalActions(state){if(state.outcome)return[];const actions=[];for(let i=0;i<state.board.length;i++)if(!state.board[i])actions.push(i);return actions}
export function applyAction(state,index){
 if(state.outcome)throw new Error("Game over");if(!Number.isInteger(index)||index<0||index>=SIZE*SIZE)throw new RangeError("Invalid square");if(state.board[index])throw new Error("Square occupied");
 const board=state.board.slice();board[index]=state.turn;const result=evaluateState({...state,board});return{board,turn:result.outcome?state.turn:state.turn===BLACK?WHITE:BLACK,outcome:result.outcome,winner:result.winner}
}
function findWinning(state,piece){
 for(const index of getLegalActions(state)){const next=applyAction({...state,turn:piece},index);if(next.winner===piece)return index}return null
}
export function chooseComputerMove(state,difficulty="medium",random=Math.random){const actions=getLegalActions(state);if(!actions.length)return null;if(difficulty==="easy")return actions[Math.floor(random()*actions.length)];const win=findWinning(state,WHITE);if(win!==null)return win;const block=findWinning(state,BLACK);if(block!==null)return block;const candidates=[112,98,126,111,113,...actions].filter((v,i,a)=>actions.includes(v)&&a.indexOf(v)===i);return candidates[Math.floor(random()*candidates.length)]}
