export const SIZE=5;
export const SOLUTION=[
 [0,1,1,1,0],
 [1,0,0,0,1],
 [1,0,0,0,1],
 [0,1,1,1,0],
 [0,0,1,0,0]
];
export function createInitialState(){return{board:Array(SIZE*SIZE).fill(false),outcome:null,winner:null}}
export function getClues(line){const clues=[],count=[];let run=0;for(const value of line){if(value){run++}else if(run){count.push(run);run=0}}if(run)count.push(run);return count.length?count:[0]}
export function getRowClues(){return SOLUTION.map(row=>getClues(row))}
export function getColumnClues(){return Array.from({length:SIZE},(_,c)=>getClues(SOLUTION.map(row=>row[c])))}
export function toggleCell(state,index){if(!Number.isInteger(index)||index<0||index>=SIZE*SIZE)throw new RangeError("Invalid cell");const board=state.board.slice();board[index]=!board[index];const outcome=board.every((value,i)=>value===Boolean(SOLUTION[Math.floor(i/SIZE)][i%SIZE]))?"win":null;return{board,outcome,winner:outcome?"player":null}}
export function evaluateState(state){const solved=state.board.every((value,i)=>value===Boolean(SOLUTION[Math.floor(i/SIZE)][i%SIZE]));return solved?{outcome:"win",winner:"player"}:{outcome:null,winner:null}}
