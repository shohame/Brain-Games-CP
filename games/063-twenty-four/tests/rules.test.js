import test from"node:test";import assert from"node:assert/strict";import{createInitialState,evaluateExpression,validateSolution,applyAttempt}from"../rules.js";
test("initial puzzle numbers",()=>assert.deepEqual(createInitialState().numbers,[3,3,8,8]));
test("evaluates arithmetic",()=>assert.ok(Math.abs(evaluateExpression("(8/(3-8/3))")-24)<1e-9));
test("solution uses exact numbers",()=>assert.equal(validateSolution("8/(3-8/3)",[3,3,8,8],24),true));
test("rejects missing number",()=>assert.throws(()=>validateSolution("8/(3-8)",[3,3,8,8],24),/exactly once/));
test("rejects wrong target",()=>assert.throws(()=>validateSolution("3+3+8+8",[3,3,8,8],24),/does not reach/));
test("rejects division zero",()=>assert.throws(()=>evaluateExpression("24/(8-8)"),/Division by zero/));
test("winning attempt",()=>assert.equal(applyAttempt(createInitialState(),"8/(3-8/3)").outcome,"win"));
