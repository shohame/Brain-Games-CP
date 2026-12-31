export function createInitialState(){return{next:1,outcome:null}}
export function press(state,n){if(n!==state.next)return{...state,outcome:"loss"};const next=state.next+1;return{next,outcome:next===10?"win":null}}
