import {cart} from './cart.js'
export function carriage({draw,tr}){
  const $=id=>document.getElementById(id)
  const clock=$('clock'),play=$('drive')
  const reduced=matchMedia('(prefers-reduced-motion:reduce)')
  const compact=matchMedia('(max-width:700px)')
  const roll=cart($('carriage'))
  let ongoing=false,pending,spacing=5
  const set=(el,attrs)=>{for(const [k,v] of Object.entries(attrs))el.setAttribute(k,String(v))}
  function rule(){
    const small=compact.matches
    spacing=small?2.1:5
    $('rail').setAttribute('viewBox',small?'-359 -276 718 395':'-600 -276 1200 363')
    const marks=$('markers')
    marks.replaceChildren()
    for(let n=-80;n<=80;n+=5){
      const x=spacing*n
      const line=document.createElementNS('http://www.w3.org/2000/svg','path')
      const major=n%(small?40:20)===0
      set(line,{d:`M${x} 19V${major?43:29}`,stroke:n?'#8dacce':'#ffb271','stroke-width':major?2.5:1.3})
      marks.append(line)
      if(major){
        const label=document.createElementNS('http://www.w3.org/2000/svg','text')
        set(label,{x,y:small?84:74,'text-anchor':'middle','font-size':small?28:19,'font-weight':500,fill:n?'#cddff9':'#ffba79'})
        label.textContent=(n<0?'−'+(-n):n)+(n===80?' m':'')
        marks.append(label)
      }
    }
  }
  function action(){
    play.setAttribute('aria-pressed',String(ongoing))
    $('driveLabel').textContent=ongoing?tr('Pausar','Pause'):tr('Ver recorrido','Play route')
  }
  function position(state){
    const x=state.x*spacing
    $('carriage').setAttribute('transform',`translate(${x} 0)`)
    $('needle').setAttribute('transform',`translate(${x} 0)`)
    roll(x)
    action()
  }
  function stop(){
    if(!ongoing)return
    cancelAnimationFrame(pending)
    ongoing=false
    clock.step='.5'
    clock.value=String(Math.round(clock.valueAsNumber*2)/2)
    action()
    draw()
  }
  function toggle(){
    if(ongoing){stop();return}
    const end=Number(clock.max)
    const start=clock.valueAsNumber>=end?0:clock.valueAsNumber
    const from=(!play.hasAttribute('data-seen')?0:start)
    play.dataset.seen='true'
    let previous=-1
    const begin=performance.now()
    ongoing=true
    clock.step='any'
    const render=now=>{
      if(!ongoing)return
      const elapsed=Math.min(end,from+Math.max(0,now-begin)/1000)
      const second=reduced.matches?Math.floor(elapsed*2)/2:Math.round(elapsed*100)/100
      if((second!==previous&&second-previous>=.033)||elapsed>=end){
        clock.value=String(second)
        previous=second
        draw()
      }
      if(elapsed>=end)stop()
      else pending=requestAnimationFrame(render)
    }
    render(begin)
  }
  play.addEventListener('click',toggle)
  for(const name of ['pointerdown','keydown','input'])clock.addEventListener(name,()=>{
    stop()
    play.dataset.seen='true'
  })
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
  compact.addEventListener('change',()=>{rule();draw()})
  window.addEventListener('beforeprint',stop)
  function clear(){
    stop()
    play.removeAttribute('data-seen')
  }
  rule()
  return {clear,position}
}
