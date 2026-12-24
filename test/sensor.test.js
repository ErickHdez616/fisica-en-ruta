import assert from 'node:assert/strict';
import test from 'node:test';
import { experiment } from '../docs/lab/model.js';

test('noiseless motion yields the right slope and intercept',()=>{
  const d=experiment(5,0,'forward');
  assert.equal(d.m,5);assert.equal(d.b,0);assert.equal(d.error,0);
});
test('the holdout cannot change training or model predictions',()=>{
  const a=experiment(),b=experiment(2,1,'return'),c=experiment(2,1,'stop');
  for(const d of [b,c]){
    assert.deepEqual(d.train,a.train);
    assert.deepEqual(d.predictions,a.predictions);
    assert.deepEqual(d.baseline,a.baseline);
    assert.notDeepEqual(d.actual,a.actual);
  }
  assert.equal(a.train.length,9);assert.equal(a.times.length,8);
  assert.ok(a.train.at(-1)[0]<a.times[0]);
});
test('a perfect training fit can be worse than a constant reference',()=>{
  const d=experiment(2,0,'return');
  assert.equal(d.error,18);assert.equal(d.reference,9);
});
test('an immediate stop favors the last-observation baseline',()=>{
  const d=experiment(2,0,'stop');
  assert.equal(d.error,9);assert.equal(d.reference,0);
});
test('invalid settings rejected',()=>{
  for(const args of [[0,1],[6,0],[1,3],[1,0,'back'],['3',1]])assert.throws(()=>experiment(...args),RangeError);
});
