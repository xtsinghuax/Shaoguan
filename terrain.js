import {T,put,box,rod,plain,cement,granite,lift,PI,clamp,block,space,slab} from './base.js'
import {campusLevel,academyHill as A,smooth,courts as C,clinicStair as K,eastGate as E,wingAt,mediaFrame as M,flowerV,lowStand as B,southRoad as R,cornerStep as J} from './campusLevels.js'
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
 flight(227.36,-103.83,-.004,3.62,22.58,7.15,8.31,8,0,3.81),
 flight(253.33,-103.25,0,3.12,3.31,7.15,8.31,7)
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
 // The red court has a vertical western edge level with the full upper landing.
 // The laboratory terrace ends under the retaining curb. Only the stair opening slopes.
 const west=soft(w,96.07,99.07)
 const edge=soft(w,48.28,63.8)
 const start=mix(198,198.18-14.58*west,edge),end=mix(214,199.38,edge)
 h=mix(h,7.15,ramp(x,start,end))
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
 // A low bank borders the flat rear lawn, with a short connection from the green path.
 if(x>238&&x<318&&w>36&&w<158){
  const y=7.15+1.16*soft(x,253.33,256.45)+2.29*soft(x,287,310)
  h=mix(h,y,soft(x,238,244)*(1-soft(x,307,318))*soft(w,36,66)*(1-soft(w,140,158)))
 }
 const flank=soft(w,embankment(x),embankment(x)+27)*soft(x,261,290)*(1-soft(x,347,377))
 h+=16.6*flank
 return h*soft(w,.91,9.6)
}
export function land(x,z){return campusLevel(x,z,terrace(x,z,profile(x,z),false),false)}
// Coarse base meshes are recessed under the stair treads and vertical retaining walls.
export function baseSkin(x,z){
 let y=land(x,z)
 if(x>94&&x<119&&z< -169&&z> -202){
  const u=R.u(x,z),v=R.v(x,z)
  if(u>J.u-.21&&u<J.w+.14&&v<J.v+.167&&v>J.back-.173)y-=.363
 }
 if(x>319&&x<381&&z> -315&&z< -261)y-=.6*smooth(x,319,328)*(1-smooth(x,372,381))*smooth(z,-315,-307)*(1-smooth(z,-269,-261))
 if(x>210&&x<355&&z> -73&&z<9){
  const u=E.u(x,z),v=E.v(x,z)
  if(v> -43&&v< -4&&Math.abs(u)<8.21||v>24&&v<33&&u> -33&&u<39)y-=.37
  if(v>24&&v<30&&u>-23.8&&u<29.8)y=Math.min(y,-.18)
  if(x<248&&wingAt(x,z)[0]<2.03)y-=.42
  if(u>7.5&&u<17.78&&v> -42&&v< -4)y-=.4*smooth(u,7.5,9.1)*(1-smooth(u,15.7,17.78))
 }
 if(x>102&&x<155&&z< -143&&z> -195){
  const u=-M.u(x,z),v=M.v(x,z)
  if(u>21&&u<39&&Math.abs(v-flowerV)<5.85)y-=.35
 }
 if(x>191&&x<215&&z> -102&&z< -94)y-=.531*smooth(x,191,196)*(1-smooth(x,210,215))*smooth(z,-102,-99)*(1-smooth(z,-96,-94))
 if(x>310&&x<417&&z<-114&&z> -190&&Math.abs(B.u(x,z))<48.6&&Math.abs(B.v(x,z))<4.61)y-=.442
 if(z< -229&&z> -309&&x>273&&x<333){
  let u=Math.abs(A.u(x,z)),v=A.v(x,z)
  if(v>-3&&v<41&&u<22.3)y-=(1-smooth(u,19,22.3))*smooth(v,-3,.2)*(1-smooth(v,38.1,41))*(u<7||v<23?9.7:1.9)
 }
 if(x>123&&x<179&&z< -197&&z> -246){
  const u=C.u(x,z),v=C.v(x,z)
  if(Math.abs(v-K.v)<5&&u>=K.x-2&&u<60.4)y-=(1-smooth(Math.abs(v-K.v),2.46,5))*smooth(u,K.x-2,K.x+.28)*(1-smooth(u,58.2,60.38))*.656
 }
 return y
}
export function walkHeight(x,z){return campusLevel(x,z,terrace(x,z,profile(x,z),true),true)}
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
