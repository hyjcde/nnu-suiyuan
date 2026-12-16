import {height,floorAt,onBridge} from './land.js'
import {solids} from './landmarks.js'
import * as T from 'three'
import {scene,C,V,time,winter,spring,summer,wind,pi,tau,sin,cos,rand,pick,texture,growth,dusk,flow,isolated} from './world.js'
export function weather(){
 const geo=new T.InstancedBufferGeometry(),data=[],tone=[]
 const count=11
 let points=[0,0,0],idx=[]
 for(let i=0;i<=count;i++){
  let a=-.94+i*1.88/count
  points.push(sin(a),cos(a)*(i===5||i===6?.82:1),.23*Math.abs(sin(a)))
  if(i)idx.push(0,i,i+1)
 }
 points.push(-.035,.06,0,.015,-.33,0,.035,.06,0);idx.push(13,14,15)
 geo.setIndex(idx);geo.setAttribute('position',new T.Float32BufferAttribute(points,3))
 function add(x,y,z,r,t,c){
  const col=new C(c).multiplyScalar(rand(.51,1.68));tone.push(col.r,col.g,col.b,t)
  data.push(x,t===0?y+height(x,z):y,z,r)
 }
 let colors=[0xe99400,0xffc31b,0xffd957,0xed9d13,0xc45d07,0xeec239]
 for(let i=0;i<17500;i++){
  let x=rand(-26,26),z=rand(-4,39)
  if(i<9600){x=rand(-2,23);z=rand(50.45,57)}
  if(i<4200){let a=rand(0,tau),r=rand(1.2,7.6);x=(i%2?6.6:21)+r*cos(a);z=52.5+sin(a)*r*.62}
  if(z>57||z< -4||Math.abs(x)>28)continue
  const y=z<50&&z>3.75&&Math.abs(x)<21.5?.041:.002
  add(x,y+rand(0,.025),z,rand(.044,.126),0,pick(colors))
 }
 for(let i=0;i<4700;i++)add(rand(-5.5,5.5),rand(-.009,.014),rand(59,187),rand(.055,.145),0,pick(colors))
 for(let i=0;i<490;i++)add(rand(-7.5,7.5),rand(0,16),rand(59,185),rand(.038,.12),1,pick(colors))
 for(let i=0;i<790;i++)add(rand(-28,28),rand(0,22),rand(-3,59),rand(.038,.12),1,pick(colors))
 for(let i=0;i<7700;i++)add(rand(-36,36),rand(0,27),rand(-32,35),rand(.018,.071),2,0xffffff)
 for(let i=0;i<480;i++)add(rand(-25,25),rand(0,13),rand(-12,40),rand(.006,.024),3,0xffe78c)
 const petals=[0xffb7cc,0xffd6e3,0xf79bb8,0xfff7f2,0xffeef4,0xf9e2eb]
 for(let i=0;i<1800;i++){
  const col=new C(pick(petals)).multiplyScalar(rand(.88,1.16))
  tone.push(col.r,col.g,col.b,4)
  data.push(rand(-32,32),rand(0,22),rand(-32,32),rand(.032,.078))
 }
 isolated(()=>{
  const glows=[0xffe36e,0xffd54f,0xfff296,0xffcf48,0xf2e863]
  function fireflyClear(x,z){
   if(Math.abs(Math.abs(x-2)-2.38)<1.35&&Math.abs(Math.abs(z+52)-1.53)<1.35)return false
   if(Math.abs(z-51.16)<2.&&Math.abs(x)<6.1||Math.hypot(x,z-48.36)<1.45||Math.hypot(x+9,z+31)<2.9)return false
   for(const b of solids){
    const dx=x-b.x,dz=z-b.z,c=Math.cos(b.a),s=Math.sin(b.a)
    if(Math.abs(dx*c-dz*s)<b.w+1.65&&Math.abs(dx*s+dz*c)<b.d+1.65)return false
   }
   return true
  }
  function safeFloor(x,z){
   let m=-9
   for(const ox of [-1.2,0,1.2])for(const oz of [-1.2,0,1.2]){
    const px=x+ox,pz=z+oz
    m=Math.max(m,floorAt(px,pz),onBridge(px,pz)?1.18:-9)
   }
   return m
  }
  function addFirefly(x,z,lift,r){
   if(!fireflyClear(x,z))return false
   const col=new C(pick(glows)).multiplyScalar(rand(.92,1.14))
   tone.push(col.r,col.g,col.b,5)
   data.push(x,safeFloor(x,z)+lift,z,r)
   return true
  }
  // Defeng Garden pond surface & waterside foliage
  for(let n=0,t=0;n<145&&t<1600;t++){
   const nearPond=n<95
   const x=nearPond?rand(-19.5,19.5):rand(-23.5,23.5)
   const z=nearPond?rand(-60.5,-27.5):rand(-65,-23.5)
   if(addFirefly(x,z,nearPond?rand(.70,2.35):rand(.75,3.15),rand(.022,.039)))n++
  }
  // Great Lawn & tree-lined margins
  for(let n=0,t=0;n<165&&t<1800;t++){
   let x,z
   if(n<95){x=rand(-25.5,25.5);z=rand(3.5,50)}
   else if(n<140){x=(n%2?1:-1)*rand(14,28);z=rand(3,52)}
   else{x=rand(-22,22);z=rand(42,55)}
   if(addFirefly(x,z,rand(.72,3.25),rand(.022,.040)))n++
  }
 })
 geo.setAttribute('origin',new T.InstancedBufferAttribute(new Float32Array(data),4));geo.setAttribute('dye',new T.InstancedBufferAttribute(new Float32Array(tone),4));geo.instanceCount=data.length/4
 let m=new T.ShaderMaterial({uniforms:{tm:time,win:winter,spr:spring,sum:summer,gust:wind,born:growth,flow,dusk},side:T.DoubleSide,alphaToCoverage:true,vertexShader:`
 attribute vec4 origin,dye;uniform float tm,win,spr,sum,born;uniform vec4 gust;uniform vec3 flow;uniform float dusk; varying vec3 color; varying vec2 flake; varying float kind;
 mat2 rotate(float a){return mat2(cos(a),-sin(a),sin(a),cos(a));}
 void main(){
 flake=vec2(0.);kind=0.;vec3 p=origin.xyz;float id=origin.x*42.76+origin.z*1.3;float t=tm+id;
 vec3 v=position*origin.w; color=dye.rgb;
 if(dye.a<1.5){
  v*=1.-smoothstep(.21,.86,max(win,max(spr,sum)));
  v*=smoothstep(.48,.96,born);
  v.xy=rotate(id)*v.xy;
  if(dye.a<.5){
    v.yz=vec2(-v.z*.34,v.y);
    color*=.74+.27*sin(p.x*1.6+p.z*2.55)+.19*sin(p.z*3.2-p.x);
  }else{
    p.y=mod(p.y-tm*(.54+.21*sin(id)),22.);
    p.x+=sin(t*.95)*.89+sin(tm*.37)*1.4;
    p.z+=cos(t*.51)*.82;
    v.yz=rotate(t*2.)*v.yz;v.xz=rotate(t*1.7)*v.xz;
    color*=1.32+.45*cos(t*2.);
  }
  vec2 d=p.xz-gust.xy;
  float age=max(0.,tm-gust.w-length(d)*.069);
  float force=length(flow.xz);
  float phase=age*(2.83+.33*cos(id));
  float kick=max(0.,sin(min(phase,3.14159)));
  kick+=.21*max(0.,sin(clamp(phase-3.14159,0.,1.51)*2.08));
  float amp=force*kick*exp(-dot(d,d)*.105);
  p.xz+=amp*(flow.xz+normalize(d+.001)*.64+vec2(sin(t*3.),cos(t*2.))*.68);
  p.xz+=force*exp(-dot(d,d)*.113)*smoothstep(0.,1.1,age)*exp(-max(0.,age-1.1)*.54)*flow.xz*.74;
  p.y+=amp*(.93+.49*sin(t*4.));v.yz=rotate(amp*6.)*v.yz;
  gl_Position=projectionMatrix*viewMatrix*vec4(p+v,1.);
 }else if(dye.a>4.5){
  kind=1.;
  float fid=id+origin.y*17.31;
  float show=smoothstep(.18,.88,sum)*smoothstep(.22,.85,dusk)*smoothstep(.48,.96,born);
  float rate=1.05+.55*fract(sin(fid)*43758.5453);
  float wave=.5+.5*sin(tm*rate+fid*2.7);
  float pulse=.18+.82*pow(wave,1.75);
  p.x+=sin(tm*.42+fid)*.78+cos(tm*.23+fid*1.7)*.37;
  p.y+=sin(tm*.55+fid*1.3)*.26+.12*cos(tm*.31+fid*.7);
  p.z+=cos(tm*.38+fid*1.1)*.78+sin(tm*.27+fid*1.9)*.37;
  float dist=length(p-cameraPosition);
  float angle=float(gl_VertexID-1)*6.2831853/11.;
  flake=gl_VertexID>0&&gl_VertexID<=12?vec2(cos(angle),sin(angle)):vec2(0.);
  float size=origin.w*(1.+clamp(dist*.012,0.,.52))*show*(.58+.52*pulse)*smoothstep(.9,3.,dist);
  v=vec3(flake*size,0.);
  color*=(.38+1.26*pulse)*show;
  gl_Position=projectionMatrix*(viewMatrix*vec4(p,1.)+vec4(v,0.));
 }else if(dye.a>3.5){
  p.y-=tm*(.44+.16*cos(id));
  p.x+=sin(t*1.08)*.95+sin(tm*.41)*1.2+tm*.22;
  p.z+=cos(t*.68)*.86;
  const vec3 span=vec3(64.,22.,64.);
  vec3 offset=mod(p-cameraPosition+span*.5,span)-span*.5;
  p=offset+cameraPosition;
  vec3 edge=abs(offset)/span;
  float fade=1.-smoothstep(.43,.5,max(edge.x,max(edge.y,edge.z)));
  v=gl_VertexID>=13?vec3(0.):vec3(position.x*.74,position.y,position.z+.12*position.y)*origin.w;
  v*=smoothstep(.12,.85,spr)*smoothstep(.48,.96,born)*fade*smoothstep(.55,2.8,length(offset));
  v.xy=rotate(t*1.55)*v.xy;v.yz=rotate(t*2.15)*v.yz;v.xz=rotate(t*1.35)*v.xz;
  vec2 d=p.xz-gust.xy;
  float age=max(0.,tm-gust.w-length(d)*.069);
  float force=length(flow.xz);
  float phase=age*(2.9+.35*cos(id));
  float kick=max(0.,sin(min(phase,3.14159)));
  float amp=force*kick*exp(-dot(d,d)*.095);
  p.xz+=amp*(flow.xz+normalize(d+.001)*.72+vec2(sin(t*3.2),cos(t*2.3))*.75);
  p.y+=amp*(1.05+.45*sin(t*4.1));v.yz=rotate(amp*5.5)*v.yz;
  color*=1.08+.16*cos(t*1.9);
  gl_Position=projectionMatrix*viewMatrix*vec4(p+v,1.);
 }else{
  if(dye.a<2.5){
    p.y-=tm*(1.11+.32*cos(id));
    p.x+=sin(t*.75)*.79+tm*.21;
    p.z+=sin(t*.36)*.64;
    const vec3 span=vec3(72.,27.,72.);
    vec3 offset=mod(p-cameraPosition+span*.5,span)-span*.5;
    p=offset+cameraPosition;
    vec3 edge=abs(offset)/span;
    float fade=1.-smoothstep(.45,.5,max(edge.x,max(edge.y,edge.z)));
    // Fan vertices 1..12 close a disc. Collapse the separate leaf stem.
    float angle=float(gl_VertexID-1)*6.2831853/11.;
    flake=gl_VertexID>0&&gl_VertexID<=12?vec2(cos(angle),sin(angle)):vec2(0.);
    v=vec3(flake*origin.w,0.);
    v*=win*.56*fade*smoothstep(.6,3.8,length(offset));
    color=vec3(1.28);
  }else{
    v*=(1.-win)*(.55+.45*sin(t*2.15));color*=2.75*mix(vec3(1.),vec3(1.12,1.16,1.02),sum);
    p.x+=sin(t*.72);p.y+=sin(t*.84)*.51;
  }
  gl_Position=projectionMatrix*(viewMatrix*vec4(p,1.)+vec4(v,0.));
 }
 if(dye.a<4.5)color*=mix(vec3(1.),vec3(.24,.26,.35),dusk);
 }`,fragmentShader:`varying vec3 color; varying vec2 flake; varying float kind;void main(){
   // MSAA coverage keeps opaque leaf depth, with a feathered rim on snow and crisp glowing cores on fireflies.
   float r=length(flake);
   float a=kind>.5?1.-smoothstep(.58,.96,r):1.-smoothstep(.18,.95,r);
   gl_FragColor=vec4(kind>.5?color*(1.18-.38*r*r):color,a);
 }`})
 let o=new T.Mesh(geo,m);o.name='weather';o.frustumCulled=false;scene.add(o)
}
export function optics(renderer,camera){
 const skyDir=new V(.019,.34,-1).normalize()
 const depth=new T.DepthTexture(2,2,T.UnsignedIntType)
 const target=new T.WebGLRenderTarget(2,2,{type:T.HalfFloatType,depthTexture:depth,samples:Math.min(renderer.capabilities.maxSamples,innerWidth<700?2:4)})
 let pos=new V()
 const fx=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,0,2)
 const uniforms={depth:{value:depth},lens:{value:new T.Vector4()},dusk,picture:{value:target.texture},source:{value:pos},win:winter,spr:spring,sum:summer,ratio:{value:1}}
 const m=new T.ShaderMaterial({uniforms,vertexShader:`
 varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,
 fragmentShader:`
 varying vec2 v;
 uniform float win,spr,sum,ratio;
 uniform vec3 source;
 uniform float dusk;
 uniform sampler2D picture,depth;
 uniform vec4 lens;
 float metric(vec2 p){
  return (lens.x*lens.y)/(lens.y-(lens.y-lens.x)*texture2D(depth,p).r);
 }
 float grain(vec2 co){return fract(52.982*fract(dot(co,vec2(.06711056,.00583715))));}
 void main(){
  vec2 uv=v;
  vec3 c=texture2D(picture,uv).rgb;
  float g=grain(gl_FragCoord.xy);
  float z=metric(uv);
  if(z>lens.y*.98){
    vec3 sky=mix(vec3(1.1,.92,.71),vec3(.36,.68,.94),smoothstep(.41,1.,uv.y));
    vec3 springSky=mix(vec3(1.06,.98,.90),vec3(.40,.73,.96),smoothstep(.39,1.,uv.y));
    vec3 summerSky=mix(vec3(.88,.97,1.05),vec3(.16,.54,.96),smoothstep(.34,.96,uv.y));
    vec3 evening=mix(vec3(1.,.45,.21),vec3(.034,.064,.155),smoothstep(.51,.91,uv.y));
    c=mix(mix(mix(mix(sky,springSky,spr),summerSky,sum),vec3(.69,.82,.95),win),evening,dusk);
  }else{
   vec2 px=vec2(1./ratio,1.)/lens.w;
   float ao=0.;
   float blur=min(1.82,max(0.,abs(1.-lens.z/max(.05,z))-.18)*.66)*smoothstep(3.,20.,lens.z);
   float rad=clamp(lens.w*.49/z,3.,29.);
   vec3 softened=c;
   for(int k=0;k<8;k++){
     float a=float(k)*2.39996;
     vec2 dir=vec2(cos(a),sin(a))*px;
     vec2 st=dir*rad*(.23+.1*float(k));
     float dz=z-metric(uv+st);
     float dz2=z-metric(uv-st);
     float bias=.033+z*.0021;
     float valley=smoothstep(0.,bias*3.1,dz+dz2);
     ao+=valley*smoothstep(bias,bias*3.,dz)*(1.-smoothstep(.25,1.5+z*.023,dz));
     if(blur<=.01)continue;
     vec2 sampleUV=uv+dir*blur*(.42+float(k)*.082);
     float edge=abs(metric(sampleUV)-z)/z;
     softened+=mix(texture2D(picture,sampleUV).rgb,c,smoothstep(.05,.24,edge));
   }
   c=mix(c,softened/9.,.82*smoothstep(.2,1.4,blur));
   c*=1.-.084*ao;
  }
  vec2 delta=source.xy-uv;
  float d=length(delta*vec2(ratio,1.));
  float light=max(0.,source.z)*(1.-win*.91);
  float scatter=0.;
  if(light>.002){
   float cover=0.;
   for(int i=0;i<8;i++){
     vec2 pt=source.xy+.045*vec2(sin(float(i)*2.4),cos(float(i)*2.4));
     cover+=smoothstep(.3,.88,texture2D(picture,clamp(pt,0.,1.)).r)*.125;
   }
   light*=(1.-dusk*.83)*smoothstep(.09,.68,cover);
  }else light=0.;
  vec3 bloom=vec3(0.);
  for(int i=0;i<14;i++){
   float p=(float(i)+g)/14.;
   if(light>.002){
    vec2 ray=clamp(uv+delta*p*.86,0.,1.);
    vec3 sampleC=texture2D(picture,ray).rgb;
    scatter+=smoothstep(.58,.96,sampleC.r)*(.9-p*.65);
   }
   float a=p*43.98;
   vec3 halo=texture2D(picture,uv+vec2(cos(a),sin(a)*ratio)*p*.012).rgb;
   bloom+=max(vec3(0.),halo-.57);
  }
  vec3 sun=mix(vec3(1.,.65,.27),vec3(1.,.86,.62),sum);
  c+=bloom*(.031+dusk*.063);
  c+=sun*light*(.048*scatter*exp(-d*2.3)+.27*exp(-d*5.)+.76*exp(-d*23.));
  float lum=dot(c,vec3(.23,.67,.10));
  c=mix(vec3(lum),c,mix(mix(1.020,1.025,sum),.845,win));
  c=max(vec3(0.),c-vec3(.026,.021,.016)*(1.-dusk*.7));
  c*=mix(mix(mix(vec3(1.12,1.05,.99),vec3(1.06,1.07,1.03),spr),vec3(1.04,1.05,1.06),sum),vec3(1.04,1.07,1.16),win);
  c=(c*(2.12*c+.18))/(c*(1.98*c+.77)+.24);
  c+=vec3(.006,.011,.016);
  vec2 x=(v-.5)*1.67;
  c*=1.-.24*pow(dot(x,x),1.4);
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
  gl_FragColor.rgb+=(g-.5)*.016;
 }`})
 fx.add(new T.Mesh(new T.PlaneGeometry(2,2),m))
 return focus=>{
  let {width,height}=renderer.domElement
  uniforms.lens.value.set(camera.near,camera.far,focus,height)
  if(target.width!==width||target.height!==height)target.setSize(width,height)
  uniforms.ratio.value=width/height
  pos.copy(skyDir).transformDirection(camera.matrixWorldInverse)
  let strength=T.MathUtils.smoothstep(-pos.z,.54,.86)
  pos.applyMatrix4(camera.projectionMatrix);pos.x=pos.x*.5+.5;pos.y=pos.y*.5+.5;pos.z=strength
  renderer.setRenderTarget(target);renderer.render(scene,camera);renderer.setRenderTarget(null);renderer.render(fx,cam)
 }
}
