export function createInitialState(){return{mLeft:3,cLeft:3,mRight:0,cRight:0,boat:"left",outcome:null}}
export function isSafe(m,c){return(m===0||m>=c)}
export function getLegalActions(state){
 if(state.outcome)return[];
 const fromM=state.boat==="left"?state.mLeft:state.mRight,fromC=state.boat==="left"?state.cLeft:state.cRight;
 const actions=[];
 for(let m=0;m<=Math.min(2,fromM);m++)for(let c=0;c<=Math.min(2-m,fromC);c++)if(m+c>=1&&m+c<=2)actions.push({m,c});
 return actions;
}
export function applyAction(state,m,c){
 if(state.outcome)throw new Error("Game over");
 if(!Number.isInteger(m)||!Number.isInteger(c)||m+c<1||m+c>2)throw new Error("Invalid boat load");
 let{mLeft,cLeft,mRight,cRight}=state;
 if(state.boat==="left"){
 if(m>mLeft||c>cLeft)throw new Error("Not enough people");
 mLeft-=m;cLeft-=c;mRight+=m;cRight+=c;
 }else{
 if(m>mRight||c>cRight)throw new Error("Not enough people");
 mRight-=m;cRight-=c;mLeft+=m;cLeft+=c;
 }
 if(!isSafe(mLeft,cLeft)||!isSafe(mRight,cRight))throw new Error("Unsafe state");
 const outcome=mLeft===0&&cLeft===0?"win":null;
 return{mLeft,cLeft,mRight,cRight,boat:state.boat==="left"?"right":"left",outcome};
}
