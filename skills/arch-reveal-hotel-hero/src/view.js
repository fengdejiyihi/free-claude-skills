import * as T from 'three';
import {REDUCED, clamp, smooth, lerp} from './base.js';

const fragmentShader = `
varying vec2 v;
uniform sampler2D beforeMap, afterMap;
uniform vec2 screenSize, anchor, aspects, zoom, water;
uniform vec4 patchArea;
uniform vec3 gold;
uniform float radius, seconds, sweep, animate;

vec3 photo(sampler2D source, float ratio, float size, float wet){
  float a=screenSize.x/screenSize.y/ratio;
  vec2 uv=(v-.5)*min(vec2(a,1./a),vec2(1.))/size;
  uv+=.5+(anchor-.5)*(1.-min(vec2(a,1./a),vec2(1.))/size);
  vec2 p=(uv-patchArea.xy)/patchArea.zw;
  float mask=(1.-smoothstep(.35,1.,length(p)))*wet*animate;
  float ripple=sin(uv.y*300.+seconds*3.+sin(uv.x*87.+seconds*2.));
  uv.y+=.00175*mask*ripple;
  vec3 c=texture2D(source,vec2(uv.x,1.-uv.y)).rgb;
  return c+mask*gold*.085*pow(max(0.,ripple),8.);
}
float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.54);}
void main(){
  vec2 xy=(v-.5)*screenSize;
  // The spring line lies 0.55 radii above the centre of the doorway.
  float dist=max(length(vec2(xy.x,min(0.,xy.y+.55*radius)))-radius,xy.y-1.55*radius);
  vec3 col=photo(beforeMap,aspects.x,zoom.x,water.x);
  if(radius>0.){
    vec3 next=photo(afterMap,aspects.y,zoom.y,water.y);
    col=mix(next,col,smoothstep(-.7,.7,dist));
    col+=gold*.13*exp(-abs(dist)*.10);
    col=mix(col,gold,1.-smoothstep(.45,1.55,abs(dist)));
  }
  float ray=(v.x+.36*v.y-.68-.49*sin(seconds*6.28318/sweep));
  vec2 cell=(xy+vec2(seconds*2.,seconds*7.))/84.;
  vec2 id=floor(cell);
  float seed=hash(id);
  vec2 offset=vec2(.15+.7*seed,.15+.7*hash(id+17.));
  offset.x+=.08*sin(seconds+seed*50.);
  float dust=1.-smoothstep(.002,.019,length(fract(cell)-offset));
  col+=animate*gold*(.058*exp(-ray*ray*44.)+.36*dust*seed*seed);
  gl_FragColor=vec4(col,1.);
}`;

export async function createView(C) {
  const M=C.motion, canvas=document.querySelector('canvas'), still=document.querySelector('#still');
  const images={};
  await Promise.all(['wide','phone'].map(async key=>{
    images[key]=await Promise.all(C.chapters.map(async ch=>{
      const img=new Image();
      img.src=ch[key];
      await img.decode();
      const texture=new T.Texture(img);
      texture.needsUpdate=true;
      return texture;
    }));
  }));
  const context=canvas.getContext('webgl2',{alpha:false,antialias:false});
  const renderer=context && new T.WebGLRenderer({canvas,context});
  const camera=new T.OrthographicCamera(-1,1,1,-1,0,2);
  camera.position.z=1;
  const scene=new T.Scene();
  const u=Object.fromEntries(['beforeMap','afterMap','aspects','zoom','water','screenSize','anchor',
    'patchArea','gold','seconds','sweep','radius','animate'].map(key=>[key,{value:null}]));
  u.gold.value=new T.Color(C.gold).convertLinearToSRGB();
  u.animate.value=REDUCED?0:1;
  u.sweep.value=M.sweep;
  scene.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
    uniforms:u,fragmentShader,depthTest:false,
    vertexShader:'varying vec2 v; void main(){v=vec2(uv.x,1.-uv.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}'
  })));
  let w,h,set;
  function resize(){
    w=innerWidth;h=innerHeight;
    const phone=w/h<=.85, cam=phone?C.camera_mobile:C.camera;
    set=images[phone?'phone':'wide'];
    u.screenSize.value=[w,h];u.anchor.value=cam.anchor;u.patchArea.value=cam.pool;
    if(renderer){
      renderer.setPixelRatio(Math.min(devicePixelRatio,2));
      renderer.setSize(w,h,false);
    }
  }
  resize();
  addEventListener('resize',resize);
  const aspect=t=>t.image.naturalWidth/t.image.naturalHeight;
  if(renderer) for(const t of set) renderer.initTexture(t);
  return (t,from,to,k,age)=>{
    if(!renderer){
      const src=set[k<.5?from:to].image.src;
      if(still.src!==src) still.src=src;
      still.hidden=false;
      return;
    }
    const pause=Math.min(h*.225,w*.32);
    const end=Math.hypot(w,h)*.51+4;
    // Two smoothly joined accelerations keep the arch recognisable before it fills the screen.
    u.radius.value=k<.36 ? pause*smooth(0,.36,k) :
        lerp(pause,end,smooth(.36,.96,k));
    u.beforeMap.value=set[from];u.afterMap.value=set[to];
    u.aspects.value=[aspect(set[from]),aspect(set[to])];
    u.water.value=[+!!C.chapters[from].water,+!!C.chapters[to].water];
    const push=M.push*(1-Math.exp(-Math.max(0,age)/M.idle));
    u.zoom.value=REDUCED?[1,1]:[1+push+M.exitPush*clamp(k),lerp(M.enterScale,1,smooth(0,1,k))];
    u.seconds.value=t;
    renderer.render(scene,camera);
    return u.radius.value;
  };
}
