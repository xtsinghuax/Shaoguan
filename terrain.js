import {T,put,box,rod,plain,cement,granite,lift,PI,clamp,block,space,slab} from './base.js'
// Relative grades only. The ramps, the stair flights and the player share one function.
const mix=(a,b,t)=>a+(b-a)*t
const ramp=(x,a,b)=>clamp((x-a)/(b-a))
const soft=(x,a,b)=>{let t=ramp(x,a,b);return t*t*(3-2*t)}
function flight(x,z,a,d,w,b,t,n,landing=0,apron=0){
 return {x,z,a,d,w,b,t,n,landing,apron,cs:Math.cos(a),sn:Math.sin(a),run:(d-landing)/n}
}
export const stairs=[
 flight(120.08,-95.56,-1.076,3.31,10.8,.55,1.35,7),
 flight(141.4,-81.45,0,12.7,7.95,1.35,4.15,20,2.1),
 flight(183.6,-104.17,-.016,15.8,10.12,4.15,7.15,20,3.2),
 flight(227.36,-103.83,-.004,3.62,22.58,7.15,8.31,8,0,3.81)
]
function stepAt(s,u,snap){
 let {d,n,b,t,run,landing}=s
 let i=u/run
 if(landing&&i>n/2)i=Math.max(n/2,(u-landing)/run)
 return mix(b,t,clamp((snap?Math.ceil(i):i)/n))
}
function terrace(x,z,h,snap){
 for(let s of stairs){
  let dx=x-s.x,dz=z-s.z
  if(Math.abs(dx)>24||Math.abs(dz)>18)continue
  let u=dx*s.cs-dz*s.sn,v=Math.abs(dx*s.sn+dz*s.cs)
  if(u< -1.9||u>s.d+s.apron+1.48||v>s.w*.5+2.45)continue
  const deck=stepAt(s,u,snap)
  if(v<=s.w*.5&&u>=0&&u<=s.d+s.apron)return deck+(snap?.04:0)
  let w=(1-soft(v,s.w*.5,s.w*.5+2.45))*soft(u,-1.9,0)*(1-soft(u,s.d+s.apron,s.d+s.apron+1.48))
  h=mix(h,stepAt(s,u,false),w)
 }
 return h
}
export const embankment=x=>231.4+Math.max(0,x-317)*1.31
function profile(x,z){
 const w=-z
 if(w< -2)return 0
 // Entrance and lakeside. The flat lawn across the water ends at the palm promenade.
 let h=.55*soft(w,8,45)
 h=mix(h,.55,soft(x,18,40)*soft(w,3,11))
 h=mix(h,1.35,soft(x,73,88))
 const stop=.875*(z+95.56)+.485*(x-120.08)
 h=mix(h,.55,(1-soft(stop,0,3.3))*soft(w,65,79)*(1-soft(x,122,140)))
 h=mix(h,.55,soft(w,78,91)*(1-soft(x,105,118)))
 // Terrace at the laboratory. Keep the L-shaped building level all the way to its corner.
 let band=soft(w,49,76)
 h=mix(h,4.15,ramp(x,149-7.6*band,160-5.9*band))
 const west=soft(w,97.95,100.52)
 h=mix(h,7.15,ramp(x,198-14.4*west,214-14.6*west))
 // Rise along the road behind the laboratory and in front of the lecture theatre.
 h=mix(h,7.15,soft(w,107,134)*soft(x,106,141))
 h=mix(h,10.6,soft(w,158,181)*soft(x,57,101))
 h=mix(h,10.6,soft(w,193,246)*soft(x,46,80))
 h=mix(h,10.6,soft(x,247,299))
 h=mix(h,10.6,soft(w,144,163)*soft(x,221,248))
 // School housing and dining area gradually approach the upper courts.
 h=mix(h,3.24,soft(w,151,213)*(1-soft(w,219,246))*(1-soft(x,58,89)))
 h=mix(h,9.74,soft(w,210,265)*(1-soft(x,55,92)))
 h+=2.4*soft(w,270,342)*soft(x,87,115)*(1-soft(x,240,268))
 // Hill above the west bend of the running track and a separate wooded rise by the teaching blocks.
 h+=6.7*soft(x,250,278)*(1-soft(x,282,310))*soft(w,20,66)*(1-soft(w,123,158))
 const flank=soft(w,embankment(x),embankment(x)+27)*soft(x,261,290)*(1-soft(x,347,377))
 h+=16.6*flank
 return h*soft(w,-1,7.8)
}
export function land(x,z){return terrace(x,z,profile(x,z),false)}
export function walkHeight(x,z){return terrace(x,z,profile(x,z),true)}
export function pave(x,z,w,d,y,color,mat=plain,angle=0,s=1,step=1.28){
 if(Math.max(w,d)>91){
  const horizontal=w>d,span=(horizontal?w:d)*.5
  const cs=Math.cos(angle),sn=Math.sin(angle)
  const savedScale=s
  for(let s of [-1,1]){
   let u=s*span/2
   pave(x+u*(horizontal?cs:sn),z+u*(horizontal?-sn:cs),horizontal?span:w,horizontal?d:span,y,color,mat,angle,savedScale,step)
  }
  return
 }
 const g=new T.PlaneGeometry(w,d,Math.ceil(w/step),Math.ceil(d/step))
 put(g,x,y,z,1,1,1,color,mat,angle,-PI/2,0,[w/s,d/s],false)
}
export function road(x,z,X,Z,w,y,c,mt,s){
 pave((x+X)/2,(z+Z)/2,Math.hypot(x-X,z-Z),w,y,c,mt,Math.atan2(z-Z,X-x),s,.74)
}
export function buildSteps(){
 lift()
 for(let s of stairs){
  const {x,z,a,n,run,landing,b,t,w,apron,d}=s
  space(x,z,a)
  const tread=(u,r,y)=>{
   box(u+r/2,y-.154,0,r+.003,.394,w,0xcec9c0,cement)
   slab(u+r/2,0,r,w,.045+y,0xfff4dd,granite,0,5.5)
   box(u+.044,y+.046,0,.079,.014,w,0xeae5d8)
  }
  let u=0
  for(let j=1;j<=n;j++){
   tread(u,run,mix(b,t,j/n));u+=run
   if(landing&&j===n/2){tread(u,landing,(b+t)/2);u+=landing}
  }
  if(apron)tread(d,apron,t)
  for(let side of [-1,1]){
   const v=(w/2+.13)*side
   for(let j=0;j<n;j++){
    let l=j*run+(j>=n/2?landing:0),y=mix(b,t,(j+.62)/n)
    box(l+run/2,y-.21,v,run+.08,.79,.31,0xc9c3b5,cement)
    box(l+run/2,y+.18,v,run+.03,.067,.39,0xefeae0)
   }
   if(landing)box(d/2,(b+t)/2-.17,v,landing,.76,.31,0xd8d2c6,cement)
   block((d+apron)/2,v,d+apron,.29,t+.33)
  }
  space()
 }
 lift(land)
}
