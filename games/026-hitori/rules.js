export const SIZE=5;
export const GRID=[[1,2,3,4,5],[2,3,4,1,3],[3,4,2,5,1],[4,1,5,2,3],[5,3,1,3,2]];
export const SOLUTION=new Set([5,9,21,23]);
export function createInitialState(){return{shaded:Array(25).fill(false),outcome:null,winner:null}}
export function toggleCell(state,index){if(!Number.isInteger(index)||index<0||index>=25)throw new RangeError("Invalid cell");const shaded=state.shaded.slice();shaded[index]=!shaded[index];return{shaded,outcome:null,winner:null}}
function noAdjacent(shaded){for(let i=0;i<25;i++)if(shaded[i]){const r=Math.floor(i/5),c=i%5;if(r&&shaded[i-5])return false;if(r<4&&shaded[i+5])return false;if(c&&shaded[i-1])return false;if(c<4&&shaded[i+1])return false}return true}
function noDuplicates(shaded){for(let r=0;r<5;r++){const seen=new Set();for(let c=0;c<5;c++){const i=r*5+c;if(!shaded[i]){const v=GRID[r][c];if(seen.has(v))return false;seen.add(v)}}}for(let c=0;c<5;c++){const seen=new Set();for(let r=0;r<5;r++){const i=r*5+c;if(!shaded[i]){const v=GRID[r][c];if(seen.has(v))return false;seen.add(v)}}}return true}
function whiteConnected(shaded){const start=shaded.findIndex(v=>!v);if(start<0)return false;const seen=new Set([start]),queue=[start];while(queue.length){const i=queue.shift(),r=Math.floor(i/5),c=i%5;for(const[nr,nc]of[[r-1,c],[r+1,c],[r,c-1],[r,c+1]])if(nr>=0&&nr<5&&nc>=0&&nc<5){const n=nr*5+nc;if(!shaded[n]&&!seen.has(n)){seen.add(n);queue.push(n)}}}return seen.size===shaded.filter(v=>!v).length}
export function evaluateState(state){const solved=noAdjacent(state.shaded)&&noDuplicates(state.shaded)&&whiteConnected(state.shaded)&&state.shaded.every((v,i)=>SOLUTION.has(i)?v:!v);return solved?{outcome:"win",winner:"player"}:{outcome:null,winner:null}}
