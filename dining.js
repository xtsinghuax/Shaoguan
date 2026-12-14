import {T,PI,space,lift,box,block,put,slab,rod,cyl,plane,near,cement,granite,plates,plain,white,rand,choose,asphalt} from './base.js'
import {land,pave,road} from './terrain.js'
import {letters} from './facadeParts.js'
import {guard,steps,ribbonBed,solar} from './campusDetails.js'
import {canteen as D,courts as C,lowerCourt,upperCourt,clinicLevel,diningLevel,clinicStair as B} from './campusLevels.js'
import {tree} from './campusGrounds.js'
const cream=0xe5e0d6,sand=0xafa49a,silver=0xa7abad,blue=0x3166aa,bronze=0x5e4835
function waveRoof(s){
 const start=.69,strip=26.77/34
 const y=u=>14.62+1.81*Math.sin((u-1.01)*.217)
 for(let i=0;i<34;i++){
  const u=start+i*strip,v=u+strip,m=s*(u+v)*.5,k=(y(u)+y(v))*.5,r=s*Math.atan2(y(v)-y(u),strip)
  const w=Math.hypot(strip,y(v)-y(u))+.029
  put(new T.BoxGeometry(),m,k,-16,w,.24,33.35,0x99a6a8,plain,0,0,r)
  box(m,(k+12)/2,-.236,strip+.02,k-12,.173,0xcbc6bf,cement)
  put(new T.BoxGeometry(),m,k,.763,w,.449,.327,0xf1eede,plain,0,0,r)
  put(new T.BoxGeometry(),m,k-.354,.712,w,.138,.175,0x919593,plain,0,0,r)
  if(i%3===1)rod(m,13.33,.232,m+.59*s,k-.38,.459,.044,0x888685)
 }
}
export function diningFront(){
 lift(diningLevel);space(D.x,D.z,D.a)
 // Twin wave roofs, screened middle bays and the two stone wings visible from the upper courts.
 box(.52,6.61,-6.16,51.3,13.4,11.21,0xd3cec3,plates)
 box(0,1.85,-.279,24.41,3.74,.33,0x4b5c60)
 for(let i=-8;i<=8;i++){
  const x=i*1.45
  box(x,1.94,-.106,.086,3.78,.143,0xd2cbc0)
  if(i%4===0)box(x,2,.02,.449,4.26,1.66,sand,plates)
 }
 box(0,3.01,-.091,23.61,.101,.13,silver)
 box(0,4.11,.98,25.24,.39,4.92,0xa3abae)
 box(0,4.19,3.46,25.24,.17,.12,0xc5cbd0)
 for(let i=-4;i<=4;i++)box(i*3.04,4.32,.96,.077,.078,4.78,0xdddbce)
 for(let level=0;level<2;level++){
  const y=6.88+level*4.36
  box(0,y,-.419,24.02,3.49,.196,0x65696a)
  for(let i=-17;i<=17;i++)box(i*.695,y,-.245,.058,3.48,.089,0xf1eee5)
  for(let i=-6;i<=6;i++)box(0,y+i*.278,-.081,24.18,.096,.263,i%2?0xdfdfdb:0xcacac3)
  box(0,y-2.157,-.185,24.33,.78,.411,0xabaaa4)
 }
 for(let i=-3;i<=3;i++){
  const x=i*3.99
  box(x,8.98,.121,.281,9.61,.409,0xe6e4df)
 }
 box(0,13.78,-.19,24.68,.429,.81,0xf1eee4)
 for(let s of [-1,1]){
  waveRoof(s)
  box(s*16.48,7.5,-.13,8.62,15.05,2.02,0xc2b9ad,plates)
  for(let i=0;i<7;i++)box((13.02+i*1.046)*s,14.45,.918,.644,.559,.14,0xf0eae3)
  for(let i=0;i<10;i++)box(s*20.2,4.65+i*.956,.921,.58,.676,.159,0xcfc9c2)
  for(let k=0;k<3;k++)box(23.13*s,4.4+k*4.04,-.33,5.35,.242,.65,0xb6aca1)
  cyl(s*18.8,1.08,1.02,.115,2.19,0x57452f)
  ribbonBed(s*18.8,2.06,1.01,s*18.84,2.11,1.11,1.14,0x57733c)
  ribbonBed(s*12.27,.47,1.24,s*23.15,.47,1.24,.86,[0x507534,0x87a836],true)
  block(s*17.7,1.16,11.23,1.45,1.34)
  // The right approach wraps behind the trees and retains a high terrace.
  guard(s*12.1,.066,2.74,s*24.06,.066,2.74,false,true,1.02,0x374851)
 }
 for(let [x,msg] of [[17.31,'一粥一饭'],[15.13,'当思来之不易'],[-15.13,'半丝半缕'],[-17.31,'恒念物力维艰']])
  letters(x,12.14-msg.length*.67,.934,1.53,msg.length*1.32,msg,'#f3d293')
 letters(0,5.331,3.488,11.62,1.94,'敬 廉 楼','#503928')
 block(0,-5.91,51.19,11.01,14.61)
 // The forecourt landing and broad stair are level with the canopy arcade.
 lift()
 steps(0,3.86,0,-1,8,.42,20.32,upperCourt,diningLevel,0xd9c4aa,.45)
 for(let s of [-1,1])guard(s*10.31,upperCourt+.09,3.86,s*10.31,diningLevel+.06,.5,false)
 space()
}
export function courtDetail(){
 lift();space(C.x,C.z,C.a)
 steps(24.38,43.59,0,-1,5,.502,32.59,lowerCourt,upperCourt,0xd0b795)
 for(let s of [8.018,40.74])guard(s,lowerCourt+.09,43.59,s,upperCourt+.07,41.08,false)
 for(let side of [-1,1]){
  let x=side===1?40.98:6.63
  for(let j of (side<0?[39.8,64.26,90.46]:[17.2,39.8,64.26,90.46])){
   const y=j>42?lowerCourt:upperCourt
   cyl(x,y+4.35,j,.124,8.72,0xe9eae8,.085)
   box(x,y+8.67,j,.185,.152,3.26,silver)
   for(let k=-2;k<=2;k++){
    put(new T.BoxGeometry(),x,y+8.78,j+k*.646,.247,.504,.593,0x464d55,plain,0,0,-side*.421)
    box(x-.13*side,y+8.708,j+k*.646,.061,.258,.474,white)
   }
   diskPost(x,j)
  }
 }
 space()
 // Lane and its retaining edge beside the sports ground.
 lift((x,z)=>Math.abs(C.v(x,z)-B.v)<3.37?lowerCourt:land(x,z));space(C.x,C.z,C.a)
 pave(45.38,49,7.7,97,.052,0xcdcaca,asphalt,0,6,.454)
 lift(land)
 pave(41.81,49,.134,96,.068,0xfada7e,plain,0,6,.46)
 for(let [a,b] of [[1,B.v-3.06],[B.v+3.06,97]])pave(48.93,(a+b)/2,.134,b-a,.068,0xfada7e,plain,0,6,.46)
 pave(57.43,B.v,6.71,53.14,.012,0xa0b07e,cement,0,4,.343)
 pave(57.03,B.v,12.24,18.91,.031,0xbabcb2,granite,0,5,.39)
 pave(61.53,85.96,5.49,18.74,.024,0xc7c6bb,granite,0,6,.44)
 space()
 for(let j=0;j<=10;j++){
  const v=4.9+8.31*j
  if(j!==5&&j!==8)tree(...C.at(50.9+.34*Math.sin(j),v),1.36+rand()*.45)
  if(j>5)tree(...C.at(1.52,v+1.56),1.61+rand()*.53)
  else tree(...C.at(-13.8,v+1.16),1.36+rand()*.41)
 }
 lift();space(C.x,C.z,C.a)
 // The clinic occupies a higher terrace than the basketball courts. Leave an opening at the stepped link.
 const run=B.n*B.run,mid=(clinicLevel+lowerCourt)/2
 for(let k=0;k<2;k++){
  const u=B.x+k*(run+B.landing),b=k?mid:lowerCourt,t=k?clinicLevel:mid
  steps(u,B.v,1,0,B.n,B.run,2*B.half,b,t,0xc9bbaa,.69)
  for(let s of [-1,1]){
   const v=B.v+s*B.half
   guard(u,b+.083,v,u+run,t+.083,v,true)
   if(!k)guard(u+run,t+.076,v,u+run+B.landing,t+.076,v,true)
  }
 }
 box(B.x+run+B.landing*.5,mid-.279,B.v,B.landing+.02,.621,2*B.half,0xcebda2,granite)
 box(B.x-1.27,lowerCourt-.097,B.v,2.577,.311,5.12,0xbbb19e,granite)
 for(let s of [-1,1])for(let i=0;i<18;i++){
  const u=B.x+.319+i*.64,v=B.v+2.39*s,y=land(...C.at(u,B.v))
  box(u,y-.519,v,.683,1.34,.286,0xbfb09b,cement)
 }
 box(B.x+2*run+B.landing+.899,clinicLevel-.216,B.v,1.817,.486,4.58,0xd2c8b6,granite)
 for(let [a,b] of [[6.5,38.27],[44.81,B.v-B.half],[B.v+B.half,93]]){
  const n=Math.ceil((b-a)/3.44),s=(b-a)/n
  for(let i=0;i<n;i++){
   const v=a+(i+.5)*s,h=land(...C.at(50.36,v)),low=land(...C.at(48.71,v))
   box(50.22,h-.78,v,.58,3.75,s+.027,0xd0c0a8,cement)
   box(50.22,h+1.13,v,.757,.161,s+.05,0xf1dfc2)
   guard(50.19,h+1.217,v-s*.5,50.19,h+1.217,v+s*.5,false,true,.969,0x37484b)
   // Horizontal ledges and a narrow green strip soften the stone bank.
   box(50.93,h+1.006,v,1.17,.238,s+.025,0x687c45,cement)
   block(50.91,v,1.431,s,1.32+h)
   for(let j of [-1,1])box(49.912,low+.53+.287*j,v,.044,.041,s,0xbaa88c)
  }
 }
 for(let [i,t] of [...'团结奉献友爱进步'].entries()){
  const v=45.95+i*2.61
  letters(49.868,4.65,v,1.17,.912,t,'#244e8b',-PI/2)
 }
 space();lift()
}
function diskPost(x,z){block(x,z,.267,.267,20.1)}
