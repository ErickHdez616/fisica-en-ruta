import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {compare} from './docs/finish/compare.js';

const data=JSON.parse(readFileSync(0,'utf8'));
const keys=new Set();
let ok=0;
for(const {dot,flag,mode,actual} of data){
  const label=[dot,flag,mode].join('/');
  assert.ok(!keys.has(label));
  keys.add(label);
  const r=compare(dot,flag,mode);
  assert.equal(r.actual,actual);
  if(r.pass)ok++;
}
assert.equal(keys.size,7*9*3);
console.log(JSON.stringify({comparisons:keys.size,consistentWithStory:ok,examplesOfBugs:keys.size-ok}));
