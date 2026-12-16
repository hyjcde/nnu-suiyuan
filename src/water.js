import {wakes} from './waterside.js'
import {waterLine} from './land.js'
import * as T from 'three'
import {Reflector} from 'three/addons/objects/Reflector.js'
import {scene,time,winter,summer,noise,dusk} from './world.js'
const rings=Array.from({length:4},()=>new T.Vector4(0,0,-100,0))
const dirs=rings.map(()=>new T.Vector2())
let head=0
export function ripple(p,dir,strength){
 rings[head].set(p.x,p.z,time.value,strength)
 dirs[head].set(dir.x,dir.z)
 head=(head+1)%rings.length
}
export function pond(pts){
 const source=Reflector.ReflectorShader
 const shader={...source,
 vertexShader:'varying vec3 wp;\n'+source.vertexShader.replace('vUv =','wp=(modelMatrix*vec4(position,1.)).xyz;vUv ='),
 fragmentShader:`
 uniform sampler2D tDiffuse,cloud;
 uniform float t,w,s;
 uniform vec2 wakes[2]; uniform vec4 rings[4];uniform vec2 dirs[4];uniform float dusk;
 varying vec3 wp;varying vec4 vUv;
 void main(){
 vec2 p=wp.xz;
 float noiseA=texture2D(cloud,p*vec2(.028,.16)+t*.014).r;
 float noiseB=texture2D(cloud,p*vec2(.042,.27)-t*.023).r;
 float n=noiseA+noiseB-1.;
 vec2 ripples=vec2(0.);
 float ring=0.;
 for(int i=0;i<4;i++){
  vec4 wave=rings[i];
  float age=t-wave.z;
  if(age>6.)continue;
  vec2 delta=p-wave.xy-dirs[i]*.19*age;
  float r=length(delta);
  vec2 dir=delta/max(.001,r);
  float k=r-age*(2.42+.23*wave.w);
  float envelope=exp(-abs(k)*1.22-.68*age)*wave.w;
  float crest=sin(k*10.)*envelope*(.79+.36*dot(dir,dirs[i]));
  ring+=crest; ripples+=dir*crest;
 }
 for(int i=0;i<2;i++){
  vec2 delta=p-wakes[i];
  float r=length(delta);
  float crest=sin(r*18.-t*6.)*smoothstep(0.,.22,r)*exp(-r*1.75);
  ring+=.36*crest;
  ripples+=delta*crest*.83;
 }
 vec2 uv=vUv.xy/vUv.w+vec2(n*.023,n*.076)+ripples*vec2(.023,.057);
 vec3 color=texture2D(tDiffuse,uv).rgb;
 vec3 base=mix(mix(vec3(.021,.084,.056),vec3(.032,.145,.118),s),vec3(.14,.24,.31),w);
 float facing=abs(normalize(cameraPosition-wp).y);
 vec3 reflTint=mix(vec3(.78,.84,.92),vec3(.86,.95,.96),s);
 float reflMix=clamp((.66+.07*s)-(.5-.05*s)*facing,0.,1.);
 color=mix(base,color*reflTint,reflMix);
 color+=.16*max(0.,ring)+smoothstep(.21,.43,n)*(.29+.08*s*(1.-dusk));
 gl_FragColor=vec4(color*(1.-dusk*.34),1.);
 }`}
 const o=new Reflector(new T.ShapeGeometry(new T.Shape(pts.map(p=>new T.Vector2(p.x,-p.z-44)))),{shader,textureWidth:1024,textureHeight:640,multisample:0})
 Object.assign(o.material.uniforms,{t:time,w:winter,s:summer,wakes:{value:wakes},rings:{value:rings},dirs:{value:dirs},dusk,cloud:{value:noise}})
 o.name="pond";o.position.set(0,waterLine,-44);o.rotation.x=-Math.PI/2
 const update=o.onBeforeRender,eye=new T.Vector3(),rotation=new T.Quaternion()
 let particles
 o.onBeforeRender=function(renderer,scene,camera,geometry,material,group){
  const p=camera.position
  if(p.z> -14&&p.y<14&&Math.abs(p.x)<28)return
  const interval=p.distanceToSquared(o.position)<5600?.1:.35
  const elapsed=time.value-o.refresh
  if(o.ready&&elapsed>=0&&elapsed<interval&&p.distanceToSquared(eye)<=.01&&rotation.angleTo(camera.quaternion)<=.001)return
  particles??=scene.getObjectByName('weather')
  const visible=particles?.visible
  if(particles)particles.visible=false
  try{
   update.call(this,renderer,scene,camera,geometry,material,group)
   o.ready=true;o.refresh=time.value;eye.copy(p);rotation.copy(camera.quaternion)
  }finally{
   if(particles)particles.visible=visible
  }
 }
 scene.add(o)
}
