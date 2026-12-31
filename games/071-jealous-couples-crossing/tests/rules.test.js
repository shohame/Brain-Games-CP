import test from"node:test";import assert from"node:assert/strict";import{createInitialState,isSafeBank,getLegalActions,applyAction}from"../rules.js";
test("initial state",()=>assert.equal(createInitialState().left.length,6));
test("initial bank unsafe for mixed coupleless bank",()=>assert.equal(isSafeBank(["A","B"]),true));
test("unsafe bank has wife alone with another husband",()=>assert.equal(isSafeBank(["a","B","C"]),false));
test("initial actions",()=>assert.ok(getLegalActions(createInitialState()).length>=20));
test("couple crossing",()=>assert.equal(applyAction(createInitialState(),["A","a"]).right.length,2));
test("invalid people rejected",()=>assert.throws(()=>applyAction(createInitialState(),["A","A"]),/Invalid boat load|Person unavailable/));
test("known solution wins",()=>{let s=createInitialState();for(const ids of[["A","a"],["A"],["b","c"],["a"],["B","C"],["b","B"],["A","B"],["c"],["a","b"],["C"],["c","C"]])s=applyAction(s,ids);assert.equal(s.outcome,"win")});
