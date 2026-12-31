export const SIZE=4;
export function createInitialState(){return{block:{r:2,c:1,h:2,w:2},goal:{r:1,c:1,h:2,w:2},outcome:null,winner:null}}
export function getLegalActions(state){const actions=[];if(state.block.r>0)actions.push({dr:-1,dc:0});if(state.block.r+state.block.h<SIZE)actions.push({dr:1,dc:0});if(state.block.c>0)actions.push({dr:0,dc:-1});if(state.block.c+state.block.w<SIZE)actions.push({dr:0,dc:1});return actions}
export function applyAction(state,action){if(!getLegalActions(state).some(a=>a.dr===action?.dr&&a.dc===action?.dc))throw new Error("Illegal move");const block={...state.block,r:state.block.r+action.dr,c:state.block.c+action.dc};const solved=block.r===state.goal.r&&block.c===state.goal.c;return{block,goal:state.goal,outcome:solved?"win":null,winner:solved?"player":null}}
export function evaluateState(state){return state.block.r===state.goal.r&&state.block.c===state.goal.c?{outcome:"win",winner:"player"}:{outcome:null,winner:null}}
