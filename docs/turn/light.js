import {projection} from './optics.js'
import {inspect,sequence,targets,sketch} from './geometry.js'
const $=id=>document.getElementById(id)
const query=new URLSearchParams(location.search)
let es=query.get('lang')==='es'
const tr=(english,spanish)=>es?spanish:english
const dictionary=new Map([
  ['Motion and light','Física en ruta'],['Prediction','Predicción'],['Python','Python'],['p5.js code','Código p5.js'],
  ['Land the light.','Lleva la luz al centro.'],
  ['Start over','Reiniciar'],['Tip','Foco'],['Target','Meta'],['Show local axes','Mostrar ejes locales'],['Change one line.','Cambia una línea.'],
  ['2D · degrees','2D · grados'],['1 · Move','1 · Mover'],['2 · Turn','2 · Girar'],['3 · Grow','3 · Ampliar'],
  ['Two more targets.','Dos destinos más.'],['The pin stays put. Choose a direction and a new reach.','El pivote queda fijo. Elige otra dirección y otro alcance.'],
  ['First ring','Primer aro'],['Go left','Izquierda'],['Go up','Arriba'],['The drawing in p5.js.','El dibujo en p5.js.'],
  ['I draw the grid in SVG. The code here follows the lamp and the ring without the extra guides. Paste it into a new p5.js sketch.','Dibujé la cuadrícula en SVG. Este código reproduce la lámpara y el aro sin las guías. Pégalo en un archivo nuevo de p5.js.'],
  ['Make a prediction before running each change. Move the pin first, turn the local axes next and stretch one local unit last. The target was drawn earlier, so it stays put.','Predice el resultado antes de cada cambio. Mueve el pivote, gira los ejes locales y después amplía la escala. El aro se dibujó antes, por eso se queda fijo.'],
  ['Copy code','Copiar código'],['Open editor','Abrir editor'],['Download starter code','Descargar código inicial'],['Teaching guide','Guía docente'],
  ['Motion and light · Each small square is 20 pixels.','Física en ruta · Cada cuadro pequeño equivale a 20 píxeles.'],
  ['A lamp, a white pin and a turquoise target on a screen grid','Una lámpara, un pivote blanco y un aro turquesa en una cuadrícula.'],
  ['Activities','Actividades'],['Coordinate plane','Plano de coordenadas'],['Transform the lamp','Transformar la lámpara'],
  ['Pin x','Pivote x'],['Pin y','Pivote y'],['Clockwise angle in degrees','Ángulo horario en grados'],['Size multiplier','Factor de escala'],
  ['Walk through the first target','Llegar al primer aro por pasos'],['Select a target','Elegir un destino']
])
const staticLabels=[]
const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT)
while(walker.nextNode()){
  const node=walker.currentNode,original=node.nodeValue,key=original.trim()
  if(dictionary.has(key))staticLabels.push(()=>node.nodeValue=tr(original,original.replace(key,dictionary.get(key))))
}
for(const element of document.querySelectorAll('[aria-label]')){
  const original=element.getAttribute('aria-label')
  if(dictionary.has(original))staticLabels.push(()=>element.setAttribute('aria-label',tr(original,dictionary.get(original))))
}
function translate(){
  for(const apply of staticLabels)apply()
  document.documentElement.lang=tr('en','es-MX')
  document.title=tr('Land the light · Motion and light','Lleva la luz al centro · Física en ruta')
  $('lang').textContent=tr('Español','English')
  $('lang').lang=tr('es','en')
  $('backPredict').setAttribute('href','../lab/'+tr('?lang=en','?lang=es'))
  $('backCode').setAttribute('href','../finish/'+tr('?lang=en','?lang=es'))
  const menu=document.querySelectorAll('header a')
  for(const [i,path] of ['../','../lab/','../finish/'].entries()){
    menu[i].setAttribute('href',path+tr('?lang=en','?lang=es'))
  }
}
const guidance=[
  'El foco empieza 40 píxeles a la derecha del pivote. ¿Dónde quedará si el pivote pasa a (240, 120)?',
  'Moviste el origen. El foco sigue 40 píxeles a la derecha. ¿Hacia dónde apuntará con un cuarto de vuelta positivo?',
  'El eje y crece hacia abajo. El foco está en (240, 160). ¿Cómo duplicas su alcance sin mover el pivote?',
  'El centro está 80 píxeles debajo del pivote. La lámpara también creció. ¿Qué se quedó en (240, 120)?',
  'El nuevo centro está 120 píxeles a la izquierda. ¿Puedes llegar con media vuelta y otro factor de escala?',
  'El centro está 80 píxeles sobre el pivote. ¿Qué signo debe tener el cuarto de vuelta?'
]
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
prompts.push('The new center is 120 pixels to the left. Can you reach it with a half turn and a new scale?', 'The new center is 80 pixels above the pin. Which sign should the quarter turn have?')
let lastPrompt=null
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
let goal=0, current=sequence[0].slice(), drawn=current.slice(), pending
const fmt=n=>Number(n.toFixed(1))
const label=(x,y)=>'('+fmt(x)+', '+fmt(y)+')'
const xy=([x,y,a])=>`translate(${x} ${y}) rotate(${a})`
const stage=projection({
  read:()=>({current,goal,drawn}),tr,
  change:values=>set(values,false),
  activate:()=>{
    if(inspect(current,goal).hit)return pick((goal+1)%3)
    if(goal===0){
      const i=sequence.findIndex(row=>row.every((v,k)=>v===current[k]))
      return steps[i===1||i===2?i:0].click()
    }
    const target=sequence[goal+3]
    if(current[2]!==target[2])set([current[0],current[1],target[2],current[3]])
    else set(target)
  }
})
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
// Screen coordinates increase downward, so a positive angle sweeps clockwise.
function sweep([x,y,angle,factor]){
  const group=$('sweep')
  group.setAttribute('transform',`translate(${x} ${y})`)
  if(Math.abs(angle)<.1){
    group.setAttribute('visibility','hidden')
    return
  }
  group.removeAttribute('visibility')
  const a=angle*Math.PI/180,r=Math.min(29,40*factor*.62)
  const u=r*Math.cos(a),v=r*Math.sin(a),direction=angle>0?1:0
  const path=`M${r} 0A${r} ${r} 0 0 ${direction} ${u} ${v}`
  $('arc').setAttribute('d',path)
  $('reference').setAttribute('d',`M0 0H${r+8}`)
  $('wedge').setAttribute('d',path+'L0 0Z')
  $('arrow').setAttribute('d','M2 0L-4 -2.8L-4 2.8Z')
  $('arrow').setAttribute('transform',`translate(${u} ${v}) rotate(${angle+(direction?90:-90)})`)
}
function paint(values){
  stage.render(values)
  sweep(values)
  drawn=values
  $('arm').setAttribute('transform',xy(values))
  $('shape').setAttribute('transform','scale('+values[3]+')')
}
function move(values,animate){
  cancelAnimationFrame(pending)
  const from=drawn.slice()
  $('shadow').setAttribute('transform',xy(from)+' scale('+from[3]+')')
  const shadow=$('shadow')
  for(const effect of shadow.getAnimations())effect.cancel()
  shadow.setAttribute('opacity',reduce.matches?'.25':'.16')
  if(!reduce.matches&&animate)shadow.animate([{opacity:.65},{opacity:.16}],{duration:1180,easing:'ease-out'})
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
  lastPrompt=tip
  const target=targets[goal]
  const at=label(r.u,r.v)
  $('target').textContent=label(target.x,target.y)
  $('goal').setAttribute('transform',`translate(${target.x} ${target.y})`)
  $('where').textContent=at
  $('description').textContent=tr(`Pin at ${label(current[0],current[1])}. Tip at ${at}. Target at ${label(target.x,target.y)}. Positive y points down.`,`Pivote en ${label(current[0],current[1])}. Foco en ${at}. Meta en ${label(target.x,target.y)}. El eje y crece hacia abajo.`)
  $('outcome').textContent=tr(!r.visible?'Tip outside the frame':r.hit?'Centered · '+r.length+' px arm':r.length+' px arm',!r.visible?'Foco fuera del plano':(r.hit?'Centrado · ':'')+'Brazo de '+r.length+' px')
  $('outcome').classList.toggle('hit',r.hit)
  $('gesture').textContent=!r.visible?
    tr('Tap the marker to bring the light back.','Pulsa la marca para recuperar la luz.'):
    r.hit?tr(goal===2?'Tap the light to return to the first ring.':'Centered. Tap the light for the next ring.',goal===2?'Pulsa la luz para volver al primer aro.':'Centrado. Pulsa la luz para ir al siguiente aro.'):
    goal===0?tr('Drag the light or tap it to move one step.','Arrastra el foco o púlsalo para avanzar un paso.'):
    tr('Drag to turn and stretch the arm.','Arrastra el foco para girar y estirar el brazo.')
  $('explain').textContent=tip?tr(tip,guidance[prompts.indexOf(tip)]):!r.visible?tr('The lamp passed the edge. Shorten the arm or turn it back.','El foco salió del plano. Reduce el brazo o gira la lámpara.'):
    r.hit?tr('Centered! Why did the ring stay put when you scaled the lamp?','¡Centrado! ¿Por qué se quedó el aro en su sitio cuando cambió la escala?'):
    tr(`The tip is at ${at}, ${fmt(r.distance)} pixels from the center.`,`El foco está en ${at}, a ${fmt(r.distance)} píxeles del centro.`)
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
    $('copied').textContent=tr('Sketch copied. Paste it into a new sketch.js file.','Código copiado. Pégalo en un archivo sketch.js nuevo.')
  }catch{
    const range=document.createRange()
    range.selectNodeContents($('code'))
    const selection=window.getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
    $('copied').textContent=tr('The code is selected. Use the copy shortcut on your device.','Seleccioné el código. Usa el atajo de copia de tu equipo.')
  }
}
$('lang').onclick=()=>{
  es=!es
  const url=new URL(location.href)
  if(es)url.searchParams.set('lang','es')
  else url.searchParams.delete('lang')
  history.replaceState(null,'',url)
  translate()
  set(current,false,lastPrompt)
}
translate()
set(current,false,prompts[0])
