export const BLACK="b",WHITE="w";
export function createInitialState(){const pits=Array(14).fill(4);pits[6]=0;pits[13]=0;return{pits,stores:{b:0,w:0},turn:BLACK,outcome:null,winner:null}}
export function getLegalActions(state){if(state.outcome)return[];if(state.turn===BLACK)return state.pits.slice(0,6).reduce((a,n,i)=>n?[...a,i]:a,[]);return state.pits.slice(7,13).reduce((a,n,i)=>n?[...a,i+7]:a,[])}
export function evaluateState(state){const bEmpty=state.pits.slice(0,6).every(v=>v===0),wEmpty=state.pits.slice(7,13).every(v=>v===0);if(!bEmpty&&!wEmpty)return{outcome:null,winner:null};const scores={b:state.pits[6]+state.pits.slice(0,6).reduce((a,v)=>a+v,0),w:state.pits[13]+state.pits.slice(7,13).reduce((a,v)=>a+v,0)};if(scores.b===scores.w)return{outcome:"draw",winner:null};return{outcome:"win",winner:scores.b>scores.w?BLACK:WHITE}}
export function applyAction(state,pit){
 if(state.outcome)throw new Error("Game over");if(!getLegalActions(state).includes(pit))throw new Error("Illegal pit");
 const pits=state.pits.slice(),stores={...state.stores};let seeds=pits[pit];pits[pit]=0;let index=pit;
 while(seeds>0){index=(index+1)%14;if(state.turn===BLACK&&index===13)continue;if(state.turn===WHITE&&index===6)continue;pits[index]++;seeds--}
 const ownStore=state.turn===BLACK?6:13;
 if(state.turn===BLACK&&index>=0&&index<6&&pits[index]===1){const opposite=12-index;if(pits[opposite]>0){const amount=pits[index]+pits[opposite];pits[6]+=amount;stores.b+=amount;pits[index]=0;pits[opposite]=0}}
 if(state.turn===WHITE&&index>=7&&index<13&&pits[index]===1){const opposite=12-index;if(pits[opposite]>0){const amount=pits[index]+pits[opposite];pits[13]+=amount;stores.w+=amount;pits[index]=0;pits[opposite]=0}}
 let nextTurn=index===ownStore?state.turn:state.turn===BLACK?WHITE:BLACK;
 const next={pits,stores,turn:nextTurn,outcome:null,winner:null};const result=evaluateState(next);return{...next,outcome:result.outcome,winner:result.winner}
}
export function chooseComputerMove(state,difficulty="easy",random=Math.random){const actions=getLegalActions(state);if(!actions.length)return null;if(difficulty==="easy")return actions[Math.floor(random()*actions.length)];let best=-Infinity,c=[];for(const pit of actions){const next=applyAction(state,pit);const gain=next.stores[state.turn]-state.stores[state.turn]+(next.turn===state.turn?5:0);if(gain>best){best=gain;c=[pit]}else if(gain===best)c.push(pit)}return c[Math.floor(random()*c.length)]}
