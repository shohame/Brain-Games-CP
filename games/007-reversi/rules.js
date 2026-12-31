export const BLACK="b", WHITE="w";
export function createInitialState(){const board=Array(64).fill(null);board[27]=WHITE;board[28]=BLACK;board[35]=BLACK;board[36]=WHITE;return {board,turn:BLACK,outcome:null,winner:null}}
export function getFlips(state,index){
 if(state.board[index])return [];
 const row=Math.floor(index/8),column=index%8,flips=[];
 for(const [dr,dc] of [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]]) {
  let r=row+dr,c=column+dc,line=[];let found=false;
  while(r>=0&&r<8&&c>=0&&c<8){const to=r*8+c;const piece=state.board[to];if(!piece)break;if(piece===state.turn){found=true;break}line.push(to);r+=dr;c+=dc}
  if(found)flips.push(...line);
 }
 return flips;
}
export function getLegalActions(state){if(state.outcome)return [];const actions=[];for(let index=0;index<64;index++)if(!state.board[index]&&getFlips({...state,board:state.board},index).length)actions.push(index);return actions}
export function applyAction(state,index){
 if(state.outcome)throw new Error("Game over");
 if(!Number.isInteger(index)||index<0||index>63)throw new RangeError("Invalid square");
 const flips=getFlips(state,index);if(!flips.length)throw new Error("Illegal move");
 const board=state.board.slice();board[index]=state.turn;for(const to of flips)board[to]=state.turn;
 let turn=state.turn===BLACK?WHITE:BLACK;
 const next={board,turn,outcome:null,winner:null};
 const result=evaluateState(next);return {...next,outcome:result.outcome,winner:result.winner};
}
export function evaluateState(state){
 if(state.board.every(Boolean)){const b=state.board.filter(p=>p===BLACK).length,w=state.board.filter(p=>p===WHITE).length;return b===w?{outcome:"draw",winner:null}:{outcome:"win",winner:b>w?BLACK:WHITE}}
 const current=getLegalActions(state);if(current.length)return {outcome:null,winner:null};
 const other={...state,turn:state.turn===BLACK?WHITE:BLACK};if(!getLegalActions(other).length){const b=state.board.filter(p=>p===BLACK).length,w=state.board.filter(p=>p===WHITE).length;return b===w?{outcome:"draw",winner:null}:{outcome:"win",winner:b>w?BLACK:WHITE}}
 return {outcome:null,winner:null};
}
export function chooseComputerMove(state,difficulty="easy",random=Math.random){
 let actions=getLegalActions(state);if(!actions.length)return null;
 if(difficulty==="easy")return actions[Math.floor(random()*actions.length)];
 const corners=[0,7,56,63];actions.sort((a,b)=>{const af=corners.includes(a)?100:getFlips(state,a).length,bf=corners.includes(b)?100:getFlips(state,b).length;return bf-af});
 const best= getFlips(state,actions[0]).length+(corners.includes(actions[0])?100:0);
 const candidates=actions.filter(a=>getFlips(state,a).length+(corners.includes(a)?100:0)>=best-1);
 return candidates[Math.floor(random()*candidates.length)];
}
