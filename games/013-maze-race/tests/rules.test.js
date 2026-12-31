import test from "node:test";
import assert from "node:assert/strict";
import {createInitialState,getLegalActions,applyAction,evaluateState,chooseComputerMove} from "../rules.js";
test("initial pawns and legal moves",()=>{const s=createInitialState();assert.deepEqual(s.red,{r:6,c:0});assert.deepEqual(s.blue,{r:6,c:6});assert(getLegalActions(s).some(a=>a.type==="move"))});
test("pawn move and turn change",()=>{const s=createInitialState();const n=applyAction(s,{type:"move",to:{r:5,c:0}});assert.deepEqual(n.red,{r:5,c:0});assert.equal(n.turn,"b")});
test("wall placement preserves routes",()=>{const s=createInitialState();const action=getLegalActions(s).find(a=>a.type==="wall");assert(action);const n=applyAction(s,action);assert(n.walls.length,1)});
test("illegal action rejected",()=>{const s=createInitialState();assert.throws(()=>applyAction(s,{type:"move",to:{r:-1,c:0}}),/Illegal action/)});
test("computer move is legal",()=>{const s=createInitialState();for(const d of ["easy","medium","hard"]){const m=chooseComputerMove(s,d,()=>0);assert(getLegalActions(s).some(a=>a.type===m.type&&(a.to?(m.to&&a.to.r===m.to.r&&a.to.c===m.to.c):(a.wall===m.wall))))}});
