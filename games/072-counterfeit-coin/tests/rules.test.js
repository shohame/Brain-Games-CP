import test from"node:test";import assert from"node:assert/strict";import{COINS,weigh,isGuessCorrect}from"../rules.js";
test("12 coins",()=>assert.equal(COINS.length,12));
test("counterfeit 7 makes left pan heavier",()=>assert.equal(weigh([7,1],[2,3]),"left"));
test("coin absent balances",()=>assert.equal(weigh([1,2],[3,4]),"balance"));
test("right pan heavier fixture",()=>assert.equal(weigh([1,2],[7,3]),"right"));
test("correct guess",()=>assert.equal(isGuessCorrect(7,"heavy"),true));
test("wrong guess",()=>assert.equal(isGuessCorrect(7,"light"),false));
