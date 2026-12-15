import * as T from 'three';
import { clamp } from './base.js';

// Rings are wound CCW as seen from the front, with a separate normal per cut.
function cut(rings) {
  const points=[],uv=[];
  const slices=rings.map(([y,w,d,k])=>[
    [-w+k,y,d],[w-k,y,d],[w,y,d-k],[w,y,-d+k],
    [w-k,y,-d],[-w+k,y,-d],[-w,y,-d+k],[-w,y,d-k]
  ]);
  for(let j=1;j<slices.length;j++) for(let i=0;i<8;i++) {
    const n=(i+1)%8,a=slices[j-1],b=slices[j];
    points.push(...a[i],...a[n],...b[n],...a[i],...b[n],...b[i]);
    uv.push(0,0,1,0,1,1,0,0,1,1,0,1);
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(points,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  g.computeVertexNormals();
  return g;
}
const vertexShader=`
varying vec3 vP,vN;
varying vec2 vU;
void main(){
  vP=position; vN=normalize(normalMatrix*normal); vU=uv;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`;
const wall=`
varying vec2 vU;
uniform vec2 origin,foot;
uniform vec3 oldWall,newWall,nextDye,oldDye;
uniform float ratio,angle,power,sweep,travel,fill,unit;
float bell(float v){return exp(-v*v);}
vec3 prism(float s){
  return vec3(1.1*bell((s-.57)*2.)+.57*bell((s+.88)*4.),
      .87*bell((s-.015)*2.45),1.04*bell((s+.49)*2.6));
}
void main(){
  vec2 p=(vU-origin)*vec2(ratio,1.)/unit;
  vec2 q=(vU-foot)*vec2(ratio,1.)/unit;
  float r=length(p);
  float wipe=1.-smoothstep(travel-.24,travel+.04,r);
  vec3 dye=mix(oldDye,nextDye,fill);
  vec3 paper=mix(oldWall,newWall,wipe);
  // Oblique skylight and a softly focused diagonal pool.
  float sun=p.y+.43*p.x;
  vec3 c=paper*(.76+.26*bell(sun*1.8)+.065*vU.y);
  c+=.12*bell((sun-.22)*8.);
  c-=.052*bell((sun+.31)*11.);
  c+=.09*bell((sun+.405)*22.);
  float incoming=bell((sun-.045)*47.)+.5*bell((sun-.045)*14.);
  c*=1.-.095*bell((sun-.076)*35.)*smoothstep(0.,.34,-p.x);
  c+=(.43*incoming+.52*bell((sun-.023)*165.))*smoothstep(.0,.15,-p.x)*power;
  // Fan follows a physical facet through its half-turn.
  float axis=-.17+.44*sin(2.*angle);
  float reach=max(0.,p.x);
  float width=.016+reach*(.27+.13*sweep);
  float z=(p.y-.005-axis*reach)/width;
  float energy=smoothstep(.012,.18,reach)*(1.-smoothstep(power*.96,power*1.75,reach));
  float taper=1.-.46*smoothstep(.15,1.,reach);
  float ridges=.78+.17*cos(23.*z)+.05*cos(82.*z);
  vec3 spectrum=prism(z);
  c=mix(c,vec3(.16)+spectrum*.98,energy*taper*bell(z*.69)*(.53+.47*ridges));
  c+=energy*taper*(.24*spectrum+.43*bell((z-.99)*23.)+.32*bell((z+.9)*13.)+.048*bell(z*1.7));
  c=mix(c,.24+prism((r-travel)*10.),.36*bell((r-travel)*11.)*sweep);
  c+=bell((r-travel)*9.)*sweep*(.10+.35*prism((r-travel)*10.));
  c+=power*bell(r*4.)*.23;
  // Contact, elongated castShadow shadow and a fluted caustic on the floor.
  float x=q.x, y=q.y+.014;
  float castShadow=bell((y+.066*x)*18.)*bell((x-.27)*2.85);
  c*=1.-.37*castShadow;
  c*=1.-.61*bell(x*5.3)*bell(y*58.);
  c*=1.-.23*bell(x*3.8)*bell(y*22.);
  float f=(y+.092*x)/(.014+abs(x)*.061);
  float caustic=bell(f)*bell((x-.35)*3.6)*smoothstep(.05,.28,x);
  c+=caustic*(dye+.09)*power*(1.15+.63*sin(16.*f+angle*7.)+.37*sin(49.*f));
  float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;
  gl_FragColor=vec4(max(vec3(0.),c+grain*.021),1.);
  #include <colorspace_fragment>
}`;
const perfume=`
varying vec3 vP,vN;
varying vec2 vU;
uniform vec3 oldDye,nextDye;
uniform float angle,fill,power,rock,phase;
float bell(float v){return exp(-v*v);}
void main(){
  float y=vP.y,x=vP.x;
  float w=rock*(.073*(x*cos(angle)+vP.z*sin(angle))+.031*sin(6.*x+phase+2.*vP.z));
  float surface=.355+w+.036*pow(abs(x)/.91,8.);
  if(y>surface)discard;
  float progress=smoothstep(-.055,.055,fill*2.14-1.51-y+w);
  vec3 dye=mix(oldDye,nextDye,progress);
  float face=abs(vN.z);
  float sweep=sin(angle*2.);
  float edge=min(vU.x,1.-vU.x);
  float core=.41+.67*bell((x+.32*sweep)*1.55);
  float ray=bell((x+.57-.1*y+sweep*.15)*10.)+.6*bell((x-.61+sweep*.13)*16.);
  float top=surface-y;
  vec3 c=dye*(.18+core*(.96+.33*y)+.77*ray)*(.14+.95*pow(face,4.));
  c+=sqrt(dye)*bell((x-.34*sweep)*2.3)*(.36+.17*y);
  c*=1.-.57*bell((top-.04)*46.);
  c*=1.-.64*bell((y+1.23)*27.);
  c+=sqrt(dye)*(.065+.35*bell((y+1.16)*10.)+.38*ray);
  c+=vec3(1.,.94,.84)*(.34*bell(top*31.)+.55*bell((top-.014)*155.)+.53*bell(edge*64.));
  c+=sqrt(dye)*.26*bell((fill*2.14-1.51-y+w)*24.);
  c*=.62+.38*power;
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
}`;

// Paint vertical softboxes, dark flags and a high key into a studio panorama.
function studioMap(renderer){
  const cv=document.createElement('canvas');cv.width=1024;cv.height=512;
  const ctx=cv.getContext('2d'),g=ctx.createLinearGradient(0,0,0,512);
  ['#fff9e9','#6c5e54','#231f1a','#e6d7c2','#494039'].forEach((c,i)=>g.addColorStop(i/4,c));
  ctx.fillStyle=g;ctx.fillRect(0,0,1024,512);
  for(const [x,w,col] of [[0,96,'#17120f'],[86,48,'white'],[140,11,'white'],[180,50,'#171410'],[330,107,'white'],[450,22,'#090608'],[480,39,'white'],[550,95,'#17130f'],[594,38,'white'],[653,9,'white'],[739,100,'#090604'],[857,76,'white'],[944,8,'white']]){
    ctx.fillStyle=col;ctx.fillRect(x,74,w,301);
  }
  const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;
  const gen=new T.PMREMGenerator(renderer),env=gen.fromEquirectangular(map);
  gen.dispose();map.dispose();return env.texture;
}
export function studio(C,canvas) {
  const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false});
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  const scene=new T.Scene(),cam=new T.PerspectiveCamera(),flask=new T.Group();
  scene.add(flask);scene.environment=studioMap(renderer);
  const u={};
  for(const k of ['ratio','angle','power','sweep','travel','fill','unit','rock','phase'])u[k]={value:0};
  for(const k of ['oldWall','newWall','oldDye','nextDye'])u[k]={value:new T.Color()};
  u.origin={value:new T.Vector2()};u.foot={value:new T.Vector2()};
  const backdrop=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:u,depthWrite:false,
    vertexShader:'varying vec2 vU;void main(){vU=uv; gl_Position=vec4(position.xy,0.999,1.);}',fragmentShader:wall}));
  backdrop.frustumCulled=false;backdrop.renderOrder=-10;scene.add(backdrop);
  function add(geo,mat,y=0){
    const mesh=new T.Mesh(geo,mat);mesh.position.y=y;flask.add(mesh);return mesh;
  }
  const glass=new T.MeshPhysicalMaterial({transmission:.98,ior:1.5,thickness:.34,dispersion:2.4,roughness:.045,envMapIntensity:1.3});
  // Hold a bright knife edge on every bevel and reflect two strip lights.
  glass.onBeforeCompile=s=>{
    s.uniforms.lightUp=u.power;
    s.vertexShader='varying vec2 cutUV; varying vec3 cutP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ncutUV=uv;cutP=position;');
    s.fragmentShader='uniform float lightUp; varying vec2 cutUV; varying vec3 cutP;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
      float d=min(cutUV.x,1.-cutUV.x);
      float a=abs(normal.z);
      float nx=normal.x;
      float band=sin(cutP.x*16.+nx*9.+cutP.y*.8);
      float l=exp(-pow(abs((nx-.36)*9.),2.))+.92*exp(-pow(abs((nx+.63)*14.),2.));
      float streak=.5+.48*cos(25.*nx+cutP.x*17.+cutP.y*.5);
      float facets=(1.-smoothstep(.72,.96,a));
      outgoingLight*=mix(vec3(.94,.91,.88),vec3(.22,.20,.17)+.56*streak,facets);
      outgoingLight+=vec3(.95,.89,.81)*(l*.33+.22*facets*pow(streak,5.)+.28*exp(-d*110.));
      outgoingLight+=.19*pow(max(band,0.),24.)*facets;
      float uvY=min(cutUV.y,1.-cutUV.y);
      float shoulder=smoothstep(.32,.65,cutP.y);
      float reflected=.58+.42*sin(24.*nx+8.*cutP.x+5.*cutP.y);
      float prismCut=smoothstep(.45,.64,abs(nx))+shoulder+1.-smoothstep(-1.4,-1.32,cutP.y);
      outgoingLight*=1.-.76*exp(-d*65.)-.14*exp(-uvY*45.);
      outgoingLight*=mix(1.,.32+.65*reflected,clamp(prismCut,0.,1.));
      outgoingLight+=vec3(1.,.98,.95)*(.34*exp(-abs(d-.018)*150.)+.54*exp(-abs(uvY-.014)*160.))*min(prismCut,1.);
      outgoingLight+=vec3(.7,.62,.48)*exp(-abs(cutP.x+.52-.09*cutP.y+.67*nx)*48.);
      outgoingLight*=.46+.54*lightUp;
      #include <opaque_fragment>`);
  };
  add(cut([[-1.57,.85,.47,.24],[-1.54,.92,.55,.25],[-1.4,1.02,.62,.28],[-1.35,1.04,.64,.29],
    [.57,1.04,.64,.29],[.63,1.025,.625,.28],[.94,.71,.438,.18],[.99,.62,.396,.16],[1.035,.31,.31,.14],[1.04,.01,.01,.005]]),glass);
  add(cut([[-1.39,.7,.4,.19],[-1.31,.84,.48,.22],[-1.21,.91,.535,.22],[.64,.91,.535,.22]]),
    new T.ShaderMaterial({uniforms:u,vertexShader,fragmentShader:perfume}));
  const gold=new T.MeshStandardMaterial({color:C.metal,metalness:.94,roughness:.18,envMapIntensity:1.6});
  const dark=new T.MeshStandardMaterial({color:C.stopper,metalness:.72,roughness:.2});
  function ring(r1,r2,h,y,m,segments=96){return add(new T.CylinderGeometry(r1,r2,h,segments),m,y)}
  ring(.32,.34,.12,1.059,gold);ring(.303,.303,.085,1.157,dark);
  ring(.328,.327,.032,1.196,gold);
  ring(.463,.414,.055,1.24,gold);
  ring(.48,.48,.424,1.473,dark);
  ring(.46,.48,.032,1.7,dark);
  ring(.45,.455,.009,1.719,gold);
  const ribs=new T.InstancedMesh(new T.CylinderGeometry(.011,.011,.393,7),dark,112);
  for(let i=0;i<112;i++){
    const a=i*2*Math.PI/112;
    ribs.setMatrixAt(i,new T.Matrix4().makeTranslation(.48*Math.cos(a),1.478,.48*Math.sin(a)));
  }
  flask.add(ribs);
  const key=new T.DirectionalLight(0xffefd2,2.1);key.position.set(-4,5,3);scene.add(key);
  const rim=new T.DirectionalLight(0xfffaff,1.8);rim.position.set(3,1,-3);scene.add(rim);
  const cv=document.createElement('canvas');cv.width=1024;cv.height=1024;
  const ctx=cv.getContext('2d'),label=new T.CanvasTexture(cv);label.colorSpace=T.SRGBColorSpace;label.anisotropy=4;
  const print=new T.MeshBasicMaterial({map:label,transparent:true,depthWrite:false});
  for(const sign of [1,-1]){
    const face=add(new T.PlaneGeometry(1.36,1.36),print,-.39);
    face.position.z=sign*.643;face.rotation.y=sign>0?0:Math.PI;
  }
  function letter(s){
    ctx.clearRect(0,0,1024,1024);ctx.textAlign='center';ctx.fillStyle=s.ink;
    ctx.font='160px "Instrument Serif"';ctx.fillText(C.brand,512,427,920);
    ctx.fillRect(416,506,192,4);
    ctx.font='italic 96px "Instrument Serif"';ctx.fillText(s.first+' '+s.last,512,660,920);
    ctx.font='41px "DM Mono"';ctx.letterSpacing='9px';ctx.fillText(C.kind.toUpperCase(),512,918,910);ctx.letterSpacing='0px';
    label.needsUpdate=true;
  }
  let last=null;
  function resize(){
    const w=innerWidth,h=innerHeight,ratio=w/h,mobile=w<=760||ratio<=1.2;
    const {pos,center,fov}=mobile?C.camera_mobile:C.camera;
    cam.position.fromArray(pos);cam.lookAt(0,0,0);cam.aspect=ratio;
    cam.fov=fov;cam.setViewOffset(w,h,(.5-center[0])*w,(.5-center[1])*h,w,h);
    cam.updateProjectionMatrix();cam.updateMatrixWorld();
    flask.scale.setScalar(Math.min(1,ratio/(mobile?.435:1.57)));
    const foot=new T.Vector3(0,-1.57*flask.scale.x,0).project(cam);
    u.origin.value.set(center[0],1-center[1]);u.foot.value.set(foot.x*.5+.5,foot.y*.5+.5);
    u.ratio.value=ratio;u.unit.value=flask.scale.x*(mobile?.485:1);
    renderer.setSize(w,h,false);
  }
  resize();addEventListener('resize',resize);
  return ({old,next,current,angle,power,sweep,travel,fill,rock,phase})=>{
    if(last!==current){letter(current);last=current}
    flask.rotation.y=angle;
    u.oldWall.value.set(old.bg);u.newWall.value.set(next.bg);
    u.oldDye.value.set(old.liquid);u.nextDye.value.set(next.liquid);
    for(const [k,v] of Object.entries({angle,power,sweep,fill,rock,phase}))u[k].value=v;
    u.travel.value=travel*(Math.hypot(u.ratio.value,1)/u.unit.value+.3);
    renderer.render(scene,cam);
  };
}
