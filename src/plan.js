import {reserve} from './clearance.js'
import {toPlan} from './land.js'
import {height,inPond,flights} from './land.js'
// Control points digitised from the 1585px campus plan. +Z is along the avenue towards Ninghai Rd.
import {pi,V,rand,pick,scene,texture,Batch,surface,isolated} from './world.js'
import * as T from 'three'
import {grove} from './trees.js'
import {map,north,along,blocks,heritageSites} from './catalog.js'
export {map,north,along,blocks}
import {outline} from './perimeter.js'
import {roads} from './roads.js'
export function streets(){
 for(const [width,...points] of roads)reserve(points.map(p=>map(...p)),width+.92)
 for(const [x,z,u,v,w] of [[0,68,0,191,10.9],[-26,201,26,201,17],[5,-142,5,-177,5],[-18,-174,28,-174,8],[40,-12,40,-45,3.4],[-49,-12,47,-12,3],[-99,-166,-112,-166,18]])reserve([[x,z],[u,v]],w)
 const canvas=texture(4096,2304,(c,w,h)=>{
  c.scale(w/1600,h/900)
  const draw=(arr)=>{c.beginPath();arr.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y))}
  c.fillStyle='#51603b';c.fillRect(0,0,1600,900)
  draw(outline);c.fillStyle='#879253';c.fill();c.lineWidth=2;c.strokeStyle='#817765';c.stroke()
  c.lineJoin='round';c.lineCap='round'
  for(let r of [1,0])for(let [d,...pts] of roads){
   draw(pts);c.lineWidth=d*1.73+r*1.7;c.strokeStyle=r?'#b7ae98':d<4?'#cbb996':d>8?'#676968':'#898885';c.stroke()
  }
  for(let [u,v,width,depth,,angle] of blocks){
   c.save();c.translate(u,v);c.rotate(along-angle);c.fillStyle='#aca795'
   c.fillRect(-width*.865-3,-depth*.865-4,width*1.73+6,depth*1.73+8);c.restore()
  }
 })
 canvas.colorSpace=T.SRGBColorSpace;canvas.anisotropy=8
 const mat=new T.MeshLambertMaterial({map:canvas})
 mat.onBeforeCompile=s=>{
  s.uniforms.spring=spring;s.uniforms.winter=winter;s.uniforms.noiseTex={value:noise}
  s.fragmentShader='uniform float winter,spring; uniform sampler2D noiseTex;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
  float n=texture2D(noiseTex,vMapUv*vec2(46.,26.)).r-.5;
  float m=texture2D(noiseTex,vMapUv*vec2(340.,194.)).r-.5;
  vec3 base=diffuseColor.rgb;
  base*=mix(vec3(1.),vec3(.62,1.21,.92),spring*smoothstep(.01,.06,base.g-base.r));
  diffuseColor.rgb=mix(base*(1.+n*.95+m*.8),vec3(.83,.87,.91),winter*clamp(.58+4.*(base.g-base.r)+n,0.,1.));`)
  s.fragmentShader='varying vec3 xyz;\n'+s.fragmentShader.replace('#include <fog_fragment>',`#include <fog_fragment>
  float mist=smoothstep(325.,481.,length((xyz.xz+vec2(30.,170.))*vec2(1.64,1.)))*smoothstep(28.,117.,cameraPosition.y);
  gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,mist*.98);`)
  s.vertexShader='varying vec3 xyz;\n'+s.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
  xyz=(modelMatrix*vec4(transformed,1.)).xyz;`)
 }
 const terrain=new T.Mesh(new T.PlaneGeometry(1600/1.73,900/1.73,660,372),mat)
 const [x,z]=map(800,450);terrain.rotation.order='YXZ';terrain.rotation.y=-pi/2+north;terrain.rotation.x=-pi/2;terrain.position.set(x,-.092,z)
 terrain.updateMatrix()
 const geo=terrain.geometry,attr=geo.attributes.position,point=new V()
 for(let i=0;i<attr.count;i++){
  point.fromBufferAttribute(attr,i).applyMatrix4(terrain.matrix)
  const {x,z}=point
  const basin=x>-23&&x<25&&z> -67&&z< -23&&inPond(x*.82,(z+45)*.82-45)
  // Keep the interpolated ground below each landing. Otherwise a low-resolution
  // terrain triangle can cut across a tread near the top of the climb.
  let y=height(x,z)
  for(const [cx,start,w,n,d,r,y0,swap] of flights){
   const along=start-(swap?x:z)
   if(Math.abs((swap?z:x)-cx)<w/2+.6&&along>-.75&&along<n*d+.75)y=Math.min(y,y0+Math.max(0,along)*r/d-.22)
  }
  attr.setZ(i,basin?-1.55:y)
 }
 geo.computeVertexNormals();terrain.name='terrain';terrain.receiveShadow=true;scene.add(terrain)
 const forest=new Batch()
 forest.box(-40,-4,-187,4000,.16,4000,0x51603b)
 // Set the skyline behind the street trees, with gaps on the long sight lines.
 isolated(()=>{
  const ring=[[220,204],[530,198],[889,238],[1280,223],[1510,230],[1454,815],[1200,942],[790,945],[424,844],[386,682],[74,660],[120,374],[220,204]]
  for(let i=1;i<ring.length;i++){
   const [x,z]=map(...ring[i-1]),[u,v]=map(...ring[i]),L=Math.hypot(u-x,v-z),r=Math.atan2(z-v,u-x)
   for(let j=18;j<L-10;j+=rand(27,44)){
    const a=x+(u-x)*j/L,c=z+(v-z)*j/L,h=rand(14,42),w=rand(14,24),d=rand(11,18)
    if(Math.abs(a)<24&&c>180)continue
    const base=Math.max(-4,height(a,c)-4)
    forest.box(a,base+h/2,c,w,h,d,0xdee0db,r)
    forest.box(a,base+h+.25,c,w+.5,.53,d+.5,0xefeee7,r)
    forest.box(a,base+h+1,c,w*.43,2,d*.5,0xdbdedc,r)
   }
  }
 })
 forest.mesh(surface('city'),scene,false)
 return function plant(){
  const mask=canvas.image.getContext("2d").getImageData(0,0,4096,2304).data
  const c=canvas.image.getContext('2d')
  // Bake soft contact under eaves and roots once. Mask reads remain independent of shade.
  for(const [u,v,w,d,a] of [...heritageSites,...blocks.map(b=>[...b.slice(0,4),b[5]])]){
   c.save();c.translate(u,v);c.rotate(along-a)
   c.shadowBlur=21;c.shadowColor='rgba(21,24,13,.84)';c.fillStyle='#736b51'
   c.fillRect(-w*.865,-d*.865,w*1.73,d*1.73);c.restore()
  }
  function shade(u,v){
   const grad=c.createRadialGradient(u,v,0,u,v,9)
   grad.addColorStop(0,'rgba(15,27,13,.47)');grad.addColorStop(1,'rgba(15,27,13,0)')
   c.fillStyle=grad;c.fillRect(u-9,v-9,18,18)
  }
  for(let i=0;i<2310;i++){
   const u=rand(155,1435),v=rand(259,865)
   if(v>630&&u<441)continue
   const green=mask[(Math.floor(v*2.56)*4096+Math.floor(u*2.56))*4+1]
   if(green!==146||u>830&&u<940&&v>683&&v<830||u>300&&u<430&&v<365||u>1130&&u<1230&&v<435)continue
   const [a,b]=map(u,v)
   if(a> -90&&a<90&&b> -201&&b<195||a> -57&&a<46&&b> -303&&b< -200)continue
   grove(a,b,rand(9,18),pick([1,2,2,2,2,3]))
   shade(u,v)
  }
  for(let i=0;i<2200;i++){
   const u=rand(105,1530),v=rand(175,889)
   const green=mask[(Math.floor(v*2.56)*4096+Math.floor(u*2.56))*4+1]
   if(green!==96)continue
   const [x,z]=map(u,v)
   if(z>189&&z<216&&Math.abs(x)<31)continue
   grove(x,z,rand(10,22),pick([2,1,2,2,2,2,3]))
   shade(u,v)
  }
  canvas.needsUpdate=true
 }
}
import {noise,winter,spring} from './world.js'
