// A quiet 6/8 score. Two answering phrases share the same chord voicings,
// leaving the second half of the last bar open for the reverb tail.
const harmony=[
 [38,45,54,57,64],[33,40,52,59,61],[35,42,50,54,57],[31,38,50,57,59],
 [40,47,55,59,62],[38,45,54,57,64],[31,38,50,54,59],[33,40,52,57,62],
 [35,42,50,54,61],[30,37,49,54,57],[31,38,50,54,59],[38,45,52,57,61],
 [40,47,50,55,59],[33,40,52,57,61],[38,45,54,57,64],[38,45,50,57,62]
]
const melody=[
 [69,0,74,76,0,78],[76,0,0,0,71,69],[66,0,69,74,0,0],[71,0,0,0,0,0],
 [67,0,71,76,0,74],[69,0,0,66,0,0],[67,69,71,0,74,0],[76,0,0,0,0,0],
 [78,0,81,0,78,76],[73,0,0,69,0,0],[71,0,74,78,0,76],[74,0,0,0,69,0],
 [67,0,71,0,69,67],[64,0,69,73,0,76],[74,0,0,69,0,66],[62,0,0,0,0,0]
]
export function music(winter,spring){
 let ctx,main,tail,timer,step=0,next=0,enabled=false
 function init(){
  ctx=new AudioContext()
  main=ctx.createGain();main.gain.value=0
  const comp=ctx.createDynamicsCompressor()
  comp.threshold.value=-15;comp.ratio.value=3;main.connect(comp).connect(ctx.destination)
  tail=ctx.createConvolver()
  const len=ctx.sampleRate*3,ir=ctx.createBuffer(2,len,ctx.sampleRate)
  for(let i=0;i<2;i++){
   const a=ir.getChannelData(i)
   for(let j=0;j<len;j++)a[j]=(Math.random()*2-1)*Math.exp(-5.1*j/len)*Math.min(1,j/680)
  }
  tail.buffer=ir
  const send=ctx.createGain();send.gain.value=.37;tail.connect(send).connect(main)
 }
 function note(key,t,volume,duration,soft=false){
  if(!enabled)return
  const freq=440*2**((key-69)/12),pan=ctx.createStereoPanner()
  pan.pan.value=Math.max(-.39,Math.min(.4,(key-56)/68))
  pan.connect(main);pan.connect(tail)
  const partials=soft?[[1,.71],[1.002,.29],[2,.14]]:[[1,.85],[1.0016,.18],[2.001,.27],[3.004,.103],[4.017,.032]]
  for(const [partial,level] of partials){
   const o=ctx.createOscillator(),g=ctx.createGain(),attack=soft?.67:.013
   const peak=volume*level,end=t+duration/Math.sqrt(partial)
   o.frequency.value=freq*partial
   g.gain.setValueAtTime(.00001,t);g.gain.linearRampToValueAtTime(peak,t+attack)
   g.gain.exponentialRampToValueAtTime(peak*(soft?.73:.31),t+attack+.38)
   g.gain.exponentialRampToValueAtTime(.00001,end)
   o.connect(g).connect(pan);o.start(t);o.stop(end+.018)
  }
 }
 function queue(){
  if(next<ctx.currentTime)next=ctx.currentTime+.04
  while(next<ctx.currentTime+.46){
   const i=step%6,j=Math.floor(step/6)%16,H=harmony[j],w=winter.value,s=spring.value
   const voice=melody[j][i],t=next+.011*Math.sin(step*1.37),repeat=step%192>=96
   if(i===0){
    note(H[0],t,.094,5.8,true)
    note(H[2],t+.081,.034,4.85,true)
   }
   if(j!==15){
    if(i===0||i===2||i===3||i===5&&repeat)note(H[([1,0,2,3,0,4])[i]],t+.02,i===0?.063:.045,4.28)
    if(i===4&&j%2===1)note(H[4]+12,t,.023,3.8)
   }
   if(voice){
    note(voice,t+.045,(i?.083:.102)*(1-w*.19),4.6+w-s*.94)
    if(s>0&&i===2)note(voice+12,t+.12,.022*s,2.1)
    if(i===0&&j%2===0)note(voice+12,t+.082,.009+.025*w,3.8)
    if(repeat&&i===3)note(H[3]+12,t+.087,.026,3.1)
   }
   step++
   next+=.428+.075*w-.057*s+.009*Math.cos(step*.77)+(j===15?.039:0)
  }
 }
 let fadeTimer
 function playback(){
  clearInterval(timer);clearTimeout(fadeTimer)
  if(document.hidden){ctx.suspend();return}
  if(!enabled){fadeTimer=setTimeout(()=>ctx.suspend(),1200);return}
  ctx.resume()
  queue();timer=setInterval(queue,150)
 }
 document.addEventListener('visibilitychange',()=>{if(ctx)playback()})
 return {toggle(){
  if(!ctx)init()
  enabled=!enabled
  main.gain.setTargetAtTime(enabled?.65:0,ctx.currentTime,.19)
  playback()
  return enabled
 },chime(k){if(enabled)note([74,76,78,81,83][k%5],ctx.currentTime,.044,3.8)}}
}
