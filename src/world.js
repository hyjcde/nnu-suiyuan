import {height} from './land.js'
import * as T from 'three'
export const scene=new T.Scene(), V=T.Vector3, C=T.Color, pi=Math.PI, tau=2*pi, sin=Math.sin,cos=Math.cos
export const structureOnly=new URLSearchParams(location.search).has('buildings')
export const litAt={value:new V()}
let seed=743
export function rand(a=0,b=1){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return a+(b-a)*seed/4294967296}
export function isolated(fn){const start=seed;fn();seed=start}
export const glow={value:0},dusk={value:0},flow={value:new V()}
export const pick=arr=>arr[Math.floor(rand(0,arr.length))], clamp=x=>Math.min(1,Math.max(0,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x))
export const spring = { value: 0 }, summer = { value: 0 }
export const winter={value:0},time={value:0},growth={value:1},wind={value:new T.Vector4(0,0,0,0)}
export function texture(w,h,paint){
 const c=document.createElement('canvas');c.width=w;c.height=h;paint(c.getContext('2d'),w,h)
 const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;return t
}
export const noise=texture(512,512,(ctx,w,h)=>{
 for(let n=4;n<=w;n*=2){
  let s=document.createElement('canvas');s.width=s.height=n;let g=s.getContext('2d')
  // Keep the original row-major RNG sequence, one draw per texel.
  const pixels=g.createImageData(n,n),data=pixels.data
  for(let i=0;i<data.length;i+=4){
   data[i]=data[i+1]=data[i+2]=rand(0,255)|0
   data[i+3]=255
  }
  g.putImageData(pixels,0,0)
  ctx.globalAlpha=n===4?1:n===512?.38:.23;ctx.drawImage(s,0,0,w,h)
 }
})
const materials=new Map()
export function surface(kind){
 if(materials.has(kind))return materials.get(kind)
 const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 mat.userData.building=['architecture','facade','masonry'].includes(kind)
 mat.customProgramCacheKey=()=>kind
 mat.onBeforeCompile=s=>{
 Object.assign(s.uniforms,{spring,summer,winter,glow,litAt,dusk,noiseTex:{value:noise}})
 s.vertexShader='varying vec3 wp; varying vec3 norm;\n'+s.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
 wp=(modelMatrix*vec4(transformed,1.)).xyz;norm=normalize(mat3(modelMatrix)*normal);`)
 s.fragmentShader='uniform float dusk; uniform float glow; uniform vec3 litAt; uniform float spring,summer,winter; uniform sampler2D noiseTex; varying vec3 wp; varying vec3 norm;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 vec3 p=wp;
 vec2 uvw=p.xz+vec2(.64,1.)*p.y;
 float n=texture2D(noiseTex,uvw*.19).r-.5;
 float d=texture2D(noiseTex,uvw*.04).r-.5;
 float up=abs(norm.y);
 float snow=smoothstep(.36,.86,up+n*.72+d*.43)*winter;
 vec3 col=diffuseColor.rgb;
 ${kind==='terrain'?`
 vec2 grid=p.xz*vec2(.77,1.45);grid.x+=.5*mod(floor(grid.y),2.);
 vec2 gap=abs(fract(grid)-.5);
 float line=1.-smoothstep(.487-fwidth(grid.x),.50,max(gap.x,gap.y));
 float stone=texture2D(noiseTex,(floor(grid)+.5)/512.).r;
 if(col.r<.125&&col.g<.125){col*=.9+1.23*n+.59*d;snow*=.47+n;}else if(col.r>col.g){col*=.79+.22*line+.36*(stone-.5)+n*.67+d*.39;snow*=.58+d+n*.9;}
 else {col*=mix(vec3(1.),vec3(.54,1.28,.88),spring)*mix(vec3(1.),vec3(.40,1.24,.66),summer);col*=.92+1.28*n+1.4*d;
 if(abs(p.x)<30.9&&p.z>2.&&p.z<51.){
  float turf=smoothstep(.32,1.03,length((p.xz-vec2(0.,26.))/vec2(29.,24.))+d*.5);
  col*=mix(mix(vec3(1.12,1.,.81),vec3(.78,1.14,.74),summer),mix(vec3(.56,.87,.67),vec3(.42,.86,.56),summer),turf);
 } snow=smoothstep(.04,.78,winter+n*.84+d);}
 `:kind==='granite'?`
 vec2 st=vec2(p.x+p.z,p.y);
 float chips=texture2D(noiseTex,st*.67).r-.5;
 col*=.97+chips*.73+n*.45+d*.29;
 `:kind==='city'?`
 float stripe=step(.55,fract(p.y*.35))*(1.-up)*step(.22,fract((p.x+p.z)*.38));
 col*=.89-.28*stripe+n*.19;`:kind==='masonry'?`
 vec2 brick=vec2((p.x+p.z)*3.7,p.y*10.55);brick.x+=.5*mod(floor(brick.y),2.);
 vec2 seam=abs(fract(brick)-.5);
 float aa=smoothstep(.08,.51,fwidth(brick.y));
 float grout=mix(smoothstep(.43,.5,max(seam.x,seam.y)),.14,aa);
 col*=.99+.56*(texture2D(noiseTex,(floor(brick)+.5)/512.).r-.45)+.32*n;
 col=mix(col,vec3(.46,.5,.55),grout*.73);`:kind==='bark'?`
 col*=.97+texture2D(noiseTex,vec2((p.x+p.z)*1.36,p.y*.13)).r*1.52-.76+d;
 snow*=smoothstep(.23,.83,norm.y)*.61;`:kind==='hedge'?`col*=mix(vec3(1.),vec3(.76,1.12,.82),summer)*(.96+n*2.32+d*.7);`:`
 col*=.98+n*.27+d*.22;
 if(${kind==='facade'?'true':'false'} && up<.2 && col.r>col.g*1.63 && col.g>col.b*1.3){
  vec2 q=vec2((p.x+p.z)*4.41,p.y*11.2);
  q.x+=.5*mod(floor(q.y),2.);
  float a=1.-smoothstep(.23,.65,fwidth(q.y));
  col+=.033*a*smoothstep(.414,.495,max(abs(fract(q.x)-.5),abs(fract(q.y)-.5)));
 }
 if(p.y<5. && up<.15 && col.r>col.b && col.g>col.r*.55){
 vec2 brick=vec2((p.x+p.z)*.98,p.y*2.4);brick.x+=.5*mod(floor(brick.y),2.);
 col*=1.-.16*(1.-smoothstep(.11,.48,fwidth(brick.y)))*smoothstep(.473,.504,max(abs(fract(brick.x)-.5),abs(fract(brick.y)-.5)));
 }
 `}
 diffuseColor.rgb=mix(col,vec3(.89,.92,.96)*(1.+n*.35),clamp(snow,0.,1.));
 `)
 if(kind==='architecture'||kind==='facade'){
  s.vertexShader='attribute float glazing; varying float paneMask;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n paneMask=glazing;')
  s.fragmentShader='varying float paneMask;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
  if (paneMask>.5 && up<.03 && p.y>1.2 && p.y<60.){
   vec3 R=reflect(normalize(p-cameraPosition),normalize(norm));
   float light=texture2D(noiseTex,R.xy*.62+R.yz*.37).r;
   float value=clamp(1.1+R.y*.94,0.,1.);
   float pane=fract(sin(dot(floor(vec2((p.x+p.z)/3.5,p.y/4.6)),vec2(7.1,4.32)))*333.3);
   float fresnel=pow(1.-abs(dot(normalize(p-cameraPosition),normalize(norm))),4.);
   vec3 reflected=mix(vec3(.022,.032,.018),mix(vec3(.09,.138,.184),vec3(.11,.185,.265),summer),smoothstep(.29,.77,R.y+light));
   outgoingLight+=reflected*(.22+fresnel*.89)*value*(1.-.68*dusk);
   outgoingLight+=vec3(.87,.42,.11)*max(dusk*1.68,max(glow*(1.-smoothstep(2.,11.,distance(p,litAt))),winter*.46))*(.16+smoothstep(.47,.63,pane))*(1.-.48*value);
  }
  #include <opaque_fragment>`)
 }
 s.fragmentShader=s.fragmentShader.replace('#include <fog_fragment>',`#include <fog_fragment>
 float mist=smoothstep(325.,481.,length((wp.xz+vec2(30.,170.))*vec2(1.64,1.)))*smoothstep(28.,117.,cameraPosition.y);
 gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,mist*.98);
 `)
 }
 materials.set(kind,mat)
 return mat
}
const cube=new T.BoxGeometry(), ball=new T.IcosahedronGeometry(1,0),smoothBall=new T.SphereGeometry(1,10,8)
const mat4=new T.Matrix4(),v=new V(),q=new T.Quaternion(),axis=new V(0,1,0)
const cylinders=new Map()
export class Batch{
 constructor(){this.pos=[];this.norm=[];this.col=[];this.idx=[]}
 geom(g,m,color,shade=0){
  const a=g.attributes,offset=this.pos.length/3,c=new C(color),nm=new T.Matrix3().getNormalMatrix(m)
  for(let i=0;i<a.position.count;i++){
   v.fromBufferAttribute(a.position,i);let f=1+shade*v.y
   v.applyMatrix4(m);this.pos.push(v.x,v.y,v.z)
   v.fromBufferAttribute(a.normal,i).applyMatrix3(nm).normalize();this.norm.push(v.x,v.y,v.z)
   this.col.push(c.r*f,c.g*f,c.b*f)
  }
  if(g.index)for(let i of g.index.array)this.idx.push(offset+i)
  else for(let i=0;i<a.position.count;i++)this.idx.push(offset+i)
 }
 box(x,y,z,w,h,d,color,rot=0,shade=0){
  this.geom(cube,mat4.compose(new V(x,y,z),q.setFromAxisAngle(axis,rot),new V(w,h,d)),color,shade)
 }
 // Mark only glass, independently of the paint used for roofs and frames.
 pane(x,y,z,w,h,d,color){
  this.markGlass(cube.attributes.position.count)
  this.box(x,y,z,w,h,d,color)
 }
 markGlass(count){
  if(!this.panes)this.panes=[]
  this.panes.push(this.pos.length/3,count)
 }
 blob(x,y,z,w,h,d,color,rounded=false){
  this.geom(rounded?smoothBall:ball,mat4.compose(new V(x,y,z),q.setFromAxisAngle(axis,rand(0,tau)),new V(w,h,d)),color,.45)
 }
 pole(a,b,r,color,r2=r,n=8){
  const dir=b.clone().sub(a),len=dir.length(),ratio=Math.round(r2/r*50)/50,key=n+'-'+ratio
  if(!cylinders.has(key))cylinders.set(key,new T.CylinderGeometry(ratio,1,1,n,1,true))
  this.geom(cylinders.get(key),mat4.compose(a.clone().lerp(b,.5),q.setFromUnitVectors(axis,dir.normalize()),new V(r,len,r)),color)
 }
 face(a,b,c,d,color){
  const j=this.pos.length/3,n=b.clone().sub(a).cross(c.clone().sub(a)).normalize(),k=new C(color)
  for(let p of [a,b,c,d]){this.pos.push(p.x,p.y,p.z);this.norm.push(n.x,n.y,n.z);this.col.push(k.r,k.g,k.b)}
  this.idx.push(j,j+1,j+2,j,j+2,j+3)
 }
 mesh(mat,parent=scene,cast=true){
  let g=new T.BufferGeometry()
  for(let [name,arr] of [['position',this.pos],['normal',this.norm],['color',this.col]])g.setAttribute(name,new T.Float32BufferAttribute(arr,3))
  if(mat===materials.get('architecture')||mat===materials.get('facade')){
   const mask=new Uint8Array(this.pos.length/3)
   const panes=this.panes||[]
   for(let i=0;i<panes.length;i+=2)mask.fill(1,panes[i],panes[i]+panes[i+1])
   g.setAttribute('glazing',new T.BufferAttribute(mask,1))
  }
  g.setIndex(this.idx)
  const o=new T.Mesh(g,mat);o.receiveShadow=true;o.castShadow=cast;parent.add(o)
  this.pos=this.norm=this.col=this.idx=null
  return o
 }
}
export const groups=[]
export function growGroup(x,z,angle,delay){
 let g=new T.Group();g.position.set(x,height(x,z),z);g.rotation.y=angle;scene.add(g);groups.push({g,delay});return g
}
