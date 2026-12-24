import { experiment } from './model.js';
const $=id=>document.getElementById(id);
const node=(tag,s)=>{const n=document.createElement(tag);n.textContent=s;return n;};
const draw=(tag,props,s='')=>{
  const elem=document.createElementNS('http://www.w3.org/2000/svg',tag);
  for(const [k,v]of Object.entries(props))elem.setAttribute(k,v);
  elem.textContent=s;
  $('plot').append(elem);
};
const fmt=(v,d=2)=>Number(v.toFixed(d)).toString().replace('-','−');
let revealed=false;
function show(){
  const data=experiment(Number($('speed').value),Number($('noise').value),$('future').value);
  const {train,times,predictions,baseline,actual,reference,error,m,b,speed}=data;
  $('tag').textContent=revealed?'Test data visible':'Training data only';
  $('go').textContent=revealed?'Hide test positions':'Reveal the next eight seconds';
  $('eq').textContent='Predicted position in meters = '+fmt(m,4)+' × time in seconds '+(b<0?'− ':'+ ')+fmt(Math.abs(b),4)+'.';
  $('plot').replaceChildren();
  const compact=$('plot').getBoundingClientRect().width<475;
  const w=compact?385:700,h=compact?310:330;
  $('plot').setAttribute('viewBox','0 0 '+w+' '+h);
  const left=compact?41:50,right=w-17,top=42,bottom=h-39;
  const X=t=>left+(right-left)*t/16;
  const Y=x=>bottom-(bottom-top)*x/(17*speed);
  const navy='#1c2a50',blue='#244ac7',faint='#cfd9ee',green='#0c785c',orange='#a64c18';
  const label=(x,y,s,align='middle',color=navy)=>draw('text',{x,y,'text-anchor':align,'font-size':compact?16:14,fill:color,'font-weight':550},s);
  const line=(x1,y1,x2,y2,stroke=faint,width=1,dash='none')=>draw('line',{x1,y1,x2,y2,stroke,'stroke-width':width,'stroke-dasharray':dash});
  draw('rect',{x:X(8),y:top,width:right-X(8),height:bottom-top,fill:'#f1f5fc'});
  label(X(4),24,'Train');label(X(12),24,'Test', 'middle',blue);
  label(left-12,24,'m','end');
  for(const n of [0,4,8,12,16]){
    line(left,Y(n*speed),right,Y(n*speed),n?faint:navy);
    label(left-9,Y(n*speed)+5,String(n*speed),'end');
    line(X(n),top,X(n),bottom,n===8?navy:faint,1,n===8?'5 4':'none');
    label(X(n),bottom+24,n+'s');
  }
  line(X(0),Y(b),X(8),Y(8*m+b),blue,2);
  line(X(8),Y(8*m+b),X(16),Y(16*m+b),blue,3,'6 4');
  line(X(8),Y(baseline[0]),X(16),Y(baseline[0]),orange,3,'8 4');
  for(const [t,x] of train)draw('circle',{cx:X(t),cy:Y(x),r:4.9,fill:navy,stroke:'white','stroke-width':1.5});
  if(revealed)times.forEach((t,i)=>{
    draw('rect',{x:X(t)-4,y:Y(actual[i])-4,width:8,height:8,fill:green,stroke:'white','stroke-width':1});
  });
  const desc='The fitted line predicts '+fmt(predictions.at(-1))+' m at 16 seconds. The constant guess predicts '+fmt(baseline.at(-1))+' m.';
  $('description').textContent=desc+(revealed?' The cart is at '+fmt(actual.at(-1))+' m.':' The true positions after 8 s are hidden.');
  $('plot').setAttribute('aria-label','Position in meters from zero to sixteen seconds. '+$('description').textContent);
  const table=$('table');table.replaceChildren();
  const addRow=values=>{
    const tr=document.createElement('tr');
    values.forEach(value=>tr.append(node('td',String(value))));
    table.append(tr);
  };
  for (const [t,x] of train)addRow([t,fmt(x),fmt(m*t+b),'—','—']);
  for(let i=0;i<times.length;i++)addRow([times[i],'—',fmt(predictions[i]),fmt(baseline[i]),revealed?fmt(actual[i]):'?']);
  $('metrics').replaceChildren();
  if(revealed) {
    for(const [title,value] of [['Line MAE',error],['Last MAE',reference]]){
       const block=node('div',title);block.append(node('strong',fmt(value,3)+' m'));$('metrics').append(block);
    }
    $('metrics').append(node('p',error<reference?'The line is closer on average in this run. Would this still hold after a turn?':'Repeating the last reading is closer on average in this run. What did the line assume about the future?'));
  }
}
for (const id of ['speed','noise','future']) $(id).onchange=()=>{revealed=false;show();};
$('go').onclick=()=>{revealed=!revealed;show();};
window.addEventListener('resize',show);
show();
