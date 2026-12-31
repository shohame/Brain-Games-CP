import test from "node:test";
import assert from "node:assert/strict";
import {createInitialState,getLegalActions,applyAction,evaluateState,ENDPOINTS}from"../rules.js";
test("initial endpoints",()=>{const s=createInitialState();assert.equal(s.board[0],1);assert.equal(s.board[24],1);assert.equal(s.board[4],2);assert.equal(s.board[20],2)});
test("adjacent action",()=>{let s=createInitialState();s={...s,selected:0};assert(getLegalActions(s).includes(5));s=applyAction(s,5);assert.equal(s.board[5],1)});
test("illegal path rejected",()=>{let s=createInitialState();s={...s,selected:0};assert.throws(()=>applyAction(s,24),/Illegal link/)});
test("endpoint map",()=>assert.deepEqual(ENDPOINTS[1],[0,24]));
