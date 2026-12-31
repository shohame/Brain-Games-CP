export const SIZE=4;
export function createInitialState(){return{board:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,0,15],outcome:null,winner:null}}
export function getLegalActions(state){const blank=state.board.indexOf(0),r=Math.floor(blank/SIZE),c=blank%SIZE,actions=[];for(const[dr,dc]of[[-1,0],[1,0],[0,-1],[0,1]]){const rr=r+dr,cc=c+dc;if(rr>=0&&rr<SIZE&&cc>=0&&cc<SIZE)actions.push(rr*SIZE+cc)}return actions}
export function applyAction(state,index){if(!getLegalActions(state).includes(index))throw new Error("Illegal move");const board=state.board.slice(),blank=board.indexOf(0);[board[blank],board[index]]=[board[index],board[blank]];const solved=board.every((v,i)=>i===15?v===0:v===i+1);return{board,outcome:solved?"win":null,winner:solved?"player":null}}
export function evaluateState(state){const solved=state.board.every((v,i)=>i===15?v===0:v===i+1);return solved?{outcome:"win",winner:"player"}:{outcome:null,winner:null}}
