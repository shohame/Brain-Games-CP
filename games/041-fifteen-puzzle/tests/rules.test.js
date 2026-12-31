import test from "node:test";
import assert from "node:assert/strict";
import {createInitialState,getLegalActions,applyAction,evaluateState}from"../rules.js";
test("initial reachable scramble",()=>{const s=createInitialState();assert.equal(s.board[14],0);assert(getLegalActions(s).includes(15)||getLegalActions(s).includes(11)||getLegalActions(s).includes(10))});
test("adjacent move",()=>{const s=createInitialState();const n=applyAction(s,15);assert.equal(n.board[15],0);assert.equal(n.board[14],15)});
test("illegal move rejected",()=>{const s=createInitialState();assert.throws(()=>applyAction(s,0),/Illegal move/)});
test("fixed scramble solves in one move",()=>{const s=createInitialState();const n=applyAction(s,15);assert.deepEqual(evaluateState(n),{outcome:"win",winner:"player"})});
