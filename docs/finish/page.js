import {cart,slide} from '../cart.js'
import {compare,signs,three,explain,word} from './compare.js';

const by=id=>document.getElementById(id);
const roll=cart(by('shell'))
const x=n=>104+49*n;
const svg='http://www.w3.org/2000/svg';
let mode='after';
const flag=()=>Number(by('goal').value);
const dot=()=>Number(by('place').value);
const node=(tag,content)=>{const e=document.createElement(tag);e.textContent=content;return e;};
for(let n=0;n<=9;n++){
  const tick=document.createElementNS(svg,'path');
  tick.setAttribute('d',`M${x(n)} 180v8`);tick.setAttribute('stroke','#afdaf2');tick.setAttribute('stroke-width','2');
  const label=document.createElementNS(svg,'text');
  label.setAttribute('x',x(n));label.setAttribute('y','211');label.setAttribute('text-anchor','middle');label.textContent=n;
  by('ticks').append(tick,label);
}
function place(){
  by('operator').textContent=signs[mode];
  for(const key of Object.keys(signs))by(key).setAttribute('aria-pressed',String(key===mode));
  by('dot').textContent=dot();
  by('flag').setAttribute('transform',`translate(${x(flag())},0)`);
  by('cart').setAttribute('transform',`translate(${x(dot())},0)`);
  roll((x(dot())-104)/.39)
  by('cartNote').textContent=`The dot is at ${dot()} and the flag is at ${flag()}.`;
  by('call').textContent=`Read finished(${dot()}, ${flag()}) with a dot at ${dot()} and a flag at ${flag()}.`;
  by('answer').replaceChildren(node('p','Pick a prediction to compare it with the code.'));
}
function run(show){
  const table=by('cases');
  const rows=three(flag(),mode);
  table.replaceChildren();
  for(const v of rows){
    const row=document.createElement('tr');
    const th=node('th',v.dot);th.scope='row';
    row.append(th,node('td',word(v.intended)),node('td',show?word(v.actual):'—'),node('td',show?(v.pass?'Yes':'Try again'):'—'));
    if(show)row.className=v.pass?'good':'miss';
    table.append(row);
  }
  by('caption').textContent=`Flag at ${flag()}`;
  const miss=rows.find(v=>!v.pass);
  by('diagnosis').textContent=show?(miss?`2 out of 3. ${explain(miss)}`:
    '3 out of 3. All three positions agree with the rule. Can you explain why the equals sign matters?')
    :'Predict which row might fail, then run all three checks.';
}
function guess(choice){
  const r=compare(dot(),flag(),mode);
  const result=choice===r.actual?'You read the code correctly.':'Good time to look at the sign again.';
  by('answer').replaceChildren(node('strong',`Code · ${word(r.actual)}    /    Story · ${word(r.intended)}`),node('p',result+' '+explain(r)));
}
by('place').addEventListener('input',place);
by('goal').addEventListener('change',()=>{place();run(false);});
by('yes').addEventListener('click',()=>guess(true));
by('no').addEventListener('click',()=>guess(false));
by('test').addEventListener('click',()=>run(true));
for(const key of Object.keys(signs))by(key).addEventListener('click',()=>{mode=key;place();run(false);});
by('reset').addEventListener('click',()=>{mode='after';by('place').value=6;by('goal').value=6;place();run(false);});
place();run(false);

slide(document.querySelector('.valley svg'),by('place'),x)
