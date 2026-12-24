import assert from 'node:assert/strict';
import { run,inspect } from './docs/physics.js';
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-8);
let tracks=0, instants=0, turns=0, stationary=0, noRest=0;
for(const from of [-80,-10,0,30,80]) for(const via of [-80,-30,0,10,80])
for(const to of [-80,-10,0,50,80]) for(const out of [2,5,9,18])
for(const rest of [0,1,6,12]) for(const back of [2,7,10,18]) {
  const model=run({from,via,to,out,rest,back});
  tracks++;
  if(!rest) noRest++;
  if((via-from)*(to-via)<0)turns++;
  if(from===via && via===to)stationary++;
  // Cross-check by sampling with a separate piecewise interpolation.
  let old=from,d=0;
  for(let k=0;k<=2*(out+rest+back);k++) {
    const t=k/2;
    const x=t<=out ? (from*(out-t)+via*t)/out : t<=out+rest ? via :
       (via*(out+rest+back-t)+to*(t-out-rest))/back;
    d+=Math.abs(x-old);
    const state=inspect(model,t);
    close(x,state.x);
    close(d,state.distance);
    instants++;old=x;
  }
  close(d,model.distance);
  close(old-from,model.displacement);
  close(model.duration*model.speed,d);
  close(model.duration*model.velocity,old-from);
  assert.ok(model.speed>=Math.abs(model.velocity)-1e-10);
}
console.log(JSON.stringify({tracks,instants,turns,stationary,noRest},null,2));
