import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { bounds, inspect, sequence, sketch, targets } from '../docs/turn/geometry.js'

test('pin, quarter turn and double reach land on the first center in four steps', () => {
  const answers=[[120,60],[280,120],[240,160],[240,200]]
  for (const [i,row] of answers.entries()) {
    const {u,v,hit,length}=inspect(sequence[i])
    assert.deepEqual([u,v],row)
    assert.equal(hit,i===3)
    assert.equal(length,i===3?80:40)
  }
})

test('new targets require a different direction and let the pin stay fixed',()=>{
  assert.equal(inspect(sequence[4],1).hit,true)
  assert.equal(inspect([240,120,-180,3],1).hit,true)
  assert.equal(inspect(sequence[5],2).hit,true)
  assert.equal(inspect([240,120,90,2],2).hit,false)
  assert.equal(inspect([240,120,180,1],1).hit,false)
  assert.equal(inspect([240,120,-90,1],2).hit,false)
})

test('check every control combination with eight fixed vectors, without trigonometry', () => {
  const diag=Math.SQRT1_2
  const vectors=[[1,0],[diag,diag],[0,1],[-diag,diag],[-1,0],[-diag,-diag],[0,-1],[diag,-diag]]
  let configurations=0, knownHits=[0,0,0], hidden=0
  for(let x=80;x<=400;x+=20)for(let y=40;y<=280;y+=20)
  for(let angle=-180;angle<=180;angle+=45)for(let k=1;k<=6;k++){
    const [fx,fy]=vectors[(angle/45+8)%8]
    const u=x+fx*20*k, v=y+fy*20*k
    for(const [goal,target] of targets.entries()){
      const r=inspect([x,y,angle,k/2],goal)
      assert.ok(Math.abs(r.u-u)<1e-6 && Math.abs(r.v-v)<1e-6)
      assert.equal(r.visible,u>=0 && u<=480 && v>=0 && v<=320)
      assert.ok(Math.abs(r.distance-Math.hypot(u-target.x,v-target.y))<1e-6)
      assert.equal(r.hit,u===target.x && v===target.y)
      if(r.hit)knownHits[goal]++
      if(goal===0 && !r.visible)hidden++
    }
    configurations++
  }
  assert.equal(configurations,11934)
  assert.ok(knownHits.every(n=>n>0))
  assert.ok(hidden>0)
})

test('reject invalid slider settings before generating source code', () => {
  for(const [index,[min,max,step]] of bounds.entries()){
    for(const value of [min-step,max+step,min+step/2,NaN,Infinity,null,{},String(min)]){
      const row=sequence[0].slice()
      row[index]=value
      assert.throws(()=>sketch(row),RangeError)
    }
  }
  for(const row of [null,{},[],[80,60,0],[80,60,0,1,0]])assert.throws(()=>inspect(row),RangeError)
  for(const goal of [-1,3,NaN,0.5,'0'])assert.throws(()=>inspect(sequence[0],goal),RangeError)
})

test('off-screen centers are detectable and an exact edge is part of the diagram',()=>{
  assert.equal(inspect([400,40,0,3]).visible,false)
  assert.equal(inspect([400,40,0,2]).visible,true)
  assert.equal(inspect([80,40,-90,3]).visible,false)
  assert.equal(inspect([80,280,90,2]).visible,false)
  assert.equal(inspect([80,40,180,3]).visible,false)
})

test('the downloadable starter is the exact text offered on first load', () => {
  const original=readFileSync(new URL('../docs/turn/sketch.js',import.meta.url),'utf-8')
  assert.equal(original.replaceAll('\r\n','\n'),sketch())
})

test('each generated drawing keeps the target fixed and the lamp in one local frame',()=>{
  for(const [i,row] of sequence.entries()){
    const goal=Math.max(0,i-3)
    const [x,y,a,s]=row, target=targets[goal]
    const source=sketch(row,goal)
    const commands=['angleMode(DEGREES)',`circle(${target.x}, ${target.y}, 36)`,'push()',
      `translate(${x}, ${y})`,`rotate(${a})`,`scale(${s})`,'line(0, 0, 40, 0)','circle(40, 0, 8)','pop()']
    let end=0
    for(const call of commands){
      const i=source.indexOf(call,end)
      assert.ok(i>=end,call)
      end=i+call.length
    }
  }
})
