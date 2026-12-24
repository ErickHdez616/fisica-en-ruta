export const errors = Object.freeze([0,.2,-.1,.4,-.2,0,.3,-.2,.1]);
export function experiment(speed=2,noise=1,world='forward') {
  if(!Number.isInteger(speed)||speed<1||speed>5||![0,1,2].includes(noise)||
      !['forward','stop','return'].includes(world))throw new RangeError('setting');
  const train=errors.map((delta,t)=>[t,t*speed+noise*delta]);
  const n=train.length;
  const sum=f=>train.reduce((v,[t,x])=>v+f(t,x),0);
  const t1=sum(t=>t),x1=sum((t,x)=>x),tx=sum((t,x)=>t*x);
  // Independent of the holdout. Equivalent to a fit using centered data.
  const m=(n*tx-t1*x1)/(n*sum(t=>t*t)-t1*t1), b=(x1-m*t1)/n;
  const times=[9,10,11,12,13,14,15,16];
  const predictions=times.map(t=>m*t+b);
  const baseline=times.map(()=>train.at(-1)[1]);
  const actual=times.map(t=>speed*(world==='forward'?t:world==='stop'?8:16-t));
  const mae=arr=>arr.reduce((s,y,i)=>s+Math.abs(y-actual[i]),0)/arr.length;
  return {speed,noise,world,train,m,b,times,predictions,baseline,actual,
    error:mae(predictions),reference:mae(baseline)};
}
