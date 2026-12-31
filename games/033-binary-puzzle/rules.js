export const SIZE=6;
export const SOLUTION=[
 [0,0,1,1,0,1],
 [0,1,0,0,1,1],
 [1,0,0,1,1,0],
 [0,1,1,0,0,1],
 [1,1,0,0,1,0],
 [1,0,1,1,0,0]
];
export function createInitialState(){return{board:Array(SIZE*SIZE).fill(null),outcome:null,winner:null}}
export function toggleCell(state,index){if(!Number.isInteger(index)||index<0||index>=SIZE*SIZE)throw new RangeError("Invalid cell");const board=state.board.slice();board[index]=board[index]===null?0:board[index]===0?1:null;const result=evaluateState({board,outcome:null,winner:null});return{board,outcome:result.outcome,winner:result.winner}}
export function evaluateState(state){const solved=state.board.every((v,i)=>v===SOLUTION[Math.floor(i/SIZE)][i%SIZE]);return solved?{outcome:"win",winner:"player"}:{outcome:null,winner:null}}
