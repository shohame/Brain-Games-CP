import test from "node:test";
import assert from "node:assert/strict";
import {createInitialState,getLegalActions,applyAction,evaluateState,OPEN}from"../rules.js";
test("initial position and path",()=>{const s=createInitialState();assert.equal(s.player,0);assert(getLegalActions(s).includes(1));assert(getLegalActions(s).includes(5))});
test("fixed path reaches exit",()=>{let s=createInitialState();for(const to of [5,10,15,20,21,22,23,24])s=applyAction(s,to);assert.deepEqual(evaluateState(s),{outcome:"win",winner:"player"})});
test("wall move rejected",()=>{const s=createInitialState();assert.throws(()=>applyAction(s,6),/Wall|illegal move/)});
test("open set includes exit",()=>assert(OPEN.has(24)));
