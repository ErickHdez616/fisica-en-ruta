import {bounds,endpoint,inspect,sequence} from './geometry.js'
export function projection({read,change,activate,tr}){
  const $=id=>document.getElementById(id)
  const board=document.querySelector('.board'),button=$('pickup')
  const compact=matchMedia('(max-width:860px), (max-aspect-ratio:1/1)')
  const clamp=(n,low,high)=>Math.min(Math.max(n,low),high)
  const node=tag=>document.createElementNS('http://www.w3.org/2000/svg',tag)
  let layout,frame,press=null,dragged=false
  const beams=[]
  for(let i=0;i<13;i++){
    const line=node('path')
    line.setAttribute('opacity',(.16+(i%3)*.11).toFixed(2))
    line.setAttribute('stroke-width',String(i%4===0?1.25:.45))
    $('rays').append(line)
    beams.push(line)
  }
  // A fixed field keeps the background still when a student moves the pin.
  let seed=23851
  const random=()=>{seed=seed*16807%2147483647;return seed/2147483647}
  for(let i=0;i<290;i++){
    const star=node('circle')
    star.setAttribute('cx',String(random()*950-93))
    star.setAttribute('cy',String(random()*720-52))
    star.setAttribute('r',String(.22+random()**3*.7))
    star.setAttribute('fill',i%3?'#d0d9fd':'#ffbe80')
    star.setAttribute('opacity',String(.25+random()*.65))
    $('stars').append(star)
  }
  function render(values){
    const small=compact.matches
    const [px,py]=small?[380,449]:[616,276]
    const [u,v]=endpoint(...values)
    const x=clamp(u,0,480),y=clamp(v,0,320),outside=u!==x||v!==y
    if(layout!==small){
      layout=small
      frame=small?[-62,-39,599,621]:[-51,-36,818,435]
      board.setAttribute('viewBox',frame.join(' '))
      for(const name of ['tripod','yoke'])$(name).setAttribute('transform',`translate(${px} ${py})`)
    }
    // Only the light cone follows the lamp. The grid and goal never rotate.
    const angle=Math.atan2(py-y,px-x)*180/Math.PI
    const d=Math.hypot(x-px,y-py)
    const r=23+Math.sqrt(values[3])*11
    const beam=(a,b)=>`M-99 ${-a} L${-d} ${-b} Q${-d-33} 0 ${-d} ${b} L-99 ${a}Z`
    $('optic').setAttribute('transform',`translate(${px} ${py}) rotate(${angle})`)
    $('projection').setAttribute('visibility',outside?'hidden':'visible')
    $('wash').setAttribute('d',beam(49,r+12))
    $('beam').setAttribute('d',beam(42,r))
    $('core').setAttribute('d',beam(22,r*.5))
    $('focusSpot').setAttribute('cx',String(-d))
    $('focusSpot').setAttribute('ry',String(r+9))
    beams.forEach((p,i)=>{
      const f=(i/12-.5)*2
      p.setAttribute('d',`M-99 ${f*40} L${-d} ${f*r}`)
    })
    button.style.left=(x-frame[0])*100/frame[2]+'%'
    button.style.top=(y-frame[1])*100/frame[3]+'%'
    button.classList.toggle('beyond',outside)
    button.setAttribute('aria-label',outside?
      tr('Return the tip to the grid','Devolver el foco al plano'):
      tr('Move the light. Drag, press the arrow keys or tap for one step.','Mover la luz. Arrastra, usa las flechas o pulsa para avanzar un paso.'))
  }
  function coord(e){
    const point=board.createSVGPoint()
    point.x=e.clientX
    point.y=e.clientY
    return point.matrixTransform(board.getScreenCTM().inverse())
  }
  function snap(n,i){
    const [lo,hi,step]=bounds[i]
    return clamp(lo+step*Math.round((n-lo)/step),lo,hi)
  }
  function set(next){
    if(next.some((v,i)=>v!==read().current[i]))change(next)
  }
  button.addEventListener('pointerdown',e=>{
    if(!e.isPrimary||e.button!==0)return
    const {current,goal}=read()
    const p=coord(e),[x,y]=endpoint(...current)
    press={p,x,y,id:e.pointerId,start:current.slice(),goal}
    dragged=false
    button.setPointerCapture(e.pointerId)
  })
  button.addEventListener('pointermove',e=>{
    if(!press||e.pointerId!==press.id)return
    const p=coord(e),dx=p.x-press.p.x,dy=p.y-press.p.y
    if(!dragged&&Math.hypot(dx,dy)<4)return
    dragged=true
    const [x,y,a,s]=press.start
    if(!press.goal){
      set([snap(x+dx,0),snap(y+dy,1),a,s])
    }else{
      const u=press.x+dx-x,v=press.y+dy-y
      if(Math.hypot(u,v)<1)return
      set([x,y,snap(Math.atan2(v,u)*180/Math.PI,2),snap(Math.hypot(u,v)/40,3)])
    }
  })
  function release(){press=null}
  button.addEventListener('lostpointercapture',release)
  button.addEventListener('pointercancel',release)
  button.addEventListener('pointerup',release)
  button.addEventListener('click',event=>{
    if(dragged&&event.detail){dragged=false;return}
    const {current,goal}=read()
    if(!inspect(current,goal).visible)change(sequence[goal?1:0])
    else activate()
  })
  button.addEventListener('keydown',event=>{
    const {current,goal}=read()
    const next=current.slice()
    if(!['ArrowDown','ArrowUp','ArrowLeft','ArrowRight'].includes(event.key))return
    event.preventDefault()
    const vertical=['ArrowDown','ArrowUp'].includes(event.key)
    const index=(goal?2:0)+Number(vertical)
    const direction=['ArrowLeft','ArrowUp'].includes(event.key)?-1:1
    next[index]=snap(next[index]+direction*bounds[index][2]*(goal&&vertical?-1:1),index)
    set(next)
  })
  compact.addEventListener('change',()=>render(read().drawn))
  return {render}
}
