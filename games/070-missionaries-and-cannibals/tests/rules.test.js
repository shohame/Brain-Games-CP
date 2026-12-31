import test from"node:test";import assert from"node:assert/strict";import{createInitialState,isSafe,getLegalActions,applyAction}from"../rules.js";
test("initial state",()=>assert.deepEqual(createInitialState(),{mLeft:3,cLeft:3,mRight:0,cRight:0,boat:"left",outcome:null}));
test("safe bank",()=>assert.equal(isSafe(2,1),true));
test("unsafe bank",()=>assert.equal(isSafe(1,2),false));
test("initial has legal actions",()=>assert.ok(getLegalActions(createInitialState()).length>0));
test("rejects unsafe action",()=>assert.throws(()=>applyAction(createInitialState(),1,2),/Invalid boat load/));
test("known solution",()=>{let s=createInitialState();for(const[m,c]of[[0,2],[0,1],[0,2],[0,1],[2,0],[1,1],[2,0],[0,1],[0,2],[0,1],[0,2]]){if(s.outcome)break;s=applyAction(s,m,c)}assert.equal(s.outcome,"win")});
