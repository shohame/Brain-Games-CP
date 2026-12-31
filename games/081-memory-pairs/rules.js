export function createInitialState(){return{cards:[1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8],open:[],matched:[],moves:0,outcome:null}}
export function flipCard(state,index){
 if(state.outcome)throw new Error("Game over");
 if(index<0||index>=state.cards.length||state.matched.includes(index)||state.open.includes(index)||state.open.length>=2)throw new Error("Invalid flip");
 const open=[...state.open,index];
 if(open.length===2){
 const moves=state.moves+1,a=state.cards[open[0]],b=state.cards[open[1]];
 if(a===b){const matched=[...state.matched,...open];const outcome=matched.length===state.cards.length?"win":null;return{...state,open:[],matched,moves,outcome}}
 return{...state,open,moves}
 }
 return{...state,open}
}
export function hideOpen(state){return{...state,open:[]}}
