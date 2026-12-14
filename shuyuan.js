// The four academy ranges follow OSM ways 1471822547–50. The terraces are inferred from the front photograph.
import {T,PI,space,lift,box,block,put,slab,rod,cyl,near,cement,granite,plates,plain,white,rand,choose} from './base.js'
import {academyHill as A,hillStart as base,hillMiddle as mid,hillWing as wing,hillTop as top,hillFlights} from './campusLevels.js'
import {tree} from './campusGrounds.js'
import {land,pave} from './terrain.js'
import {letters} from './facadeParts.js'
import {guard,steps,ribbonBed,shrub,solar,blossomTree} from './campusDetails.js'
const wall=0xe5e1d7,blue=0x3f4a55,dark=0x493333,tile=0x48525b,stone=0xc1c4c3,copper=0x82473d
function room(u,v,w,d,h,front=false){
 const b=v+d/2
 box(u,.16,v,w+.68,.44,d+.7,0x938e81,cement)
 box(u,h/2+.18,v,w,h,d,wall,cement)
 box(u,.57,v,w+.14,.87,d+.14,0x818b90,plates)
 for(let s of [-1,1]){
  let x=u+s*(w/2-.19)
  box(x,h/2,v,.44,h+.83,d+.52,0xe4e1d7,cement)
  box(x,h+.28,v,.74,.24,d+.77,0x60636a)
  for(let side of [-1,1]){
   const l=Math.hypot(d/2,2.19)
   put(new T.BoxGeometry(),x,h+1.24,v+side*d*.25,.46,2.27,l,wall,cement,0,side*Math.atan2(2.14,d/2),0,true)
  }
 }
 // Concave section, curved-up corners, paired ridge caps and individual near-field tile ribs.
 const y=(x,t)=>h+2.79*(1-t)**1.53+.388*Math.pow(Math.abs(x)/(w*.5+.49),8)*(.6+t)
 for(let side of [-1,1]){
  const g=new T.PlaneGeometry(1,1,24,7),p=g.attributes.position
  for(let i=0;i<p.count;i++){
   let x=p.getX(i)*(w+1.1),t=.5-p.getY(i)
   p.setXYZ(i,side*x,y(x,t),side*t*(d/2+.8))
  }
  g.computeVertexNormals()
  put(g,u,0,v,1,1,1,tile,plain)
  box(u,h-.085,v+side*(d/2+.11),w+.24,.37,1.22,dark)
  for(let i=-12;i<12;i++){
   const x=i*(w+1.06)/24,X=(i+1)*(w+1.06)/24,z=v+side*(d/2+.78)
   rod(u+x,y(x,1),z,u+X,y(X,1),z,.106,0x363f49,undefined,6)
  }
  near(118)
  for(let x=-w/2-.34;x<w/2+.38;x+=.267){
   const e=v+side*(d*.5+.8)
   for(let i=0;i<4;i++){
    let a=i*.25,b=a+.25
    rod(u+x,y(x,a)+.025,v+(e-v)*a,u+x,y(x,b)+.025,v+(e-v)*b,.053,0x727879,undefined,5)
   }
  }
  near()
 }
 rod(u-w/2-.91,h+2.89,v,u+w/2+.91,h+2.89,v,.188,0x373f46,undefined,8)
 for(let s of [-1,1]){
  const x=u+s*w/2
  rod(x,h+2.88,v,x+.88*s,h+3.68,v,.214,tile,.096)
  box(x+s*.42,h+3,v,.71,.44,.299,tile)
 }
 for(let j=0,n=Math.round(w/6);j<n;j++){
  const x=u-w/2+w*(j+.5)/n
  if(front&&Math.abs(x)<5)continue
  box(x,2.21,b+.058,2.11,1.83,.13,0x493234)
  box(x,2.24,b+.127,1.87,1.52,.031,0x242a2e)
  for(let k=-4;k<=4;k++)box(x+k*.201,2.25,b+.164,.053,1.54,.089,0x683f33)
  box(x,3.19,b+.14,2.26,.17,.39,0x5b3e35)
  box(x,1.29,b+.141,2.21,.158,.34,0x99948e)
 }
 if(!front)return
 box(0,2.51,b+.078,9.59,4.91,.28,dark)
 for(let i=-4;i<=4;i++){
  let x=i*.842
  box(x,1.87,b+.22,.797,3.43,.12,0x673630)
  box(x,2.29,b+.289,.67,2.1,.051,0x283239)
  for(let j=-2;j<=2;j++)box(x+j*.125,2.36,b+.333,.029,2.16,.036,0x764138)
  for(let j=0;j<3;j++)box(x,1.54+j*.826,b+.336,.731,.043,.047,copper)
 }
 for(let s of [-1,1]){
  const x=s*4.33
  cyl(x,2.33,b+.522,.208,4.6,0x69342f)
  cyl(x,.362,b+.522,.299,.481,stone,.235,10,cement)
  box(x,2.25,b+.761,.474,3.77,.097,0x732e2b)
  for(let k=0;k<5;k++)box(x,4.31+k*.119,b+.61,.72+k*.41,.145,.56+k*.177,0x6b3a33)
 }
 box(0,4.255,b+.79,5.04,1.185,.171,0x673b33)
 box(0,4.255,b+.885,4.88,1.031,.055,0x4d302c)
 letters(0,4.27,b+.931,4.09,.912,'院 书 江 北','#eec477')
}
function stair(){
 // Physical nosings and handrails match the walking profile in campusLevels.
 for(let [v,d,n,b,t] of hillFlights){
  for(let s of [-1,1]){
   steps(3.4*s,v,0,-1,n,d/n,4.55,b,t,0xacaea9,.39)
   guard(5.73*s,b+.09,v,5.73*s,t+.09,v-d,true)
  }
  ribbonBed(0,b+.32,v,0,t+.32,v-d,1.035,[0xb4c134,0x8dae22,0xbec646])
  if(v!==25.26){
   box(0,t-.16,v-d-.805,11.46,.39,1.61,0xc2beb5,cement)
   for(let s of [-1,1])guard(5.73*s,t+.09,v-d,5.73*s,t+.09,v-d-1.61,true)
   shrub(0,t+.53,v-d-.76,1.08,0x94ae24)
  }
 }
 block(0,29.24,1.99,17.48,mid+1.3)
 box(0,mid-.26,18.25,11.44,.584,4.5,stone,granite)
 for(let s of [-1,1]){
  steps(5.72*s,18.25,s,0,15,.432,4.5,mid,wing,0xb8bbb9,1.03)
  box(14.47*s,wing-.41,18.24,4.51,.89,4.49,stone,granite)
  steps(14.47*s,16,0,-1,14,.42,4.5,wing,top,0xb8bbb9,.7)
  for(const v of [16.02,20.5])guard(5.72*s,mid+.09,v,12.2*s,wing+.09,v,true)
  guard(12.2*s,wing+.09,20.5,16.72*s,wing+.09,20.5,true)
  guard(16.72*s,wing+.09,20.5,16.72*s,wing+.09,16,true)
  for(let u of [12.2,16.72])guard(u*s,wing+.09,16,u*s,top+.09,10.12,true)
  guard(16.72*s,top+.09,10.12,21.98*s,top+.09,10.12,true)
  guard(21.98*s,top+.09,10.12,21.98*s,top+.09,-1,true)
  box(14.45*s,15.11,20.39,4.62,9.88,.19,0xb2b5b6,plates)
  block(14.45*s,20.51,4.62,.186,wing)
  for(let j=0;j<15;j++){
   const y=mid+(wing-mid)*(j+1)/15
   box((5.72+j*.432+.216)*s,(y+10.05)/2,20.4,.439,y-10.05,.18,0xa2a7a8,plates)
  }
  for(let j=0;j<9;j++){
   const v=21.48+j*1.94,t=mid-(j+.35)*(mid-base)/9
   box(s*5.69,(t+9.81)/2,v,.27,t-9.55,1.99,0xaeb4b6,plates)
  }
 }
 box(0,18.81,15.84,24.44,7.14,.291,0xa3acb0,plates)
 block(0,15.98,24.41,.23,top)
 for(let i=-6;i<=6;i++)box(i*1.93,19.99,15.999,.026,4.72,.025,0x7f898b)
 for(let i=0;i<5;i++)box(0,18.24+i*.91,16,24.39,.026,.021,0x798587)
 box(0,20.01,16.044,7.19,2.168,.225,0xeee9de,granite)
 box(0,20.01,16.172,6.86,1.84,.051,0xe0ddd6,cement)
 letters(0,20.01,16.212,4.85,1.04,'北 江 书 院','#bc9049')
 box(0,top-.088,12.96,24.4,.246,6.03,0xe6e3da,granite)
 guard(-12.16,top+.08,15.966,12.16,top+.08,15.966,true)
 box(0,top-.18,4.78,43.96,.424,10.68,0xd1cfc6,granite)
 for(let s of [-1,1]){
  ribbonBed(8*s,top+.4,1.95,18.4*s,top+.4,1.95,.841,[0x688333,0x7e9732,0x8f9e23],true)
  block(13.1*s,1.95,11.27,1.35,top+1)
  solar(s*18.45,top,8.18,-s*PI/2)
  for(let i=0;i<3;i++){
   const u=s*(19.46+rand()*1.97),v=13.3+i*7.71
   blossomTree(u,land(...A.at(u,v)),v,.89+rand()*.43,i%2===0)
  }
 }
}
export function shuyuan(){
 lift();space(A.x,A.z,A.a)
 stair()
 lift(top)
 room(0,-5.23,22.62,10.45,5.15,true)
 room(0,-32,44.25,14.6,5.45)
 for(let s of [-1,1])room(16.66*s,-12.51,10.49,24.82,4.18)
 block(0,-5.1,22.81,10.54,7.73)
 for(let s of [-1,1])block(16.66*s,-12.51,11.15,25.58,4.51)
 space()
 for(let s of [-1,1]){
  const [x,z]=A.at(14.82*s,30.855)
  lift(land);pave(x,z,18.41,20.67,-.012,0x92a649,cement,A.a,3,.31)
  lift()
  space(A.x,A.z,A.a)
  for(let j=0;j<11;j++){
   let u=s*(6.41+j*.943),v=22.4+rand()*2.1
   shrub(u,land(...A.at(u,v))+.34,v,.961,choose([0x759036,0x4b7938,0x8b9f38]),.65,j%2===1)
  }
  box(s*11.29,12.948,20.72,11.15,5.45,.37,0x737871,cement)
  box(s*11.29,15.63,20.76,11.21,.198,.54,0x989b88)
  block(s*11.29,20.8,11.18,.47,16)
  for(let j=0;j<5;j++)for(let i=0;i<10;i++){
   box(s*(6.32+i*1.09+.25*(j%2)),13.35+j*.435,20.915,1.032,.39,.168,choose([0x636967,0x71736d,0x5c6262]),cement)
  }
  space()
  for(let j=0;j<8;j++)tree(...A.at(s*(24.65+rand()*2.78),32-j*6.28),1.39+rand()*.71)
  for(let j=0;j<5;j++)tree(...A.at(s*(1.1+j*5.42),-45.78+rand()*2.22),2.72+rand()*.69)
 }
 lift(land)
 for(let s of [-1,1]){
  const [x,z]=A.at(20.41*s,14.83)
  pave(x,z,7.64,12.75,-.017,0x98aa61,cement,A.a,3,.36)
  pave(...A.at(23.31*s,4.5),2.83,15.6,.014,0xa8b18b,cement,A.a,4.2,.52)
 }
 lift(base);space(A.x,A.z,A.a)
 slab(0,42.11,24.7,8.22,.047,0xc97558,cement,0,4.2)
 for(let s of [-1,1])solar(s*9.2,0,43.84,-s*1.64)
 space();lift()
}
