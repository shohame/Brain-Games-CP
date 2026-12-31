export const SIZE=11,RED="r",BLUE="b";
export function createInitialState(){return{board:Array(SIZE*SIZE).fill(null),turn:RED,outcome:null,winner:null}}
function neighbors(index){const r=Math.floor(index/SIZE),c=index%SIZE,dirs=[[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0]],out=[];for(const[dr,dc]of dirs){const rr=r+dr,cc=c+dc;if(rr>=0&&rr<SIZE&&cc>=0&&cc<SIZE)out.push(rr*SIZE+cc)}return out}
function connected(state,piece){
 const visited=new Set(),queue=[];
 if(piece===RED){for(let r=0;r<SIZE;r++)if(state.board[r*SIZE]===piece){visited.add(r*SIZE);queue.push(r*SIZE)}}else{for(let c=0;c<SIZE;c++)if(state.board[c]===piece){visited.add(c);queue.push(c)}}
 while(queue.length){const i=queue.shift();if(piece===RED&&i%SIZE===SIZE-1)return true;if(piece===BLUE&&Math.floor(i/SIZE)===SIZE-1)return true;for(const n of neighbors(i))if(!visited.has(n)&&state.board[n]===piece){visited.add(n);queue.push(n)}}return false
}
export function evaluateState(state){if(connected(state,RED))return{outcome:"win",winner:RED};if(connected(state,BLUE))return{outcome:"win",winner:BLUE};return{outcome:null,winner:null}}
export function getLegalActions(state){if(state.outcome)return[];const actions=[];for(let i=0;i<state.board.length;i++)if(!state.board[i])actions.push(i);return actions}
export function applyAction(state,index){if(state.outcome)throw new Error("Game over");if(!Number.isInteger(index)||index<0||index>=SIZE*SIZE)throw new RangeError("Invalid hex");if(state.board[index])throw new Error("Hex occupied");const board=state.board.slice();board[index]=state.turn;const next={board,turn:state.turn===RED?BLUE:RED,outcome:null,winner:null};const result=evaluateState({...next,turn:state.turn});return{...next,outcome:result.outcome,winner:result.winner}}
export function chooseComputerMove(state,difficulty="easy",random=Math.random){const actions=getLegalActions(state);if(!actions.length)return null;for(const i of actions){const next=applyAction(state,i);if(next.winner===state.turn)return i}const center=60;return difficulty==="easy"?actions[Math.floor(random()*actions.length)]:actions.includes(center)?center:actions[Math.floor(random()*actions.length)]}
