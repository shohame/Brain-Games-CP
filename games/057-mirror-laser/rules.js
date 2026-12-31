export const SOLUTION={7:1,13:0,17:1};
export function createInitialState(){const mirrors={};for(let i=0;i<25;i++)if(i===7||i===13||i===17)mirrors[i]=0;return{mirrors,source:0,target:24,outcome:null,winner:null}}
export function rotateMirror(state,index){if(!state.mirrors.hasOwnProperty(index))throw new Error("No mirror");const mirrors={...state.mirrors};mirrors[index]=(mirrors[index]+1)%2;const solved=Object.keys(SOLUTION).every(k=>mirrors[Number(k)]===SOLUTION[Number(k)]);return{mirrors,source:state.source,target:state.target,outcome:solved?"win":null,winner:solved?"player":null}}
export function evaluateState(state){const solved=Object.keys(SOLUTION).every(k=>state.mirrors[Number(k)]===SOLUTION[Number(k)]);return solved?{outcome:"win",winner:"player"}:{outcome:null,winner:null}}
