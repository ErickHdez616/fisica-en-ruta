import {carriage} from './carriage.js'
import {presets, run, inspect, limits, velocity, showNumber as fmt, scoreNumeric, rowsCSV} from './physics.js';
import {bilingual} from './language.js';
const $=id=>document.getElementById(id);
const html=(tag,content,cls='')=>{
  const element=document.createElement(tag);element.textContent=content;element.className=cls;return element;
};
const add=(tag,attrs,content='')=>{
  const element=document.createElementNS('http://www.w3.org/2000/svg',tag);
  for(const [key,value] of Object.entries(attrs)) element.setAttribute(key,value);
  element.textContent=content;
  $('graph').append(element);return element;
};
const labels={from:'Posición inicial',via:'Posición intermedia',to:'Posición final',
  out:'Duración del tramo A',rest:'Pausa B',back:'Duración del tramo C'};
const targets={distance:'Distancia',displacement:'Desplazamiento',speed:'Rapidez media',velocity:'Velocidad media'};
const suggestions={distance:'Suma los metros de cada tramo sin compensar los sentidos.',
  displacement:'Resta la posición inicial de la final y conserva el signo.',
  speed:'Divide la distancia total entre la duración completa, incluida la pausa.',
  velocity:'Usa el desplazamiento con su signo y todo el tiempo transcurrido.'};
const questions=['¿Se movió si volvió al inicio?','¿Qué ocurre al cruzar el cero?','¿Se puede avanzar y parar?','¿Puede ser negativa la rapidez?','¿Qué significa una línea horizontal?'];
const stories=['Un carrito avanza, se detiene y regresa. ¿Qué cambia con la pausa?',
  'El carrito cruza el origen de regreso. Sigue la distancia desde la salida.',
  'El carrito avanza en dos etapas y descansa entre ellas. Compara los promedios.',
  'La posición disminuye durante todo el trayecto. Busca una cantidad que cambie de signo.',
  'El tiempo sigue pasando. Observa el valor de la pendiente.'];
const mainLabels=[
  ['Física en ruta','Motion and light'],['Calcular','Calculate'],['Guía docente','Teaching guide'],['Predicción','Forecast'],['Lámpara','Lamp'],
  ['Movimiento en una recta','Motion in one dimension'],['Elegir recorrido','Choose a route'],['Gráfica y cálculo del recorrido','Graph and calculations'],
  ['Ida y vuelta','Round trip'],['Cruza el origen','Crossing zero'],['Solo avanza','Forward only'],['Hacia la izquierda','To the left'],['Sin movimiento','At rest'],
  ['Posición','Position'],['Velocidad','Velocity'],['Instante','Time'],['Recorrido completo','Whole journey'],['Tu respuesta','Your answer'],
  ['Calcula los cuatro valores del recorrido completo. Redondea a dos decimales si hace falta.','Calculate all four values for the full trip. Round to two decimal places where needed.'],
  ['Distancia','Distance'],['Desplazamiento','Displacement'],['Rapidez media','Average speed'],['Velocidad media','Average velocity'],
  ['Comprobar respuestas','Check answers'],['Para la distancia suma la longitud de cada tramo. Para el desplazamiento resta la posición inicial de la final. El tiempo total incluye la pausa.','Add the lengths of all segments for distance. For displacement subtract the initial position from the final one. Total time includes the pause.'],
  ['Cambia el recorrido','Change the journey'],['Restablecer valores','Reset values'],
  ['Posición inicial','Starting position'],['Posición intermedia','Middle position'],['Posición final','Final position'],
  ['Duración del tramo A','Duration of A'],['Pausa B','Pause B'],['Duración del tramo C','Duration of C'],
  ['Las posiciones se miden en metros y los intervalos en segundos. Cada cambio actualiza la gráfica y borra las respuestas.','Positions are in metres, intervals in seconds. Each change redraws the graph and clears your answers.'],
  ['Solución paso a paso y tabla de datos','Step-by-step solution and data'],['Velocidad constante en cada tramo','Constant velocity on each segment'],
  ['Tramo','Segment'],['Tiempo (s)','Time (s)'],['Posición (m)','Position (m)'],['Guardar tabla CSV','Download CSV'],
  ['La tabla CSV conserva m/s y toma una muestra cada medio segundo. En un cambio brusco de pendiente se deja la velocidad vacía.','The CSV uses m/s and includes a reading every half second. Velocity is blank at a sharp change of slope.'],
  ['Guía docente para una clase de 25 minutos','Teaching guide for a 25-minute class'],
  ['Elige «Ida y vuelta». Pide a cada estudiante que dibuje la gráfica y decida si una velocidad media de cero significa que el carrito se quedó quieto.','Choose “Round trip”. Ask learners to sketch the graph and decide whether an average velocity of zero means the cart stood still.'],
  ['Desliza el instante hasta la pausa y después hasta el regreso. ¿Qué significa cada pendiente? Pasa a velocidad y compara las áreas de ambos signos.','Move the slider to the pause and then the return trip. What does each slope mean? Switch to velocity and compare positive and negative areas.'],
  ['Cambia la pausa de 4 a 0 s. Pide predecir qué cantidades cambian antes de abrir la solución. Vuelve a 4 s para comparar.','Change the pause from 4 to 0 s. Predict which values will change before opening the solution. Compare them at 4 s again.'],
  ['Elige «Cruza el origen». Introduje un error en esta frase. “Si la velocidad media es negativa, la distancia también debe ser negativa”. Pide corregirla mediante una cifra y una frase.','Choose “Crossing zero”. I included an error in this claim. “When average velocity is negative, distance must be negative too.” Ask for a correction using a number and a sentence.'],
  ['Cierra con «Sin movimiento». Pide una diferencia y una semejanza respecto de «Ida y vuelta». Comprueba las unidades.','Finish with “At rest”. Ask for one difference and one similarity with “Round trip”. Check units.'],
  ['Para seguir con programación, elige','For more programming choose'],['una meta en español','a finish line in Spanish'],['Python en inglés','Python in English'],['o','or'],['geometría en p5.js','p5.js geometry'],
  ['Para trabajar en papel, imprime la gráfica sin soluciones.','For a paper activity, print the graph without solutions.'],
  ['Imprimir la hoja sin respuestas','Print the worksheet'],['Rúbrica y programa en Python','Rubric and Python code'],
  ['Resuelve con tu gráfica','Use your graph'],['Calcula la distancia y el desplazamiento. Explica la diferencia.','Calculate distance and displacement. Explain the difference.'],
  ['Calcula la rapidez media y la velocidad media con sus unidades.','Calculate average speed and average velocity with units.'],
  ['¿Qué cambia si aumentas la pausa? Justifica tu respuesta en una frase.','What changes if the pause is longer? Explain in one sentence.'],
  ['Diseñé los cinco recorridos con cambios de velocidad instantáneos.','I designed all five journeys with instantaneous changes in velocity.'],['Código y cálculos','Code and calculations']
]
let english=false
const tr=(es,en)=>english?en:es
const altQuestions=['Did the cart move?','What changes at zero?','Can it move and pause?','Can speed be negative?','What does a horizontal line mean?']
const altStories=['A cart moves forward, stops and returns. What changes with the pause?','The cart crosses zero on the way back. Track its distance from the starting point.','The cart moves in two stages with a pause in between. Compare the averages.','The position decreases throughout. Which quantity can change sign?','Time keeps moving. Look at the slope.']
const altHints={distance:'Add the lengths of all segments regardless of direction.',displacement:'Subtract the starting position from the final position. Keep the sign.',speed:'Divide total distance by total time, including the pause.',velocity:'Use signed displacement and the entire elapsed time.'}
function describeRoute(){
  const i=Number($('examples').value)
  $('title').textContent=custom?tr('Tu recorrido en una recta','Your journey on a line'):tr(questions[i],altQuestions[i])
  $('story').textContent=custom?tr('El sentido positivo apunta a la derecha. Compara posiciones a ambos lados del origen.','Positive points right. Compare positions on either side of zero.'):tr(stories[i],altStories[i])
}
function hintLabel(){
  $('help').textContent=$('tip').hidden?tr('Necesito una pista','Give me a hint'):tr('Ocultar pista','Hide hint')
}
function translate(englishMode){
  english=englishMode
  document.title=tr('Física en ruta · Distancia, desplazamiento y velocidad media','Motion and light · Distance, displacement and average velocity')
  $('to-predict').href=tr('lab/?lang=es','lab/')
  $('to-light').href=tr('turn/?lang=es','turn/')
  describeRoute()
  chart()
  solution()
  hintLabel()
  if($('summary').textContent)evaluate({preventDefault(){}})
}
let config,model,isVelocity=false,kmh=false,custom=false;
const rail=carriage({draw:()=>chart(),tr});
const numeric=key=>['distance','displacement'].includes(key)?'m':'m/s';
function install() {
  presets.forEach((p,i)=>$('examples').add(new Option(p.name,String(i))));
  for(const [key,limitsForKey] of Object.entries(limits)){
    const [min,max,step]=limitsForKey;
    const div=document.createElement('div'),label=html('label',labels[key]), value=html('b','');
    const control=document.createElement('input');
    control.id=key;control.type='range';control.min=min;control.max=max;control.step=step;
    label.htmlFor=key;value.id='n-'+key;label.append(value);
    control.addEventListener('input',()=>{
      config[key]=control.valueAsNumber;custom=true;
      redraw(false);
    });
    div.append(label,control);$('parameters').append(div);
  }
  for(const [key,title] of Object.entries(targets)){
    const label=html('label',title);
    const control=document.createElement('input');
    control.id=key;control.name=key;control.autocomplete='off';control.maxLength=14;
    control.inputMode=['velocity','displacement'].includes(key)?'text':'decimal';
    control.setAttribute('aria-describedby','f-'+key);
    control.oninput=()=>{control.removeAttribute('aria-invalid');$('f-'+key).textContent='';$('summary').textContent='';};
    label.append(control,html('small',numeric(key)));
    const feedback=html('div','','feedback');feedback.id='f-'+key;
    $('questions').append(label,feedback);
  }
}
function clearQuiz(){
  $('quiz').reset();$('solution').open=false;$('summary').textContent='';
  for(const key of Object.keys(targets)){
    $(key).removeAttribute('aria-invalid');$('f-'+key).textContent='';
  }
}
function loadExample(){
  config={...presets[Number($('examples').value)]};custom=false;
  for(const k of Object.keys(limits)) $(k).value=config[k];
  redraw(true);
}
function redraw(reset){
  rail.clear()
  model=run(config);
  describeRoute();
  for(const k of Object.keys(limits)){
    const unit=['from','via','to'].includes(k)?' m':' s';
    $('n-'+k).textContent=fmt(config[k])+unit;
    $(k).setAttribute('aria-valuetext',config[k]+unit);
  }
  $('clock').max=model.duration;
  if(reset) $('clock').value=Math.round(model.duration*1.5)/2;
  clearQuiz();chart();solution();
}
function rangeStep(span){
  const target=span/4;
  for(const n of [.5,1,2,2.5,5,10,20,25,40,50,100])if(n>=target)return n;
  return 100;
}
function chart(print=false){
  const speedChart=print?false:isVelocity;
  const time=$('clock').valueAsNumber, state=inspect(model,time);
  if(!print)rail.position(state)
  const compact=!print && $('graph').getBoundingClientRect().width<475;
  const W=compact?398:720,H=compact?282:298;
  const left=compact?55:64, right=W-23, top=39, bottom=H-40;
  const ys=speedChart?model.legs.map(l=>l.v):model.knots.map(k=>k.x);
  const high=Math.max(0,...ys),low=Math.min(0,...ys);
  const step=rangeStep(high-low||4);
  const max=high===low?2:Math.ceil(high/step)*step;
  const min=high===low?-2:Math.floor(low/step)*step;
  const X=t=>left+(right-left)*t/model.duration;
  const Y=y=>bottom-(y-min)*(bottom-top)/(max-min);
  const thin='#d3ddea',dark='#364a71',blue='#284ac3',red='#ac4828',green='#177456';
  const line=(x1,y1,x2,y2,stroke=thin,width=1,dots='none')=>add('line',{x1,y1,x2,y2,stroke,'stroke-width':width,'stroke-dasharray':dots});
  const note=(x,y,s,align='middle',size=14,color=dark,weight=500)=>add('text',{x,y,'text-anchor':align,'font-size':size+(compact?2:0),'font-weight':weight,fill:color},s);
  $('graph').setAttribute('viewBox',`0 0 ${W} ${H}`);
  $('graph').replaceChildren();
  $('graphTitle').textContent=speedChart?tr('Velocidad y tiempo','Velocity over time'):tr('Posición y tiempo','Position over time');
  $('pos').setAttribute('aria-pressed',String(!speedChart));
  $('vel').setAttribute('aria-pressed',String(speedChart));
  note(left,19,speedChart?'v (m/s)':'x (m)','start',15,dark,700);
  note(right,19,'t (s) →','end',14,dark,650);
  for(let y=min;y<=max+1e-8;y+=step) {
    line(left,Y(y),right,Y(y),y===0?dark:thin,y===0?1.6:1);
    note(left-10,Y(y)+5,fmt(y),'end');
  }
  line(left,top,left,bottom,dark);
  const ticks=model.knots.map(k=>k.t);
  for(let i=0;i<ticks.length;i++){
    const t=ticks[i],x=X(t);
    const crowded=i>0 && x-X(ticks[i-1])<28;
    if(i>0)line(x,top,x,bottom,thin,1,'4 4');
    note(x,bottom+(crowded?36:20),fmt(t));
  }
  const colorFor=l=>l.dx<0?red:l.dx===0?green:blue;
  for(const l of model.legs){
    const ax=X(l.a.t),bx=X(l.b.t),color=colorFor(l);
    if(speedChart) {
      const y=Y(l.v);
      if(l.v!==0)add('rect',{x:ax,y:Math.min(y,Y(0)),width:bx-ax,height:Math.abs(y-Y(0)),fill:color,opacity:.13});
      line(ax,y,bx,y,color,4);
      for(const x of [ax,bx]){
        const edge=x===left||x===right;
        const corner=inspect(model,x===ax?l.a.t:l.b.t).corner;
        add('circle',{cx:x,cy:y,r:4,fill:edge||!corner?color:'white',stroke:color,'stroke-width':2});
      }
    } else {
      line(ax,Y(l.a.x),bx,Y(l.b.x),color,4);
      for(const k of [l.a,l.b])add('circle',{cx:X(k.t),cy:Y(k.x),r:4,fill:color});
    }
    if(bx-ax>45) {
      const yt=speedChart?Y(l.v):(Y(l.a.x)+Y(l.b.x))/2;
      const y=yt<top+21?yt+24:yt-13;
      note((ax+bx)/2,y,l.label,'middle',15,color,770);
    }
  }
  if(!print) {
    const cx=X(time),val=speedChart?state.v:state.x;
    line(cx,top-5,cx,bottom,'#253363',1.4,'5 4');
    if(val!==null)add('circle',{cx,cy:Y(val),r:6.9,stroke:'#fff','stroke-width':2.5,fill:'#141f3f'});
  }
  const instruction=speedChart?'Conserva el signo de cada área para obtener el desplazamiento. Los círculos abiertos marcan cambios instantáneos.':
    'La pendiente indica la velocidad. Un tramo horizontal significa que la posición permanece constante.';
  const coords=model.knots.map(k=>fmt(k.t)+' s, '+fmt(k.x)+' m').join(' · ');
  $('paperPoints').textContent=tr('Puntos (tiempo, posición) — ','Points (time, position) — ')+coords+'.';
  $('graphDesc').textContent=tr(instruction,speedChart?'Use signed areas for displacement. Open circles mark sudden changes.':'Slope gives velocity. A horizontal segment means the position stays constant.');
  $('graph').setAttribute('aria-label',(speedChart?tr('Velocidad por tramo. ','Velocity by segment. ')+model.legs.map(l=>l.label+' '+velocity(l.v)).join('. '):tr('Posiciones. ','Positions. ')+coords));
  $('tval').textContent=fmt(time)+' s';
  $('clock').setAttribute('aria-valuetext',fmt(time)+tr(' segundos, posición ',' seconds, position ')+fmt(state.x)+tr(' metros',' metres'));
  $('xval').textContent='x = '+fmt(state.x)+' m';
  $('vval').textContent=state.v===null?tr('Sin pendiente única','No single slope'):'v = '+velocity(state.v);
  $('timeNote').textContent=state.corner?tr('Aquí cambia la pendiente. En este modelo la velocidad instantánea no tiene un valor único.','The slope changes here. There is no single instantaneous velocity in this model.'):
    (state.edge?tr('En este extremo se usa la pendiente del tramo contiguo.','At this endpoint I use the slope of the adjacent segment.'):tr('Tramo ','Segment ')+state.parts+tr(' · Distancia acumulada de ',' · Distance so far ')+fmt(state.distance)+' m.');
}
function solution(){
  $('legs').replaceChildren(...model.legs.map(l=>{
    const tr=document.createElement('tr');
    for(const val of [l.label,fmt(l.a.t)+' → '+fmt(l.b.t),fmt(l.a.x)+' → '+fmt(l.b.x),fmt(l.dx),fmt(l.v)])tr.append(html('td',val));
    return tr;
  }));
  const d=fmt(model.distance),dx=fmt(model.displacement),t=fmt(model.duration);
  const multiply=kmh?' × 3.6':'';
  const ratio=(n,r)=>'('+n+' / '+t+')'+multiply+(Math.abs(Number((kmh?r*3.6:r).toFixed(2))-(kmh?r*3.6:r))<1e-8?' = ':' ≈ ')+velocity(r,kmh);
  const equations=[
    ['Distancia',model.legs.map(l=>fmt(Math.abs(l.dx))).join(' + ')+' = '+d+' m'],
    ['Desplazamiento',fmt(config.to)+' − ('+fmt(config.from)+') = '+dx+' m'],
    ['Rapidez media',ratio(d,model.speed)],['Velocidad media',ratio(dx,model.velocity)]];
  $('steps').replaceChildren(...equations.map(([title,v])=>{
    const tile=document.createElement('div');tile.append(html('b',english?new Map(mainLabels).get(title):title),html('span',v));return tile;
  }));
  $('convert').textContent=tr('Ver promedios en ','Show averages in ')+(kmh?'m/s':'km/h');
}
function evaluate(e){
  e.preventDefault();let correct=0;
  for(const key of Object.keys(targets)){
    const score=scoreNumeric($(key).value,model[key]);
    $(key).setAttribute('aria-invalid',String(!score));
    const out=$('f-'+key);
    out.textContent=score===null?tr('Escribe una cifra sin unidades.','Enter a number without units.'):score?tr('Correcto.','Correct.'):tr(suggestions[key],altHints[key]);
    out.className=score?'feedback good':'feedback';
    if(score) correct++;
  }
  $('summary').textContent=correct+tr(' de 4 correctas. ',' of 4 correct. ')+(correct===4?tr('Explica por qué obtuviste esos signos.','Explain why the signs came out that way.'):tr('Puedes intentarlo de nuevo o abrir la solución.','You can revise your answers or open the solution.'));
}
$('examples').onchange=loadExample;$('reset').onclick=loadExample;
$('clock').oninput=()=>chart();
$('pos').onclick=()=>{isVelocity=false;chart();};
$('vel').onclick=()=>{isVelocity=true;chart();};
$('quiz').onsubmit=evaluate;
$('help').onclick=()=>{
  $('tip').hidden=!$('tip').hidden;
  $('help').setAttribute('aria-expanded',String(!$('tip').hidden));
  hintLabel();
};
$('convert').onclick=()=>{kmh=!kmh;solution();};
$('download').onclick=()=>{
  const path=URL.createObjectURL(new Blob([rowsCSV(model)],{type:'text/csv;charset=utf-8'}));
  const a=document.createElement('a');a.download='trayectoria.csv';a.href=path;a.click();
  setTimeout(()=>URL.revokeObjectURL(path),1000);
};
$('sheet').onclick=()=>window.print();
let printing=false;
window.addEventListener('beforeprint',()=>{printing=true;chart(true);});
window.addEventListener('afterprint',()=>{printing=false;chart();});
window.addEventListener('resize',()=>chart(printing));
function revealGuide(){
 if(location.hash==='#profesor') {$('profesor').open=true;$('profesor').scrollIntoView({block:'start'});}
}
install();loadExample();bilingual('es',mainLabels,translate);revealGuide();window.addEventListener('hashchange',revealGuide);
