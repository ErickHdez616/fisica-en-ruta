import {inspect,sequence,targets,sketch} from './geometry.js'
const $=id=>document.getElementById(id)
const controls=['horizontal','vertical','turn','size'].map($)
const numbers=['x','y','angle','factor'].map($)
const steps=['move','rotate','scale'].map($)
const goals=[...document.querySelectorAll('[data-goal]')]
const prompts=[
  'The orange tip starts 40 pixels to the right of the pin. Where will it land if the pin moves to (240, 120)?',
  'The origin moved. The tip stayed 40 pixels to its right. Which way will a positive quarter turn point on a screen?',
  'Positive y points down. The tip is at (240, 160). How can you double its reach without moving the pin?',
  'The center is 80 pixels below the pin. The lamp grew too. What stayed at (240, 120)?'
]
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
let goal=0, current=sequence[0].slice(), drawn=current.slice(), pending
const fmt=n=>Number(n.toFixed(1))
const label=(x,y)=>'('+fmt(x)+', '+fmt(y)+')'
const xy=([x,y,a])=>`translate(${x} ${y}) rotate(${a})`
function tick(x,y,text){
  const node=document.createElementNS('http://www.w3.org/2000/svg','text')
  node.setAttribute('x',x)
  node.setAttribute('y',y)
  node.setAttribute('text-anchor',x<0?'end':'middle')
  node.textContent=text
  $('ticks').append(node)
}
for(let x=0;x<=480;x+=80) tick(x,-10,x)
for(let y=80;y<=320;y+=80)tick(-8,y+4,y)
function paint(values){
  drawn=values
  $('arm').setAttribute('transform',xy(values))
  $('shape').setAttribute('transform','scale('+values[3]+')')
}
function move(values,animate){
  cancelAnimationFrame(pending)
  const from=drawn.slice()
  $('shadow').setAttribute('transform',xy(from)+' scale('+from[3]+')')
  if(!animate || reduce.matches) return paint(values)
  const start=performance.now()
  function next(now){
    const u=Math.max(0,Math.min(1,(now-start)/620))
    const eased=u*u*(3-2*u)
    paint(values.map((v,i)=>from[i]+(v-from[i])*eased))
    if(u<1) pending=requestAnimationFrame(next)
  }
  pending=requestAnimationFrame(next)
}
function set(values,animate=true,tip=null){
  const r=inspect(values,goal)
  current=values.slice()
  const target=targets[goal]
  const at=label(r.u,r.v)
  $('target').textContent=label(target.x,target.y)
  $('goal').setAttribute('transform',`translate(${target.x} ${target.y})`)
  $('where').textContent=at
  $('description').textContent=`Pin at ${label(current[0],current[1])}. Tip at ${at}. Target at ${label(target.x,target.y)}. Positive y points down.`
  $('outcome').textContent=!r.visible?'Tip outside the frame':r.hit?'Centered · '+r.length+' px arm':r.length+' px arm'
  $('outcome').classList.toggle('hit',r.hit)
  $('explain').textContent=tip || (!r.visible?'The lamp passed the edge. Try shrinking it or turning it back.':
    r.hit?'Centered! Can you explain why the target did not move when you scaled the lamp?':
    `The tip ends at ${at}. You need ${fmt(r.distance)} more pixels in a straight line to reach the center.`)
  for(let i=0;i<4;i++){
    controls[i].value=current[i]
    numbers[i].textContent=current[i]
    controls[i].disabled=goal!==0&&i<2
  }
  for(const [i,button] of steps.entries()){
    button.disabled=goal!==0
    button.setAttribute('aria-pressed',String(!goal && sequence[i+1].every((n,k)=>n===current[k])))
  }
  for(const [i,b] of goals.entries()) b.setAttribute('aria-pressed',String(goal===i))
  $('code').textContent=sketch(current,goal)
  $('copied').textContent=''
  move(current,animate)
}
function pick(i){
  goal=i
  if(i===0) set(sequence[0],true,prompts[0])
  if(i===1) set(sequence[1],true,'The new center is 120 pixels to the left. Can you reach it with a half turn and a new scale?')
  if(i===2) set(sequence[1],true,'The new center is 80 pixels above the pin. Which sign should the quarter turn have?')
}
controls.forEach(input=>input.oninput=()=>set(controls.map(c=>Number(c.value)),false))
steps.forEach((button,i)=>button.onclick=()=>set(sequence[i+1],true,prompts[i+1]))
goals.forEach((button,i)=>button.onclick=()=>{
  pick(i)
  const picture=document.querySelector('.picture')
  if(picture.getBoundingClientRect().top<0)picture.scrollIntoView({block:'start'})
})
$('reset').onclick=()=>{
  $('axes').checked=true
  $('local').removeAttribute('visibility')
  pick(0)
}
$('axes').onchange=e=>$('local').setAttribute('visibility',e.target.checked?'visible':'hidden')
$('copy').onclick=async()=>{
  const text=$('code').textContent
  try{
    await navigator.clipboard.writeText(text)
    $('copied').textContent='Sketch copied. Paste it into a new sketch.js file.'
  }catch{
    const range=document.createRange()
    range.selectNodeContents($('code'))
    const selection=window.getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
    $('copied').textContent='The code is selected. Use the copy shortcut on your device.'
  }
}
set(current,false,prompts[0])
