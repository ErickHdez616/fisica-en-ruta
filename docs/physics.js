// The graphic and the numerical explanations use exactly the same model.
export const presets = Object.freeze([
  {name:'Ida y vuelta', from:0, via:60, to:0, out:8, rest:4, back:8},
  {name:'Cruza el origen', from:10, via:60, to:-30, out:10, rest:3, back:12},
  {name:'Solo avanza', from:-60, via:-20, to:50, out:8, rest:2, back:10},
  {name:'Hacia la izquierda', from:50, via:10, to:-60, out:10, rest:0, back:7},
  {name:'Sin movimiento', from:20, via:20, to:20, out:6, rest:4, back:10}
]);
export const limits = {
  from:[-80,80,10], via:[-80,80,10], to:[-80,80,10],
  out:[2,18,1], rest:[0,12,1], back:[2,18,1]
};
const same = (a,b)=>Math.abs(a-b)<1e-10;
export function run(p) {
  for (const [key,[min,max,step]] of Object.entries(limits)) {
    if (!Number.isInteger(p?.[key])||p[key]<min||p[key]>max||(p[key]-min)%step!==0)
      throw new RangeError(key);
  }
  const {from,via,to,out,rest,back}=p;
  const duration=out+rest+back;
  const knots=[{t:0,x:from},{t:out,x:via}];
  if (rest>0) knots.push({t:out+rest,x:via});
  knots.push({t:duration,x:to});
  const legs=knots.slice(1).map((b,i)=>{
    const a=knots[i];
    const dx=b.x-a.x;
    const dt=b.t-a.t;
    return {a,b,dx,dt,v:dx/dt,label:i===0?'A':i===knots.length-2?'C':'B'};
  });
  const displacement=to-from;
  const distance=legs.reduce((s,l)=>s+Math.abs(l.dx),0);
  return {duration,knots,legs,displacement,distance,velocity:displacement/duration,speed:distance/duration};
}

export function inspect(model,t) {
  if (!Number.isFinite(t)||t<0||t>model.duration) throw new RangeError('time');
  const matches=model.legs.filter(l=>l.a.t<=t && t<=l.b.t);
  const leg=matches[0];
  const corner = matches.length===2 && !same(matches[0].v,matches[1].v);
  const x=t===leg.b.t ? leg.b.x : leg.a.x+(t-leg.a.t)*leg.v;
  const distance=model.legs.reduce((d,l)=>d+(l.b.t<=t?Math.abs(l.dx):
    l.a.t<t?Math.abs(x-l.a.x):0),0);
  const edge=t===0||t===model.duration;
  return {x,distance,v:corner?null:leg.v,corner,edge,parts:matches.map(l=>l.label).join(' / ')};
}

export function showNumber(n,digits=2) {
  if (!Number.isFinite(n)) throw new RangeError('number');
  return Number(n.toFixed(digits)).toLocaleString('es-MX',{maximumFractionDigits:digits,useGrouping:false}).replace('-','−');
}
export function velocity(n,kmh=false) {
  return n===null?'Sin valor único':showNumber(kmh?n*3.6:n)+(kmh?' km/h':' m/s');
}
export function scoreNumeric(value,expected) {
  const str=String(value).trim().replaceAll('−','-').replace(',','.');
  if(!/^[+-]?(?:[0-9]+(?:[.][0-9]+)?|[.][0-9]+)$/.test(str)) return null;
  return Math.abs(Number(str)-expected)<=0.0050000001;
}
export function rowsCSV(model,step=.5) {
  if(!Number.isFinite(step)||![.25,.5,1].includes(step)) throw new RangeError('step');
  const rows=['t_s,x_m,distancia_m,velocidad_m_s,tipo'];
  for(let i=0;i<=model.duration/step;i++) {
    const t=i*step;
    const state=inspect(model,t);
    const f=n=>n===null?'':Number(n.toFixed(8));
    rows.push([t,f(state.x),f(state.distance),f(state.v),state.corner?'cambio':state.edge?'lateral':'tramo'].join(','));
  }
  return rows.join('\r\n')+'\r\n';
}
