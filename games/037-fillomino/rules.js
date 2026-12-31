export const SOLUTION=[[1,1,2,2],[1,1,2,2],[3,3,4,4],[3,3,4,4]];
export function createInitialState(){return{board:Array(16).fill(0),outcome:null,winner:null}}
export function toggleValue(state,index){if(!Number.isInteger(index)||index<0||index>=16)throw new RangeError("Invalid cell");const board=state.board.slice();board[index]=(board[index]+1)%5;const solved=board.every((v,i)=>v===SOLUTION[Math.floor(i/4)][i%4]);return{board,outcome:solved?"win":null,winner:solved?"player":null}}
export function evaluateState(state){const solved=state.board.every((v,i)=>v===SOLUTION[Math.floor(i/4)][i%4]);return solved?{outcome:"win",winner:"player"}:{outcome:null,winner:null}}
