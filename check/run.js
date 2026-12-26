import { inspect, sequence } from '../docs/turn/geometry.js'

const byId=id=>document.getElementById(id)
function report(){
  const ctx=drawingContext
  const d=pixelDensity()
  const rgba=(x,y)=>Array.from(ctx.getImageData(Math.round(x*d),Math.round(y*d),1,1).data)
  const original=ctx.getTransform()
  const point=(matrix,x,y)=>{
    const p=new DOMPoint(x,y).matrixTransform(matrix)
    return [p.x/d,p.y/d]
  }
  const near=([u,v],x,y)=>Math.hypot(u-x,v-y)<.0001
  const ink=rgba(240,200).join(',')==='255,156,74,255'
    && rgba(240,120).join(',')==='255,255,255,255'
    && rgba(240,218).slice(0,3).every((v,i)=>Math.abs(v-[114,231,219][i])<=12)
  let n=0, matches=0, restores=0, hits=0, misses=0, worst=0
  const references=new Set(sequence.map(row=>row.join(',')))
  const trace=[]
  for(let x=80;x<=400;x+=20)for(let y=40;y<=280;y+=20)
  for(let a=-180;a<=180;a+=45)for(let s=.5;s<=3;s+=.5){
    const row=[x,y,a,s], key=row.join(',')
    const check=inspect(row)
    push()
    translate(x,y)
    rotate(a)
    scale(s)
    const frame=ctx.getTransform()
    const center=point(frame,0,0)
    const [u,v]=point(frame,40,0)
    const error=Math.hypot(u-check.u,v-check.v)
    worst=Math.max(worst,error)
    if(near(center,x,y)&&error<.0001)matches++
    if(check.hit)hits++
    if(!check.visible)misses++
    pop()
    const after=ctx.getTransform()
    if(['a','b','c','d','e','f'].every(k=>Math.abs(original[k]-after[k])<1e-9))restores++
    n++
    if(references.has(key))trace.push([key,Math.round(u),Math.round(v)])
  }
  const ok=n===11934&&matches===n&&restores===n&&ink
  byId('status').textContent=ok?'Todo coincide':'Revisar'
  byId('status').className=ok?'pass':'fail'
  byId('points').textContent=matches.toLocaleString('en')+' / '+n.toLocaleString('en')
  byId('frames').textContent=restores.toLocaleString('en')+' / '+n.toLocaleString('en')
  byId('marks').textContent=ink?'Tres muestras correctas':'Examinar color'
  byId('worst').textContent=worst.toPrecision(3)+' px'
  byId('version').textContent='p5.js '+(p5.VERSION||'local')+' · canvas 2D · escala de pantalla '+d
  byId('note').textContent=hits+' configuraciones centran la luz en el primer aro. En '+misses+' la punta sale del marco.'
  byId('log').textContent=JSON.stringify({n,matches,restores,hits,misses,worst,ink,trace,pixels:[rgba(240,200),rgba(240,120),rgba(240,218)]})
}
const drawScene=window.draw
window.draw=()=>{
  drawScene()
  try{report()}
  catch(e){byId('status').textContent='Revisar';byId('log').textContent=String(e)}
}
