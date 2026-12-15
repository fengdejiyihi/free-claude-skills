import { CAPTURE, REDUCED, Spring, clamp, smooth, pointer, run, readConfig } from './base.js';
import { studio } from './studio.js';

const C=readConfig(), V=C.scents, M=C.motion, $=s=>document.querySelector(s);
const number=i=>String(i+1).padStart(2,'0'), title=s=>s.first+' '+s.last;
for(const id of ['brand','collection','edition','cta']) $('#'+id).textContent=C[id];
$('#type').textContent=C.kind;
$('#hint').append(C.hint);
$('nav').ariaLabel=C.index;
$('dialog button').ariaLabel=C.close;
for(const id of ['prev','next']){
  const b=$('#'+id);b.ariaLabel=C[id];
  b.append($('#open svg').cloneNode(true));
  b.onclick=()=>relative(id==='prev'?-1:1);
}
const items=V.map((s,i)=>{
  const b=document.createElement('button');b.className='pick';
  b.innerHTML='<small></small><span></span>';
  b.firstChild.textContent=number(i);b.lastChild.textContent=title(s);
  b.onclick=()=>choose(i);$('nav').append(b);return b;
});
let displayed=-1;
function setCopy(i){
  if(i===displayed)return;
  displayed=i;
  const s=V[i];
  for(const key of ['ink','accent','bg'])document.body.style.setProperty('--'+key,s[key]);
  document.body.style.setProperty('--paper',C.paper);
  $('#first').textContent=s.first;$('#last').textContent=s.last;
  $('dl').replaceChildren();
  for(const [j,label] of C.tags.entries()){
    const dt=document.createElement('dt'),dd=document.createElement('dd');
    dt.textContent=label;dd.textContent=s.notes[j];$('dl').append(dt,dd);
  }
  $('#value').replaceChildren(C.volume,Object.assign(document.createElement('i'),{textContent:'/'}),s.price);
  $('#counter').innerHTML=number(i)+'<span>'+number(V.length-1)+'</span>';
  items.forEach((b,n)=>b.setAttribute('aria-pressed',i===n));
}
$('#open').onclick=()=>{
  const scent=V[displayed];
  $('#name').textContent=title(scent);$('p').textContent=scent.story;
  $('#storyType').textContent=C.kind+'  /  '+C.volume+'  /  '+scent.price;
  $('dialog').showModal();
};
addEventListener('keydown',e=>{
  if($('dialog').open)return;
  if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();relative(e.key==='ArrowRight'?1:-1)}
});
const spring=new Spring(0,M.stiffness,M.damping);
let drag=null,base=0,from,to,start,turns,now,queue,cue,dir,active;
function reset(){
  from=to=turns=cue=now=0;dir=1;active=false;queue=null;start=-100;
  spring.target=spring.x=spring.v=base=0;
}
reset();
function choose(i,d=i<to?-1:1){
  if(active){queue=i===to?null:[i,d];return}
  if(i===to)return;
  if(REDUCED){to=from=i;setCopy(i);return}
  from=to;to=i;dir=d;start=now;active=true;
}
function relative(d){choose(((queue?.[0]??to)+d+V.length)%V.length,d)}
const canvas=$('#gl');
canvas.onpointerdown=e=>{
  if(CAPTURE)return;
  drag={x:e.clientX,yaw:spring.x};canvas.setPointerCapture(e.pointerId);
};
canvas.onpointermove=e=>{if(drag)base=drag.yaw+(e.clientX-drag.x)*6/innerWidth};
canvas.onlostpointercapture=()=>{drag=null};
function update(t,dt){
  now=t;
  if(CAPTURE)while(cue<C.capture_script.length && C.capture_script[cue][0]<=t+1e-8)choose(C.capture_script[cue++][1]);
  if(active&&t-start>=M.turn-1e-8){
    turns+=dir;active=false;from=to;
    if(queue){const q=queue;queue=null;choose(...q)}
  }
  spring.target=base+(drag||REDUCED?0:pointer.x*.31);
  spring.step(dt);
}
update.reset=reset;
let draw;
function render(t){
  const k=active?clamp((t-start)/M.turn):1;
  const rotation=active?dir*smooth(0,.9,k):0;
  const angle=(turns+rotation)*Math.PI+spring.x+(REDUCED?0:M.idle*Math.sin(M.frequency*t+.3));
  const i=k<.45?from:to;
  setCopy(i);
  const fade=1-smooth(0,.14,Math.abs(k-.45));
  $('#copy').style.opacity=1-.88*fade;
  $('#copy').style.transform='translateY('+((k<.45?-1:1)*fade*9)+'px)';
  const age=(t-start)/M.turn;
  draw?.({old:V[from],next:V[to],current:V[i],angle,
    power:REDUCED?1:.13+.87*smooth(0,M.intro,t),
    sweep:Math.sin(Math.PI*k),travel:smooth(.1,.94,k),fill:smooth(.08,.83,k),
    rock:REDUCED?0:Math.exp(-3*Math.max(0,age-.42))*smooth(0,.32,age)*Math.sin(age*15)+clamp(spring.v,-2,2)*.24,
    phase:age*13});
}
setCopy(0);
Promise.all(['400 40px "Instrument Serif"','italic 40px "Instrument Serif"','500 14px Inter','400 12px "DM Mono"'].map(f=>document.fonts.load(f))).then(async()=>{
  await document.fonts.ready;
  if(canvas.getContext('webgl2',{antialias:true,alpha:false}))draw=studio(C,canvas);
  else {canvas.hidden=true;$('#hint').hidden=true;$('#hint').style.display='none'}
  render(0);run(update,render);window.__ready=true;
});
