import test from"node:test";import assert from"node:assert/strict";import{createInitialState,evaluateExpression,validateSolution,applyAttempt}from"../rules.js";
test("initial state",()=>assert.deepEqual(createInitialState().numbers,[100,25,10,5,3,1]));
test("evaluates solution",()=>assert.equal(evaluateExpression("100*5-25-10-3"),462));
test("validates exact target",()=>assert.equal(validateSolution("100*5-25-10-3",[100,25,10,5,3,1],462),true));
test("rejects unavailable number",()=>assert.throws(()=>validateSolution("50+412",[100,25,10,5,3,1],462),/not available/));
test("rejects duplicate number",()=>assert.throws(()=>validateSolution("100*5-25-25-3",[100,25,10,5,3,1],462),/not available/));
test("rejects wrong target",()=>assert.throws(()=>validateSolution("100+25+10+5+3+1",[100,25,10,5,3,1],462),/does not reach/));
test("winning attempt",()=>assert.equal(applyAttempt(createInitialState(),"100*5-25-10-3").outcome,"win"));
