import * as T from 'three';
import days from './days.json';

const host = document.querySelector('#village');
const canvas = host.querySelector('canvas');
const status = host.querySelector('output');
const pause = host.querySelector('[data-pause]');
const TAU = Math.PI * 2;
const scene = new T.Scene();
const camera = new T.OrthographicCamera(-1,1,1,-1,.1,120);
const gl = new T.WebGLRenderer({canvas, antialias:true, preserveDrawingBuffer:true});
gl.setClearColor(0x80d4e1);
gl.setPixelRatio(Math.min(devicePixelRatio,2));
const sun = new T.DirectionalLight(0xffedd2,2.05);
sun.position.set(-5,10,6);
scene.add(sun,new T.HemisphereLight(0xfffaff,0xc0d7e3,1.75));
let seed = 864;
const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const pick = arr => arr[Math.floor(rand()*arr.length)];
const cube = new T.BoxGeometry();
const paint = new T.MeshLambertMaterial();
const flat = new T.MeshBasicMaterial();
const parts = new Map();
const lots = [], windmills = [], boats = [], sparkles = [];
function group(x,y,z){
  const g = new T.Group();
  g.position.set(x,y,z);
  scene.add(g);
  return g;
}
// Batch blocks by parent. Moving parts keep their own transforms.
function block(x,y,z,w,h,d,color,parent=scene,unlit=false,angle=0){
  if(!parts.has(parent)) parts.set(parent,[[],[]]);
  const obj = new T.Object3D();
  obj.position.set(x,y,z);
  obj.scale.set(w,h,d);
  obj.rotation.z = angle;
  obj.updateMatrix();
  parts.get(parent)[+unlit].push([obj.matrix,new T.Color(color)]);
}
function assemble(){
  for(const [parent,sets] of parts) sets.forEach((set,i)=>{
    if(!set.length)return;
    const mesh = new T.InstancedMesh(cube,i ? flat : paint,set.length);
    set.forEach(([m,c],n)=>{mesh.setMatrixAt(n,m);mesh.setColorAt(n,c)});
    parent.add(mesh);
  });
  parts.clear();
}
const cream=0xffefd0, wood=0x895032, bark=0x704533, leaf=0x63a54a;
function tree(x,z,s){
  block(x,.28*s,z,.17*s,.56*s,.17*s,bark);
  const green=pick([0x509751,0x398954,0x75ac3f,0x97bd40]);
  for(let k=0;k<3;k++){
    const w=s*(.8-k*.17);
    block(x,s*(.67+k*.26),z,w,s*.38,w,green);
  }
  block(x,.02,z,.61*s,.04,.6*s,0x619846);
}
function paddock(x,z,w,d){
  block(x,-.62,z,w-.2,.68,d-.2,0xa6774a);
  block(x,-.31,z,w,.26,d,0xe8b772);
  block(x,-.10,z,w,.2,d,0x99c954);
}
function mill(x,z){
  block(x,1,z,1.38,2,1.3,cream);
  block(x,2.14,z,1.6,.36,1.57,0xd46a3d);
  block(x,2.46,z,1.08,.34,1.05,0xb6472f);
  block(x,.41,z+.66,.43,.82,.09,wood);
  const rotor = group(x,1.96,z+.88);
  windmills.push(rotor);
  for(const dir of [-1,1]){
    block(dir*.83,0,0,1.7,.10,.12,wood,rotor);
    block(0,dir*.83,0,.10,1.7,.12,wood,rotor);
    block(dir*1.12,dir*.2,0,1.02,.33,.09,cream,rotor);
    block(-dir*.2,dir*1.12,0,.33,1.02,.09,cream,rotor);
  }
  block(0,0,.09,.32,.32,.18,0xffb839,rotor);
}
function cottage(x,z,day,index){
  const h=.47+.27*Math.log2(day.count+1)+.022*day.count**.62;
  const roof=pick([0xd44930,0xea7038,0x257e83,0xb64534,0xea5941,0x398b78]);
  const wall=pick([cream,0xffda83,0xf6bc8b,0xfff1d9]);
  const g = group(x,0,z);
  g.userData={...day,h,index};
  lots.push(g);
  block(0,.035,0,1.06,.07,.99,0x799e46,g);
  block(0,h/2,0,.83,h,.81,wall,g);
  block(0,.25,.416,.23,.5,.04,wood,g);
  for(let y=.36;y<h-.08;y+=.51){
    for(const a of [-.28,.28]){
      block(a,y,.419,.138,.196,.036,0x34626c,g);
      block(a,y-.1,.44,.19,.05,.08,0xffefd2,g);
      block(.42,y,a*.75,.035,.205,.14,0x3a6475,g);
      block(-.42,y,a*.75,.035,.205,.14,0x3a6475,g);
    }
  }
  for(let i=0;i<4;i++)block(0,h+.06+i*.12,0,1.04-i*.24,.138,1.03,roof,g);
  block(.22,h+.42,-.22,.14,.46,.15,wood,g);
  if(day.count>=20)block(0,h-.06,0,.88,.09,.88,wood,g);
}
// Split the chronological rows across two banks of a canal.
const rows=Math.ceil(days.length/11);
const depth=Math.max(6,rows)*1.46+3.8;
const front=depth/2;
paddock(-4.96,0,8.06,depth);
paddock(5.72,0,9.58,depth);
days.forEach((day,i)=>{
  const col=i%11, row=Math.floor(i/11);
  const x=col<5 ? -7.48+col*1.38 : 1.86+(col-5)*1.38;
  cottage(x,(row-(rows-1)/2)*1.46,day,i);
});
for(const z of [-2.92,1.46,4.38]){
  for(const x of [-4.96,5.72])block(x,.012,z,x<0?8:9.53,.025,.34,0xf1cc87);
  for(let k=-5;k<=5;k++)block(k*.197,.11,z,.18,.16,.74,0xad6c39);
  for(const x of [-.86,.86])for(const side of [-1,1])block(x,.2,z+side*.36,.1,.46,.1,bark);
}
for(let i=0;i<42;i++){
  const x=rand()*19-8.8;
  const z=(rand()>.5?1:-1)*(front-.36-rand()*.7);
  if(Math.abs(x)>1.35 && (z>0 || x>-5.9) && (z<0 || x<5.4))tree(x,z,.4+rand()*.64);
}
for(let i=0;i<10;i++)tree(9.86,i-4.5,.48+rand()*.72);
mill(-7.36,-front+1.15);
for(let i=0;i<9;i++)block(5.8+i*.45,.125,front-.8,.34,.25,1.1,i%2?0xf9bc34:0xffda57);
for(let i=0;i<155;i++){
  let x=rand()*18.8-8.6,z=(front-.22-rand()*.98)*pick([1,-1]);
  if(Math.abs(x)>1.2)block(x,.1,z,.09,.16,.09,pick([0xffeda0,0xfffcf4,0xef7447,leaf]));
}
for(let i=0;i<320;i++){
  const x=rand()*40-20,z=rand()*33-16.5;
  if(Math.abs(z)<front+.5 && x>-9.3 && x<11)continue;
  block(x,-.34,z,.12+rand()*.76,.01,.062,pick([0x92dfdf,0x68c8da,0x9fe3e9]),scene,true);
}
for(let i=0;i<26;i++){
  const g=group(rand()*30-15,-.32,(front+.6+rand()*4)*pick([-1,1]));
  block(0,0,0,.31,.018,.064,0xfffddd,g,true);
  block(0,0,0,.065,.02,.27,0xfffddd,g,true);
  sparkles.push(g);
}
for(let i=0;i<2;i++){
  const g=group(0,0,0);
  block(0,0,0,1.25,.25,.55,0xb24f32,g);
  block(0,.15,0,1.48,.09,.62,cream,g);
  block(0,.83,0,.065,1.45,.065,bark,g);
  for(let k=0;k<8;k++){
    const w=.61-.07*k;
    block(-w/2-.04,.39+k*.14,0,w,.148,.065,cream,g);
    block(w*.38+.04,.38+k*.114,0,w*.75,.12,.065,i?0xf49c29:0xff6944,g);
  }
  boats.push(g);
}
assemble();
const ring=new T.Mesh(new T.RingGeometry(.65,.73,32),new T.MeshBasicMaterial({color:0xfffb88,side:T.DoubleSide}));
ring.rotation.x=-Math.PI/2;ring.visible=false;scene.add(ring);
let yaw=-.36, tilt=.61, zoom=1, time=0, held=null, running=!matchMedia('(prefers-reduced-motion: reduce)').matches;
const ray=new T.Raycaster();
function pose(t){
  const theta=yaw+(running ? .15*Math.sin(t) : 0);
  camera.position.set(52*Math.sin(theta)*Math.cos(tilt)+.6,52*Math.sin(tilt)+.45,52*Math.cos(theta)*Math.cos(tilt));
  camera.lookAt(.6,.45,0);
  camera.updateMatrixWorld();
  windmills.forEach(m=>m.rotation.z=-2*t+.25);
  boats.forEach((boat,i)=>{
    const p=t+i*Math.PI;
    boat.position.set(.7+13.55*Math.cos(p),-.17+.057*Math.sin(t*6+i),(front*1.52+1.05)*Math.sin(p));
    boat.rotation.y=p+Math.PI/2;
  });
  sparkles.forEach((g,i)=>g.scale.setScalar(.55+.5*Math.sin(i*3+t*4)));
  gl.render(scene,camera);
}
function resize(){
  const w=canvas.clientWidth,h=canvas.clientHeight;
  if (!w || !h) return; gl.setSize(w,h,false);
  const growth=Math.max(0,front-6.28);
  const half=Math.max((12.7+growth*.75)*h/w,7.3+growth*.85)/zoom;
  Object.assign(camera,{top:half,bottom:-half,left:-half*w/h,right:half*w/h});
  camera.updateProjectionMatrix();
  pose(time);
}
function inspect(e){
  const rect=canvas.getBoundingClientRect();
  ray.setFromCamera({x:(e.clientX-rect.left)*2/rect.width-1,y:1-(e.clientY-rect.top)*2/rect.height},camera);
  const hit=ray.intersectObjects(lots,true)[0];
  if(!hit)return;
  const g=hit.object.parent,day=g.userData;
  ring.position.set(g.position.x,.09,g.position.z);
  ring.visible=true;
  status.textContent=new Date(day.date+'T12:00:00').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})+' · '+day.count+' contribution'+(day.count===1?'':'s');
  pose(time);
}
canvas.onpointerdown=e=>{held=[e.clientX,e.clientY,yaw,tilt];canvas.setPointerCapture(e.pointerId)};
canvas.onpointermove=e=>{
  if(!held)return;
  yaw=held[2]+(e.clientX-held[0])*.009;
  tilt=T.MathUtils.clamp(held[3]+(e.clientY-held[1])*.007,.23,1.4);
  pose(time);
};
canvas.onpointerup=e=>{if(held && Math.hypot(e.clientX-held[0],e.clientY-held[1])<6)inspect(e);held=null};
canvas.onpointercancel=()=>held=null;
host.querySelector('[data-in]').onclick=()=>{zoom=Math.min(2.3,zoom*1.15);resize()};
host.querySelector('[data-out]').onclick=()=>{zoom=Math.max(.72,zoom/1.15);resize()};
host.querySelector('[data-reset]').onclick=()=>{zoom=1;yaw=-.36;tilt=.61;ring.visible=false;status.textContent='Select a cottage to see its day';resize()};
function toggle(){pause.textContent=running?'Pause':'Play'}
pause.onclick=()=>{yaw+=(running?1:-1)*.15*Math.sin(time);running=!running;toggle()};
toggle();
new ResizeObserver(resize).observe(canvas);
let last=performance.now(),visible=true;
new IntersectionObserver(([entry])=>visible=entry.isIntersecting).observe(host);
function animate(now){
  if(visible && running && !held && now-last>32){
    time+=Math.min(80,now-last)*TAU/16000;last=now;pose(time);
  }
  requestAnimationFrame(animate);
}
resize();
requestAnimationFrame(animate);
export function renderFrame(fraction){running=false;time=fraction*TAU;pose(time)}


