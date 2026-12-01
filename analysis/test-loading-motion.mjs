import assert from 'node:assert/strict';
import {createLoadingMotion} from '../recreation/editor/loading-motion.js';
const motion=createLoadingMotion();let previous=0;const values=[];
for(let i=0;i<180;i++){const p=motion.tick(1/60,false);assert(p>=previous);assert(p<=.99);previous=p;values.push(p);}
assert.equal(previous,.99);for(let i=0;i<600;i++)assert.equal(motion.tick(1/60,false),.99);
const fast=values[12]-values[0],slow=values[23]-values[13];assert(fast>slow*3,'progress should accelerate and slow down');
assert.equal(motion.tick(.12,true),1);
const immediate=createLoadingMotion();assert.equal(immediate.tick(.12,true),1,'ready early must not wait for cosmetic timeline');
const mid=createLoadingMotion();mid.tick(.5,false);assert.equal(mid.tick(.12,true),1);
console.log('PASS: uneven progress, monotonic movement, 99% in under 3 seconds, indefinite 99% hold, real readiness reaches 100% in 120 ms without forced wait');
