import {onPath,trunk,hitsTree} from './clearance.js'
import {height,drape,inPond} from './land.js'
import * as T from 'three'
import {scene,structureOnly,Batch,V,C,rand,pick,pi,tau,sin,cos,texture,surface,winter,spring,summer,time,growth,wind,clamp,flow,dusk} from './world.js'
import {map,along,north} from './catalog.js'
// Plant only after the building shells and recreation areas have been located.
let exclusion=[]
export function preparePlanting(solids){
 const zones=[ [1329,561,17,8,-pi/2],[694,585,73,28,pi/2+north],
  [703,736,152,86,north],[488,699,37,31,along],[776,317,32,16,pi/2],
  [1008,366,32,19,pi/2],[769,358,16,22.6,0],[1303,580,13,10,0]]
 exclusion=[...solids,...zones.map(([u,v,w,d,a])=>{
  const [x,z]=map(u,v);return {x,z,a,w:w/2,d:d/2}
 })].map(b=>({...b,c:cos(b.a),s:sin(b.a)}))
}
function blocked(x,z,margin){
 if(x>5&&x<14&&z>172&&z<186)return true
 if(x>114&&x<150&&Math.abs(z+192)<5)return true
 if(Math.abs(z-118)<4&&x> -104&&x< -79)return true
 if(Math.abs(z-155)<4.8&&x>4&&x<16)return true
 if(Math.abs(Math.abs(x)-35)<2.83&&z> -79&&z<54)return true
 if(Math.abs(z+12)<3.1&&Math.abs(x)<55)return true
 if(z> -18&&z< -6&&Math.abs(x)<60)return true
 if(x>25&&x<42&&z< -192&&z> -235)return true
 if(x>26&&x<42&&z< -18&&z> -57)return true
 if(x< -134&&x> -153&&z>24&&z<49)return true
 if(x< -79&&x> -109&&z> -192&&z< -20)return true
 if(z>63&&z<190&&Math.abs(x)<4.8+margin)return true
 return exclusion.some(b=>{
  const dx=x-b.x,dz=z-b.z
  const across=Math.abs(dx*b.c-dz*b.s),forward=dx*b.s+dz*b.c
  return across<b.w+margin&&Math.abs(forward)<b.d+margin||across<5+margin&&forward>0&&forward<b.d+7.2+margin
 })
}
const bark=surface('bark'),leafData=[],bushData=[],limbs=[]
// Three extra rows. Cells 16–19 hold magnolias, 20–21 crabapples,
// 22 wisteria, 23 Chinese violet cress, and 24–27 summer lotus blooms & buds.
function paintFlowers(c){
 function petal(x,y,a,w,h,base,edge){
  c.save();c.translate(x,y);c.rotate(a)
  const g=c.createLinearGradient(0,0,0,-h)
  g.addColorStop(0,base);g.addColorStop(.76,edge);g.addColorStop(1,'#fffaf7')
  c.fillStyle=g;c.beginPath();c.moveTo(0,0)
  c.bezierCurveTo(-w,-h*.36,-w*.62,-h,0,-h)
  c.bezierCurveTo(w*.8,-h,w*.66,-h*.24,0,0);c.fill();c.restore()
 }
 function lotusPetal(x,y,a,w,h,base,mid,tip,shade=.16){
  c.save();c.translate(x,y);c.rotate(a)
  c.shadowColor='rgba(155,78,108,.24)';c.shadowBlur=6
  const g=c.createLinearGradient(0,0,0,-h)
  g.addColorStop(0,base);g.addColorStop(.46,mid);g.addColorStop(.86,tip);g.addColorStop(1,tip)
  c.fillStyle=g;c.beginPath();c.moveTo(0,0)
  c.bezierCurveTo(-w*.95,-h*.26,-w*.70,-h*.74,0,-h)
  c.bezierCurveTo(w*.70,-h*.74,w*.95,-h*.26,0,0);c.fill()
  c.shadowBlur=0
  const ao=c.createLinearGradient(0,0,0,-h*.45)
  ao.addColorStop(0,`rgba(148,68,96,${shade})`);ao.addColorStop(1,'rgba(148,68,96,0)')
  c.fillStyle=ao;c.fill()
  c.strokeStyle='rgba(210,115,146,.16)';c.lineWidth=1.4
  for(const s of [-.24,0,.24]){
   c.beginPath();c.moveTo(0,-h*.08);c.quadraticCurveTo(w*s*.9,-h*.48,w*s*.35,-h*.86);c.stroke()
  }
  c.restore()
 }
 function rosette(x,y,r,n,base,edge){
  for(let i=0;i<n;i++)petal(x,y,i*tau/n+x,r*.67,r,base,edge)
  c.fillStyle='#ffd682';c.beginPath();c.arc(x,y,r*.16,0,tau);c.fill()
 }
 for(let k=0;k<8;k++){
  c.save();c.translate(128+256*(k%4),k<4?1152:1408)
  if(k<4){
   const base=k<2?'#b58170':'#932456',edge=k<2?'#fff9e9':'#f3aedc'
   for(let i of [-1,1,0,-2,2,-3,3,0])
    petal(0,77,i*(k%2?.32:.21),i?62:48,193-Math.abs(i)*20-(i===0?38:0),base,edge)
   for(let i of [-1,1])petal(0,91,i*.94,21,47,'#64522f','#a7a566')
  }else if(k<6){
   for(let i=0;i<22;i++){
    const r=Math.sqrt(21-i)*19,x=r*cos(i*2.4),y=r*sin(i*2.4)
    rosette(x,y,29,6,'#b62053',k===4?'#ffc4d0':'#ec658f')
    rosette(x+1,y,19,5,'#cf3956','#ffdae3')
   }
  }else if(k===6){
   for(let i=0;i<53;i++){
    const t=i/53,r=1-t*.76
    petal(28*r*sin(i*2.4),-108+204*t,pi+cos(i*2.4),28*r,42*r,'#623399',i%3?'#b89af9':'#ebd8ff')
   }
  }else for(let i=0;i<13;i++){
   const x=89*sin(i*2.4),y=-87+i*9
   c.strokeStyle='#638542';c.lineWidth=3;c.beginPath();c.moveTo(x*.62,111);c.lineTo(x,y);c.stroke()
   rosette(x,y,22,4,'#66429f',i%2?'#a698ff':'#cebaff')
  }
  c.restore()
 }
 // Row 6 (tiles 24–27): full pink-white lotus, cupped lotus, pointed rose bud, ivory-blush lotus.
 for(let k=0;k<4;k++){
  c.save();c.translate(128+256*k,1664)
  if(k===0||k===3){
   const blush=k===3
   for(const [a,w,h] of [[-1.24,42,118],[1.22,40,122],[-.82,48,146],[.84,46,150],[-.38,50,162],[.40,48,158],[.02,48,166]])
    lotusPetal(0,68,a,w,h,blush?'#eff3e4':'#f9e9ee',blush?'#fdf7f8':'#f9cddd',blush?'#eb9bb6':'#dc6690',.22)
   const cg=c.createRadialGradient(0,18,4,0,18,40)
   cg.addColorStop(0,'#f7d96c');cg.addColorStop(.58,'#e5a82e');cg.addColorStop(1,'rgba(229,168,46,0)')
   c.fillStyle=cg;c.beginPath();c.ellipse(0,18,38,26,0,0,tau);c.fill()
   c.fillStyle='#b57214'
   for(let i=-4;i<=4;i++){c.beginPath();c.arc(i*6.2,14+Math.abs(i)*1.2,2.6,0,tau);c.fill()}
   for(const [a,w,h] of [[-.94,40,92],[.92,42,94],[-.48,42,98],[.46,42,96],[0,34,76]])
    lotusPetal(0,76,a,w,h,blush?'#f9f8f2':'#fdf4f7',blush?'#fcf2f5':'#fbdce7',blush?'#eea9c1':'#e4799f',.14)
   for(const [a,w,h] of [[-.96,17,32],[.96,17,32],[0,16,28]])
    lotusPetal(0,82,a,w,h,'#425e29','#5d7e39','#789a4a',.1)
  }else if(k===1){
   for(const [a,w,h] of [[-.82,42,140],[.80,44,144],[-.42,48,166],[.40,46,168],[.02,46,174]])
    lotusPetal(0,78,a,w,h,'#f8eaef','#f6bfd3','#d45886',.24)
   const cg=c.createRadialGradient(0,34,2,0,34,22)
   cg.addColorStop(0,'#f7d56a');cg.addColorStop(1,'rgba(232,175,52,0)')
   c.fillStyle=cg;c.beginPath();c.ellipse(0,34,21,14,0,0,tau);c.fill()
   for(const [a,w,h] of [[-.52,40,122],[.50,40,126],[-.16,42,132],[.18,40,128]])
    lotusPetal(0,82,a,w,h,'#fcf4f6','#fad5e3','#e27098',.15)
   for(const [a,w,h] of [[-.76,17,36],[.76,17,36],[0,15,30]])
    lotusPetal(0,88,a,w,h,'#405c27','#5e803a','#7a9d4c',.1)
  }else{
   for(const [a,w,h] of [[-.26,34,144],[.26,34,146],[0,42,168]])
    lotusPetal(0,86,a,w,h,'#eef1e0','#f4aec6','#cf4b79',.22)
   lotusPetal(0,88,.02,28,152,'#fbf4f6','#f8c4d6','#dc608d',.12)
   for(const [a,w,h] of [[-.52,16,42],[.52,16,42],[0,15,38]])
    lotusPetal(0,90,a,w,h,'#405d28','#5d7f39','#789a4a',.1)
  }
  c.restore()
 }
 // Row 7 (tiles 28–31): summer pomegranate clusters & crape myrtle panicles.
 for(let k=0;k<4;k++){
  c.save();c.translate(128+256*k,1920)
  if(k<2){
   for(let i=0;i<5;i++){
    const a=i*tau/5+k*.6,rx=cos(a)*46,ry=sin(a)*36
    lotusPetal(rx,ry,a+pi*.5,18,44,'#25441d','#3a622a','#537d3a',.1)
   }
   const pts=k===0?[[-34,-18,1],[32,-12,.92],[0,18,1.06],[-22,38,.86],[26,34,.84],[2,-44,.9]]:[[-28,12,1.02],[34,-24,.92],[-10,-36,.96],[24,28,.9],[-42,-22,.82]]
   for(const [bx,by,sc] of pts){
    c.save();c.translate(bx,by);c.scale(sc,sc)
    c.shadowColor='rgba(120,24,18,.28)';c.shadowBlur=6
    for(let i=0;i<6;i++){
     const a=i*tau/6+bx*.04
     lotusPetal(0,0,a,22,42,'#9e1410','#dc341b',i%2?'#f45b28':'#ff7d3c',.18)
    }
    c.shadowBlur=0
    const cg=c.createRadialGradient(0,0,2,0,0,14)
    cg.addColorStop(0,'#ffe16b');cg.addColorStop(.7,'#e89a1c');cg.addColorStop(1,'rgba(232,154,28,0)')
    c.fillStyle=cg;c.beginPath();c.arc(0,0,14,0,tau);c.fill()
    c.restore()
   }
  }else{
   const deep=k===2?'#922059':'#a9336d',mid=k===2?'#d55695':'#e476b0',tip=k===2?'#f8bedd':'#ffd7ec'
   c.shadowColor='rgba(128,32,82,.22)';c.shadowBlur=5
   for(let i=0;i<24;i++){
    const t=i/24,spread=(1-t*.55)*68,x=sin(i*2.39)*spread,y=-78+t*156+cos(i*1.9)*12,r=22+9*(1-t*.35)
    for(let j=0;j<5;j++)petal(x,y,j*tau/5+i,r*.58,r,deep,j%2?mid:tip)
    c.fillStyle='#ffe48a';c.beginPath();c.arc(x,y,r*.14,0,tau);c.fill()
   }
   c.shadowBlur=0
  }
  c.restore()
 }
}
const atlas=texture(1024,2048,(ctx,w,h)=>{
 for(let j=0;j<16;j++){
  const u=j%4*256+128,v=(j>>2)*256+128
  let num=j<4?135:j<8?220:j<12?430:80
  for(let i=0;i<num;i++){
   const t=rand(0,tau),r=Math.sqrt(rand())*rand(65,111),x=cos(t)*r,y=sin(t)*r
   const size=rand(5,14)*(j<4?1:j<8?.82:j<12?.93:1.32)
   const f=Math.min(255,Math.floor(rand(95,236)+i/num*39-y*.13))
   ctx.save();ctx.translate(u+x,v+y);ctx.rotate(rand(0,tau));ctx.scale(size*rand(.45,1),size)
   ctx.fillStyle='rgb('+f+','+f+','+f+')';ctx.beginPath()
   if(j<4||j>=12){ctx.moveTo(0,1);ctx.arc(0,1,1.53,-2.36,-1.59);ctx.lineTo(.05,-.15);ctx.arc(0,1,1.52,-1.51,-.77);ctx.closePath()}
   else ctx.ellipse(0,0,.6,1,0,0,tau)
   ctx.fill();ctx.restore()
  }
 }
 paintFlowers(ctx)
})
const vs=`
attribute vec3 center; attribute vec3 tint; attribute vec4 param;
uniform float tm,win,born,spring,summer;uniform vec4 gust;uniform vec3 flow;uniform float dusk;
varying vec2 tuv;varying vec3 hue;varying float dist; varying float mist;
void main(){
 float x=param.y;float f=smoothstep(param.w,param.w+.32,born);
 vec3 c=center;
 float id=floor(x*16.);
 float scale=f;
 bool isLotus=id>=24.&&id<28.;
 bool isSummerBloom=id>=28.&&id<32.;
 if(id>=33.)scale*=1.+.14*summer;
 else if(id>=32.)scale*=(1.-spring)*(1.+.16*summer);
 else if(isSummerBloom)scale*=smoothstep(.04,.96,summer);
 else if(isLotus){float u=smoothstep(0.,1.,summer);float fh=c.y+.76;c.y=-.76-.035*(1.-u)+fh*u;scale*=smoothstep(.04,.92,u)*step(.008,u);}
 else if(id>=16.)scale*=spring;
 else scale*=1.+.16*summer;
 if(!isLotus)c.y*=min(1.,.7+.3*f);
 float ly=isLotus?(c.y+.76):c.y;
 float breeze=sin(tm*1.42+c.x*1.26+c.z*.35)+.5*sin(tm*2.3+ly*2.);
 if(isLotus){float lift=max(0.,ly-.04);c.x+=breeze*lift*.034;c.z+=breeze*lift*.025;}
 else{c.x+=breeze*min(.084,c.y*.013);c.y+=breeze*.023;}
 vec2 delta=c.xz-gust.xy;
 float distance3D=length(vec3(delta,(c.y-flow.y)*.69));
 float age=max(tm-gust.w-distance3D*.066-param.x*.027,0.);
 float response=sin(age*(5.6-.17*min(6.,param.x)))*exp(-age*1.97-distance3D*distance3D*.067);
 response+=.18*sin(age*9.)*exp(-age*2.46-distance3D*distance3D*.042);
 c.xz+=response*(flow.xz+.5*length(flow.xz)*normalize(delta+.001));
 c.y-=response*length(flow.xz)*.34;
 vec4 mv=modelViewMatrix*vec4(c,1.);
 vec2 corner=position.xy;
 float a=param.z+(isLotus?.022:.043)*breeze+.36*response*length(flow.xz);
 mv.xy+=mat2(cos(a),-sin(a),sin(a),cos(a))*corner*param.x*scale;
 gl_Position=projectionMatrix*mv;
 float tile=id>=32.?4.+mod(floor(abs(center.x*15.)),4.):id;
 tuv=(vec2(mod(tile,4.),7.-floor(tile/4.))+.5+corner*.98)/vec2(4.,8.);
 float top=corner.x*sin(a)+corner.y*cos(a);
 float dusting=.078*sin(center.x*11.+center.z*9.)+.07*sin(center.y*3.);
 float cap=smoothstep(-.35,.27,top+dusting);
 vec3 cold=mix(tint*vec3(.43,.53,.62),vec3(.14,.187,.21),.65);
 hue=(isLotus||isSummerBloom)?tint:mix(tint,mix(cold,vec3(.94,1.02,1.14),.12+.88*cap),win);
 float canopyGrad=.5+.5*sin(center.y*.85+center.x*.6+center.z*.4);
 if(id<8.||(id>=12.&&id<16.)){
  float light=max(tint.r,tint.g);
  vec3 fresh=mix(vec3(.13,.52,.095),vec3(.42,.84,.14),.5+.5*sin(center.y+center.x*.7));
  hue=mix(hue,fresh*light,spring);
  vec3 lush=id<4.?mix(vec3(.09,.34,.11),vec3(.24,.56,.17),canopyGrad):id<8.?mix(vec3(.07,.29,.10),vec3(.20,.49,.16),canopyGrad):mix(vec3(.08,.31,.11),vec3(.22,.52,.16),canopyGrad);
  hue=mix(hue,lush*light,summer);
 }else if(id<12.){
  hue=mix(hue,tint*vec3(.80,1.08,.84)+vec3(.006,.022,.01)*canopyGrad,summer);
 }else if(id>=32.){
  if(id>=33.)hue=mix(hue,tint*vec3(.92,1.12,.86),spring);
  hue=mix(hue,tint*vec3(.82,1.08,.82),summer);
 }
 hue*=mix(vec3(1.),vec3(.107,.145,.238),dusk);
 dist=-mv.z;mist=smoothstep(325.,481.,length((c.xz+vec2(30.,170.))*vec2(1.64,1.)))*smoothstep(28.,117.,cameraPosition.y);
}`
const fs=`
uniform sampler2D atlas;uniform vec3 fogC; uniform float dens;
varying vec2 tuv;varying vec3 hue;varying float dist; varying float mist;
void main(){
 vec4 t=texture2D(atlas,tuv);
 float alpha=smoothstep(.137,.58,t.a)*smoothstep(.32,1.35,dist); if(alpha<.015)discard;
 vec3 c=hue*(.14+t.rgb*t.rgb*1.05);
 gl_FragColor=vec4(mix(c,fogC,1.-(1.-mist)*exp(-dens*dens*dist*dist)),alpha);
 #include <colorspace_fragment>
}`
export const fogDensity={value:.008}
function cards(data,cast){
 const geo=new T.InstancedBufferGeometry().copy(new T.PlaneGeometry(1,1)),n=data.length/10
 const attr=new T.InstancedInterleavedBuffer(new Float32Array(data),10)
 for(let [name,size,i] of [['center',3,0],['tint',3,3],['param',4,6]])geo.setAttribute(name,new T.InterleavedBufferAttribute(attr,size,i))
 geo.instanceCount=n;data.length=0
 let uniforms={tm:time,spring,summer,win:winter,born:growth,gust:wind,flow,dusk,atlas:{value:atlas},fogC:{value:scene.fog.color},dens:fogDensity}
 let m=new T.ShaderMaterial({uniforms,vertexShader:vs,fragmentShader:fs,alphaToCoverage:true,side:T.DoubleSide})
 const o=new T.Mesh(geo,m);o.frustumCulled=false;scene.add(o)
 if(cast){
  o.castShadow=true
  o.customDepthMaterial=new T.ShaderMaterial({uniforms,vertexShader:vs,fragmentShader:`#include <packing>
  varying vec2 tuv;uniform sampler2D atlas;void main(){if(texture2D(atlas,tuv).a<.48) discard;gl_FragColor=packDepthToRGBA(gl_FragCoord.z);}`,side:T.DoubleSide})
 }
}
export function foliage(x,y,z,r,color,f=1,type=2,delay=.38,cast=false){
 if(structureOnly)return
 const c=new C(color).multiplyScalar(f)
 let id=type===0?rand(0,.249):type===1?rand(.25,.499):type===2?rand(.50,.749):rand(.75,.999)
 if(type===3)id=rand(0,.249)
 ;(cast?leafData:bushData).push(x,y+height(x,z),z,c.r,c.g,c.b,r,id,rand(-pi,pi),delay)
}
const palettes=[[0xffbc13,0xffce23,0xffaf04,0xffdd41,0xfc9d06],[0xd05216,0xef8030,0xbf3920,0xd59427],[0x506031,0x394d2b,0x475539,0x273f32],[0x7b8429,0xc6a135,0xb57422]]
function cluster(p,origin,H,type,scale,qty,delay){
 let palette=palettes[type]
 for(let i=0;i<qty;i++){
  const angle=rand(0,tau),radius=scale*rand(.05,1.1),x=p.x+cos(angle)*radius,y=p.y+rand(-.6,.6)*scale,z=p.z+sin(angle)*radius
  let sun=clamp(.39+((x-origin.x)*.68-(z-origin.z)*.47)/H*1.2+(y/H-.7)*.97+(y-p.y)/scale*.32)
  let f=(.27+sun*1.17)*rand(.69,1.36)
  foliage(x,y,z,rand(.75,1.62)*scale,pick(palette),f,type,delay+rand(0,.085),true)
 }
}
export function tree(x,z,H,type=0,size=1,detail=1){
 if(structureOnly||blocked(x,z,.45))return
 const start=leafData.length,reject=onPath(x,z,.63)
 const b=new Batch(),o=new V(x,0,z),color=type===2?0x45372a:0x49372c
 let p=o.clone(),phase=rand(0,tau)
 const r=H*.024*size
 for(let j=0;j<7;j++){
  let a=j*.898
  b.pole(new V(x+r*2.3*cos(a),-.18,z+r*2.3*sin(a)),new V(x,.59,z),r*.24,color,r*.65)
 }
 function branch(a,dir,length,radius,depth,az){
  let pt=a.clone()
  for(let k=0;k<3;k++){
   let sub=dir.clone().add(new V(rand(-.22,.22),rand(-.16,.16),rand(-.22,.22))).normalize().multiplyScalar(length/3),next=pt.clone().add(sub)
   b.pole(pt,next,radius*(1-k*.16),color,radius*(.84-k*.16),depth>1?7:4)
   pt=next
  }
  if(depth>0){
   let n=depth===1?3:2
   for(let i=0;i<n;i++){
    const a=az+rand(.41,1.54)*(i===0?-1:i===2?0:1),d=new V(cos(a),rand(.2,1.72),sin(a)).normalize()
    if(i===2)d.y=rand(-.5,.15)
    branch(pt,d,length*rand(.53,.78),radius*.49,depth-1,a)
   }
  }else{
   cluster(pt,o,H,type,H*rand(.045,.084)*size,detail>1?8:5,.29+pt.y/H*.22)
   if(detail>1){
    let q=pt.clone()
    for(let j=0;j<4;j++){
     let next=q.clone().add(new V(rand(-.22,.22),rand(-.47,-.16),rand(-.22,.22)))
     b.pole(q,next,.015,color,.008,4)
     foliage(next.x,next.y,next.z,rand(.47,.92),pick(palettes[type]),rand(.55,1.28),type,.52,true);q=next
    }
   }
  }
 }
 const trunkRadius=i=>r*(1-i*.07+.18*Math.max(0,1-i/3))
 for(let i=0;i<13;i++){
  let next=p.clone().add(new V(rand(-.28,.28),H*.069,rand(-.27,.27)))
  const radius=trunkRadius(i),tip=trunkRadius(i+1)
  b.blob(p.x,p.y,p.z,radius,radius,radius,color,true)
  b.pole(p,next,radius,color,tip,12)
  if(i>=3){
   let az=phase+i*2.4,dir=new V(cos(az),rand(.52,1.58),sin(az)).normalize()
   branch(next,dir,H*(.247-i*.009)*size,radius*.64,detail>1?3:2,az)
  }
  p=next
 }
 if(reject){leafData.length=start;return}
 trunk(x,z,r)
 limbs.push(drape(b).mesh(bark))
}
export function frameBranch(a,b,c){
 if(structureOnly)return
 const wood=new Batch()
 let curve=new T.CatmullRomCurve3([a,b,c])
 for(let i=0;i<16;i++){
  let p=curve.getPoint(i/16),q=curve.getPoint((i+1)/16)
  wood.pole(p,q,.35-i*.019,0x3d2d21,.336-i*.019,10)
  if(i<3)continue
  let t=p.clone(),direction=new V(.08,.04,i%2?-.48:.47)
  for(let k=0;k<5;k++){
   direction.lerp(new V(rand(-.36,.53),rand(-.26,.35),i%2?-.48:.47),.46)
   let u=t.clone().add(direction)
   wood.pole(t,u,.069-k*.012,0x413126,.057-k*.012)
   cluster(u,a,6,0,.65,5,.48)
   t=u
   if(k===4||k===2){
    const twig=new V(.04,-.19,0)
    for(let j=0;j<6;j++){
     twig.lerp(new V(rand(-.13,.23),rand(-.3,-.08),rand(-.17,.17)),.38)
     let v=u.clone().add(twig)
     wood.pole(u,v,.015-j*.0016,0x42301b,.0134-j*.0016,6)
     foliage(v.x,v.y,v.z,rand(.36,.69),pick(palettes[0]),rand(.65,1.65),0,.54,true)
     u=v
    }
   }
  }
 }
 limbs.push(wood.mesh(bark))
}
const bulk=new Batch()
export function grove(x,z,h,t=2,y=0,skip=false){
 if(structureOnly)return
 skip=skip||blocked(x,z,1.55)||onPath(x,z,.78)
 if(!skip)trunk(x,z,h*.02)
 let base=pick(palettes[t])
 if(!skip){
  const foot=new V(x,y-.28,z),top=new V(x,y+h*.81,z)
  bulk.pole(foot,top,h*.019,0x463c2d,h*.007,7)
  if(z>75&&z<186&&Math.abs(x)<55)bulk.pole(foot,new V(x,y+1.12,z),h*.0198,0xd5d3c6,h*.0186,7)
  for(let k=0;k<5;k++){
   const a=k*2.397+x+z
   bulk.pole(new V(x,y+h*(.24+k*.085),z),new V(x+h*.215*cos(a),y+h*(.55+.059*k),z+h*.215*sin(a)),h*.009,0x473726,h*.002,5)
  }
 }
 for(let i=0;i<13;i++){
  let a=rand(0,tau),r=rand(.012,.27)*h
  if(skip){for(let k=0;k<6;k++)rand();continue}
  foliage(x+r*cos(a),y+h*rand(.47,.97),z+r*sin(a),h*rand(.39,.83)*(t===1?.8:1),base,rand(.42,1.04),t,.34+rand(0,.23),i%3===0)
 }
}
export function bush(x,z,w,h,deep=w){
 if(structureOnly)return
 const paint=pick([0x405522,0x424f27,0x536328,0x294633])
 const skip=onPath(x,z,Math.min(2,w*.61)),start=bushData.length
 if(!skip)bulk.blob(x,h*.44,z,w*.66,h*.44,deep*.64,paint,true)
 for(let i=0;i<38;i++){
  let a=rand(0,tau),u=rand(-.24,1.56)
  foliage(x+w*cos(u)*cos(a)*.83,h*(.38+sin(u)*.57),z+deep*cos(u)*sin(a)*.83,rand(.35,.81)*Math.min(w,h),paint,rand(.48,1.42)*(.72+.56*sin(u)))
 }
 if(skip)bushData.length=start
}
// Reuse the two foliage batches and depth pass. Code 24 carries the
// autumn canopy, which recedes as the flower cards open.
function flowerCard(x,y,z,size,id,roll,light=1,cast=false){
 const a=cast?leafData:bushData
 a.push(x,y+height(x,z),z,light,light,light,size,(id+.5)/16,roll,.5)
}
export function lotusBloom(x,y,z,size,kind=0,roll=0,light=1.1){
 if(!structureOnly)bushData.push(x,y,z,light,light,light,size,(24+kind+.5)/16,roll,.5)
}
export function raceme(x,y,z,len){
 if(!structureOnly)flowerCard(x,y-len*.39,z,len,22,.11*sin(x*31+z*17))
}
export function springBeds(){
 if(structureOnly)return
 for(const [a,b] of [[-23,-44],[22,-48],[-20,-35],[15,-61],[-28,14],[28,15],[-27,42],[27,42],[-23,4],[23,4]]){
  for(let i=0;i<110;i++){
   const x=a+rand(-3,3),z=b+rand(-2,2)
   if(!onPath(x,z,.35)&&!blocked(x,z,.38)&&!inPond(x,z))
    flowerCard(x,.19,z,rand(.29,.56),23,rand(-.21,.21),rand(.63,1.1))
  }
 }
}
const wood=new Batch()
export function blossom(x,z,H,type){
 if(structureOnly)return
 if(blocked(x,z,1.6)||onPath(x,z,1)||hitsTree(x,z)||inPond(x,z))throw Error('花树位置冲突 '+[x,z])
 const summerTree=type>=7,apple=type===6,hero=H>=7
 const barkColor=type===8?0x7a6b5e:type===7?0x5c4f44:apple?0x594034:0x56463c
 trunk(x,z,H*.028)
 // Sample a quadratic arc with a continuous taper and overlap the joints.
 function arc(a,b,c,r,end,n){
  let p=a
  for(let i=1;i<=n;i++){
   const t=i/n,u=1-t,q=a.clone().multiplyScalar(u*u).addScaledVector(b,2*t*u).addScaledVector(c,t*t)
   wood.pole(p,q.clone().lerp(p,-.035),r+(end-r)*(i-1)/n,barkColor,r*u+end*t,n>4?8:5)
   p=q
  }
 }
 const root=new V(x,-.15,z),fork=new V(x+rand(-.22,.22),H*(summerTree?.22:.26),z+rand(-.22,.22))
 arc(root,new V(x-.28,H*.15,z+.16),fork,H*.028,H*.016,7)
 const phase=rand(0,tau),branches=summerTree?6:hero?10:7,subCount=summerTree?4:hero?6:4
 for(let i=0;i<branches;i++){
  const angle=phase+2.4*i,t=i/branches
  const radial=(p,a,r,h)=>p.clone().add(new V(cos(a)*r*H,h*H,sin(a)*r*H))
  const end=radial(fork,angle,(apple?.32:summerTree?.26:.25)*(1-.62*t),.18+t*.38)
  arc(fork,radial(fork,angle+.5,.08,.22),end,H*.011,H*.004,6)
  for(let j=0;j<subCount;j++){
   const a=angle+rand(-1.56,1.56),mid=radial(end,a,.094,rand(.11,.22))
   const tip=radial(end,a,apple?rand(.08,.17):rand(.08,.18),apple?rand(-.075,.095):rand(.06,.19))
   arc(end,mid,tip,H*.0045,.011,4)
   for(let k=1;k<=(summerTree?3:4);k++){
    const t=k*(summerTree?.33:.25),u=1-t,p=end.clone().multiplyScalar(u*u).addScaledVector(mid,2*t*u).addScaledVector(tip,t*t)
    const q=radial(p,a+1.6*(k%2?1:-1),apple?rand(.015,.046):rand(.018,.058),apple?rand(-.042,.024):rand(.022,.068))
    wood.pole(p,q,.022,barkColor,.009,4)
    if(summerTree){
     const id=(type===7?28:30)+(rand()<.5?0:1)
     const sz=type===7?rand(.34,.50):rand(.42,.62)
     flowerCard(q.x,q.y+.06,q.z,sz,id,rand(-.36,.36),rand(.82,1.02),true)
     if(k===3)flowerCard(p.x,p.y+.08,p.z,sz*.88,id,rand(-.32,.32),rand(.80,.98),true)
     const color=pick(type===7?[0x3b6028,0x4b7433,0x315222]:[0x466b30,0x587f3a,0x3a5d28])
     const c=new C(color).multiplyScalar(rand(.68,1.18))
     leafData.push(p.x,p.y+height(p.x,p.z),p.z,c.r,c.g,c.b,H*rand(.15,.23),2.09,rand(-pi,pi),.48)
    }else{
     for(const v of [p,q]){
      const id=(type-4)*2+16+(rand()<.5?0:1)
      flowerCard(v.x,v.y+(apple?0:.10),v.z,apple?rand(.48,.82):rand(.28,.49),id,rand(-.46,.46),rand(.69,1.32),true)
     }
     if(k%2===0){
      const color=pick(apple?[0x739444,0x578044,0x995043]:[0x69853d,0x899745,0x557334])
      const c=new C(color).multiplyScalar(rand(.62,1.31))
      leafData.push(p.x,p.y+height(p.x,p.z),p.z,c.r,c.g,c.b,H*rand(.13,.21),2.03,rand(-pi,pi),.48)
     }
    }
   }
  }
 }
}
export function finishTrees(){
 if(structureOnly)return
 limbs.push(drape(wood).mesh(bark))
 limbs.push(drape(bulk).mesh(surface('hedge')))
 cards(leafData,true);cards(bushData,false)
}
export function growTrees(t){for(let o of limbs)o.scale.y=Math.max(.001,t)}
