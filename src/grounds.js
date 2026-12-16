import {district} from './district.js'
import {waterside} from './waterside.js'
export let animateLake
import {stones} from './inscribed.js'
import {college} from './colleges.js'
import {buildPaths} from './paths.js'
import {height,drape,bridge,pondEdge,waterLine} from './land.js'
import {gardens} from "./gardens.js"
import {pond} from './water.js'
import * as T from 'three'
import {scene,isolated,V,C,rand,pick,pi,tau,cos,sin,Batch,texture,surface,growGroup,time,winter} from './world.js'
import {place,roof} from './architecture.js'
import {studio} from './catalog.js'
import {map,blocks,streets,north} from './plan.js'
import {block,letters,landmarks,solids} from './landmarks.js'
import {preparePlanting,blossom,springBeds,raceme,tree,frameBranch,grove,bush,foliage,finishTrees} from './trees.js'
const ground=new Batch(),decor=new Batch(),hedge=new Batch(),far=new Batch()
const lamps=[]
const lawn=0x8c984a,paving=0xbaab95
function road(x,z,w,d,y=-.08,c=paving){const n=Math.ceil(d/2)
 for(let i=0;i<n;i++)ground.box(x,y-.09,z+d*((i+.5)/n-.5),w,.18,d/n,c)}
function border(x,z,len,side=false){
 const w=side?.86:len,d=side?len:.86
 hedge.box(x,.43,z,w,.81,d,0x47531c,0,1.1)
 decor.box(x,.025,z,w+.17,.14,d+.17,0xaa9b85)
 for(let i=0;i<len*9;i++){
  let a=rand(-len*.5,len*.5),b=rand(-.45,.45),h=rand(.72,.94)
  foliage(x+(side?b:a),h,z+(side?a:b),rand(.24,.47),pick([0x758027,0x455420,0x58652a]),rand(.42,1.12))
 }
}
function lamppost(x,z){
 lamps.push([x,z])
 const p=(y,Y,r,c=0x252d2b,s=r)=>decor.pole(new V(x,y,z),new V(x,Y,z),r,c,s,8)
 p(0,.35,.17);p(.35,3.05,.082,0x353831,.054);p(2.93,3.12,.09,0x242821,.23)
 p(3.1,3.63,.17,0xffe7b7,.23);p(3.63,3.88,.31,0x203136,.055);p(3.86,3.99,.05)
 for(let i=0;i<4;i++)decor.pole(new V(x+.17*cos(i*pi/2),3.1,z+.17*sin(i*pi/2)),new V(x+.235*cos(i*pi/2),3.67,z+.235*sin(i*pi/2)),.021,0x25251c)
}
function bench(x,z){
 for(let i=-2;i<=2;i++)decor.box(x,.53,z+i*.122,2.54,.096,.105,0x924924)
 for(let i=0;i<3;i++)decor.box(x,.71+i*.15,z-.28,2.54,.12,.081,0x883d1c)
 for(let s of [-1,1]){
  decor.box(x+s,.27,z,.12,.53,.42,0x26302e);decor.box(x+s,.79,z-.285,.068,.65,.08,0x272e2c)
 }
}
function academy(u,v,w,d,floors,rotation,role,title){
 const [x,z]=map(u,v),color=({tian:0xd3d4d0,press:0xd6d8da,psych:0xd6d8da,south:0xdadbd9,old:0x797772,food:0xe9e1cd,dorm:pick([0xbd836c,0xc6a985,0xdaa67d]),gym:0xcdd3d4,lib:0xb09878})[role]||0xceaf8e
 if([337,360,557,840,875].includes(u)||u===924&&v===634)return district(u,v,x,z,w,d,floors,rotation)
 if(role==='link'){
  // The narrow bar meets both wall planes exactly, with its western stair core.
  const [nx,nz]=map(854,705),[sx]=map(855,810),start=sx+10,end=nx-9
  const length=end-start,centre=(start+end)*.5,base=height(nx,nz),g=growGroup(centre,z,0,.13)
  g.position.y=base
  const link=new Batch(),H=7*3.33
  block(centre,z,length,d,0,H)
  link.box(0,(H-1.2)/2,0,length+.02,H+1.2,d,0xc6c7c6)
  for(let f of [-1,1]){
   for(let j=1;j<7;j++){
    link.box(0,j*3.33,f*d/2,length,.21,.24,0x868e95)
    for(let i=-6;i<=6;i++){
     link.pane(i*2.96,j*3.33+1.72,f*(d/2+.071),2.44,1.42,.19,0x415864)
     link.box(i*2.96,j*3.33+1.72,f*(d/2+.18),.08,1.44,.05,0xe5e6e2)
    }
   }
  }
  link.box(0,H+.29,0,length,.66,d+.4,0x495056)
  for(let f of [-1,1])link.box(0,H+.69,f*d/2,length,.45,.23,0xe4e4df)
  link.box(1,H*.5+1,-d*.53,8.6,H+2,3.3,0xd1d1ce)
  link.box(1,H+2,-d*.53,8.68,.34,3.4,0x4a5057)
  for(let j=1;j<=6;j++)link.pane(1,j*3.33+1.55,-d*.53-1.67,4.46,.58,.12,0x465563)
  link.mesh(surface('facade'),g)
  return
 }
 const special=['tian','press','psych'].includes(role)
 const b=new Batch(),h=floors*3.33
 b.box(0,h/2,0,w,h,d,color,0,.27)
 b.box(0,-.96,0,w+.24,1.94,d+.24,0x817c73)
 b.box(0,.56,0,w+.5,1.15,d+.5,0x877b6f)
 b.box(0,h+.27,0,w+.95,.6,d+.92,0x434847)
 b.box(0,h+.74,0,w-.53,.5,d-.49,0x616668)
 b.box(0,h+1.55,0,5,2,4,0xaba596)
 for(let s of [-1,1])for(let j=0;j<floors;j++){
  b.box(0,j*3.33+.36,s*d/2,w+.18,.18,.5,0x9d816a)
  for(let i=1.6;i<w-1;i+=3){
   if(special&&s>0)continue
   b.pane(i-w/2,j*3.33+1.94,s*d/2,1.88,1.96,.15,pick([0x37434b,0x505a5e,0x344249,0x565656]))
   b.box(i-w/2,j*3.33+1.94,s*(d/2+.09),.089,1.96,.09,0xc0b195)
  }
 }
 for(let s of [-1,1]){
  for(let i=1.8;i<d-1.4;i+=3.5)for(let j=0;j<floors;j++)b.pane(s*w/2,j*3.33+1.91,i-d/2,.13,1.91,1.57,0x47606a)
  if(role==='dorm')for(let j=1;j<floors;j++){
   b.box(0,j*3.33,s*(d/2+.41),w,.22,1.21,0xd2cabc)
   b.box(0,j*3.33+.72,s*(d/2+.92),w,.78,.12,0xb29376)
   for(let i=-w/2;i<=w/2;i+=6)b.box(i,j*3.33+1.65,s*(d/2+.58),.13,3.32,1.08,0xdfd4bf)
  }
 }

 if(!special&&!['south','gym','food','lib','wing','garage','power'].includes(role)){
  const hall=role==='auditorium',wide=w>20||hall,front=d/2
  const span=wide?4.8:2.9
  b.box(0,1.56,front+.18,span+.42,3.25,.42,0x796653)
  for(let j=0;j<4;j++){
   const dx=span*(j-1.5)/4
   b.pane(dx,1.51,front+.43,span/4-.08,2.79,.115,0x2c3d44)
   b.box(dx,2.48,front+.501,span/4,.075,.06,0xad9277)
   b.box(dx+span/10,1.18,front+.536,.045,.62,.057,0xe0cda7)
  }
  if(hall){
   for(let i=-10;i<10;i++){
    const p=(j,y)=>new V(5.3*Math.sin(j*.151),y,front+2.68*Math.cos(j*.151)+.25)
    b.face(p(i,3.23),p(i+1,3.23),p(i+1,3.6),p(i,3.6),0x998372)
    b.face(p(i,3.59),p(i+1,3.59),new V(0,3.59,front),new V(0,3.59,front),0xddd4bb)
    b.pole(p(i,3.63),p(i+1,3.63),.074,0xd5cabc)
   }
   for(const s of [-1,1])b.pole(new V(3.8*s,0,front+1.66),new V(3.8*s,3.33,front+1.66),.2,0xd2c8b9)
   for(let i=-4;i<=4;i++)b.pane(i*1.74,5.21,front+.18,1.62,1.8,.17,0x465864)
   b.box(0,4.23,front+.28,15.84,.15,.44,0xc5b9a1)
  }else b.box(0,3.22,front+.62,span+1.17,.24,1.75,0xc5b9a4)
 }
 if(role==='lib'||role==='food'){
  for(let i=-2;i<=2;i++)b.box(i*2.4,h*.5,d/2+.44,.54,h,1,0xe8dabc)
  b.box(0,4.08,d/2+1.31,13.5,1.37,3.87,role==='lib'?0xc4b5a2:0xb6ada1)
  b.box(0,4.9,d/2+1.33,14,.29,4.16,0xd9cfad)
  b.pane(0,1.9,d/2+.16,8.9,3.8,.31,0x304350)
  for(let f of [-1,1])b.box(f*5.3,1.93,d/2+2.64,.69,3.95,.68,0xd9cfad)
  if(role==='food'){
   const half=w/2+1,eave=h+1,top=eave+2.55
   for(const s of [-1,1]){
    const z=s*(d/2+.86),edge=x=>new V(x,eave,z),ridge=x=>new V(x,top,0)
    b.face(edge(-half),edge(half),ridge(half),ridge(-half),0x984a36)
    for(let x=-half;x<half;x+=.4)b.pole(edge(x),ridge(x),.058,0xbc5e46,.058,5)
    b.box(0,eave-.12,z,w+2,.26,.13,0xe3d9bd)
    const side=s*w/2
    b.face(new V(side,eave,-d/2),new V(side,eave,d/2),ridge(side),ridge(side),color)
   }
  }
  for(let i=-4;i<=4;i++){
   b.pane(i*.92,1.75,d/2+.36,.84,3.17,.12,0x415353)
   b.box(i*.92,2.74,d/2+.43,.92,.062,.06,0xa4a18d)
   b.box(i*.92+.39,1.46,d/2+.48,.035,.53,.12,0xd7c8a0)
  }
  for(let i=0;i<3;i++)b.box(0,.069*(3-i),d/2+3.27+i*.365,13.77,.138*(3-i),.38,0xb9ab9a)
 }
 if(role==='lib'){
  b.box(0,h*.49,d/2+.9,18,h*.98,2,0xb3b2aa)
  b.pane(0,1.83,d/2+1.97,9,3.38,.16,0x2b404b)
  for(let i=-4;i<=4;i++)b.box(i*1.1,1.83,d/2+2.07,.057,3.38,.09,0xe2dbc0)
  b.box(0,2.73,d/2+2.08,9,.07,.08,0xccc9bf)
  for(let j=2;j<floors;j++)for(let i=-3;i<=3;i++)b.pane(i*2.2,1.7+j*3.33,d/2+1.95,1.74,2.23,.18,0x45606b)
  for(let f of [-1,1])b.box(f*10,h/2,d/2,3.1,h+.74,4,0xb29878)
 }
 if(role==='food'||role==='lib'){
  for(let j=0;j<floors;j++)for(let i=1.6;i<w-1;i+=3){
   const a=i-w/2
   if(!j&&Math.abs(a)<6)continue
   b.box(a,j*3.33+2.38,d/2+.12,1.91,.074,.09,0xb3b4ab)
   b.box(a,j*3.33+.94,d/2+.156,2.16,.112,.34,0xcac2ac)
   for(let f of [-1,1])b.box(a+f*.971,j*3.33+1.96,d/2+.104,.085,2.06,.19,0xdbc5a0)
  }
 }
 if(role==='media'||role==='music'){
  for(const s of [-1,1]){
   const a=s*w*.5
   for(let j=0;j<floors;j++){
    for(let k=1.8;k<d-1.4;k+=3.5){
     const z=k-d/2
     b.box(a+s*.15,j*3.33+1.89,z,.17,1.98,.071,0xadae9f)
     b.box(a+s*.15,j*3.33+2.37,z,.16,.08,1.65,0xc2bdad)
     b.box(a+s*.13,j*3.33+.9,z,.42,.11,1.88,0xe1d9c9)
    }
    b.box(a+s*.15,j*3.33+.32,0,.52,.18,d+.5,0xddc8ac)
   }
   for(const f of [-1,1])b.box(a+s*.21,h*.5,f*(d/2-.34),.44,h,.77,0xe8dec6)
  }
  b.box(0,h+.52,0,w+1.35,1.31,d+1.46,0x8d453b)
  for(let s of [-1,1])for(let i=1.6;i<w-1;i+=3){
   for(let j=1;j<floors;j++){
    b.box(i-w/2,j*3.33+1.92,s*(d/2+.165),.078,1.96,.11,0xd8d1bd)
    if(i%6<3)b.box(i-w/2+.85,j*3.33+.81,s*(d/2+.43),1.22,.65,.74,0xa5a49f)
   }
   b.box(i-w/2+1.35,h*.5,s*(d/2+.21),.24,h,.5,0xd9d5c5)
  }
  b.box(0,3.87,d/2+.97,9.5,1.57,2.82,0xb7aa99)
  b.box(0,4.76,d/2+.95,9.8,.22,3.04,0xe7decd)
  for(let f of [-1,1])b.box(4.28*f,1.59,d/2+1.81,.76,3.18,.73,0xcdbda8)
 }
 if(role==='old')roof(b,w+1.5,d+1.5,h+1,2.65,0)
 if(role==='south'||role==='tian'){
  for(let f of [-1,1]){
   b.box(0,h+.77,f*d/2,w+.64,.82,.36,0xe3e1dc)
   b.box(f*w/2,h+.77,0,.36,.82,d,0xe3e1dc)
   for(let j=0;j<floors;j++)b.box(0,j*3.33+.37,f*d/2,w+.44,.22,.68,0x959c9f)
   if(role==='tian'){
    b.box(f*(w/2-3.05),h/2+.94,.6,6.38,h+2.03,d+.6,0xd9dbd8)
    b.box(f*(w/2-3.05),h+2,.6,6.42,.32,d+.61,0x43484d)
    for(let j=0;j<floors;j++)b.box(f*(w*.5-3.05),j*3.33+2,d/2+.95,4.7,.55,.13,0x647680)
   }
  }
  if(role==='south'){
   b.box(4,h*.5+1.12,-d/2,8.45,h+2.24,2.24,0xe2e2db)
   b.box(4,h+2.26,-d/2,8.46,.2,2.3,0x585f62)
   for(let j=0;j<floors;j++){
    for(const x of [-13,-10,-7,9,12])b.box(x,j*3.33+1,d/2+.34,1.82,.61,.76,0x8b9092)
    b.box(4,j*3.33+1.6,-d/2-1.16,5.81,1.11,.21,0x687680)
   }
  }
 }
 if(role==='dorm'&&u>=300&&u<600&&v>285&&v<400)roof(b,w+1,d+1,h+1,2.67,0)
 block(x,z,w,d,rotation,h+2)
 const g=place(b.mesh(surface('facade'),new T.Group()),x,z,rotation,.13)
 if(role==='music')letters(g,'音乐学院',0,3.94,d/2+2.41,4.35,1.12,'#754138',null)
 if(special)college(g,w,d,h,role)
 if(role==='lib')letters(g,'图书馆',0,4.14,d/2+3.27,4.31,1.13,'#353435',null)
}
function track(x,z){
 const t=texture(1024,2048,(g,W,H)=>{
 g.fillStyle='#65773c';g.fillRect(0,0,W,H)
 for(let i=0;i<11;i++){
  g.beginPath();g.roundRect(40+i*13,65+i*13,W-80-i*26,H-130-i*26,472-i*13)
  g.fillStyle=i===0?'#ab5033':'#778d50';if(!i||i===9)g.fill()
  g.strokeStyle='#ffe9d1';g.lineWidth=2;g.stroke()
 }
 g.lineWidth=4;g.strokeRect(225,449,574,1150);g.strokeRect(225,1024,574,1)
 for(let y of [449,1445])g.strokeRect(342,y,340,154)
 g.beginPath();g.arc(512,1024,88,0,tau);g.stroke()
 });t.colorSpace=T.SRGBColorSpace
 let o=new T.Mesh(new T.PlaneGeometry(89,148),new T.MeshLambertMaterial({map:t}));o.rotation.order="YXZ";o.rotation.y=-pi/2+north;o.rotation.x=-pi/2;o.position.set(x,height(x,z)+.05,z);o.receiveShadow=true;scene.add(o)
}
const courtPlane=new T.PlaneGeometry(16,31.5),courtMaterials=new Map()
function court(u,v,num,small=false){
 const group=new T.Group(),b=new Batch()
 group.position.set(map(u,v)[0],height(...map(u,v))+.05,map(u,v)[1]);group.rotation.y=small?0:-pi/2+north;scene.add(group)
 if(!courtMaterials.has(small)){
  const t=texture(512,1024,(g,w,h)=>{
   g.fillStyle=small?'#3f796c':'#669b8d';g.fillRect(0,0,w,h)
   g.lineWidth=3;g.strokeStyle=small?'#e7cc75':'#eee8ce';g.strokeRect(24,66,464,892)
   g.strokeRect(24,512,464,1)
   for(let y of [66,512,958]){
    g.beginPath();g.arc(256,y,58,0,tau);g.stroke()
    if(y===512)continue
    let f=y===66?1:-1
    g.fillStyle=small?'#ac5c42':'#629486';g.fillRect(178,y,156,182*f);g.strokeRect(178,y,156,182*f)
    g.beginPath();g.arc(256,y+f*52,209,0,pi,f===-1);g.stroke()
   }
  });t.colorSpace=T.SRGBColorSpace;t.anisotropy=8
  courtMaterials.set(small,new T.MeshLambertMaterial({map:t}))
 }
 for(let i=0;i<num;i++){
  let x=(i-(num-1)/2)*16.1
  const plane=new T.Mesh(courtPlane,courtMaterials.get(small))
  plane.rotation.x=-pi/2;plane.position.set(x,.01,0);plane.receiveShadow=true;group.add(plane)
  for(let f of [-1,1]){
   b.box(x,1.61,f*15.3,.27,3.31,.37,0x215547)
   b.box(x,3.23,f*14.43,.19,.23,1.92,0x325041)
   b.box(x,3.59,f*13.41,2.03,1.27,.087,0xcededc)
   for(let k=0;k<14;k++){
    const a=j=>new V(x+.267*cos(j*tau/14),3.08,f*13.06+.267*sin(j*tau/14))
    b.pole(a(k),a(k+1),.031,0xcf4216)
    b.pole(a(k),new V(x+.15*cos(k*tau/14),2.71,f*13.06+.15*sin(k*tau/14)),.008,0xeddebc)
   }
  }
 }
 for(let f of [-1,1]){
  for(let i=0;i<=num*4;i++)b.box(i*4-num*8,1.68,16*f,.073,3.4,.073,0x27564c)
  for(let i=0;i<7;i++)b.box(0,i*.55,16*f,32*(num/2),.024,.039,0x285345)
 }
 if(small){
  for(let s of [-1,1]){
   for(let i=-15;i<=15;i+=3)if(s>0||i!==0)b.box(8.06*s,1.82,i,.084,3.75,.106,0x314537)
   for(let i=0;i<21;i++){
    if(s<0&&i<15)for(const k of [-1,1])b.box(8.06*s,.17*i,k*8.62,.023,.021,14.16,0x273f34)
    else b.box(8.06*s,.17*i,0,.023,.021,31.4,0x273f34)
   }
   for(let i=-76;i<=76;i++)if(s>0||Math.abs(i)>7)b.box(8.06*s,1.7,i*.205,.02,3.45,.021,0x324a36)
  }
 }
 if(!small)for(let s of [-1,1])for(let i=-2;i<=2;i++){
  let x=i*15.95
  b.pole(new V(x,0,s*16.03),new V(x,7.6,s*16.03),.092,0xe3e1d9,.066)
  b.box(x,7.6,s*16.03,1.13,.35,.25,0x576063)
  b.box(x,7.6,s*15.89,1.04,.22,.06,0xeae9d3)
 }
 b.mesh(surface('wall'),group);group.scale.z=u===769?.649:small?.88:.86;group.scale.x=small?1:1.12
}
function lake(){
 const pts=new T.CatmullRomCurve3(pondEdge.map(([x,z])=>new V(x,0,z)),true,'centripetal').getSpacedPoints(184)
 pond(pts)
 const outside=p=>new V(p.x*1.46,-.063,(p.z+45)*1.46-45)
 const up=(p,h,f=1)=>new V(p.x*f,h,(p.z+45)*f-45)
 for(let i=0;i<pts.length-1;i++){
  const p=pts[i],q=pts[i+1]
  decor.face(p,q,outside(q),outside(p),0x7b843a)
  for(let j=0;j<4;j++){
   const t=-j*.287
   decor.face(up(p,t),up(q,t),up(q,t-.288),up(p,t-.288),pick([0x766d59,0x8a8371,0x807763,0x948878]))
  }
  decor.face(up(p,.061),up(q,.061),up(q,.061,1.028),up(p,.061,1.028),0xb1a894)
  if(p.x< -12||p.z< -56&&p.x>7){
   if(rand()<.28){
    const s=rand(1.005,1.045)
    decor.blob(p.x*s,rand(-.58,-.42),(p.z+45)*s-45,rand(.65,1.28),rand(.22,.44),rand(.52,.98),pick([0x6d6a60,0x7c7567,0x887f70,0x63645b]),true)
    if(rand()<.45)decor.blob(p.x*1.03+rand(-.45,.45),rand(-.54,-.38),(p.z+45)*1.03-45+rand(-.45,.45),rand(.32,.66),rand(.18,.36),rand(.34,.62),pick([0x757063,0x867d6e,0x68675e]),true)
   }
   if(i%4===0)bush(p.x*1.12,p.z+(p.z+44)*.12,rand(.83,1.79),rand(1.11,2.17))
  }
 }
 const deck=new Batch()
 for(const [x,z,r] of [[19,-42,2.02],[18.6,-52.7,1.85]]){
  deck.pole(new V(x,-1.21,z),new V(x,.109,z),r,0x807668,r,22)
  for(let j=0;j<22;j++){
   const edge=a=>new V(x+cos(a*tau/22)*r,.11,z+sin(a*tau/22)*r)
   deck.face(edge(j+1),edge(j),new V(x,.11,z),new V(x,.11,z),0xb9ad9e)
  }
 }
 for(let i=1;i<bridge.length;i++){
  const [x,z]=bridge[i-1],[u,v]=bridge[i],len=Math.hypot(u-x,v-z),angle=Math.atan2(z-v,u-x)
  const y=.12-.001*i
  deck.box((x+u)/2,y-.17,(z+v)/2,len+.92,.34,2.13,0xafa99c,angle)
  for(let f of [-1,1]){
   if(i===5||i===6||i===4&&f===-1)continue
   let a=f*sin(angle)*.96,c=f*cos(angle)*.96
   const ext=i===4?-1.8:.06
   deck.box((x+u)/2+a,.59,(z+v)/2+c-ext*.5,len+ext,.14,.17,0xccc8bf,angle)
   for(let k=0;k<=4;k++){
    const t=k*.25*(1+ext/len)
    deck.box(x+(u-x)*t+a,.33,z+(v-z)*t+c,.15,.45,.16,0x9d9d94)
   }
  }
  deck.box(x,-.72,z,.58,1.54,1.85,0x69685d,angle)
 }
 deck.box(2,-.049,-52,6.73,.35,5.28,0xbab5a6)
 for(let x of [-.8,4.8])for(let z of [-50,-54])deck.box(x,-.87,z,.54,1.8,.54,0x766f67)
 for(let k=0;k<6;k++)deck.box(2,.135,-54.52-k*.83,3.7,.055,.804,0x9c8971)
 deck.mesh(surface('wall'))
 for(let x of [-11,-8,-5,5,10,13])bush(x,-26.62,1.39,1.89)
}
function quad(){
 // The boundary, hedge, curb and parallel service lane share a single spline.
 const arc=new T.CatmullRomCurve3([[0,2.1],[6,3.35],[17,7.6],[27,8.81],[30.25,11.17],[30.55,25],[30.52,46.8],[28,50.3],[15,50.58],[0,50.58]].map(([x,z])=>new V(x,0,z)))
 const pts=arc.getSpacedPoints(98)
 const turf=new Batch(),trim=new Batch()
 for(const s of [-1,1])for(let i=1;i<pts.length;i++){
  const p=pts[i-1],q=pts[i],v=q.clone().sub(p).normalize()
  const edge=(n,off,y)=>{
   const dir=pts[Math.min(n+1,98)].clone().sub(pts[Math.max(0,n-1)]).normalize()
   return new V(s*(pts[n].x+dir.z*off),y,pts[n].z-dir.x*off)
  }
  const ribbon=(a,b,y,c,k=y)=>turf.face(edge(i-1,a,y),edge(i,a,y),edge(i,b,k),edge(i-1,b,k),c)
  turf.face(new V(0,.026,25),edge(i-1,0,.026),edge(i,0,.026),new V(0,.026,25),lawn)
  ribbon(0,.24,.061,0xa3977f)
  ribbon(.24,1.02,.058,0x655538)
  ribbon(1.02,1.21,.072,0xc6c0ac)
  ribbon(1.21,1.26,.072,0x9e9888,-.001)
  if(i<38)ribbon(1.25,4.67,-.003,0x666560)
  if(p.x<1.4&&p.z<4)continue
  const a=edge(i-1,.61,.43),b=edge(i,.61,.43)
  const gap=p.z>48&&Math.abs(a.x+b.x)<8.78
  if(!gap)
  trim.box((a.x+b.x)/2,.437,(a.z+b.z)/2,a.distanceTo(b)+.083,.798,.76,0x424918,Math.atan2(a.z-b.z,b.x-a.x),1.18)
  for(let j=0;j<10;j++){
   const r=a.clone().lerp(b,rand())
   if(gap){for(let n=0;n<8;n++)rand();continue}
   foliage(r.x+rand(-.37,.37),rand(.69,.91),r.z+rand(-.33,.33),rand(.18,.43),pick([0x768133,0x526323,0x384e1c]),rand(.52,1.2))
  }
 }
 turf.mesh(surface('terrain'),scene,false)
 trim.mesh(surface('hedge'))
 decor.box(0,.09,48.36,3.38,.2,3.31,0xe3d6bd)
 for(let s of [-1,1]){
  for(let k=0;k<12;k++){
   let angle=k*tau/12
   decor.box(27.6*s+1.94*cos(angle),.18,30+1.94*sin(angle),.14,.42,1.07,0x95523b,-angle)
  }
 }
}
function relics(){
 const g=growGroup(12,155,-pi/2,.06),b=new Batch()
 b.box(0,-.13,0,5.4,.46,3.6,0xa19987)
 b.box(0,.46,0,3.72,.82,.88,0x89847f)
 b.box(0,.87,0,3.96,.23,.99,0xb7b1a6)
 b.box(0,2.03,0,3.48,2.22,.54,0xc2bfb7)
 for(let s of [-1,1]){
  b.box(1.63*s,2.03,.274,.016,2.02,.012,0xa78a62)
  b.box(0,2.03+1.01*s,.274,3.26,.016,.012,0xa78a62)
 }
 for(const [msg,y,w,h] of [['全国重点文物保护单位',2.76,3.02,.366],['金陵女子大学旧址',2.21,3.19,.51],['中华人民共和国国务院',1.78,2.39,.272],['二〇〇六年五月二十五日公布',1.51,2.86,.256],['南京市人民政府立',1.24,1.93,.263]])letters(g,msg,0,y,.288,w,h,'#ba9662',null)
 for(let f of [-1,1])for(let z of [-1,0,1.1]){
  b.box(f*2,.68,z,.39,1.21,.39,0xb4a692)
  b.box(f*2,1.31,z,.51,.14,.51,0xd1c3a7)
  b.pole(new V(f*2,1.38,z),new V(f*2,1.62,z),.36,0xd4c8b5,.016,4)
  b.box(f*2,.75,z+.203,.205,.76,.026,0x9a9079)
  if(z<1)b.box(f*2,.76,z+.51,.19,.29,1,0xa29a88)
 }
 b.mesh(surface('granite'),g)
 isolated(stones)
 const q=growGroup(40,-23,0,.1),a=new Batch()
 for(let f of [-1,1])a.box(f*1.91,1.86,0,1.6,3.81,.8,0xe4dfd5)
 a.box(0,3.64,0,5.5,1.64,.81,0xf2eee2)
 a.box(0,4.41,0,5.74,.28,1.07,0xede7dc)
 for(let i=-17;i<=17;i++)for(let f of [-1,1])a.pole(new V(i*.17,4.62,f*.68),new V(i*.17,4.97,0),.098,0x485052)
 letters(q,'紫藤阁',0,3.63,.421,2.58,.84,'#d9d7ca','#303330')
 a.mesh(surface('wall'),q)
 for(let f of [-1,1])for(let i=0;i<22;i++){
  const x=40+f*rand(2.41,3.84),z=rand(-22,-20)
  let u=x+rand(-.67,.68)
  decor.pole(new V(x,0,z),new V(u,6,z+.39),.034,0x74893f)
  for(let k=0;k<13;k++)foliage(u+rand(-.67,.67),rand(2,6.5),z+.37,rand(.35,1.13),0x57702d)
 }
}
// Model planting positions (metres), height, species. Keep the central paths open.
export const flowerSites=[
 ['随园图书馆',-1.5,-255,7.2,4],['随园图书馆',-7,-259.8,7,4],
 ['随园图书馆',14.5,-257.8,7.6,5],['随园图书馆',18.6,-257.5,7,5],
 ['华夏图书馆',32,88,9.4,6],['华夏图书馆',21.5,87,7,4],['华夏图书馆',49,88,7,5],
 ['100 号楼',-17,-1,7.6,4],['100 号楼',17,-1,7.6,6],
 ['100 号楼',-22.2,-2.6,4.7,7],['100 号楼',22.2,-2.6,4.7,7],
 ['红廊',-28,-4,7,6],['红廊',26.5,-4,7,5],
 ['红廊',-41.5,-4.6,5.0,8],['红廊',41.5,-4.6,5.0,8],
 ['200 号楼',-41.5,7,7,5],['200 号楼',-41,1,6.5,6],['200 号楼',-43.5,55,6.3,6],
 ['200 号楼',-58,12.5,6,5],['200 号楼',-57.5,48,6.2,6],
 ['300 号楼',38,7,6.3,4],['300 号楼',39,22,7.3,6],['300 号楼',39,43,6.4,6],
 ['电教楼',73,-116,7.5,4],['电教楼',90.5,-117,6.7,4],
 ['中大楼',-10,-169,6,6],['中大楼',19,-169,6.6,5],
 ['北大楼',44,-116,6.2,6],['北大楼',60.5,-116,6,4],
 ['南大楼',-52.5,-114,6.4,5],['南大楼',-28,-114,6,6],
 ['西山宿舍',93,-303.5,6,6],['西山宿舍',114,-301,6,4],['西山宿舍',126,-304,6.4,5],
 ['西山宿舍',16,-369,6,4],['西山宿舍',-6,-372,6.5,6],
 ['德风园',-23,-44,6,6],['德风园',22,-48,6,4]
]
export function buildGrounds(){
 landmarks();buildPaths()
 const [sx,sz]=map(...studio)
 road(sx-11.5,sz,11,3.38,.036)
 isolated(()=>{for(let args of blocks)academy(...args);track(...map(703,736));court(694,585,4);court(776,317,1,true);court(769,358,1,true)})
 let plant
 isolated(()=>{plant=streets()})
 preparePlanting(solids)
 isolated(gardens)
 isolated(plant)
 isolated(lake);isolated(()=>{animateLake=waterside()});isolated(quad);relics()
 road(0,28,77,65,-.056)
 road(0,121,10.9,138,-.052)
 road(0,177,7.4,82,-.023,0x585961)
 road(0,200,56,15,-.032,0x5e6269)
 road(0,199,.108,25,-.012,0xf6cc6f)
 for(let f of [-1,1]){
  road(f*33.5,26,5.8,67,-.014,0x88877d)
  road(f*8,61,7,15,-.028,0x8d887e)
  isolated(()=>{tree(f*27.6,30,10,2,.9)})
  for(let z of [3,17,25,49])lamppost(f*31.25,z)
  for(let x of [9,19,26])bench(f*x,52.48)
  for(let x of [7,10,13,15,19,21])bush(f*x,-2.6,rand(1.3,2),rand(1.6,2.84))
  for(let z of [6,17,25,45,55])bush(f*38,z,1.83,2.5)
  tree(f*24,-.9,21,0,1.16,2)
  for(let z of [12,40])tree(f*37,z,16,1,.85)
  for(let x of [17,25,31])grove(f*x,-21,rand(13,23),2)
  for(let x of [26,33])grove(f*x,55,rand(12,17),2)
  for(let x of [25,8,15])bush(f*x,x<10?-2:1.7,1.54,1.52)
  for(let z=66;z<=185;z+=9){
   tree(f*6.44,z,rand(14,18),pick([3,1,3,3,3]),1.17)
   if(z%2===0&&!(f>0&&z===156))lamppost(f*5.38,z)
  }
  for(let z=88;z<184;z+=6){
   grove(f*rand(13,18),z,rand(11,18),pick([1,2,2,3]))
   if(z!==154&&!(f>0&&z>=172)&&Math.abs(z-132)>4&&Math.abs(z-88)>3)bush(f*8.1,z,2.2,1.5)
  }
  for(let z=-100;z<100;z+=5)grove(f*rand(84,90),z,rand(11,19),pick([2,2,1,3]))
  for(let z=-175;z< -23;z+=6)grove(f*rand(26,32),z,rand(10,17),pick([2,2,3]))
  for(let i=0;i<55;i++)bush(f*rand(10.6,16),rand(194,195.55),rand(.39,1.04),rand(.46,.91))
  for(let z=197;z<208;z+=3)road(f*2,z,.16,1.57,-.014,0xf6f5db)
 }
 for(let [x,z] of [[6.6,52.5],[-13,53.1],[23,51.6]]){
  tree(x,z,17,x<0?2:0,1,2)
  for(let i=0;i<24;i++){const a=i*tau/24;decor.box(x+cos(a)*1.38,.067,z+sin(a)*1.38,.13,.18,.38,0xa09985,-a)}
  for(let i=0;i<62;i++){let a=rand(0,tau),r=rand(.46,1.28);foliage(x+r*cos(a),.17,z+r*sin(a),rand(.34,.63),0x515f23,rand(.32,.92))}
 }
 frameBranch(new V(6.7,4.66,52.5),new V(10.2,5.96,52),new V(17,7.01,50.7))
 frameBranch(new V(23,3.5,51.6),new V(19.23,6.85,50.05),new V(14.51,7.6,50))
 for(let i=0;i<830;i++){
  let x=rand(5,30.5),y=rand(.2,.97)
  foliage(x,y,51.07,rand(.17,.46),pick([0x5b6c24,0x253911,0x4e641b]),y*y*.57+.095)
 }
 isolated(()=>{
  for(let f of [-1,1]){
   lamppost(5+f*4.51,-173.4)
   for(let j=0;j<7;j++)bush(5+f*(6+j*2.74),-176,1.59,rand(1.17,1.9))
   for(let x of [14,23])tree(5+f*x,-168,16,2,.85)
   for(let z=-169;z< -102;z+=8)grove(f*rand(36,39),z,rand(9,14),pick([1,2,2]))
   for(let z=-198;z> -248&&f>0;z-=8)grove(f*rand(26,32),z,rand(10,17),pick([1,2,3]))
   for(let x of [7,13,18]){
    bush(f*x,-1.8,rand(1.9,2.22),rand(3.14,4.86))
    bush(f*x,-21.92,rand(1.8,2.43),rand(3.3,4.77))
   }
   tree(f*13,-22,10,2,.83)
   for(let j=0;j<33;j++){
    let x=f*rand(4,6.12),z=rand(194.4,196.2)
    foliage(x,rand(.42,.85),z,rand(.31,.88),pick([0xa33523,0x8d1530,0x983d14,0x737919]),1.1)
   }
   for(let k=0;k<7;k++)bush(-101,-166+f*(12+k*2.43),1.4,1.36)
   for(let k=0;k<5;k++)bush(139+f*1.23,-394+k*1.76,1.03,1.31)
   for(let k=0;k<16;k++)grove(-122+k*6,-304+f*2,rand(8,14),pick([1,2,2,3]))
  }
  for(let i=0;i<7;i++)bush(-150.4,22+i*.89,1.16,1.53)
  lamppost(-141,36)
  lamppost(-141,29)
  road(5,-174,49,8,.032)

  
  for(let z=-150;z< -96;z+=13)lamppost(10,z)
  for(let j=0;j<68;j++){
   const x=rand(-15,13),z=-27.62-.019*x*x
   for(let f of [-1,1]){
    let p=new V(x,.15,z)
    decor.pole(p,p.clone().add(new V(f*.24,rand(.34,1.2),-.2)),.092,0x61772e,.003,5)
   }
  }
 })
 road(40,-20,3.3,16,-.017)
 
 for(let f of [-1,1]){
  lamppost(13.1*f,-.72)
  lamppost(15.51*f,-23)
  lamppost(5+f*6,-153)
  lamppost(-103,-166+f*10)
  lamppost(146.8-f*.97,-408+f*5.8)
 }
 drape(ground).mesh(surface('terrain'),scene,false);drape(decor).mesh(surface('wall'));drape(hedge).mesh(surface('hedge'))
 isolated(()=>{
  for(const f of [-1,1]){
   for(let z=-91;z>=-156;z-=9){
    const x=5+f*(9+rand(-1.2,1.2))
    tree(x,z,rand(13,17),pick([1,2,3]),.88)
    grove(5+f*rand(22,25),z,rand(11,18),pick([1,1,2,2,3]))
   }
   for(let z=-320;z< -220;z+=9)grove(29+6*f,z,rand(10,16),pick([1,1,2,2,3]))
   for(let j=0;j<13;j++)grove(-57-j*9,-197+f*1.14,rand(14,21),pick([1,1,2,3]))
   for(let j=0;j<7;j++)grove(f*rand(19,34),-78-j*1.42,rand(8,12),pick([2,2,1]))
  }
  for(let k=0;k<8;k++)grove(-5,-218-k*6,rand(8,13),pick([1,1,2,3]))
 })
 // Fill gaps on the aerial survey after the foreground trees have been generated.
 isolated(()=>{
  for(const s of [-1,1]){
   for(let i=0;i<32;i++){
    let z=rand(-72,-28),x=s*rand(20.5,29)
    if(s>0&&(z>-45&&z< -32||x>26))continue
    grove(x,z,rand(9,17),pick([1,2,2,2,3]))
    bush(x,z,rand(.82,2.33),rand(.91,2.51))
   }
   for(let k=0;k<15;k++){
    const x=s*rand(6.8,21.4),z=rand(-71,-62)
    grove(x,z,rand(8,17),pick([2,2,2,1,3]))
   }
   for(let z=71;z<190;z+=4.8){
    for(let j=0;j<3;j++){
     let x=s*(19+rand(0,6)+j*6),a=z+rand(-1.9,1.9)
     if(Math.abs(a-120)<5||Math.abs(a-92)<4)continue
     grove(x,a,rand(10,20),pick([2,2,2,2,1,3]))
     if(j===0)bush(x,a,rand(.7,1.8),rand(.8,1.79))
    }
   }
   for(const [x,z] of [[39,-4],[40,10],[40,19],[40,48],[54,10],[72,6],[58,-22],[70,-27],[71,-54],[54,-62],[39,-57],[43,-35],[45,104],[42,130]]){
    grove(x*s,z,rand(8,14),pick([1,2,2,3]))
    bush(x*s,z,1.71,rand(1.25,2.38))
   }
   for(let i=0;i<9;i++){
    const x=s>0?63:-68
    bush(x+(i<4?1:-1)*rand(4.74,9),rand(-2.6,.4),rand(.68,1.43),rand(.86,1.44))
   }
  }
  for(const [x,z,t] of [[-19,-37,2],[-19,-49,2],[-9,-63,2],[10,-61,1],[23,-33,2],[21,-48,2],[17,149,2],[16,161,2],[28,151,2],[21,174,3],[55,1,2],[71,1,1]]){
   tree(x,z,rand(10,16),t,.82)
  }
  for(let k=0;k<950;k++){
   const a=rand(0,pondEdge.length),j=Math.floor(a)
   const [x,z]=pondEdge[j], [u,v]=pondEdge[(j+1)%pondEdge.length]
   const f=rand(1.018,1.103),px=(x+(u-x)*(a-j))*f,pz=(z+45+(v-z)*(a-j))*f-45
   if(px>15||Math.abs(px-2)<2&&pz< -54)continue
   foliage(px,rand(.14,.57),pz,rand(.3,1.19),pick([0x466338,0x405832,0x708133,0x9d8b34]),rand(.7,1.13))
  }
  for(let s of [-1,1]){
   tree(sx-10,sz+s*5.5,9,1,.82)
   for(let i=0;i<7;i++)bush(sx-6-i*1.42,sz+s*3.52,rand(.78,1.34),rand(.61,1.28))
   for(let i=0;i<5;i++)bush(40+s*2.63,-26-3*i,rand(1.04,1.33),rand(1.12,1.45))
   for(let i=0;i<10;i++)bush(63+s*4.9,-39+i*1.73,rand(.74,1.27),rand(.77,1.38))
  }
  for(let i=0;i<26;i++){
   const x=rand(-164,-136),z=rand(-161,-135)
   grove(x,z,rand(8,14),pick([1,2,2,2,3]))
  }
  for(let j=0;j<24;j++){
   const x=rand(-55,-36),z=rand(-184,-154)
   if(Math.abs(x+46)<2)continue
   grove(x,z,rand(8,15),pick([2,2,3,1]))
   bush(x,z,rand(.88,1.69),rand(.82,1.71))
  }
  for(let k=0;k<14;k++){
   const x=70+k*3.45,z=-201.6+.076*(x-70)
   bush(x,z,1.58,rand(1.24,1.68))
   if(k%2===0)grove(x,z,rand(8,11),2)
  }
  for(let j=0;j<115;j++){
   const x=rand(82,138),z=rand(-198,-84)
   if(z< -157&&x<120||Math.abs(x-95)<3.5)continue
   grove(x,z,rand(8,17),pick([1,2,2,2,3]))
  }
 })
 isolated(()=>{
  for(const s of [-1,1]){
   for(let k=0;k<11;k++){
    const x=9.7+s*rand(3.15,4.9),z=rand(174,178)
    bush(x,z,rand(.6,1.19),rand(.59,1.33))
   }
   // Smaller understorey clumps soften the margins of the west terraces.
   for(let j=0;j<90;j++){
    const z=rand(-170,-98),x=5+s*rand(7,24)
    bush(x,z,rand(.47,1.13),rand(.44,.94))
   }
   for(let j=0;j<15;j++)grove(6.3+s*rand(28,37),rand(-179,-112),rand(9,18),pick([1,2,2,2,1]))
  }
  for(const [x,z] of [[13,175],[9,171.5],[16,179],[15,185],[-15,-26],[10,-24],[19,-26]]){
   tree(x,z,rand(9,15),2,.76)
  }
  for(const [x,z] of [[-11,-28.5],[-7,-28.4],[8,-29],[14,-30],[16,-51]]){
   for(let j=0;j<8;j++)bush(x+rand(-1.2,1.2),z+rand(-.3,1.4),rand(.52,1),rand(.59,1.38))
  }
 })
 isolated(()=>{
  for(const [,x,z,h,type] of flowerSites)blossom(x,z,h,type)
  springBeds()
  for(const side of [-1,1]){
   for(let i=0;i<80;i++)
    raceme(40+side*rand(2.38,3.8),rand(3.3,5.6),rand(-22.95,-20),rand(.62,1.39))
   for(let i=0;i<42;i++){
    const wx=40+side*rand(1.42,2.78),wy=rand(3.45,4.62),wz=rand(-22.48,-22.14)
    raceme(wx,wy,wz,rand(.78,1.34))
   }
  }
  for(let i=0;i<48;i++){
   const wx=40+rand(-2.85,2.85),wy=rand(4.54,4.72),wz=rand(-22.45,-22.2)
   raceme(wx,wy,wz,Math.abs(wx-40)<1.35?rand(.44,.68):rand(.65,1.08))
  }
  for(let i=0;i<36;i++)
   raceme(40+rand(-.85,.85),rand(3.05,3.48),rand(-25.4,-33.8),rand(.55,.98))
 })
 finishTrees()
 evenings()
}
import {dusk} from './world.js'
export const lampGroup=new T.Group()
function evenings(){
 scene.add(lampGroup)
 const offset=new V()
 const textureMap=texture(128,128,c=>{
  let g=c.createRadialGradient(64,64,0,64,64,64)
  for(const [at,a] of [[0,1],[.056,1],[.107,.64],[.28,.21],[.63,.05],[1,0]])g.addColorStop(at,'rgba(255,218,127,'+a+')')
  c.fillStyle=g;c.fillRect(0,0,128,128)
 })
 const mat=new T.SpriteMaterial({map:textureMap,color:0xffbc62,blending:T.AdditiveBlending,depthWrite:false,transparent:true})
 mat.onBeforeCompile=s=>{s.uniforms.evening=dusk;s.fragmentShader='uniform float evening;\n'+s.fragmentShader.replace('#include <opaque_fragment>','outgoingLight*=evening*2.3;\n#include <opaque_fragment>')}
 for(let [x,z] of lamps){
  const sprite=new T.Sprite(mat),y0=3.38+height(x,z)
  sprite.position.set(x,y0,z);sprite.scale.set(3.4,3.4,1)
  sprite.onBeforeRender=(r,s,c)=>{sprite.position.set(x,y0,z);sprite.position.addScaledVector(offset.subVectors(c.position,sprite.position).normalize(),.28)}
  lampGroup.add(sprite)
 }
 const flag=new T.Mesh(new T.PlaneGeometry(3.34,2.12,24,12),new T.MeshLambertMaterial({color:0xbf291d,side:T.DoubleSide}))
 flag.position.set(-1.71,13.41,48.36)
 flag.material.onBeforeCompile=s=>{
  s.uniforms.clock=time
  s.vertexShader='uniform float clock;\n'+s.vertexShader.replace('#include <beginnormal_vertex>',`
   float u=(1.67-position.x)/3.34;
   float a=clock*2.6-u*7.+position.y*.52,b=clock*4.1-u*11.;
   float wave=.32*sin(a)+.16*sin(b);
   vec3 objectNormal=normalize(vec3((wave-u*(2.24*cos(a)+1.76*cos(b)))/3.34,-u*.1664*cos(a),1.));
  `).replace('#include <begin_vertex>','#include <begin_vertex>\n transformed.z=u*wave;')
 }
 scene.add(flag)
}
