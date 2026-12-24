import test from 'node:test';
import assert from 'node:assert/strict';
import { presets,run,inspect,velocity,showNumber,scoreNumeric,rowsCSV } from '../docs/physics.js';
const m=run(presets[0]);
test('a round trip has zero displacement',()=>{
  assert.deepEqual([m.duration,m.distance,m.displacement,m.speed,m.velocity],[20,120,0,6,0]);
});
test('holding still changes elapsed time',()=>{
  const short=run({...presets[0],rest:0});
  assert.equal(short.speed,7.5);
  assert.equal(short.distance,m.distance);
  assert.equal(short.legs.length,2);
});
test('signed area is displacement',()=>{
  for(const p of presets){
    const model=run(p);
    assert.equal(model.legs.reduce((x,y)=>x+y.v*y.dt,0),model.displacement);
  }
});
test('crossing the origin does not reset distance',()=>{
  const p=run(presets[1]);
  assert.equal(inspect(p,21).x,0);
  assert.equal(inspect(p,21).distance,110);
  assert.equal(p.distance,140);
  assert.equal(p.displacement,-40);
});
test('negative motion gives positive speed',()=>{
  const p=run(presets[3]);
  assert.equal(p.speed,-p.velocity);
});
test('the still track has no corner',()=>{
  const p=run(presets[4]);assert.equal(p.distance,0);
  assert.equal(inspect(p,6).v,0);
});
test('no single derivative when a stop starts or ends',()=>{
  assert.equal(inspect(m,8).v,null);
  assert.equal(inspect(m,12).corner,true);
});
test('matching slopes have a single value even at the knot',()=>{
  const p=run({from:0,via:30,to:60,out:6,rest:0,back:6});
  assert.equal(inspect(p,6).v,5);
});
test('pause has zero velocity, nonzero position',()=>{
  assert.equal(inspect(m,10).v,0);
  assert.equal(inspect(m,10).x,60);
});
test('endpoints explicitly use one-sided velocities',()=>{
  assert.equal(inspect(m,0).edge,true);
  assert.equal(inspect(m,m.duration).v,-7.5);
});
test('late return at a half second',()=>{
  const state=inspect(m,15.5);
  assert.equal(state.x,33.75);
  assert.equal(state.distance,86.25);
});
test('rejects invalid leg values and null',()=>{
  for (const p of [null,{...presets[0],out:0},{...presets[1],via:81},
    {...presets[1],to:5},{...presets[0],rest:-1},{...presets[0],back:'8'}])
    assert.throws(()=>run(p),RangeError);
});
test('no extrapolation or implicit type conversion',()=>{
  for (const t of [21,-1,NaN,'8',undefined]) assert.throws(()=>inspect(m,t),RangeError);
});
test('velocity unit conversion and missing values',()=>{
  assert.equal(velocity(7.5,true),'27 km/h');
  assert.equal(velocity(null),'Sin valor único');
  assert.equal(showNumber(-0),'0');
  assert.equal(velocity(-7.5),'−7.5 m/s');
});
test('a blank or unit string cannot silently become zero',()=>{
  for (const a of ['', ' ', '6 m/s', 'abc', 'Infinity', '1,2,3','1e2','0x2']) assert.equal(scoreNumeric(a,0),null);
});
test('accepts decimals, commas and unicode minus signs',()=>{
  assert.equal(scoreNumeric('−2,67',-8/3),true);
  assert.equal(scoreNumeric('+1.33',4/3),true);
  assert.equal(scoreNumeric('1.34',4/3),false);
  assert.equal(scoreNumeric('.5',.5),true);
});
test('export labels instantaneous corners explicitly',()=>{
  const lines=rowsCSV(m).trim().split('\r\n');
  assert.equal(lines.length,42);
  assert.equal(lines[17],'8,60,60,,cambio');
  assert.equal(lines.at(-1),'20,0,120,-7.5,lateral');
  assert.throws(()=>rowsCSV(m,.3));
});
