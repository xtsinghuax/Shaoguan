import {T,PI,space,lift,box,block,put,slab,strip,rod,cyl,plane,sign,near,cement,granite,plates,plain,white,rand,choose,asphalt,glass,darkglass} from './base.js'
import {land,pave} from './terrain.js'
import {exercise as E,dormStep as R,library as L} from './campusLevels.js'
import {guard,steps,ribbonBed,solar,shrub} from './campusDetails.js'
import {tree as plant} from './park.js'
import {palm} from './palms.js'
import {letters} from './facadeParts.js'
const chalk=0xf7f3ec,metal=0x9aa6a7,gold=0xf0cd56,maroon=0x963934,navy=0x273857
function gymEntry(){
 lift();space(E.x,E.z,E.a)
 const b=10.6,h=11.11
 // The entrance stands on a low brown plinth with two outward staircases.
 steps(-33.38,0,1,0,3,.43,14.46,b,h,0xa7735e)
 box(-30.44,h-.39,0,3.37,.839,14.49,0xb68c77,granite)
 box(-29.42,13.42,0,.53,4.68,14.53,0x23414a,darkglass)
 for(let i=-6;i<=6;i++)box(-29.716,13.47,1.093*i,.052,4.52,.063,metal)
 for(let j=0;j<3;j++)box(-29.741,11.12+j*1.56,0,.063,.084,14.34,metal)
 box(-29.81,13.71,0,.19,.237,4.68,metal)
 for(let s of [-1,1]){
  box(-32.79,10.94,7.226*s,1.41,.681,.145,0xb48a72,cement)
  block(-32.79,7.226*s,1.4,.151,11.24)
  box(-29.81,12.38,2.21*s,.197,2.43,.195,metal)
  box(-29.88,12.32,.13*s,.039,.49,.056,0xd8d9d9)
  box(-29.826,12.35,s*1.11,.021,.081,2.12,0xc1d8e2)
  for(let k of [3.22,6.85]){
   box(-31.14,13.34,s*k,.49,4.51,.58,chalk,plates)
   box(-31.14,11.24,s*k,.56,.26,.64,0x3b4243)
   block(-31.14,s*k,.55,.62,15.5)
  }
  // A masonry stringer follows each run and the small landing between them.
  for(let [v,y] of [[7.22,11.11],[12.62,13.09]]){
   steps(-30.51,v*s,0,s,12,.36,3.12,y,y+1.98,0x98604e,5.16)
   const angle=-s*Math.atan2(1.98,4.32)
   for(let [liftBy,dep,col] of [[-.16,1.03,chalk],[.261,.102,maroon],[.393,.123,chalk]]){
    put(new T.BoxGeometry(),-32.023,y+.99+liftBy,s*(v+2.16),.231,dep,4.841,col,plain,0,angle)
   }
   for(let j=0;j<12;j++){
    const top=y+.165*(j+1)
    box(-32.053,(b+top)/2,s*(v+j*.36+.18),.2,top-b,.36,chalk,plates)
   }
   for(let x of [-32.085,-29.175]){
    rod(x,y+.98,s*v,x,y+2.96,s*(v+4.32),.043,metal)
    for(let j=0;j<4;j++)cyl(x,y+.672+j*.66,s*(v+j*1.44),.039,.59,metal)
   }
  }
  box(-30.59,11.83,s*12.08,3.14,2.58,1.09,0xd7bfae,granite)
  box(-32.07,13.21,s*12.08,.208,.54,1.098,chalk)
  box(-32.19,13.37,s*12.08,.051,.12,1.098,maroon)
  rod(-32.085,14.07,s*11.54,-32.085,14.07,s*12.62,.043,metal)
  block(-32.081,s*14.74,.194,15.071,15.8)
  box(-30.43,12.8,s*19.59,3.455,4.61,5.31,chalk,plates)
  box(-30.63,15.094,s*19.59,3.35,.067,5.31,0xc4a693,granite)
  guard(-32.13,15.11,s*17,-32.13,15.11,s*22.18)
  guard(-32.13,15.11,s*22.18,-28.99,15.11,s*22.18)
  box(-29.32,16.46,19.52*s,.46,2.72,3.07,0x3b515b)
  box(-29.569,16.51,19.51*s,.068,2.66,.091,metal)
 }
 box(-30.65,15.51,0,3.67,.54,15.14,chalk)
 box(-32.44,15.869,0,.281,.66,15.2,chalk,plates)
 box(-32.58,15.66,0,.066,.074,15.14,maroon)
 block(-29.397,0,.542,44.46,18.2)
 // The return wall at the end of the lane has inset public notice panels.
 for(let i=0;i<6;i++){
  let v=-26.1+6.1*i
  box(-38.83,11.92,v,.29,2.73,6.11,chalk,cement)
  box(-38.83,13.35,v,.48,.14,6.14,0x6f6e6b)
  box(-38.66,11.98,v,.108,1.71,4.89,0xb0443c)
  box(-38.58,11.956,v,.066,1.453,4.67,0xecdccb)
  for(let j=0;j<4;j++)box(-38.54,11.47+.27*j,v,.04,.061,3.57+.39*rand(),0xb1978b)
  block(-38.83,v,.34,6.128,13.44)
 }
 space()
 lift(land);space(E.x,E.z,E.a)
 pave(-35.295,.5,6.41,77,.038,0xcbc9c5,asphalt,0,6,.553)
 for(let u of [-38.21,-32.52]){
  for(let [v,l] of [[-20.3,25.46],[20.91,23.11]])pave(u,v,.129,l,.061,gold,plain,0,5,.647)
 }
 space()
}
function workout(){
 // Local +v follows the long wall of the old library. The gym stands beyond the far end.
 lift(10.6);space(L.x,L.z,L.a)
 slab(-11.67,12.47,15.38,37.41,.044,0xbc7666,cement,0,4.7)
 slab(-8.31,13.69,6.42,30.72,.063,0xd4b886,cement,0,4.16)
 for(let u of [-11.58,-5.035])box(u,.104,13.68,.133,.192,30.94,0xbdb4a4)
 for(let v of [-1.734,29.12])box(-8.31,.104,v,6.64,.184,.149,0xb7aaa0)
 const bars=12
 for(let i=0;i<bars;i++){
  const v=.316+i*2.42,h=2.012+Math.floor(i/3)*.14
  cyl(-8.41,1.319,v,.067,2.66,navy,.067,8)
  cyl(-8.41,.288,v,.098,.47,0x344b71)
  if(i!==bars-1)rod(-8.41,h,v,-8.41,h,v+2.42,.042,0xf1c44e)
  block(-8.41,v,.179,.179,2.67)
 }
 // The walkway runs between palms, bars and a separate row of tree-shaded marked bays.
 slab(-19,12.16,8.48,37.6,.052,0xa3a29e,asphalt,0,6.24)
 for(let x of [-22.75,-15.23])slab(x,12.16,.121,37.61,.066,gold,plain)
 slab(-27.34,12.17,8.07,37.59,.05,0x997872,cement,0,5)
 for(let i=0;i<=12;i++)slab(-27.02,-5.97+3.025*i,7.36,.075,.066,0xf0e1be)
 for(let x of [-30.69,-23.38])slab(x,12.16,.072,36.37,.065,0xf0e1be)
 for(let i=0;i<4;i++)solar(-12.53,0,-1.14+i*9.71,-PI/2)
 for(let i=0;i<5;i++){
  const v=-2.99+6.044*i
  box(-25.39,.134,v,2.41,.174,2.22,0xb89c83)
  slab(-25.39,v,2.27,2.08,.226,0x68824a)
  block(-25.39,v,2.408,2.22,.25)
  plant(-25.39,v,1.56+rand()*.42)
 }
 for(let x of [-30.18,-24.05])for(let v of [22.09,29.62])cyl(x,1.242,v,.053,2.55,0x545e64)
 for(let s of [-1,1])put(new T.BoxGeometry(),-27.1+1.73*s,2.731,25.84,3.57,.105,8.46,0xe37c3f,plain,0,0,-s*.169)
 // Masonry retaining wall, raised grass and screened library windows visible from the gym balcony.
 box(-4.21,.59,14.1,.437,1.352,34.38,0x827e70,cement)
 box(-4.21,1.241,14.1,.502,.181,34.52,0xb9b6a0)
 box(-1.948,.601,14.1,4.116,1.256,34.37,0x779655,cement)
 block(-4.18,14.1,.509,34.51,1.44)
 block(-1.948,14.1,4.116,34.37,1.44)
 for(let j=0;j<12;j++){
  const v=.67+j*2.91
  shrub(-2.84,1.566,v,1.019,0x648842,.69,true)
  if(j%3===1){
   cyl(-2.34,2.016,v,.088,1.65,0x655346)
   shrub(-2.34,3.313,v,1.31,0x6e973f,1.23,true)
  }
 }
 for(let i=0;i<19;i++)box(-4.45,.42+(i%2)*.4,-1.952+i*1.787,.14,.354,1.751,i%2?0x73796a:0x8e897b,cement)
 for(let j=0;j<4;j++){
  let h=1.22+3.81*j
  box(-.38,h+1.988,20.91,.55,3.84,41.66,0xe3e1d2,plates)
  box(-.672,h+2.115,20.91,.048,1.901,40.67,0x414e4f)
  box(-.717,h+2.43,20.91,.066,.101,40.69,metal)
  box(-.733,h+.652,20.91,.12,.23,41.68,0xb2b5a9)
  for(let k=0;k<=49;k++)box(-.721,h+2.096,.61+k*.827,.104,2.08,k%5?.072:.226,chalk)
 }
 for(let v of [.18,41.74])box(-.732,9.07,v,.16,15.96,.233,0x729c77)
 block(-.36,20.91,.92,41.65,16.5)
 space()
 for(let j=0;j<6;j++)palm(...L.at(-14.17,-3.78+6.21*j),.83+rand()*.163)
 lift(land)
 for(let u of [-22.75,-15.23]){
  const [x,z]=L.at(u,-6.66),[X,Z]=L.at(u,-13.35)
  const c=Math.atan2(z-Z,X-x),d=Math.hypot(X-x,Z-z)
  pave((x+X)/2,(z+Z)/2,d,.135,.061,gold,plain,c,6,.51)
 }
 lift()
}
export function stairLink(){
 lift();space(R.x,R.z,R.a)
 steps(0,0,1,0,10,1.279,4.28,11.2,12.74,0xafa79b)
 for(let s of [-1,1])guard(0,11.32,s*2.11,12.79,12.86,s*2.11,true)
 space()
}
export function exerciseZone(){gymEntry();workout();stairLink()}
