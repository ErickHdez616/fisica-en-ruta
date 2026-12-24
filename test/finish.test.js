import {test} from 'node:test';
import assert from 'node:assert/strict';
import {compare,three,explain,word} from '../docs/finish/compare.js';

test('the story includes the exact finish line',()=>{
  assert.equal(compare(6,6,'after').actual,false);
  assert.equal(compare(6,6,'reached').actual,true);
  assert.equal(compare(6,6,'only').actual,true);
});
test('the three tests expose two different bugs for any selectable flag',()=>{
  for(let f=2;f<=8;f++){
    assert.deepEqual(three(f,'after').map(x=>x.pass),[true,false,true]);
    assert.deepEqual(three(f,'reached').map(x=>x.pass),[true,true,true]);
    assert.deepEqual(three(f,'only').map(x=>x.pass),[true,true,false]);
  }
});
test('Python-style names and explanations match the example',()=>{
  assert.equal(word(false),'False');
  assert.equal(word(true),'True');
  assert.match(explain(compare(6,6,'after')),/tie/);
  assert.match(explain(compare(5,6,'only')),/before/);
  assert.match(explain(compare(7,6,'only')),/misses/);
  assert.match(explain(compare(7,6,'reached')),/passed/);
});
test('only the three named comparisons on the track are allowed',()=>{
  for(const a of [[0,3,'after'],[1,10,'only'],[1,2,'='],[1.5,2,'only'],[7,4,'toString']])
    assert.throws(()=>compare(...a),RangeError);
});
