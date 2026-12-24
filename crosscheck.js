// Pipe the output of sensor.py --all through this checker.
import {readFileSync} from 'node:fs';
import {experiment} from './docs/lab/model.js';
import assert from 'node:assert/strict';

const data=JSON.parse(readFileSync(0,'utf8').replace(/^\uFEFF/,''));
assert.equal(data.length,45);
const settings=new Set();
let checks=0;
for(const py of data) {
  const {speed,noise,world}=py;
  settings.add([speed,noise,world].join('-'));
  const second=experiment(speed,noise,world);
  for(const key of ['train','times','predictions','actual','baseline','m','b','error','reference']) {
    const a=[py[key]].flat(Infinity),b=[second[key]].flat(Infinity);
    assert.equal(a.length,b.length);
    a.forEach((v,i)=>{assert.ok(Math.abs(v-b[i])<1e-9);checks++;});
  }
}
assert.equal(settings.size,45);
console.log(settings.size+' settings, '+checks+' numeric comparisons passed.');
