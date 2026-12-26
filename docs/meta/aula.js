import {cart,slide} from '../cart.js'
import {compare,signs,three,word} from '../finish/compare.js'
import {describe,books,logbook} from './progreso.js'

const by=id=>document.getElementById(id)
const roll=cart(by('shell'))
const x=n=>104+49*n
const svg='http://www.w3.org/2000/svg'
const log=logbook()
let mode='after'
const flag=()=>Number(by('goal').value)
const dot=()=>Number(by('place').value)
const node=(tag,content)=>{const e=document.createElement(tag);e.textContent=content;return e}

for(let n=0;n<=9;n++){
  const tick=document.createElementNS(svg,'path')
  tick.setAttribute('d',`M${x(n)} 180v8`)
  tick.setAttribute('stroke','#afdaf2')
  tick.setAttribute('stroke-width','2')
  const label=document.createElementNS(svg,'text')
  label.setAttribute('x',x(n))
  label.setAttribute('y','211')
  label.setAttribute('text-anchor','middle')
  label.textContent=n
  by('ticks').append(tick,label)
}
function place(){
  by('operator').textContent=signs[mode]
  for(const key of Object.keys(signs))by(key).setAttribute('aria-pressed',String(key===mode))
  by('dot').textContent=dot()
  by('flag').setAttribute('transform',`translate(${x(flag())},0)`)
  by('cart').setAttribute('transform',`translate(${x(dot())},0)`)
  roll((x(dot())-104)/.39)
  by('cartNote').textContent=`Punto en ${dot()} y bandera en ${flag()}.`
  by('call').textContent=`Lee llego(${dot()}, ${flag()}) con el punto en ${dot()} y la meta en ${flag()}.`
  by('answer').replaceChildren(node('p','Elige una respuesta y compárala con la historia.'))
}
function run(show){
  const table=by('cases'), rows=three(flag(),mode)
  table.replaceChildren()
  for(const v of rows){
    const row=document.createElement('tr')
    const th=node('th',v.dot)
    th.scope='row'
    row.append(th,node('td',word(v.intended)),node('td',show?word(v.actual):'—'),node('td',show?(v.pass?'Sí':'No'):'—'))
    if(show)row.className=v.pass?'good':'miss'
    table.append(row)
  }
  by('caption').textContent=`Meta en ${flag()}`
  const miss=rows.find(v=>!v.pass)
  by('diagnosis').textContent=show?(miss?`Coinciden 2 de 3. ${describe(miss)}`:
    'Coinciden 3 de 3. ¿Por qué cuenta la posición del centro?'):
    '¿Qué fila crees que podría fallar? Compara las tres posiciones.'
  const {runs,solved}=show?log.add(flag(),mode):log.status()
  by('progress').textContent=`Combinaciones distintas de signo y meta · ${runs} de 21. Metas con los tres casos correctos · ${solved} de 7.`
}
function guess(choice){
  const r=compare(dot(),flag(),mode)
  const result=choice===r.actual?'Leíste bien el código.':'Lee el signo otra vez.'
  by('answer').replaceChildren(node('strong',`Código · ${word(r.actual)}    /    Historia · ${word(r.intended)}`),node('p',result+' '+describe(r)))
}
by('place').addEventListener('input',place)
by('goal').addEventListener('change',()=>{place();run(false)})
by('yes').addEventListener('click',()=>guess(true))
by('no').addEventListener('click',()=>guess(false))
by('test').addEventListener('click',()=>run(true))
for(const key of Object.keys(signs))by(key).addEventListener('click',()=>{mode=key;place();run(false)})
for(const sign of ['strict','inclusive'])by(sign).addEventListener('click',()=>{
 const checks=books(sign)
 by('result').textContent=checks.map(r=>r.number+' → '+word(r.actual)).join('  /  ')+(checks.every(r=>r.expected===r.actual)?
  '. Sí. El cuatro está incluido y el cinco queda fuera.':'. Revisa el cuatro. También se permite pedir exactamente cuatro libros.')
})
by('reset').addEventListener('click',()=>{
 mode='after'
 log.clear()
 by('place').value=6
 by('goal').value=6
 by('result').textContent='Comprueba tu idea con 3, 4 y 5 libros.'
 place()
 run(false)
})
place()
run(false)

slide(document.querySelector('.valley svg'),by('place'),x)
