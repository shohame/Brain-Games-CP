export const SIZE=4;
export function createInitialState(){return{target:{r:1,c:1,h:2,w:2},goal:{r:0,c:1,h:2,w:2},outcome:null,winner:null}}
export function getLegalActions(state){const actions=[];if(state.target.r>0)actions.push({dr:-1,dc:0});if(state.target.r+state.target.h<SIZE)actions.push({dr:1,dc:0});if(state.target.c>0)actions.push({dr:0,dc:-1});if(state.target.c+state.target.w<SIZE)actions.push({dr:0,dc:1});return actions}
export function applyAction(state,action){if(!getLegalActions(state).some(a=>a.dr===action?.dr&&a.dc===action?.dc))throw new Error("Illegal move");const target={...state.target,r:state.target.r+action.dr,c:state.target.c+action.dc};const result=evaluateState({target,goal:state.goal,outcome:null,winner:null});return{target,goal:state.goal,outcome:result.outcome,winner:result.winner}}
export function evaluateState(state){return state.target.r===state.goal.r&&state.target.c===state.goal.c?{outcome:"win",winner:"player"}:{outcome:null,winner:null}}
