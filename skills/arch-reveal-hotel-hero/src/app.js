import {readConfig,run,CAPTURE,REDUCED,Spring,ease,clamp,smooth} from './base.js';
import {createView} from './view.js';
const C=readConfig(), M=C.motion, rooms=C.chapters;
const $=s=>document.querySelector(s);
const label=(s,str)=>$(s).textContent=str;
const root=document.documentElement.style;
for(const key of ['paper','dark','gold','ink']) root.setProperty('--'+key,C[key]);
label('#home span',C.brand);label('#hint span',C.hint);label('#book span',C.cta);
label('.meta span',C.location);label('#directory',C.menu);
$('#menu').ariaLabel=C.menu;
const heading=$('h1'), marker=$('#marker');
let letters=[], shown=-1;
function fit(){
  heading.style.fontSize='';
  const scale=$('main').clientWidth/heading.getBoundingClientRect().width;
  if(scale<1) heading.style.fontSize=parseFloat(getComputedStyle(heading).fontSize)*scale+'px';
}
function display(index){
  if(index===shown) return;
  const room=rooms[index];
  shown=index;
  root.setProperty('--accent',room.accent);
  label('time',room.time);label('#detail',room.detail);
  heading.replaceChildren();
  heading.setAttribute('aria-label',room.title);
  const last=room.title.lastIndexOf(' ');
  heading.classList.toggle('long',room.title.length>12 && last>0);
  const word=holder=>{
    const div=document.createElement('b');
    div.className='word'; div.style.fontWeight='400';holder.append(div);
    return div;
  };
  let parent=word(heading);
  letters=Array.from(room.title,(letter,i)=>{
    if(last>=0 && i===last+1){const i=document.createElement('i');heading.append(i);parent=word(i)}
    const el=document.createElement('span');
    el.textContent=letter;
    if(i===last) el.className='space';
    parent.append(el);
    return el;
  });
  document.querySelectorAll('[data-room]').forEach(el=>el.setAttribute('aria-current',String(+el.dataset.room===index)));
  fit();
}

let state;
function reset(){
  state={from:0,to:0,began:0,idleSince:0,queue:null,time:0,event:0,marker:new Spring(0,...M.spring)};
  shown=-1;
}
reset();
function go(i){
  const s=state;
  i=(i+rooms.length)%rooms.length;
  if(s.from!==s.to){s.queue=i;return}
  if(i===s.to)return;
  s.to=i;s.began=s.time;s.marker.target=i;
  if(REDUCED){s.marker.x=i;s.from=i}
}
function update(t,dt){
  const s=state;
  s.time=t;
  if(CAPTURE && s.event<C.capture_script.length){
    const [at,i]=C.capture_script[s.event];
    if(t+1e-8>=at){go(i);s.event++}
  }
  if(s.from!==s.to && (t-s.began)*1000>=M.passage-1e-6){
    s.from=s.to;s.idleSince=t;
    if(s.queue!==null){const target=s.queue;s.queue=null;go(target)}
  }
  s.marker.step(dt);
}
update.reset=reset;

function controls(){
  for(const [i,ch] of rooms.entries()){
    for(const [selector,text] of [['#nav',ch.nav],['#index','0'+(i+1)],['#rooms',ch.title]]){
      if(selector==='#nav' && i===0) continue;
      const button=document.createElement('button');
      button.textContent=text;button.dataset.room=i;button.setAttribute('aria-label',ch.title);
      button.onclick=()=>{$('#rooms').close();go(i)};
      $(selector).append(button);
    }
  }
  $('#home').onclick=()=>go(0);
  $('#menu').onclick=()=>$('#rooms').showModal();
  $('#book').onclick=()=>$('#stay').showModal();
  $('#hint').onclick=()=>go(state.to+1);
  document.querySelectorAll('.close').forEach(el=>{
    el.setAttribute('aria-label',C.close);
    el.onclick=()=>el.closest('dialog').close();
  });
  const p=C.planner;
  label('#stayTitle',p.title);label('#plan',p.action);label('#message',p.note);
  document.querySelectorAll('label span').forEach((el,i)=>el.textContent=[p.arrival,p.departure,p.guests][i]);
  const [start,end]=document.querySelectorAll('input');
  const now=new Date();
  start.min=new Date(+now-now.getTimezoneOffset()*60000).toISOString().slice(0,10);
  $('form').oninput=()=>{label('#message',p.note);end.min=start.value};
  $('form').onsubmit=e=>{
    e.preventDefault();
    label('#message',end.value>start.value?p.saved:p.invalid);
  };
  if(CAPTURE)return;
  const step=d=>{if(!$('dialog[open]'))go(state.to+d)};
  addEventListener('keydown',e=>{
    if(e.repeat||e.altKey||e.metaKey)return;
    if(['ArrowLeft','ArrowUp'].includes(e.key))step(-1);
    if(['ArrowRight','ArrowDown'].includes(e.key))step(1);
  });
  let lastWheel=-Infinity;
  addEventListener('wheel',e=>{
    if(e.ctrlKey||!e.deltaY)return;
    if(e.timeStamp-lastWheel>M.wheelPause)step(Math.sign(e.deltaY));
    lastWheel=e.timeStamp;
  },{passive:true});
  let down;
  $('#stage').addEventListener('touchstart',e=>down=e.touches.length===1?e.touches[0]:null,{passive:true});
  $('#stage').addEventListener('touchend',e=>{
    if(!down)return;
    const end=e.changedTouches[0],x=down.clientX-end.clientX,y=down.clientY-end.clientY;
    const delta=Math.abs(x)>Math.abs(y)?x:y;
    if(Math.abs(delta)>M.swipe)step(Math.sign(delta));
    down=null;
  });
}

async function init(){
  controls();display(0);
  const [draw]=await Promise.all([createView(C),document.fonts.load('italic 60px "Instrument Serif"'),document.fonts.ready]);
  fit();
  addEventListener('resize',fit);
  function render(t){
    const {from,to,began,idleSince}=state;
    const moving=from!==to, ms=moving?(t-began)*1000:0;
    const incoming=ms>=M.sink;
    display(incoming?to:from);
    const r=draw(t,from,to,ms/M.passage,(t-idleSince)*1000);
    marker.style.transform='translateX('+state.marker.x*100+'%)';
    if(moving||heading.dataset.moving){
      // Apply the same opening to the rising type, in local heading coordinates.
      if(moving && incoming && r){
        const box=heading.getBoundingClientRect();
        const x=innerWidth/2-box.left, y=innerHeight/2-box.top;
        const top=y-.55*r, bottom=y+1.55*r;
        heading.style.clipPath="path('M "+(x-r)+" "+bottom+" V "+top+" A "+r+" "+r+" 0 0 1 "+(x+r)+" "+top+" V "+bottom+" Z')";
      }else heading.style.clipPath='';
      const opacity=!moving?1:incoming?smooth(M.lettersAt,M.lettersAt+M.rise,ms):1-smooth(0,M.sink,ms);
      $('.meta').style.opacity=$('#detail').style.opacity=opacity;
      letters.forEach((el,i)=>{
        const offset=!moving?0:incoming?1-ease.outCubic(clamp((ms-M.lettersAt-(letters.length-1-i)*M.stagger)/M.rise)):smooth(0,M.sink,ms);
        el.style.transform='translateY('+offset*104+'%)';
        el.style.opacity=1-smooth(.6,.98,offset);
      });
      heading.dataset.moving=moving?'yes':'';
    }
  }
  render(0);run(update,render);
  window.__ready=true;
}
init();
