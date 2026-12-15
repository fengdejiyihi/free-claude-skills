import * as T from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {CAPTURE,REDUCED,clamp,lerp,ease,smooth,Spring,readConfig,run} from './base.js';
import {makeProduct} from './model.js';
const C=readConfig(),P=C.palette,D=C.capture_script,$=id=>document.getElementById(id);
const main=document.querySelector('main'), range=$('progress'),play=$('demo'),out=document.querySelector('output');
function el(parent,tag,text){
  const elem=document.createElement(tag);parent.append(elem);elem.textContent=text;return elem;
}
for(const [k,v] of Object.entries(P))document.documentElement.style.setProperty('--'+k,v);
for(const k of ['brand','product','subtitle','section','edition','finish','demo','hint','open','closed'])$(k).textContent=C[k];
range.setAttribute('aria-label',C.slider);
for(const [n,name] of C.specs){
  const box=el(document.querySelector('aside'),'div','');el(box,'strong',n);el(box,'small',name);
}
function fallback(){
  $('fallback').hidden=false;el($('fallback'),'b',C.fallback);
  for(const [name,value] of C.labels)el(el($('fallback'),'div',name),'span',value);
  for(const s of ['#demo','footer','#scene'])document.querySelector(s).style.display='none';
}
const gl=$('scene').getContext('webgl2',{antialias:true,alpha:true,preserveDrawingBuffer:CAPTURE});
if(!gl){fallback();document.fonts.ready.then(()=>window.__ready=true)}
else init();
function init(){
  const renderer=new T.WebGLRenderer({canvas:$('scene'),context:gl,alpha:true,antialias:true});
  renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.01;
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(26,1,.1,60);
  const env=new RoomEnvironment(),pm=new T.PMREMGenerator(renderer);
  scene.environment=pm.fromScene(env,.05).texture;scene.environmentIntensity=.61;
  env.dispose();pm.dispose();
  function light(color,power,x,y,z){
    const l=new T.DirectionalLight(color,power);l.position.set(x,y,z);scene.add(l);
  }
  light(P.key,1.32,-4,7,3);light(P.rim,1.6,3,3,-5);
  const {bud,parts,dock}=makeProduct(scene,P);
  const labels=C.labels.map(([name,param])=>{
    const tag=el(main,'div','');tag.className='label';
    el(tag,'b',name);el(tag,'span',param);
    const ns=$('wire').namespaceURI;
    const group=document.createElementNS(ns,'g');
    const line=document.createElementNS(ns,'path'),dot=document.createElementNS(ns,'circle');
    dot.setAttribute('r',3.6);group.append(line,dot);$('wire').append(group);
    return {tag,group,line,dot};
  });
  function shadow(){
    const node=document.createElement('div');main.prepend(node);
    node.style.cssText='background:radial-gradient(ellipse closest-side,var(--ink),transparent);transform:translate(-50%,-50%)';
    return (x,y,w,h,alpha)=>Object.assign(node.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px',opacity:alpha});
  }
  const cast=shadow(),contact=shadow(),ambient=shadow();
  const spring=new Spring(0,C.spring.k,C.spring.damping);
  let W,H,phone,lens,unit,playing=CAPTURE,time=0,paused=false,clock=0,hit=-1e4;
  function resize(){
    W=innerWidth;H=innerHeight;phone=W<=H;lens=phone?C.camera_mobile:C.camera;
    camera.position.z=lens.z;camera.fov=lens.fov;camera.aspect=W/H;camera.updateProjectionMatrix();
    unit=2*lens.z*Math.tan(lens.fov*Math.PI/360)/H;
    renderer.setSize(W,H,false);
    for(const node of [$('product'),$('subtitle')]){
      node.style.fontSize='';
      const max=W*(phone?.89:.37);
      if(node.scrollWidth>max)node.style.fontSize=parseFloat(getComputedStyle(node).fontSize)*max/node.scrollWidth+'px';
    }
  }
  resize();addEventListener('resize',resize);
  function command(v){
    playing=paused=false;spring.target=clamp(v);
    if(REDUCED){spring.x=spring.target;spring.v=0}
  }
  function update(t,dt){
    clock=t*1000;
    if(playing){
      time=CAPTURE?clock:time+dt*1000;
      const open=time<D.close, start=open?D.open:D.close, end=open?D.hold:D.seat;
      const p=clamp((time-start)/(end-start));
      spring.x=spring.target=open?p:1-p;spring.v=0;
      if(time>=D.end&&!CAPTURE){playing=false;time=D.end}
    }else if(!paused){
      const prev=spring.x;spring.step(dt);
      if(prev>0&&spring.x<=0&&spring.target===0)hit=clock;
      if(spring.x<=0||spring.x>=1){spring.x=clamp(spring.x);spring.v=0}
    }
  }
  update.reset=()=>{time=clock=spring.x=spring.v=spring.target=0;hit=-1e4;playing=CAPTURE;paused=false};
  function bind(){
    $('open').onclick=()=>command(1);$('closed').onclick=()=>command(0);
    range.oninput=()=>command(+range.value/1000);
    play.onclick=()=>{
      if(REDUCED){command(spring.target>.5?0:1);return}
      if(playing){paused=true;playing=false;return}
      if(!paused)time=spring.x>.001?D.open+spring.x*(D.hold-D.open):0;
      paused=false;playing=true;
    };
    addEventListener('wheel',e=>{
      if(e.ctrlKey)return;e.preventDefault();
      command(spring.target+(e.deltaY||e.deltaX)*(e.deltaMode?26:1)/680);
    },{passive:false});
    addEventListener('keydown',e=>{
      const keys={ArrowUp:-.125,ArrowDown:.125,ArrowRight:.125,ArrowLeft:-.125,Home:-1,End:1};
      if(!Object.hasOwn(keys,e.key))return;
      e.preventDefault();command(spring.target+keys[e.key]);
    });
    let drag=null;
    main.onpointerdown=e=>{
      if(e.target.closest('button,input')||!e.isPrimary)return;
      drag=[e.clientX,e.clientY,spring.x];main.setPointerCapture(e.pointerId);command(spring.x);
    };
    main.onpointermove=e=>{
      if(!drag||!e.isPrimary)return;
      const x=e.clientX-drag[0],y=drag[1]-e.clientY;
      command(drag[2]+(Math.abs(x)>Math.abs(y)?x/W:y/H)/(phone?.63:.46));
    };
    main.onlostpointercapture=()=>drag=null;
  }
  if(!CAPTURE)bind();
  const closed=[.651,.374,.092,-.191,0,-.971,-1.28];
  const opened=[4.42,2.94,1.46,.01,-1.94,-3.73,-5.02];
  const anchorY=[.56,-.54,.51,-.44,.73,-.24,.42];
  function leaders(progress){
    labels.forEach(({tag,group,line,dot},i)=>{
      const shown=!phone||[1,3,6].includes(i);
      const alpha=shown?smooth(.59+i*.044,.724+i*.044,progress):0;
      group.style.opacity=tag.style.opacity=alpha;
      tag.style.visibility=alpha?'visible':'hidden';
      if(!alpha)return;
      const top=i%2===0, side=i===6?-1:1;
      const point=parts[i].localToWorld(new T.Vector3(phone?0:.12,phone?-side*.21:anchorY[i],i===0?.2:i===4?.35:i===6?-.08:0)).project(camera);
      const x=(1+point.x)*W/2,y=(1-point.y)*H/2;
      const tw=tag.offsetWidth,th=tag.offsetHeight;
      const tx=phone?(side<0?.05*W:.95*W-tw):clamp(x+W*(i===2?.036:top?-.036:.029)-tw/2,.035*W,.958*W-tw);
      const ty=phone?clamp(y-th/2+(i===1?.025:i===6?-.035:.01)*H,.295*H,.735*H-th):
        (top?H*[.425,0,.315,0,.202,0,.197][i]-th/2:H*[0,.79,0,.767,0,.703,0][i]-th/2);
      tag.style.transform='translate('+tx+'px,'+ty+'px)';
      const ex=phone?(side<0?tx+tw+7:tx-7):tx+tw/2;
      const ey=phone?ty+th/2:(top?ty+th+7:ty-7);
      const bend=phone?(x+','+ey):(ex+','+(y+(ey-y)*.58));
      line.setAttribute('d','M'+x+','+y+' L'+bend+' L'+ex+','+ey);
      dot.setAttribute('cx',x);dot.setAttribute('cy',y);
    });
  }
  function render(){
    const active=playing||paused||CAPTURE;
    const intro=REDUCED?1:ease.outCubic(clamp((active?time:clock)/D.entrance));
    const p=clamp(spring.x),s=smooth(0,1,p);
    const arc=active?smooth(D.hold,D.close,time):.35;
    const zoom=active?smooth(D.seat,D.end,time):time===D.end?1-s:0;
    const pulse=REDUCED?0:clamp((active?time-D.seat:clock-hit)/D.pulse);
    const click=.035*Math.sin(2*Math.PI*pulse)*Math.exp(-2.8*Math.max(0,pulse-.25));
    const size=Math.min(H*(phone?Math.min(.181,lens.size):lens.size),W*(phone?.29:.24))*(1-.06*(1-intro)+(phone?.038:.106)*zoom+click);
    const wide=Math.min(W*lens.spread,H*(phone?.055:.129));
    const scale=1/lerp(1/size,1/wide,s);
    const centerX=W*lerp(phone?.5:.60,phone?.56:.508,s);
    const centerY=H*lerp(phone?.423:.46,phone?.49:.501,s);
    bud.position.set((centerX-W/2)*unit,(H/2-centerY)*unit,0);
    bud.scale.setScalar(scale*unit);
    bud.rotation.set(0,lerp(lens.yaw+.46*(1-intro)+.13*zoom,lens.openYaw+lens.orbit*(.5-arc),s),lerp(lens.roll-.23*(1-intro),lens.openRoll+.055*(arc-.5),s),'ZYX');
    const delay=D.stagger/(active&&time>=D.close?D.seat-D.close:D.hold-D.open);
    let shift=0;
    for(let i=6;i>=0;i--){
      if(i<6){
        const gap=opened[i]-opened[i+1]-(closed[i]-closed[i+1]);
        shift+=gap*smooth(i*delay,1-(5-i)*delay,p);
      }
      parts[i].position.z=closed[i]+shift;
    }
    const offset=lerp(.19,opened[6]-closed[6],s);
    for(const part of parts)part.position.z+=offset;
    const caseSize=phone?Math.min(W*.178,H*.077)*(1-.45*s):Math.min(W*.081,H*.134)*(1-.49*smooth(0,.65,p));
    const caseX=W*(phone?lerp(.398,.755,s):lerp(.258,.115,smooth(0,.65,p)));
    const caseY=H*(phone?lerp(.669,.716,s):lerp(.685,.753,smooth(0,.65,p)));
    dock.scale.setScalar(caseSize*unit);
    dock.rotation.set(.265,-.44+.25*s,0,'YXZ');
    dock.position.set((caseX-W/2)*unit,(H/2-caseY)*unit,0);
    contact(caseX,caseY+caseSize*.979,caseSize*3.1,caseSize*.36,.29);
    ambient(caseX+caseSize*.26,caseY+caseSize*.961,caseSize*5.5,caseSize*.66,.158);
    cast(centerX,H*(phone?.763:.808),scale*(3.4+5*s),scale*.34,.13-.06*s);
    renderer.render(scene,camera);leaders(p);
    range.value=Math.round((active?p:spring.target)*1000);
    range.style.setProperty('--value',range.value/10+'%');
    out.value=String(Math.round(100*p)).padStart(3,'0')+'%';
    play.classList.toggle('playing',playing&&!CAPTURE);
    play.textContent=REDUCED?(p>.5?C.closed:C.open):CAPTURE?C.demo:playing?C.pause:paused?C.resume:C.demo;
  }
  render();
  document.fonts.ready.then(()=>{resize();run(update,render);window.__ready=true});
}
