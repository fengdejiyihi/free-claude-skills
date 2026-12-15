import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export function makeProduct(scene,P){
  function group(parent){
    const g=new T.Group();parent.add(g);return g;
  }
  function mat(color,metalness=0,roughness=.4,more={}){
    return new T.MeshStandardMaterial({color,metalness,roughness,...more});
  }
  function add(g,geo,m,z=0,x=0,y=0){
    const a=new T.Mesh(geo,m);g.add(a);a.position.set(x,y,z);return a;
  }
  const tau=2*Math.PI;
  function lathe(g,m,profile,z=0){
    const geo=new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),128);
    geo.rotateX(Math.PI/2);
    return add(g,geo,m,z);
  }
  function disc(g,m,r,h,z,x=0,y=0){
    return add(g,new T.CylinderGeometry(r,r,h,96).rotateX(Math.PI/2),m,z,x,y);
  }
  function ring(g,m,r,t,z){
    return add(g,new T.TorusGeometry(r,t,10,112),m,z);
  }
  function block(g,m,w,h,d,x,y,z,r=0){
    return add(g,r?new RoundedBoxGeometry(w,h,d,5,r):new T.BoxGeometry(w,h,d),m,z,x,y);
  }
  function mark(g,color,width,y,z){
    const c=document.createElement('canvas');c.width=384;c.height=256;
    const ctx=c.getContext('2d');ctx.scale(8,8);ctx.fillStyle=color;
    ctx.fill(new Path2D(document.getElementById('logo').getAttribute('d')));
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;
    add(g,new T.PlaneGeometry(width,width*2/3),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}),z,0,y);
  }
  const silver=mat(P.shell,.44,.34),chrome=mat(P.steel,.94,.21), graphite=mat(P.carbon,.56,.29),
    rubber=mat(P.tip,.04,.61),black=mat(P.seal,.17,.34),ceramic=mat(P.shell,.2,.39),
    gold=mat(P.gold,.78,.28),copper=mat(P.copper,.74,.27),orange=mat(P.accent,.16,.27,{emissive:P.accent,emissiveIntensity:.35});
  const bud=group(scene), parts=Array.from({length:7},()=>group(bud));
  const [face,cell,pcb,driver,shell,grille,tip]=parts;
  // Touch cap and annular microphone inlet.
  lathe(face,silver,[[0,-.085],[.874,-.085],[.907,-.079],[.923,-.06],[.923,.014],[.91,.048],[.866,.102],[.805,.15],[.745,.171],[.728,.163],[.72,.14],[0,.14]]);
  ring(face,chrome,.733,.014,.161);
  disc(face,black,.727,.026,.153);
  ring(face,orange,.697,.014,.171);
  lathe(face,graphite,[[0,.163],[.671,.163],[.683,.175],[.662,.196],[.59,.207],[.46,.216],[.28,.222],[0,.222]]);
  mark(face,P.shell,.46,0,.225);
  for(let k=-3;k<=3;k++)disc(face,black,.014,.014,.206,k*.051,-.55);
  disc(face,black,.065,.015,.211,0,.513);
  ring(face,chrome,.049,.006,.221).position.y=.513;
  disc(face,black,.033,.01,.219,0,.513);
  // Insulated cell with rolled rim, terminal and welded flex tab.
  disc(cell,chrome,.763,.245,0);
  ring(cell,black,.741,.021,.126);ring(cell,chrome,.742,.016,-.117);
  disc(cell,silver,.706,.018,.128);ring(cell,chrome,.6,.015,.142);
  disc(cell,chrome,.574,.023,.143);disc(cell,silver,.51,.014,.156);
  block(cell,graphite,.208,.025,.008,0,0,.165);
  block(cell,graphite,.025,.208,.009,0,0,.165);
  block(cell,copper,.185,.42,.022,.16,-.53,.171,.01);
  for(const x of [.121,.2])disc(cell,gold,.025,.016,.181,x,-.4);
  ring(cell,orange,.76,.008,-.08);
  // Dense, deterministic radial board, gold pads and two packages.
  disc(pcb,mat(P.board,.39,.45),.76,.072,0);
  ring(pcb,gold,.735,.011,.038);ring(pcb,black,.72,.02,-.038);
  for(let i=0;i<36;i++){
    const a=tau*i/36,x=Math.sin(a),y=Math.cos(a);
    block(pcb,i%3?gold:chrome,.035,.093,.025,x*.645,y*.645,.054).rotation.z=-a;
    if(i%3===0)disc(pcb,gold,.021,.013,.046,x*.552,y*.552);
  }
  for(let i=-4;i<=4;i++){
    for(let s of [-1,1]){
      block(pcb,chrome,.082,.024,.029,s*.293,i*.051,.06);
      block(pcb,gold,.025,.07,.031,i*.051,s*.296,.06);
      block(pcb,i%2?ceramic:gold,.096,.042,.06,s*.43,i*.064,.07);
    }
  }
  block(pcb,black,.528,.525,.094,0,0,.089,.017);
  mark(pcb,P.steel,.18,0,.139);
  for(let i of [-1,1])block(pcb,graphite,.43,.125,.074,0,i*.433,.076,.008);
  // Cone, coil, basket and suspension.
  disc(driver,black,.686,.14,0);
  ring(driver,chrome,.664,.036,.067);
  for(let i=0;i<8;i++)ring(driver,copper,.68,.012,i*.023-.103);
  lathe(driver,graphite,[[.25,.122],[.32,.102],[.54,.072],[.57,.1],[.61,.107],[.636,.088]]);
  for(let i=0;i<5;i++)ring(driver,copper,.308+i*.029,.012,.125-i*.004);
  add(driver,new T.SphereGeometry(.303,64,32),chrome,.106).scale.z=.36;
  for(let i=0;i<16;i++)disc(driver,black,.024,.014,.112,.589*Math.sin(i*tau/16),.589*Math.cos(i*tau/16));
  // Inner cavity clears all three internal modules when closed.
  lathe(shell,silver,[[.23,-.924],[.33,-.924],[.352,-.905],[.352,-.755],[.38,-.711],[.53,-.649],[.655,-.566],[.772,-.454],[.846,-.325],[.902,-.157],[.938,.008],[.948,.22],[.937,.465],[.925,.546],[.907,.557],[.849,.553],[.822,.524],[.817,.02],[.776,-.292],[.7,-.42],[.5,-.56],[.22,-.682],[.23,-.924]]);
  ring(shell,black,.905,.019,.557);ring(shell,chrome,.859,.017,.549);
  disc(shell,graphite,.7,.028,-.409);
  for(let i=0;i<4;i++)ring(shell,black,.29+i*.085,.018,-.38);
  // A capsule vent follows the outside wall on the visible flank.
  const flank=group(shell);flank.rotation.y=Math.PI/2;
  block(flank,chrome,.147,.422,.042,-.17,0,.935,.021);
  block(flank,black,.112,.38,.045,-.17,0,.94,.022);
  for(let i=-3;i<=3;i++)block(flank,chrome,.085,.013,.008,-.17,i*.046,.964);
  for(let i of [-1,1]){
    const pad=group(shell);pad.rotation.z=-.78+i*.145;
    disc(pad,black,.079,.03,.944).rotation.y=Math.PI/2;
    pad.children[0].position.set(.932,0,.269);
    disc(pad,gold,.054,.034,.27,.939).rotation.y=Math.PI/2;
  }
  ring(shell,black,.351,.022,-.833);
  // Woven filter with light visible between filaments.
  const grid=document.createElement('canvas');grid.width=grid.height=512;
  const ctx=grid.getContext('2d');ctx.fillStyle=P.seal;
  for(let i=0;i<512;i+=16){ctx.fillRect(i,0,8,512);ctx.fillRect(0,i,512,8)}
  const net=new T.CanvasTexture(grid);net.anisotropy=4;
  add(grille,new T.CircleGeometry(.342,96),mat(P.steel,.6,.33,{map:net,side:T.DoubleSide,transparent:true,opacity:.83}),0);
  ring(grille,chrome,.346,.036,0);ring(grille,black,.307,.013,.007);
  lathe(tip,rubber,[[.176,-.384],[.241,-.384],[.32,-.364],[.417,-.311],[.514,-.217],[.57,-.118],[.612,.014],[.616,.151],[.603,.274],[.586,.337],[.566,.348],[.542,.336],[.533,.307],[.546,.159],[.527,.024],[.484,-.085],[.413,-.16],[.346,-.174],[.322,-.139],[.32,.252],[.299,.274],[.238,.274],[.22,.247],[.216,-.235],[.176,-.295],[.176,-.384]]);
  ring(tip,black,.27,.023,.26);
  // Soft-sided charging pebble. Separate lid and body share a rounded cross section.
  const dock=group(scene);
  function pebble(prof,m){
    const pos=[],idx=[],n=108;
    for(const [height,scale] of prof)for(let i=0;i<n;i++){
      const angle=tau*i/n, power=x=>Math.sign(x)*Math.pow(Math.abs(x),.68);
      pos.push(power(Math.cos(angle))*1.54*scale,height,power(Math.sin(angle))*.855*scale);
      const j=pos.length/3-1,k=i===n-1?j-i:j+1;
      if(j>=n)idx.push(j-n,j,k,k,k-n,j-n);
    }
    const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals();add(dock,geo,m);
  }
  pebble([[-.955,0],[-.952,.52],[-.91,.65],[-.815,.776],[-.676,.874],[-.478,.944],[-.241,.987],[.06,1],[.148,1],[.164,.994],[.17,.967]],ceramic);
  pebble([[.138,.98],[.233,.98]],black);
  pebble([[.2,.965],[.204,.989],[.22,1],[.332,.997],[.525,.96],[.666,.897],[.769,.791],[.847,.624],[.89,.362],[.902,0]],silver);
  block(dock,black,.29,.064,.036,0,-.036,.852,.018);
  block(dock,orange,.222,.039,.024,0,-.036,.871,.012);
  mark(dock,P.muted,.35,.493,.846);
  // Baked falloff beneath the case and inside the shell keeps softbox
  // reflections from lighting the bottom and the driver recess equally.
  function falloff(mesh,intensity){
    const geom=mesh.geometry,vertices=geom.attributes.position,colors=[];
    for(let i=0;i<vertices.count;i++){
      const value=intensity(vertices.getY(i),vertices.getZ(i),i);
      colors.push(value,value,value);
    }
    geom.setAttribute('color',new T.Float32BufferAttribute(colors,3));
    mesh.material=mesh.material.clone();mesh.material.vertexColors=true;
  }
  falloff(dock.children[0],y=>.34+.66*Math.pow((y+.96)/1.13,.6));
  falloff(shell.children[0],(y,z,i)=>i%23>=16?.17+.5*Math.max(0,z+.2):.8+.2*y);
  falloff(tip.children[0],(y,z,i)=>i%26>=13?.28:.8+.19*y);
  return {bud,parts,dock};
}
