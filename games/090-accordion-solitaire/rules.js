export function createInitialState(){return{cards:["AS","2H","2D","3S","4C","5S"],outcome:null}}
export function removeCard(state,index){
 if(state.outcome)throw new Error("Game over");if(index<1||index>=state.cards.length)throw new Error("Invalid card");
 const card=state.cards[index],left=state.cards[index-1],three=state.cards[index-3];
 const matches=(a,b)=>a&&b&&(a.slice(0,-1)===b.slice(0,-1)||a.at(-1)===b.at(-1));
 if(!matches(card,left)&&!matches(card,three))throw new Error("No match");
 const cards=state.cards.filter((_,i)=>i!==index);return{cards,outcome:cards.length===1?"win":null};
}
