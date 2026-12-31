export const BLACK="b",WHITE="w";
export function createInitialState(){return{pits:Array(12).fill(4),stores:{b:0,w:0},turn:BLACK,outcome:null,winner:null}}
function ownPit(state,pit){return state.turn===BLACK?pit>=0&&pit<6:pit>=6&&pit<12}
export function getLegalActions(state){if(state.outcome)return[];return state.pits.reduce((actions,seeds,pit)=>{if(seeds>0&&ownPit(state,pit))actions.push(pit);return actions},[])}
export function evaluateState(state){const b=state.pits.slice(0,6).reduce((a,n)=>a+n,0),w=state.pits.slice(6,12).reduce((a,n)=>a+n,0);if(state.stores.b>=25||state.stores.w>=25||b===0||w===0){const winner=state.stores.b===state.stores.w?"draw":state.stores.b>state.stores.w?BLACK:WHITE;return winner==="draw"?{outcome:"draw",winner:null}:{outcome:"win",winner}}return{outcome:null,winner:null}}
export function applyAction(state,pit){
 if(state.outcome)throw new Error("Game over");if(!getLegalActions(state).includes(pit))throw new Error("Illegal pit");
 const pits=state.pits.slice(),stores={...state.stores};let seeds=pits[pit];pits[pit]=0;let index=pit;
 while(seeds>0){index=(index+1)%12;if(index===pit&&pits[pit]>=0){}pits[index]++;seeds--}
 let capture=index;
 while(true){const opponentSide=state.turn===BLACK?capture>=6&&capture<12:capture>=0&&capture<6;if(!opponentSide)break;if(pits[capture]!==2&&pits[capture]!==3)break;stores[state.turn]+=pits[capture];pits[capture]=0;capture=(capture-1+12)%12}
 const next={pits,stores,turn:state.turn===BLACK?WHITE:BLACK,outcome:null,winner:null};const result=evaluateState(next);return{...next,outcome:result.outcome,winner:result.winner}
}
export function chooseComputerMove(state,difficulty="easy",random=Math.random){const actions=getLegalActions(state);if(!actions.length)return null;if(difficulty==="easy")return actions[Math.floor(random()*actions.length)];let best=-1,candidates=[];for(const pit of actions){const next=applyAction(state,pit);const score=next.stores[state.turn]-state.stores[state.turn];if(score>best){best=score;candidates=[pit]}else if(score===best)candidates.push(pit)}return candidates[Math.floor(random()*candidates.length)]}
