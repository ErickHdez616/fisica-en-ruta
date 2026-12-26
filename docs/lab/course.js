import { experiment } from './model.js';
import {bilingual} from '../language.js';
const $=id=>document.getElementById(id);
const node=(tag,s)=>{const n=document.createElement(tag);n.textContent=s;return n;};
const draw=(tag,props,s='')=>{
  const elem=document.createElementNS('http://www.w3.org/2000/svg',tag);
  for(const [k,v]of Object.entries(props))elem.setAttribute(k,v);
  elem.textContent=s;
  $('plot').append(elem);
};
const fmt=(v,d=2)=>Number(v.toFixed(d)).toString().replace('-','−');
let en=true
const t=(original,translated)=>en?original:translated
const labels=[
  ['Motion and light','Física en ruta'],['Lamp','Lámpara'],['Python activity','Programa en Python'],
  ['See forecast','Ver predicción'],['Two forecasts. Which will land closer to the cart?','Dos predicciones. ¿Cuál se acercará más al carrito?'],['Where will the cart be next?','¿Dónde estará el carrito?'],
  ['Fit a line to nine readings. Choose what happens next and compare two ways to predict the next eight positions.','Ajusta una recta con nueve lecturas. Decide qué pasará después y compara dos formas de predecir las ocho posiciones siguientes.'],
  ['Position over time','Posición y tiempo'],['Sensor readings','Lecturas del sensor'],['Fitted line','Recta ajustada'],
  ['Last reading','Última lectura'],['True position','Posición real'],['Inspect the numbers','Ver las cifras'],['Positions in meters','Posiciones en metros'],
  ['Time (s)','Tiempo (s)'],['Fit','Recta'],['Last','Última'],['Actual','Real'],['Sensor settings','Ajustes del sensor'],
  ['Make a prediction','Predice el resultado'],['Initial speed (m/s)','Rapidez inicial (m/s)'],['Sensor noise','Ruido del sensor'],
  ['None','Ninguno'],['Low','Bajo'],['Higher','Alto'],['After eight seconds the cart','Después de ocho segundos el carrito'],
  ['Keeps going','Sigue adelante'],['Stops','Se detiene'],['Turns back','Regresa'],
  ['The model can only see the first nine points. Will the line beat a guess that repeats the last reading?','El modelo solo ve nueve puntos. ¿Será mejor la recta que repetir la última lectura?'],
  ['Can a good fit still fail?','¿Puede fallar un buen ajuste?'],
  ['Set sensor noise to zero. Keep the speed fixed and change only the future. The line used the same data both times. Explain why the errors changed.','Deja el ruido en cero y conserva la rapidez inicial. Cambia solo lo que pasa después. La recta recibió los mismos datos en ambos casos. ¿Por qué cambió el error?'],
  ['How to score a prediction.','Cómo medir el error.'],
  ['At each new second, measure the absolute gap in meters between the guess and the true position. Take the average of those eight gaps. This is mean absolute error (MAE). Smaller is better.','En cada segundo nuevo, calcula la distancia en metros entre la predicción y la posición real. El promedio de esas ocho diferencias es el error absoluto medio. Cuanto menor, mejor.'],
  ['Discuss one additional signal that could tell the model about a turn before it happens. Which signals would arrive too late to help?','¿Qué señal podría anticipar un giro? ¿Cuáles llegarían demasiado tarde para ayudar?'],
  ['I generated the readings and set the changes in direction.','Generé las lecturas y definí los cambios de dirección.'],['Python calculations','Cálculos en Python']
]
function locale(english){
  en=english
  document.title=t('When the cart turns · Motion and light','Cuando el carrito gira · Física en ruta')
  $('home').href=t('../?lang=en','../')
  $('to-light').href=t('../turn/','../turn/?lang=es')
  show()
}
let revealed=false;
function show(){
  const data=experiment(Number($('speed').value),Number($('noise').value),$('future').value);
  const {train,times,predictions,baseline,actual,reference,error,m,b,speed}=data;
  $('tag').textContent=revealed?t('All positions','Todas las posiciones'):t('First nine readings','Nueve lecturas iniciales');
  $('go').setAttribute('aria-pressed',String(revealed))
  $('go').textContent=revealed?t('Hide future positions','Ocultar posiciones futuras'):t('Reveal the next eight seconds','Mostrar los ocho segundos siguientes');
  $('eq').textContent=t('Predicted position in metres = ','Posición estimada en metros = ')+fmt(m,4)+t(' × time in seconds ',' × tiempo en segundos ')+(b<0?'− ':'+ ')+fmt(Math.abs(b),4)+'.';
  $('plot').replaceChildren();
  const compact=$('plot').getBoundingClientRect().width<475;
  const w=compact?385:700,h=compact?310:330;
  $('plot').setAttribute('viewBox','0 0 '+w+' '+h);
  const left=compact?41:50,right=w-17,top=42,bottom=h-39;
  const X=t=>left+(right-left)*t/16;
  const Y=x=>bottom-(bottom-top)*x/(17*speed);
  const navy='#defaf5',blue='#64ffce',faint='#375c6a',green='#ff93c6',orange='#ffd177';
  const label=(x,y,s,align='middle',color=navy)=>draw('text',{x,y,'text-anchor':align,'font-size':compact?16:14,fill:color,'font-weight':550},s);
  const line=(x1,y1,x2,y2,stroke=faint,width=1,dash='none')=>draw('line',{x1,y1,x2,y2,stroke,'stroke-width':width,'stroke-dasharray':dash});
  draw('rect',{x:X(8),y:top,width:right-X(8),height:bottom-top,fill:'#114147',opacity:.64});
  for(let i=1;i<16;i++)if(i%4)line(X(i),top,X(i),bottom,faint,.45)
  for(let i=1;i<17;i++)if(i%4)line(left,Y(i*speed),right,Y(i*speed),faint,.4)
  label(X(4),24,t('Readings','Lecturas'));label(X(12),24,t('Forecast','Predicción'), 'middle',blue);
  label(left-12,24,'m','end');
  for(const n of [0,4,8,12,16]){
    line(left,Y(n*speed),right,Y(n*speed),n?faint:navy);
    label(left-9,Y(n*speed)+5,String(n*speed),'end');
    line(X(n),top,X(n),bottom,n===8?navy:faint,1,n===8?'5 4':'none');
    label(X(n),bottom+24,n+'s');
  }
  line(X(0),Y(b),X(8),Y(8*m+b),blue,3);
  line(X(8),Y(8*m+b),X(16),Y(16*m+b),blue,3,'6 4');
  line(X(8),Y(baseline[0]),X(16),Y(baseline[0]),orange,3,'8 4');
  for(const [t,x] of train)draw('circle',{cx:X(t),cy:Y(x),r:5.5,fill:navy,stroke:'#0a3040','stroke-width':1.5});
  if(revealed)times.forEach((t,i)=>{
    draw('rect',{x:X(t)-5,y:Y(actual[i])-5,width:10,height:10,fill:green,stroke:'#111a36','stroke-width':1,class:'live'});
  });
  const desc=t('The fitted line predicts ','La recta predice ')+fmt(predictions.at(-1))+t(' m at 16 seconds. Repeating the last reading gives ',' m a los 16 segundos. Repetir la última lectura da ')+fmt(baseline.at(-1))+' m.';
  $('description').textContent=desc+(revealed?t(' The cart is at ',' El carrito está en ')+fmt(actual.at(-1))+' m.':t(' The true positions after 8 s are hidden.',' Las posiciones después de 8 s están ocultas.'));
  $('plot').setAttribute('aria-label',t('Position in metres from zero to sixteen seconds. ','Posición en metros entre cero y dieciséis segundos. ')+$('description').textContent);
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
    for(const [title,value] of [[t('Line MAE','Error de la recta'),error],[t('Last MAE','Última lectura'),reference]]){
       const block=node('div',title);block.append(node('strong',fmt(value,3)+' m'));$('metrics').append(block);
    }
    $('metrics').append(node('p',error<reference?t('The line is closer on average in this run. Would this still hold after a turn?','En promedio, la recta se acerca más. ¿Seguirá así después de un giro?'):t('Repeating the last reading is closer on average. What did the line assume about the future?','Repetir la última lectura da menos error. ¿Qué supuso la recta sobre el movimiento futuro?')));
  }
}
for (const id of ['speed','noise','future']) $(id).onchange=()=>{revealed=false;show();};
$('go').onclick=()=>{revealed=!revealed;show();};
window.addEventListener('resize',show);
bilingual('en',labels,locale);
