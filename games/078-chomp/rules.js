export function createInitialState(){return{rows:4,cols:4,cells:Array.from({length:16},()=>true),player:"P1",outcome:null}}
export function applyMove(state,row,col){
 if(state.outcome)throw new Error("Game over");
 if(row<0||row>=state.rows||col<0||col>=state.cols)throw new Error("Invalid cell");
 const cells=[...state.cells],idx=row*state.cols+col;
 if(!cells[idx])throw new Error("Cell already consumed");
 if(idx===0)return{...state,cells,outcome:"loss",loser:state.player};
 for(let r=row;r<state.rows;r++)for(let c=col;c<state.cols;c++)cells[r*state.cols+c]=false;
 const outcome=cells.every(v=>!v)? "win":null;
 return{...state,cells,player:state.player==="P1"?"P2":"P1",outcome,winner:outcome?state.player:null};
}
