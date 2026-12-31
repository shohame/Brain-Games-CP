export const COINS=Array.from({length:12},(_,i)=>i+1);
export const FIXTURE={counterfeit:7,direction:"heavy"};
export function weigh(left,right,counterfeit=FIXTURE.counterfeit,direction=FIXTURE.direction){
 const leftWeight=left.filter(n=>n!==counterfeit).length+(left.includes(counterfeit)?(direction==="heavy"?2:0):0);
 const rightWeight=right.filter(n=>n!==counterfeit).length+(right.includes(counterfeit)?(direction==="heavy"?2:0):0);
 if(leftWeight===rightWeight)return"balance";return leftWeight>rightWeight?"left":"right";
}
export function isGuessCorrect(coin,direction="heavy"){return coin===FIXTURE.counterfeit&&direction===FIXTURE.direction}
