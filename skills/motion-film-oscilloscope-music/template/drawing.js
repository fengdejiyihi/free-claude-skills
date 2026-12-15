// P31 study. Coordinates are deflections in a 1920x1080 field, before the glass.
function makeScope(canvas, surface, cues) {
  const T=Object.fromEntries(cues.map(c=>[c.id,c.t]));
  const words=Object.fromEntries(cues.filter(c=>c.text).map(c=>[c.id,c.text]));
  const W=1920,H=1080, pi=Math.PI, {sin,cos,hypot,exp}=Math;
  const screen=canvas.getContext('2d'), trace=surface(W,H).getContext('2d');
  const glass=surface(W,H).getContext('2d'), bloom=surface(W/2,H/2).getContext('2d');
  const sample=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n));
  function warp([x,y]){
    x-=960; y-=540;
    const r=1-.047*((x/960)**2+(y/610)**2);
    return [960+x*r,540+y*r];
  }
  function stroke(c,points,width,ink){
    c.lineWidth=width; c.strokeStyle=ink; c.beginPath();
    c.moveTo(...points[0]);
    for(let i=1;i<points.length;i++) c.lineTo(...points[i]);
    c.stroke();
  }
  // Etched major axes, dotted divisions and five subdivisions per division.
  const g=glass.createRadialGradient(886,409,80,960,540,1090);
  g.addColorStop(0,'#07190f');g.addColorStop(.68,'#031009');g.addColorStop(1,'#010302');
  glass.fillStyle=g;glass.fillRect(0,0,W,H);
  for(const vertical of [true,false]){
    const line=(x,y)=>warp(vertical?[960+x,540+y]:[960+y,540+x]);
    for(let j=-8;j<=8;j++){
      glass.setLineDash(j?[1.7,6]:[]);
      stroke(glass,sample(100,u=>line(120*j,2200*u-1100)),1.6,j?'#407f59':'#407653');
    }
    glass.setLineDash([]);
    for(let i=-42;i<=42;i++){
      const k=i%5?5:10;
      stroke(glass,[line(-k,i*24),line(k,i*24)],1.5,'#569061');
    }
  }
  const base=glass.getImageData(0,0,W,H).data;
  const frame=screen.createImageData(W,H);
  let seed=53;
  for(let i=0;i<base.length;i+=4){
    seed=(1664525*seed+1013904223)>>>0;
    const d=(seed/4294967296-.5)*5;
    base[i]+=d;base[i+1]+=d;base[i+2]+=d;frame.data[i+3]=255;
  }
  function develop(){
    // Blur only the light, keeping the graticule sharp. Compress green before red.
    bloom.clearRect(0,0,W/2,H/2);
    bloom.globalCompositeOperation='lighter';
    for(const [width,alpha] of [[1.6,.52],[6,.41],[20,.55],[46,.5]]){
      bloom.filter='blur('+width+'px)';bloom.globalAlpha=alpha;
      bloom.drawImage(trace.canvas,0,0,W/2,H/2);
    }
    const a=trace.getImageData(0,0,W,H).data,b=bloom.getImageData(0,0,W/2,H/2).data;
    const out=frame.data;
    for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i+=4){
      const v=(a[i+3]+1.55*b[4*((y>>1)*960+(x>>1))+3])/255;
      out[i]=base[i]+Math.min(230,14*v+80*v*v);
      out[i+1]=base[i+1]+342*v;
      out[i+2]=base[i+2]+116*v+20*v*v;
    }
    screen.putImageData(frame,0,0);
  }
  // Cubic sections are sampled at equal time increments. Rapid travel deposits less light.
  function spline([x,y,...parts]){
    const path=[[x,y]];
    for (const [a,b,c,d,e,f] of parts) {
      for(let i=1;i<=64;i++){
        const u=i/64,v=1-u;
        path.push([v*v*v*x+3*v*v*u*a+3*v*u*u*c+u*u*u*e,
                   v*v*v*y+3*v*v*u*b+3*v*u*u*d+u*u*u*f]);
      }
      x=e;y=f;
    }
    return path;
  }
  function beam(points,energy,step=4,width=2.85){
    const path=points.map(warp);
    for(let i=0;i<path.length-1;i+=5){
      const j=Math.min(i+5,path.length-1),p=path[i],q=path[j];
      const speed=hypot(q[0]-p[0],q[1]-p[1])/(j-i);
      const exposure=energy*(.38+.86*step/(step+speed));
      trace.globalAlpha=Math.min(1,exposure);
      stroke(trace,path.slice(i,j+1),width,'white');
    }
  }
  function hot(p,r,power=1){
    const [x,y]=warp(p);
    trace.globalAlpha=power;
    const light=trace.createRadialGradient(x,y,0,x,y,5*r);
    light.addColorStop(0,'#fff');light.addColorStop(.15,'#ffffffff');
    light.addColorStop(.34,'#ffffff50');light.addColorStop(1,'#ffffff00');
    trace.fillStyle=light;trace.fillRect(x-5*r,y-5*r,10*r,10*r);
  }
  const clamp=x=>Math.max(0,Math.min(1,x));
  function ease(x){x=clamp(x);return x*x*(3-2*x)}
  const lerp=(a,b,k)=>a+(b-a)*k;
  const blend=(a,b,k)=>[lerp(a[0],b[0],k),lerp(a[1],b[1],k)];
  const center=[960,540],N=2304;
  function orbit(t){
    const roll=ease((t-T.cube)/1.25),loops=ease(t-T.lissajous);
    const petals=ease((t-T.petals)/1.5), face=ease((t-T.profile)/2);
    const a=.81*t,b=.53*t;
    const vertices=Array.from({length:8},(_,i)=>{
      const x=i&1?1:-1,y=i&2?1:-1,z=i&4?1:-1;
      const X=x*cos(a)-z*sin(a),Z=x*sin(a)+z*cos(a);
      const k=(216+22*sin(pi*(t-T.cube)/3)+6*cos(4*pi*t))/(1-.13*(y*sin(b)+Z*cos(b)));
      return [960+X*k,540+(y*cos(b)-Z*sin(b))*k];
    });
    const route=[0,1,3,2,0,4,5,1,5,7,3,7,6,2,6,4,0];
    const phase=(t-23)*1.04,shrink=1-ease((t-T.collapse)/(T.silence-T.collapse));
    const offset=([x,y])=>[x+95*sin(.60*(t-23))+(x-960)*.025*sin(.8*(t-23)),y+13*sin(phase)];
    const shift=ease((t-T.petals-3)/3);
    const radius=(1.23+.045*cos(4*pi*t))*(1-shift)+shift;
    const width=790+930*ease(t/1.55);
    const path=sample(N,u=>{
      let p;
      if(roll<1){
        const x=70+u*width;
        const amp=(336+56*sin(8*(t-1.5)))*(.63+.37*ease(t/.25));
        p=blend([x,540-amp*sin((x-130)*pi/359-5*(t-1.5))],
                [960+(559+66*cos(pi*t))*sin(4*pi*u+t),540+374*sin(6*pi*u)],loops);
      }
      if(roll>0 && petals<1){
        const j=Math.min(15,Math.floor(16*u));
        const q=blend(vertices[route[j]],vertices[route[j+1]],16*u-j);
        p=roll===1?q:blend(p,q,roll);
      }
      if(petals>0){
        const v=u*8*pi,r=radius*(207+151*cos(9*v/4));
        const c=blend(center,offset([685,506]),shift);
        const q=[c[0]+r*cos(v+phase),c[1]+.94*r*sin(v+phase)];
        p=petals===1?q:blend(p,q,petals);
      }
      return shrink===1?p:blend(center,p,shrink);
    });
    const parts=[path];
    if(face>0){
      // Peel one arc off the rotating bloom. Blank the returns to the brow, lid and neck.
      for(const [i,line] of [profile,brow,lid,lower,neck].entries()){
        const k=ease(((t-T.profile)-[0,1.03,1.37,.88,.48][i])/[1.68,.77,.63,.92,1.29][i]);
        if(!k)continue;
        const detail=line.map((p,j)=>{
          const start=path[Math.round(N*(.09+.155*j/(line.length-1)))];
          return blend(start,blend(center,offset(p),shrink),k);
        });
        detail.strength=ease(k*1.6);
        parts.push(detail);
      }
    }
    return parts;
  }
  // Petals carry on into the hairline. The retrace to the eye is blanked.
  const profile=spline([454,697,
    [265,548,470,94,944,98],[1172,100,1296,201,1323,345],
    [1332,390,1308,402,1326,432],[1354,481,1456,536,1436,562],
    [1426,578,1370,573,1366,592],[1362,610,1388,623,1388,632],
    [1386,640,1328,650,1303,641],[1331,654,1376,645,1381,658],
    [1388,680,1345,678,1341,707],[1337,727,1371,777,1330,798],
    [1286,821,1178,777,1117,776],[1043,775,1041,919,1183,994]]);
  const lid=spline([1073,416,[1167,417,1219,493,1295,427],[1269,460,1238,454,1214,455]]);
  const brow=spline([1022,369,[1126,286,1200,333,1262,363],[1213,366,1179,314,1078,339]]);
  const lower=spline([887,601,[937,660,997,759,1117,776]]);
  const neck=spline([747,642,[792,837,655,909,353,980]]);
  // Custom monoline master, height 200. Multiple contours use a blanked return.
  const shapes={
    A:[[[0,200],[62,7],[66,2],[72,0],[78,2],[82,7],[144,200]],[[26,124],[118,124]]],
    F:[[[0,200],[0,0],[126,0]],[[0,94],[103,94]]],
    T:[[[0,0],[148,0]],[[74,0],[74,200]]],
    E:[[[127,0],[0,0],[0,200],[127,200]],[[0,94],[108,94]]],
    R:[spline([0,200,[0,155,0,55,0,0],[32,0,63,0,82,0],[156,0,154,106,82,106],[60,106,20,106,0,106]]),[[65,106],[140,200]]],
    G:[spline([143,48,[131,-23,0,-24,0,65],[0,85,0,115,0,135],[0,226,146,218,146,148]]),[[146,148],[146,109],[78,109]]],
    L:[[[0,0],[0,200],[126,200]]],
    O:[spline([0,65,[0,-26,148,-26,148,65],[148,82,148,118,148,135],[148,226,0,226,0,135],[0,118,0,82,0,65]])],
    W:[[[0,0],[39,200],[52,200],[101,47],[150,200],[163,200],[202,0]]]
  };
  // Additional capitals use the same 200-unit cap height and blanked returns.
  Object.assign(shapes,{
    B:[spline([0,0,[0,60,0,140,0,200],[30,200,50,200,80,200],[168,200,168,97,80,97],[40,97,20,97,0,97]]),
       spline([0,0,[30,0,50,0,78,0],[152,0,152,97,78,97]])],
    C:[spline([145,51,[132,-27,0,-23,0,65],[0,88,0,110,0,135],[0,225,132,224,145,150]])],
    D:[spline([0,0,[0,60,0,140,0,200],[20,200,40,200,65,200],[181,200,181,0,65,0],[40,0,20,0,0,0]])],
    H:[[[0,0],[0,200]],[[0,97],[143,97]],[[143,0],[143,200]]],
    I:[[[0,0],[88,0]],[[44,0],[44,200]],[[0,200],[88,200]]],
    J:[spline([0,147,[3,218,130,224,130,143],[130,106,130,43,130,0]])],
    K:[[[0,0],[0,200]],[[144,0],[0,122]],[[56,75],[148,200]]],
    M:[[[0,200],[0,0],[86,151],[172,0],[172,200]]],
    N:[[[0,200],[0,0],[146,200],[146,0]]],
    P:[shapes.R[0]],
    Q:[shapes.O[0],[[96,147],[164,211]]],
    S:[spline([135,46,[122,-23,1,-12,1,47],[1,115,140,79,140,150],[140,211,13,223,0,151]])],
    U:[spline([0,0,[0,55,0,105,0,139],[0,220,146,220,146,139],[146,105,146,55,146,0]])],
    V:[[[0,0],[73,200],[146,0]]],
    X:[[[0,0],[144,200]],[[144,0],[0,200]]],
    Y:[[[0,0],[74,100],[148,0]],[[74,100],[74,200]]],
    Z:[[[0,0],[142,0],[0,200],[142,200]]]
  });
  const letters=[],gap=46;
  let advance=0;
  for(const char of words.title){
    if(char===' '){advance+=96;continue}
    const parts=shapes[char];
    if(!parts)throw Error('Use A-Z in the trace title or add a path for '+char);
    for(const part of parts){
      const dense=[];
      for(let i=1;i<part.length;i++){
        const a=part[i-1],b=part[i],n=Math.ceil(hypot(a[0]-b[0],a[1]-b[1])/3);
        for(let j=0;j<n;j++)dense.push(blend(a,b,j/n));
      }
      dense.push(part.at(-1));
      letters.push(dense.map(([x,y])=>[advance+x,y]));
    }
    advance+=Math.max(...parts.flat().map(p=>p[0]))+gap;
  }
  function title(t){
    const dt=t-T.burst, size=ease(dt/.56), open=ease(dt/1.32);
    const phase=pi*4*(t-31.5), scale=Math.min(1.016,1690/(advance-gap));
    return letters.map(part=>part.map(([x,y])=>{
      const X=scale*(x-(advance-gap)/2)+.13*(100-y);
      const Y=1.22*(y-100)+6*sin(phase+x*.004);
      const theta=(x+y*.22)*.021+dt*4;
      return [960+size*lerp(432*cos(theta),X,open),
              540+size*lerp(340*sin(theta),Y,open)];
    }));
  }
  function labels(t){
    trace.fillStyle='white';trace.textAlign='center';
    for(const [word,y,size,spacing,start] of [[words.artist,245,58,64,T.artist-.85],[words.date,871,49,53,T.date-.6]]){
      trace.font=size+'px Plex';
      [...word].forEach((c,i)=>{
        trace.globalAlpha=.61*ease(((t-start)/(T.title-start)-i/word.length)*word.length);
        trace.fillText(c,960+(i-(word.length-1)/2)*spacing,y);
      });
    }
  }
  function expose(t){
    trace.clearRect(0,0,W,H);
    trace.globalCompositeOperation='lighter';trace.lineJoin='round';trace.lineCap='butt';
    let last;
    for(let k=14;k>=0;k--){
      const s=t-k/75;
      if(s<0)continue;
      const energy=k?.29*exp(-k/5.8):1.16;
      if(s>=T.silence && s<=T.burst){
        if(!k)hot(center,8+12*exp(-(s-T.silence)*9));
        continue;
      }
      if(!k && s>T.burst && s<T.burst+.22)hot(center,8+28*sin(pi*(s-T.burst)/.22),1-ease((s-T.burst)/.22));
      const end=s>T.burst,parts=end?title(s):orbit(s);
      const progress=end?(s-T.burst)*.48:
          s<=1.5? .37+.63*s/1.5 :
          s<T.lissajous? 1-ease((s-1.5)/(T.lissajous-1.5)) :
          1+(s-T.lissajous)*.57;
      const length=parts.reduce((sum,line)=>sum+Math.round(line.length*(line.strength??1)),0);
      let cursor=Math.floor((progress%1)*length);
      if(!end && s<=1.5 && progress===1)cursor=length-1;
      for(const [i,line] of parts.entries()){
        const rose=!end && i===0 && s>=T.petals;
        beam(line,energy*(line.strength??1)*(rose?.88:1),end?4.4:rose?3.4:2.35,end?3.25:rose?2.6:3.15);
        const span=Math.round(line.length*(line.strength??1));
        if(cursor>=0 && cursor<span){
          const p=line[cursor],q=line[Math.max(0,cursor-2)];
          const r=5+4/(1+hypot(p[0]-q[0],p[1]-q[1])*.2);
          if(last && last.part===i && Math.abs(cursor-last.cursor)<100 && hypot(last.p[0]-p[0],last.p[1]-p[1])<215){
            trace.globalAlpha=.88*exp(-k/4.2);
            stroke(trace,[warp(last.p),warp(p)],4+2*exp(-k/3),'white');
          }
          last={part:i,p,cursor};
          hot(p,r,k?.41*exp(-k/3.6):1);
          if(!k && cursor>0){
            trace.globalAlpha=.72;
            stroke(trace,line.slice(Math.max(0,cursor-32),cursor+1).map(warp),4.8,'white');
          }
        }
        cursor-=span;
      }
    }
    if(t>=T.burst)labels(t);
    develop();
  }
  return expose;
}
function timeline(gsap,canvas,surface,cues,duration){
  const expose=makeScope(canvas,surface,cues),clock={};
  Object.defineProperty(clock,'seconds',{get:()=>0,set:expose});
  expose(0);
  return gsap.timeline({paused:true}).to(clock,{seconds:duration,duration,ease:'none'});
}
if(typeof module!=='undefined')module.exports={makeScope,timeline};
