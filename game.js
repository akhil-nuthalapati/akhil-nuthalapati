'use strict';
const $=s=>document.querySelector(s), map=$('#map'), ctx=map.getContext('2d'),panel=$('#panel'),pane=$('#pane');
let c=ctx,t=0,seed=4,clockMode=-1,weather='auto',outfit=0,active='',demo=0,miniStart=0;
const PI=Math.PI, sin=Math.sin,cos=Math.cos,r=Math.round,min=Math.min,max=Math.max,clip=(x,l,h)=>max(l,min(x,h));
const R=()=> (seed=seed*16807%2147483647)/2147483647;
const ink='#253e35',deep='#192e2b',milk='#fff6cd',gold='#ffca40',red='#da4331',wood='#854a31',bark='#5b3829',lime='#9fd348';
const cols=['#ffa4ac','#82be45','#e79635','#eefffa'],lawn=['#a9d95c','#9dce51','#d6b655','#dcecec'],shade=['#65ae55','#599c3c','#b8893a','#a3cccf'],seasonNames=['Spring','Summer','Autumn','Winter'];
const H=['Home','Library','Workshop','Museum','Fishing','Post office','Café','Arcade'];
const spots=H.map((name,i)=>({name,x:[80,238,482,640][i%4],y:i<4?161:348}));
const routines=['Morning coffee','Coding','Noodle break','Studying design','Fishing','Campfire coding','Hammock nap'];
const times=['05–08','08–12','12–14','14–17','17–19','19–23','23–05'];
const player={x:360,y:226,dir:1,walk:false},keys=new Set(),seen=new Set();
let route=[],goal=-1,last=performance.now(),cam=0,view=720,month=0,hr=0,season=1,mode=1,night=false,skyTime='';
function sync(){
 const ist=new Date(Date.now()+19800000);month=ist.getUTCMonth();hr=ist.getUTCHours();
 const a=+$('#season').value;season=a<0?Math.floor((month+1)%12/3+3)%4:a;
 mode=clockMode<0?(hr<5||hr>=23?6:hr<8?0:hr<12?1:hr<14?2:hr<17?3:hr<19?4:5):clockMode;
 night=mode>=5;skyTime=ist.toISOString().slice(11,16)+' IST';
 $('#clock').textContent=clockMode<0?skyTime:routines[mode];
}
$('#season').onchange=()=>{sync();$('#season').blur()};sync();setInterval(sync,30000);
function b(x,y,w,h,k){c.fillStyle=k;c.fillRect(r(x),r(y),r(w),r(h))}
function o(x,y,w,h,k){c.fillStyle=k;c.beginPath();c.ellipse(r(x),r(y),w,h,0,0,2*PI);c.fill()}
function l(x,y,X,Y,k,w=1){c.beginPath();c.strokeStyle=k;c.lineWidth=w;c.moveTo(r(x),r(y));c.lineTo(r(X),r(Y));c.stroke()}
function text(s,x,y,n=11,k=ink,a='center'){c.font='bold '+n+'px Consolas, monospace';c.textAlign=a;c.fillStyle=k;c.fillText(s,r(x),r(y))}
function label(s,x,y,glow=false){const w=s.length*7+14;b(x-w/2-1,y-12,w+2,18,ink);b(x-w/2,y-11,w,15,glow?gold:milk);text(s,x,y,11)}
function frog(x,y,f=1,walk=false,scale=1,sleep=false){
 c.save();c.translate(r(x),r(y));c.scale(scale*f,scale);
 const q=walk?r(2*sin(t*16)):0;
 o(0,-1,12,3,'#26493255');
 for(const side of [-1,1]){b(side*5-4,-4+q*side,8,4,ink);b(side*5-3,-4+q*side,6,3,lime)}
 c.translate(0,walk?-Math.abs(q):r(sin(t*3)*.65));
 const coat=outfit==1?'#236a84':outfit==2?'#674c99':'#db372b';
 o(-1,-9,11,7,bark);o(-1,-10,10,7,coat);b(-3,-12,1,5,milk);b(2,-12,1,5,milk);
 for(const v of [-7,7]){o(v,-25,6,6,ink);o(v,-25,5,5,lime)}
 o(0,-19,15,8,ink);o(0,-19,14,7,lime);o(1,-16,10,4,'#e6f396');
 b(-4,-15,10,1,ink);b(5,-16,2,1,ink);b(-13,-25,26,2,gold);
 for(const v of [-7,6]){b(v-5,-26,12,8,gold);b(v-4,-25,10,6,'#1c2d37');l(v-3,-22,v,-25,'#95aca8');b(v-2,-18,4,1,'#ed8a4e')}
 if(outfit==1){b(-10,-31,21,4,'#da9e35');b(-16,-29,32,2,gold)}
 if(outfit==2||outfit==3){b(-10,-32,20,4,gold);for(const v of [-10,-1,8])b(v,-36,3,6,gold);b(-1,-31,3,2,red)}
 if(sleep)text('z',14,-30+sin(t*2)*2,10,milk);
 c.restore()
}
c=$('#face').getContext('2d');frog(22,34,1,false,1.07);c=ctx;
function tree(x,y,s=1){
 c.save();c.translate(r(x),r(y));c.scale(s,s);
 o(0,-2,16,4,'#24583950');b(-4,-19,8,19,bark);b(-3,-19,4,16,'#aa693e');
 const green=season==2?'#bd5526':season==3?'#438981':'#3d8849';
 for(const [a,h] of [[0,17],[-8,21],[8,23],[0,32]]){
  o(a,-h,12,11,'#225941');o(a,-h-2,11,10,green);o(a-1,-h-5,10,7,cols[season]);
  b(a-6,-h-10,6,2,season===3?'white':'#fff18899')
 }
 c.restore()
}
function water(x,y,w,h){b(x,y,w,h,'#4bb9bf');b(x+3,y+2,w-6,h-4,'#318bb1');for(let i=0;i<w*h/180;i++)b(x+3+R()*(w-16)+sin(t*2+i)*2,y+R()*h,3+R()*9,1,i%3?'#65cbd4':'#9be1da')}
function boat(x,y){b(x-12,y,25,3,bark);b(x-10,y+3,21,3,wood);b(x-1,y-20,2,20,bark);for(let j=0;j<12;j++){b(x+1,y-18+j,j*.85,1,milk);b(x-j*.7-2,y-16+j,j*.7,1,'#f87d43')}}
function flower(x,y,k){b(x,y-3,1,4,'#43773b');b(x-2,y-5,5,3,k);b(x-1,y-6,3,5,k);b(x,y-4,1,1,gold)}
function hill(y,v,k){for(let x=0;x<720;x+=2)b(x,y+sin(v+x/33)*7+cos(x/14)*3,2,55,k)}
function cloud(x,y){for(let [a,j,w,h] of [[0,0,52,4],[5,-5,39,5],[10,-10,25,6],[14,-13,12,3]])b(x+a,y+j,w,h,night?'#677ba2':'#fff9e9')}
function sky(){
 b(0,0,720,100,night?'#253c62':mode==4?'#f69d71':'#77cef0');
 for(let j=0;j<58;j++){let x=R()*720,y=R()*54;if(night)b(x,y,1+Number(sin(j+t*3)>.8),1,milk)}
 o(406,29,18,18,night?milk:'#fff2a3');if(night)o(412,24,15,15,'#253c62');
 for(let j=0;j<8;j++)cloud((j*109+t*4)%860-70,19+j%3*12);
 hill(56,0,night?'#465d7b':'#7bafac');hill(67,2,night?'#3a6569':'#548e79');
 for(let j=0;j<92;j++){let x=j*8,y=66+R()*14;o(x,y,11,10,'#367754');o(x,y-3,9,8,season==3?'#cde1e7':'#71a749')}
}
function balloon(x,y){
 l(x-10,y,x-5,y+15,bark);l(x+10,y,x+5,y+15,bark);o(x,y-7,15,15,bark);o(x,y-7,14,14,red);o(x,y-7,9,14,milk);o(x,y-7,4,14,'#f49233');
 b(x-5,y+10,10,6,wood);b(x-4,y+10,7,2,gold);label(S.repos.at(-1).name.slice(0,18),x+65,y+1)
}
function field(){
 b(0,80,720,334,lawn[season]);for(let j=0;j<1900;j++){const x=R()*720,y=80+R()*330;b(x,y,1+R()*5,1,j%3?'#fff6ab60':'#38682e40')}
 for(let j=0;j<330;j++){const x=R()*718,y=82+R()*310;flower(x,y,[milk,'#fa7153','#ffdd4d','#b78bff'][j%4])}
 for(const y of [178,220,365]){b(0,y-8,720,17,'#bf9b53');b(0,y-7,720,15,'#f7d687')}
 for(const x of [80,238,482,640,158,561]){let mid=x==158||x==561;b(x-9,mid?169:157,18,mid?197:80,'#f3ce7e');if(!mid)b(x-9,220,18,148,'#f3ce7e')}
 for(let j=0;j<138;j++)b(R()*720,[178,220,365][j%3]+R()*10-5,2+R()*3,2,'#dca45b');
 b(328,80,64,332,'#bd9450');b(329,80,62,332,'#eacc84');water(333,80,54,332);
 for(const y of [220,365]){
  for(let j=0;j<10;j++){b(320+8*j,y-12,8,25,bark);b(321+8*j,y-11,7,22,j%2?'#d88a44':'#eda356')}
  for(const a of [-1,1]){b(318,y+12*a,84,3,bark);for(let x=318;x<=400;x+=20){b(x,y+12*a-4,5,8,wood);b(x,y+12*a-4,5,3,milk)}}
 }
 boat(356+sin(t)*7,118+(t*12)%78);
 for(let j=0;j<3;j++){const x=351+12*sin(t*1.5+j*.5),y=255+j*13+6*sin(t);o(x,y,5,3,j?gold:milk);o(x+3,y-4,3,3,j?gold:milk);b(x+5,y-4,3,1,red);b(x+3,y-5,1,1,ink)}
 for(let j=0;j<11;j++)for(let x of [9,710])tree(x,105+j*28,.7+R()*.35);
 for(let y of [105,147,274,314,345])for(let x of [29,298,415,693])tree(x,y,.65+R()*.35);
 for(let j=0;j<10;j++)tree(40+j*70,392,.46+R()*.18)
}
function windowBox(x,y){
 b(x-9,y-11,18,23,wood);b(x-7,y-9,14,18,night?'#ffce62':'#82becc');b(x-7,y-9,14,3,night?'#ffec80':'#4687a0');b(x-1,y-10,2,20,bark);b(x-8,y-1,16,2,bark);b(x-10,y+9,20,3,wood)
}
function house(x,y,i){
 const roof=['#dc583b','#568f83','#c67330','#7661a4','#3a8aa3','#c44539','#dd7b5b','#426896'][i],wall=['#ffdfa0','#ffeec2','#eebb83','#f1dab2','#eed094','#fae6b7','#ffe6be','#bee5d5'][i];
 o(x,y,52,6,'#2e583f4d');
 if(i===4){o(x,y-16,62,36,'#508f51');o(x,y-17,59,33,'#388dac');for(let j=0;j<18;j++)b(x-39+j*4,y-9+sin(t+j)*6,6,1,'#94ece2');for(let k=0;k<7;k++)b(x-14,y-27+k*6,28,5,wood)}
 const Y=i==4?y-20:y;
 c.save();c.translate(x,Y);if(i===4)c.scale(.72,.72);
 b(-43,-52,86,52,bark);b(-41,-51,82,48,wall);b(-40,-48,80,7,'#c09155');b(-35,-50,4,48,wood);b(32,-50,4,48,wood);
 for(let a of [-24,24])windowBox(a,-22);
 b(-11,-33,22,33,bark);b(-8,-30,16,29,wood);b(-5,-26,10,9,gold);b(4,-12,3,3,gold);
 b(-15,-3,30,5,'#a47149');b(-17,1,34,3,'#ffe2ac');
 b(21,-84,11,32,bark);b(23,-82,7,29,'#b56a45');b(19,-86,16,5,'#663825');
 for(let j=0;j<3;j++){const q=(j/3+t*.4)%1;o(26+5*sin(6*q),-87-17*q,2+q*3,2+q*2,'#faf7e988')}
 for(let j=0;j<6;j++){
  const w=24+5*j;b(-w-2,-79+6*j,w*2+4,10,bark);b(-w,-78+6*j,w*2,6,roof);b(-w,-78+6*j,w*2,1,'#fff4af78');
  for(let a=4+j%2*5;a<2*w;a+=11)b(a-w,-76+j*6,1,4,'#5e392b55')
 }
 if(season==3)for(let j=0;j<5;j++)b(-25-5*j,-80+6*j,50+10*j,4,'#fffdf1');
 if(i===2){o(0,-63,14,14,ink);text('</>',0,-59,13,milk)}
 if(i===3){b(-7,-78,14,12,gold);b(-3,-66,6,8,gold);b(-8,-59,16,3,gold);for(let a of [-12,7])b(a,-76,5,7,gold)}
 if(i===1){b(-13,-73,26,15,bark);b(-11,-72,22,12,milk);b(0,-73,1,14,wood)}
 if(i===5){b(-15,-75,30,17,milk);l(-15,-75,0,-64,red,2);l(0,-64,14,-75,red,2)}
 if(i===6||i===7){for(let j=0;j<11;j++){b(-44+j*8,-45,8,12,j%2?milk:i==6?red:'#358587');o(-40+j*8,-33,4,3,j%2?milk:i==6?red:'#358587')}text(i===6?'CAFÉ':'1UP',0,-61,15,milk)}
 if(i==0||i==4){o(0,-63,9,9,bark);o(0,-63,7,7,gold);b(-1,-70,2,14,wood)}
 for(let j of [-41,42]){b(j-6,-8,12,8,wood);for(let a of [-3,0,3])flower(j+a,-7,a?red:milk)}
 c.restore()
}
function fire(x,y){
 o(x,y,13,4,wood);for(let j=0;j<6;j++){let a=(t*2+j*.16)%1;b(x-6+j*2,y-8-9*a,4,9+6*a,j%2?'#f44520':'#ff9732');b(x+j-4,y-6,3,5,gold);b(x+sin(j+t)*7,y-15-a*15,1,2,gold)}
}
function tractor(x,y){
 b(x-15,y-13,29,10,red);b(x-10,y-22,13,11,ink);b(x-8,y-20,9,7,'#a3ddea');b(x-12,y-24,17,3,red);b(x+9,y-19,2,9,bark);
 for(let j of [-9,10]){o(x+j,y-3,j<0?7:5,j<0?7:5,ink);o(x+j,y-3,3,3,gold);b(x+j+2*sin(t*9),y-4,1,2,wood)}
}
function farm(x,y){
 b(x-35,y-11,70,25,'#975c31');
 for(let a=0;a<4;a++){b(x-35,y-10+6*a,70,3,'#d18943');for(let i=0;i<min(S.commits-a*18,18);i++)b(x-34+i*4,y-11+a*6,2,4,gold)}
 tractor(x-28+(t*10)%56,y+6)
}
function squirrel(x,y){o(x-8,y-9,6,9,'#a94723');o(x-10,y-10,4,6,'#e68132');o(x,y-5,5,6,'#b95424');b(x-2,y-17,3,5,wood);o(x+2,y-10,5,5,'#e68132');b(x+4,y-12,2,2,ink);o(x+7,y-4,3,3,gold)}
function snail(x,y){o(x,y-2,9,3,'#ffcb77');o(x-2,y-6,6,6,'#954a27');o(x-2,y-6,4,4,'#fb965b');o(x-2,y-6,2,2,wood);for(let a of [5,10]){b(x+a,y-11,1,9,ink);b(x+a-1,y-13,3,3,ink)}b(x-8,y-14,11,5,milk)}
function site(x,y){
 b(x-23,y-28,3,31,wood);b(x-24,y-28,46,3,wood);const h=r(t*.6%1*4);for(let i=0;i<=h;i++)b(x-14,y-5-i*5,28,4,i%2?wood:'#ecb054');b(x+5,y-28,1,9,ink);b(x+1,y-20,10,5,gold)
}
function train(){
 b(0,398,720,8,wood);for(let x=0;x<720;x+=8)b(x,397,5,11,bark);b(0,399,720,2,'#9d9882');
 let x=(t*41)%1150-50;
 for(let j=0;j<6;j++){let u=x-j*65; b(u-34,393,68,4,ink);
 if(j){b(u-30,378,60,17,ink);b(u-28,380,56,12,j%2?milk:gold);text(['','JAVA','PYTHON','JS','SHELL','GIT'][j],u,389,10)}
 else{b(u-26,370,22,23,red);b(u-24,372,16,11,milk);b(u-4,380,30,14,ink);b(u+17,370,6,14,ink);for(let p=0;p<3;p++)o(u+18-p*9,366-p*3+sin(t*6),3+p,3+p,'#fffeebbb')}
 for(let a of [-19,19]){o(u+a,396,5,5,ink);o(u+a,396,2,2,gold)}
 }}
let hover=-1,parade=[],near=-1;
const dist=(x,y,a,z)=>Math.hypot(x-a,y-z);
function world(){
 c=ctx;seed=199;
 const w=map.clientWidth<650?Math.round(412*1.24):720;
 if(map.width!==w)map.width=w;
 view=w;cam=r(clip(player.x-view/2,0,720-view));
 c.save();c.translate(-cam,0);
 sky();field();
 const bx=40+(t*13)%554;
 balloon(bx,29+3*sin(t));
 const sx=18+(t*18)%295,ax=422+(t*25)%258;
 farm(158,131);site(563,137);squirrel(ax,205-Math.abs(sin(t*6))*4);snail(sx,205);fire(285,217);
 parade=[['air',bx+25,30,63,22],['field',158,130,38,21],['site',562,129,33,24],['star',ax,196,17,12],['snail',sx,199,15,11],['day',285,207,15,18],['route',360,280,25,65],['train',360,395,360,14]];
 for(let i=0;i<8;i++)house(spots[i].x,spots[i].y,i);
 train();
 if(night){
  b(0,0,720,412,mode===5?'#26215c29':'#1119474a');
  for(const {x,y} of spots){
   if(y>300&&x<100)continue;
   for(const a of [-24,24]){
    for(let i of [-7,1])for(let j of [-9,1])b(x+a+i,y-22+j,6,8,'#ffdc71');
    let g=c.createRadialGradient(x+a,y-22,2,x+a,y-22,30);g.addColorStop(0,'#ffc15860');g.addColorStop(1,'#ffa93500');b(x+a-31,y-53,62,62,g)
   }
  }
  for(let a of [318,399])for(let h of [208,352]){b(a,h-9,3,10,bark);b(a-1,h-12,5,6,gold)}
 }
 if(mode==4)b(0,0,720,412,'#fa65251c');
 if(night)for(let j=0;j<65;j++){b(R()*720,70+R()*310,1+max(0,sin(t*3+j)),2,'#fff481')}
 if(weather==='rain'||(weather==='auto'&&mode===2))for(let j=0;j<105;j++){const x=(R()*720-t*32%720+720)%720,y=(R()*412+t*176)%412;l(x,y,x-2,y+5,'#ccffffaa')}
 if(season===3||season===0||season===2)for(let j=0;j<67;j++)b(R()*720+6*sin(t+j),(R()*410+t*16)%410,2,2,season===3?'white':season===0?'#ffcadb':'#ef9838');
 if(route.length){for(let i=2;i<route.length;i+=4)o(route[i].x,route[i].y,2,2,milk);let q=route.at(-1);o(q.x,q.y,5,3,gold)}
 spots.forEach(({name,x,y},i)=>label((seen.has(i)?'• ':'')+name,x,y+16,goal===i||hover===i||i===near));
 frog(player.x,player.y,player.dir,player.walk,1.08);
 if(near>=0)text('▼',player.x,player.y-39+sin(t*6)*2,12,milk);
 c.restore()
}
function valid(x,y){
 if(x<20||x>700||y<94||y>377)return false;
 if(x>327&&x<393&&Math.abs(y-220)>11&&Math.abs(y-365)>11)return false;
 for(const s of spots)if(Math.abs(x-s.x)<50&&y>s.y-76&&y<s.y+6)return false;
 return !(y<149&&((x>123&&x<192)||(x>530&&x<591)))
}
function walkTo(x,y,index=-1){
 const grid=5,pack=(u,v)=>u+v*1000, start=pack(r(player.x/grid)*grid,r(player.y/grid)*grid);
 const prev=new Map([[start,0]]),queue=[start];
 let end=start,closest=Infinity;
 for(let i=0;i<queue.length;i++){
  const z=queue[i],u=z%1000,v=Math.floor(z/1000),f=dist(x,y,u,v);
  if(f<closest){closest=f;end=z}if(f<=3)break;
  for(const a of [z-5,z+5,z-5000,z+5000])if(!prev.has(a)&&valid(a%1000,Math.floor(a/1000))){queue.push(a);prev.set(a,z)}
 }
 route=[];for(let p=end;p&&p!==start;p=prev.get(p))route.unshift({x:p%1000,y:Math.floor(p/1000)});
 goal=index;
 if(index>=0&&!route.length)visit(index)
}
function target(e){
 const p=map.getBoundingClientRect(),x=(e.clientX-p.left)*view/p.width+cam,y=(e.clientY-p.top)*412/p.height;
 const id=spots.findIndex(s=>Math.abs(s.x-x)<55&&y>=s.y-87&&y<=s.y+22);
 return {x,y,id,obj:parade.find(a=>Math.abs(x-a[1])<a[3]&&Math.abs(y-a[2])<a[4])}
}
map.onpointermove=e=>{const a=target(e);hover=a.id;map.style.cursor=hover>=0||a.obj?'pointer':'crosshair'};
map.onpointerleave=()=>hover=-1;
map.onclick=e=>{
 const {id,x,y,obj}=target(e);
 if(id>=0)walkTo(spots[id].x,spots[id].y+30,id);
 else if(obj)openPage(obj[0]);else walkTo(x,y)
};
function move(dt){
 const p=player;let dx=Number(keys.has('d'))-Number(keys.has('a')),dy=Number(keys.has('s'))-Number(keys.has('w'));
 const len=Math.hypot(dx,dy);
 p.walk=false;
 if(len){
  route=[];goal=-1;
  const u=p.x+dx*dt*130/len,v=p.y+dy*dt*130/len;
  if(valid(u,p.y))p.x=u;if(valid(p.x,v))p.y=v;
  p.walk=true;if(dx)p.dir=Math.sign(dx)
 }else if(route.length){
  let rem=dt*206;
  while(route.length&&rem>0){
   let q=route[0],dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy);
   if(dx)p.dir=Math.sign(dx);
   if(rem>=d){Object.assign(p,q);rem-=d;route.shift()}else{p.x+=dx*rem/d;p.y+=dy*rem/d;rem=0}
  }p.walk=true;
  if(!route.length&&goal>=0)visit(goal)
 }
 near=spots.findIndex(s=>dist(p.x,p.y,s.x,s.y+17)<43);
 const msg=goal>=0?'Walking to '+H[goal]+'…':near>=0?'E · Visit '+H[near]:'Quest · Visit all 8 places';
 $('#hint').textContent=seen.size===8&&near<0?'Quest complete · Crown unlocked':msg
}
const xp=S.total%50,level=1+Math.floor(S.total/50);
$('#level').textContent='LV '+level;$('.track i').style.width=xp*2+'%';$('#xp').textContent=xp+' / 50 XP';
const root='https://github.com/akhil-nuthalapati';
const esc=x=>String(x).replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k]));
const btn=(id,s,cls='')=>'<button class="'+cls+'" data-go="'+id+'">'+esc(s)+'</button>';
const link=(repo,title)=>'<a href="'+root+(repo?'/'+repo:'')+'" target="_blank" rel="noopener">'+esc(title)+' ↗</a>';
const image=(key,alt)=>'<img alt="'+alt+'" src="'+ART[key]+'">';
const box=x=>'<div class="box">'+x+'</div>';
const head=s=>'<h3>'+s+'</h3>';
const para=s=>'<p>'+s+'</p>';
const stage='<canvas class="game" width="480" height="152" aria-label="Animated village scene"></canvas>';
const info=['Developer profile','Skills and design notes','Project collection','Milestones and celebrations','Cast a fishing line','Public links','Read project notes','Two mini-games'];
const work=[['MeritMap','MeritMap','Compare scholarship rules, check documents and plan deadlines across 39 tracks.'],['Low-Level-Design/tree/main/projects/DocumentEditor','Document editor','Follow text, image placeholders and layout elements through a Java renderer.'],['driver-safety','Driver safety','Classify driver behavior with a PyTorch convolutional network.'],['terminal_ui','Terminal UI','Customize a startup banner for Bash or Zsh.']];
const awards=[
 ['Bronze medal',S.total,100,'contributions'],['Village fireworks',S.total,500,'contributions'],['Golden shades & crown',S.total,1000,'contributions'],['Golden chicken',S.streak,30,'consecutive days'],['Shooting stars',S.stars,100,'repository stars'],['Golden fish',S.problems,500,'numbered problem folders']
];
const article=[
 ['Why a score of 60 matters','MeritMap checks academic thresholds separately from deadlines. A score of 59.99 falls short of a 60% cutoff. Raising it to 60 passes that check alone. The deadline can still be in the past. Keeping those results separate helps a student understand exactly what changed.','MeritMap/blob/main/src/matcher.js'],
 ['What belongs in a document?','A tab and an image both know how to render themselves. The document asks each element for a string in order. The editor can cache that result until its next edit, then send it to a storage interface. A file writer and a simulated database use the same interface.','Low-Level-Design/tree/main/projects/DocumentEditor'],
 ['Why the village has two renderers','A browser can draw a Three.js scene, respond to clicks and orbit a camera. A profile README can display a GIF. The build samples the same scene at fixed times and encodes those frames, keeping both views tied to the same contribution data.','']
];
const readout='<div id="score" class="mono" aria-live="polite"></div>';
let timer;
function toast(msg){clearTimeout(timer);$('#toast').hidden=false;$('#toast').textContent=msg;timer=setTimeout(()=>$('#toast').hidden=true,2800)}
function visit(i){
 seen.add(i);$('#seen').textContent=seen.size+'/8';
 if(seen.size===8&&!player.crown){outfit=3;player.crown=true;toast('Explorer crown unlocked!')}
 openPage(String(i))
}
let ride=0;
function openPage(key){
 if(key==='enter'){if(near>=0)visit(near);else openPage('guide');return}
 if(key.startsWith('walk')){panel.close();const i=+key.slice(4);walkTo(spots[i].x,spots[i].y+30,i);return}
 if(key.startsWith('time')){clockMode=+key.slice(4);sync();key='day'}
 if(key.startsWith('suit')){outfit=+key.slice(4);key='card'}
 if(key.startsWith('rain')){weather=key.slice(4);key='day'}
 if(key==='restartRide'){ride=0;miniStart=t;return}
 if(key==='print'){window.print();return}
 if(key==='again'){beginGame(active);return}
 if(key==='play'){act();return}
 if(key==='next'){ride=(ride+Math.floor((t-miniStart)/4)+1)%S.repos.length;miniStart=t;return}
 route=[];keys.clear();goal=-1;active=key;miniStart=t;demo=0;
 let title=H[+key],body='';
 if(key==='guide'){
  title='Village map';body=para('Pick a destination and the frog walks there. Visit all eight to earn a session crown.')+'<div class="shelf">'+H.map((h,i)=>btn('walk'+i,(seen.has(i)?'✓ ':'')+h)+'<small>'+info[i]+'</small>').join('')+'</div>'+para('Tap the balloon, snail, squirrel, farm, campfire, river or train for more. You can also use the Previews menu.')
 }else if(key==='0'){
  title='Akhil Nuthalapati';body=head('Developer profile')+para('I build tools for students and developers using Java, Python and JavaScript. I’m learning low-level design through small projects, starting with a document editor.')+head('Selected work')+work.map(w=>para(link(w[0],w[1])+' · '+w[2])).join('')+para('Public portfolio · '+link('','GitHub'))+btn('print','Print / Save as PDF')+btn('card','Player card')
 }else if(key==='1'){
  title='Library · Tools & skills';body=image('train','Tool train')+box(head('Java · Object-oriented design')+para('Document elements, persistence, polymorphism and interfaces. '+link('Low-Level-Design','Explore examples')))+box(head('Python · Machine learning')+para('Image classification, PyTorch and validation. '+link('driver-safety','Open project')))+box(head('Web · Developer tools')+para('JavaScript, Supabase, Shell and Git. '+link('MeritMap','View MeritMap')))+btn('6','Read development notes')
 }else if(key==='2'){
  title='Workshop';body=image('bees','Bees')+work.map(w=>box(link(w[0],w[1])+para(w[2]))).join('')+btn('site','Building plots')+btn('snail','Commit delivery')+btn('air','Latest project')
 }else if(key==='3'){
  title='Trophy house';body=para('These milestones use the current public snapshot. Select any celebration to play it.')+awards.map(([name,val,max,unit],i)=>box(head(name)+para(val+' / '+max+' '+unit)+btn('award'+i,val>=max?'Earned · Replay':'Locked · Preview'))).join('')+para('Fishing progress counts distinct numbered folders in the LeetCode repository, not a verified LeetCode account total.')
 }else if(key.startsWith('award')){
  demo=+key.slice(5);const [name,val,limit,unit]=awards[demo];title=name;body=head(val>=limit?'Earned celebration':'Preview only · Locked')+stage+para(val+' / '+limit+' '+unit)+btn('3','All trophies')+btn('award'+(demo+1)%6,'Next celebration')
 }else if(key==='4'){
  title='Fishing pond';body=stage+readout+btn('play','Cast / Reel in','cta')+btn('again','Restart')+para('Cast, wait for a bite and reel in while the float flashes. Catch three fish before time runs out.')+para(link('LeetCode','Browse '+S.files+' solution files'))+image('fishing','Fishing log and duck family')
 }else if(key==='5'){
  title='Village post office';body=image('mail','Mailbox')+para('Find my code or follow my learning log.')+box(para(link('','GitHub profile'))+para(link('LeetCode','LeetCode solutions'))+para(link('Low-Level-Design','Low-level design')))+btn('snail','Latest delivery')
 }else if(key==='6'){
  title='Café · Field notes';body=stage+article.map(([h,s,u],i)=>'<details '+(i?'':'open')+'><summary>'+h+'</summary>'+para(s)+(u?link(u,'Read the code'):btn('city','Explore the scene'))+'</details>').join('')
 }else if(key==='7'){
  title='Arcade';body=box(head('Orchard dash')+para('Move the basket to catch apples. Avoid rocks and reach ten points.')+btn('dash','Play orchard dash','cta'))+box(head('Firefly memory')+para('Watch the lights, then repeat their pattern for five rounds.')+btn('memory','Play memory','cta'))+btn('4','Go fishing')
 }else if(key==='dash'||key==='memory'){
  title=key==='dash'?'Orchard dash':'Firefly memory';body=stage+readout+para(key==='dash'?'Move with the arrow keys or slide across the orchard. Apples score one point. Rocks cost a life.':'Repeat the flashes by tapping the matching lanterns or pressing 1–4.')+btn('again','Restart')+btn('7','Arcade')
 }else if(key==='card'){
  title='Akhil · Player card';body=stage+box(head('Level '+level+' · '+xp+' / 50 XP')+para('1 public-calendar contribution = 1 XP. Each 50 XP adds a level, starting at level 1. The calendar rolls forward daily.')+para('Quest · Learn low-level design in Java. Companion · Hen.'))+head('Wardrobe')+btn('suit0','Red hoodie')+(level>=5?btn('suit1','Field hat · Lv 5'):'')+(level>=10?btn('suit2','Royal coat · Lv 10'):'')+(seen.size>=8?btn('suit3','Explorer crown'):'')+para('Visit all eight locations to unlock the explorer crown for this session. '+seen.size+' / 8 visited.')+btn('3','Trophies')+btn('day','Daily routine')
 }else if(key==='day'){
  title='A day in Dev Village';body=stage+head(routines[mode]+' · '+times[mode]+' IST')+para('Choose a scene or follow the clock in India. The campfire lights up during evening coding.')+btn('time-1','Live · '+skyTime,clockMode<0?'on':'')+routines.map((s,i)=>btn('time'+i,s,clockMode===i?'on':'')).join('')+para('Village weather')+['auto','clear','rain'].map(s=>btn('rain'+s,s,weather===s?'on':'')).join('')
 }else if(key==='show'){
  title='Preview gallery';body=head('Explore the village')+[['day','Daily routine'],['field','Tractor'],['site','Construction'],['star','Squirrel'],['air','Balloon'],['snail','Snail mail'],['route','River journey'],['card','Wardrobe'],['3','Celebrations'],['city','Three.js town'],['7','Mini-games']].map(a=>btn(...a)).join('')+head('README animations')+Object.keys(ART).map(k=>btn('gif'+k,k)).join('')+para('Select the season in the top bar. The clock menu lets you switch among all seven scenes.')+para('Activity snapshot · '+S.through)
 }else if(key.startsWith('gif')){
  const id=key.slice(3);title='Animation · '+id;body=image(id,id)+btn('show','Back to previews')
 }else if(key==='city'){
  title='Contribution town';body='<iframe title="Interactive contribution town"></iframe><details><summary>GIF version</summary>'+image('village','Village')+'</details>'
 }else if(key==='route'){
  ride=0;title='River journey';body=stage+readout+btn('next','Next stop')+btn('site','All projects')+para('A trip through my public repositories by creation date. The boat advances every four seconds.')
 }else if(key==='train'){title='Technology express';body=image('train','Train')+btn('1','Visit library')}
 else if(key==='field'){
  title='The weekly harvest';body=stage+head(S.commits+' commits since '+S.weekStart)+para('My public default-branch commits this week, starting Monday in UTC. The tractor ploughs up to eight rows, one per ten commits.')+image('garden','Garden')
 }else if(key==='site'){
  title='Construction yard';body=stage+para('One cottage for each public, non-fork, unarchived project. The newest plot replays construction. New projects appear at the next refresh.')+'<div class="shelf">'+S.repos.slice().reverse().map(a=>link(a.name,a.name)).join('')+'</div>'
 }else if(key==='star'){
  title='Star collector';body=stage+head(S.stars+' stars across public projects')+para('Each star gives the squirrel a golden acorn. The meadow shows up to 20 at a time.')+S.repos.filter(a=>a.stars).map(a=>link(a.name,a.name+' · '+a.stars+' ★')).join('')
 }else if(key==='snail'){
  title='Snail mail';body=stage+box(head(esc(S.last[1]))+para(esc(S.last[2]))+link(S.last[1],'View repository'))+para('Latest public default-branch delivery · '+esc(S.last[0].slice(0,10)))
 }else if(key==='air'){
  const a=S.repos.at(-1);title='Balloon dispatch';body=stage+para('Newest public project · '+a.created)+link(a.name,a.name)
 }else return;
 $('#heading').textContent=title;panel.classList.toggle('wide',key==='city');pane.innerHTML=body;
 if(!panel.open)panel.showModal();panel.scrollTop=0;
 if(key==='city')pane.querySelector('iframe').srcdoc=town;
 if(['memory','dash','4'].includes(key))beginGame(key);
}
let game={};
function beginGame(k){
 const cv=pane.querySelector('canvas');
 game={points:0,lives:3,x:240,objects:[],spawn:0,fin:'',cast:0,catchAt:0,seq:[Math.floor(Math.random()*4)],pos:0,start:t+.7,flash:-1,until:0,deadline:t+32};
 cv.onpointerdown=e=>{const a=480*(e.clientX-cv.getBoundingClientRect().left)/cv.clientWidth;
 if(k==='dash')game.x=clip(a,18,462);else act(clip(Math.floor(a/120),0,3))};
 cv.onpointermove=e=>{if(k==='dash')game.x=clip(480*(e.clientX-cv.getBoundingClientRect().left)/cv.clientWidth,18,462)}
}
function act(n){
 const g=game;if(g.fin)return;
 if(active==='4'){
  if(!g.cast){g.cast=1;g.catchAt=t+1+Math.random()*2;return}
  if(t>=g.catchAt&&t<g.catchAt+1.25){g.points++;if(g.points>=3)g.fin='Three fish caught!'}
  g.cast=0
 }else if(active==='memory'&&t>=g.start+g.seq.length*.8&&n!=null){
  g.flash=n;g.until=t+.27;
  if(g.seq[g.pos]!==n){g.fin='A different lantern lit up. Try again!';return}
  if(++g.pos===g.seq.length){if(g.pos===5)g.fin='All five patterns complete!';else{g.seq.push(Math.floor(Math.random()*4));g.start=t+1;g.pos=0}}
 }
}
function playGame(dt){
 const g=game,s=$('#score');
 if(active==='dash'){
  if(!g.fin){
   g.x=clip(g.x+dt*280*(Number(keys.has('d'))-Number(keys.has('a'))),18,462);
   if(t>=g.spawn){g.objects.push({x:22+Math.random()*436,y:-3,v:40+Math.random()*35,bad:Math.random()<.23});g.spawn=t+.62}
   for(const a of g.objects){
    a.y+=dt*a.v;
    if(a.y>=123&&a.y<136&&Math.abs(a.x-g.x)<23){a.y=180;if(a.bad)g.lives--;else g.points++}
   }
   g.objects=g.objects.filter(a=>a.y<152);
   if(g.lives<=0||t>g.deadline)g.fin='Time for another harvest!';
   if(g.points>=10)g.fin='Harvest complete!'
  }
  for(const a of g.objects){o(a.x,a.y,7,7,a.bad?'#4a5262':red);b(a.x-3,a.y-4,3,2,milk);if(!a.bad)b(a.x,a.y-10,5,3,ink)}
  b(g.x-19,126,38,13,wood);b(g.x-22,124,44,4,gold);
  s.textContent=(g.fin||'Apples '+g.points+'/10 · Lives '+g.lives+' · '+Math.ceil(g.deadline-t)+' s')
 }else if(active==='memory'){
  b(0,0,480,152,'#233e4a');
  const p=(t-g.start)/.8,watch=p<g.seq.length;
  for(let i=0;i<4;i++){
   const x=i*120+60,lit=(p>=0&&watch&&p%1<.7&&g.seq[Math.floor(p)]===i)||(t<g.until&&g.flash===i);
   b(x-1,0,2,48,wood);o(x,73,39,39,lit?'#fff7a0':'#36575b');o(x,73,28,31,lit?gold:'#6b9b84');b(x-17,39,34,7,ink);b(x-17,101,34,7,ink);text(i+1,x,80,22,lit?ink:milk)
  }
  s.textContent=g.fin||('Round '+g.seq.length+'/5 · '+(watch?'Watch the sequence':'Your turn · '+g.pos+' / '+g.seq.length))
 }else{
  water(147,83,335,70);b(0,100,155,12,bark);frog(102,100,1,false,1.85);
  l(108,79,237,25,bark,3);
  if(!g.fin&&t>g.deadline)g.fin='Time up · '+g.points+' caught';
  if(t>g.catchAt+1.25)g.cast=0;
  const hit=g.cast&&t>=g.catchAt,y=g.cast?112+sin(t*6)*4:45;
  l(237,25,302,y,ink);o(302,y,hit?10:5,6,hit?gold:red);if(hit)label('REEL!',302,85);
  for(let j=0;j<g.points;j++)fish(24+j*32,130,1);
  s.textContent=g.fin||((!g.cast?'Cast your line':hit?'Bite! Reel now':'Wait for a bite')+' · '+g.points+'/3 · '+Math.ceil(g.deadline-t)+' s')
 }
}
function fish(x,y,f){o(x,y,13,7,f?gold:'#f78146');b(x-17,y-6,6,12,f?gold:red);b(x+6,y-3,3,3,ink)}
function routine(id,u){
 if(id===4)water(209,91,285,70);
 tree(58,128,2.48);tree(418,128,2.1);
 if(id===6){
  const a=sin(u*2)*6;for(let j=0;j<300;j++){const h=sin(j/300*PI);b(85+j,65+47*h+a*h,3,15*h+2,j%6?'#dd703c':milk)}
  frog(226,112+a,1,false,1.75,true);text('z Z',262,60+sin(u)*5,19,milk)
 }else{
  b(126,113,120,10,bark);b(134,121,6,20,wood);b(226,121,6,20,wood);
  frog(169,114,1,false,2.5);
  if(id===0||id===2){
   o(208,98,18,11,id===2?red:wood);b(192,90,32,7,milk);
   if(id===2){b(193,91,30,4,gold);l(204,92,236,63,bark,2);l(213,92,239,68,bark,2)}
   for(let i=0;i<4;i++){let p=(t+i)%4;b(204+sin(p*4)*4,87-p*9,4,6,'#fffce2')}
  }else if(id===4){
   l(180,85,293,31,wood,3);l(293,31,331,115+sin(t*5)*6,ink);o(331,115+sin(t*5)*6,5,4,red);fish(262+52*sin(t),135,0)
  }else if(id===3){
   b(200,74,76,37,wood);b(203,76,70,32,milk);b(236,76,2,32,wood);
   for(let j=0;j<5;j++)b(206,80+5*j,24,2,ink);text('UML',254,95,11);b(237+sin(t*3)*24,78,3,29,'#e2c381')
  }else{
   b(220,51,84,56,ink);b(225,57,74,43,'#1d5382');for(let i=0;i<7;i++)b(231+i%3*4,63+5*i,i===6?(t*20)%51:42-i*3,2,[gold,milk,'#6affd7'][i%3]);
   b(182,104,49,7,ink);b(185+sin(t*19)*3,98,10,7,lime);if(id===5){c.save();c.translate(353,128);c.scale(2,2);fire(0,0);c.restore()}
  }
 }
}
function celebrate(j,u){
 const p=(u%3)/3;
 frog(240,134-8*Math.abs(sin(u*5)),1,false,2);
 if(j===0){o(240,118,12,12,'#cf753f');text('1',240,123,13,milk)}
 if(j===1)for(let k=0;k<5;k++){
  const phase=(u*.83+k/5)%1;for(let i=0;i<25;i++)b(48+k*91+46*phase*cos(i),45+phase*38*sin(i)+phase*phase*27,4,4,[gold,milk,'#ff7754','#acf988'][i%4])
 }
 if(j===2){const y=134-8*Math.abs(sin(u*5));b(219,y-69,42,9,gold);for(let k=0;k<3;k++)b(219+17*k,y-78,8,10,gold);for(let a of [-14,12]){b(230+a,y-51,20,12,'#f6a820');b(232+a,y-49,13,3,milk)}}
 if(j===3){const x=70+340*p,y=100-30*Math.abs(sin(p*PI*4));for(let z of [-6,6]){b(x+z,y+10,3,8,wood);b(x+z,y+18,7,2,wood)}o(x,y,17,12,gold);o(x-4,y,10,6,'#e3961c');o(x+13,y-12,9,10,gold);b(x+18,y-15,3,3,ink);b(x+10,y-24,10,5,red);b(x+22,y-11,6,3,red)}
 if(j===4)for(let k=0;k<7;k++){let z=(p+k/7)%1;l(z*600-30,z*120+(k%3)*12,z*600,z*120+(k%3)*12+10,milk,2)}
 if(j===5){water(0,124,480,29);fish(130+200*p,108-72*sin(p*PI),1)}
}
function mini(dt){
 const cv=$('.game');if(!cv)return;c=cv.getContext('2d');seed=16;let u=t-miniStart;
 const dark=(active==='day'&&night)||active==='6'||active==='award1'||active==='award4';
 b(0,0,480,152,dark?'#254264':mode==4?'#ffa16d':'#8ed9ed');
 cloud(18+15*sin(t),28);cloud(348+10*sin(t),35);o(310,32,16,16,milk);
 if(dark)for(let j=0;j<47;j++)b(R()*480,R()*70,2,2,milk);
 hill(80,2,dark?'#42726a':'#6fa276');hill(101,1,dark?'#3b6555':lawn[season]);
 b(0,113,480,40,dark?'#2c554b':shade[season]);
 if(['memory','dash','4'].includes(active))playGame(dt);
 else if(active==='6'||active==='day')routine(active==='6'?0:mode,u);
 else if(active==='card'){frog(96,125,1,false,3.15);label('LV '+level+'   AKHIL',280,46);b(186,70,203,16,ink);b(189,73,197*xp/50,10,gold);text(xp+' / 50 XP',285,104,15,milk);snail(186+u*12%212,129)}
 else if(active.startsWith('award'))celebrate(demo,u);
 else if(active==='route'){
  water(0,73,480,80);const id=(ride+Math.floor(u/4))%S.repos.length,a=S.repos[id];boat(25+(u%4)*106,111+sin(t*4)*3);label(a.name,240,41);
  const out=$('#score');if(out.dataset.id!==String(id)){out.dataset.id=id;out.innerHTML=esc(a.created)+' · '+link(a.name,a.name)}
 }else if(active==='field'){
  const rows=min(8,Math.ceil(S.commits/10)),row=Math.floor(u/3)%max(rows,1),a=(u%3)*142;
  for(let j=0;j<8;j++){b(22,65+j*10,435,9,'#cab16b');if(j<rows&&j<=row)b(22,65+j*10,j===row?a:435,9,wood)}
  tractor(25+(rows?a:0),72+row*10)
 }else if(active==='site'){
  const offset=(Math.floor(u/6)%Math.ceil(S.repos.length/16))*16;const count=min(16,S.repos.length-offset);for(let i=0;i<count;i++){let x=37+i%8*58,y=77+Math.floor(i/8)*65;
   if(i+offset===S.repos.length-1&&u%6<3)site(x,y);else{c.save();c.translate(x,y);c.scale(.48,.48);house(0,0,i%4);c.restore()}}
 }else if(active==='star'){
  const x=75+355*((u%5)/5);
  tree(54,122,2.3);for(let j=0;j<min(20,S.stars);j++){if(x<120+j*16){o(120+j*16,107,6,8,gold);b(114+j*16,99,12,4,wood)}}
  c.save();c.translate(x,127-3*Math.abs(sin(t*7)));c.scale(2,2);squirrel(0,0);c.restore()
 }else if(active==='snail'){
  c.save();c.translate(50+u*38%385,120);c.scale(3,3);snail(0,0);c.restore();label(S.last[1]||'Delivery',235,46)
 }else if(active==='air'){
  balloon(153+sin(u)*77,54+sin(t*3)*7)
 }
 c=ctx
}
function frame(now){
 let dt=min(.07,(now-last)/1000);if(dt<.023){requestAnimationFrame(frame);return}
 last=now;t+=dt;
 if(!panel.open){move(dt);world()}else mini(dt);
 requestAnimationFrame(frame)
}
$('#close').onclick=()=>panel.close();
panel.addEventListener('close',()=>{active='';keys.clear();pane.replaceChildren();map.focus({preventScroll:true})});
document.addEventListener('click',e=>{const q=e.target.closest('[data-go]');if(q)openPage(q.dataset.go)});
function kkey(e){const k=e.key.toLowerCase();return ({arrowleft:'a',arrowright:'d',arrowup:'w',arrowdown:'s'})[k]||k}
onkeydown=e=>{
 const k=kkey(e);
 if(e.target.tagName==='SELECT')return;
 if(['a','d','s','w'].includes(k)){keys.add(k);e.preventDefault()}
 if(e.repeat)return;
 if(panel.open){if(active==='memory'&&'1234'.includes(k))act(+k-1);if(active==='4'&&k===' '){e.preventDefault();act()}}
 else if(k==='e')openPage('enter');else if(k==='m')openPage('guide')
};
onkeyup=e=>keys.delete(kkey(e));onblur=()=>keys.clear();
document.querySelectorAll('[data-key]').forEach(q=>{
 q.onpointerdown=e=>{q.setPointerCapture(e.pointerId);keys.add(q.dataset.key)};
 q.onpointerup=q.onpointercancel=q.onlostpointercapture=()=>keys.delete(q.dataset.key)
});
world();requestAnimationFrame(frame)
