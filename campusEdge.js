import {T,PI,space,lift,box,block,put,slab,strip,rod,cyl,plane,near,cement,granite,plates,plain,white,rand,choose,canvas,texture,lit,asphalt} from './base.js'
import {land,pave,road,stairs} from './terrain.js'
import {zone} from './schoolData.js'
import {tree} from './campusGrounds.js'
import {tree as plant} from './park.js'
import {guard,shrub,ribbonBed,blossomTree,solar} from './campusDetails.js'
import {stoneSeat} from './facadeParts.js'
const silver=0xb0b3ac,cream=0xe7e3db
// Fine grilles on the square-facing elevation and AC condensers under selected windows.
export function quadFacade(){
 lift(1.35);space(97.956,-38.1,PI/2)
 const c=canvas(192,112)
 c.fillStyle='#9fa5a2'
 for(let x=0;x<=192;x+=8)c.fillRect(x,0,1.69,112)
 for(let y of [4,38,78,108])c.fillRect(0,y,192,2)
 const grille=lit(texture(c),{alphaTest:.31,side:T.DoubleSide})
 for(let j=0;j<5;j++){
  const y=j*3.81
  for(let i=0;i<12;i++){
   const x=(i-5.5)*4.27
   plane(x,y+2.16,.269,3.67,2.11,white,grille)
   if(i%2||!j)continue
   box(x+1.22,y+.963,.62,1.07,.741,.519,0xb4b7b4)
   box(x+1.22,y+.963,.903,.99,.634,.039,0xd2d2ca)
   rod(x+1.35,y+.968,.91,x+1.35,y+.968,.947,.257,0x5c6667,undefined,13)
   near(88)
   for(let k=0;k<7;k++)box(x+1.36,y+.767+k*.069,.974,.531,.023,.02,0xadadab)
   near()
  }
  box(4.7,y+.557,.071,41.73,1.02,.174,0xcececa,cement)
 }
 for(let i=0;i<4;i++){
  let x=3.2+i*5.75
  box(x,1.83,.48,5.72,1.98,.22,0x92584a)
  box(x,1.81,.62,5.47,1.774,.109,0xe3dac9)
  for(let k=-2;k<=2;k++){
   box(x+k*1.01,1.789,.69,.948,1.357,.031,0xd8d4c9)
   box(x+k*1.01,2.38,.72,.872,.14,.033,0xbb6951)
   for(let l=0;l<5;l++)box(x+k*1.01,1.34+l*.18,.719,.757,.061,.033,0x929ba0)
  }
  block(x,.49,5.71,.54,2.86)
 }
 box(11.79,2.981,.711,23.48,.132,1.46,0x89554c)
 ribbonBed(.41,.516,1.35,23.3,.516,1.35,.68,[0x557e38,0x79a044])
 block(11.84,1.36,23.6,1.03,.97)
 space();lift()
}
function rise(){
 // Unlocated details of the green walkway in f8fd are treated as a landscaping reference.
 lift(land)
 pave(248.13,-105.71,7.03,42.64,.044,0x639c84,cement,.016,4.21,.567)
 for(let x of [245.9,250.68])pave(x,-104.2,.126,37.65,.069,0xe1e8da,plain,.016,2,.48)
 for(let j=0;j<4;j++){
  let z=-91.33-j*8.66
  lift(land(250.14,z));stoneSeat(250.14,z,-PI/2)
 }
 for(let side of [-1,1]){
  let start=side>0?-99.93:-123
  for(let i=0;i<9;i++){
   const z=start+i*1.84
   const y=land(253.24,z)
   lift(y);box(253.09,.189,z,2.67,.429,1.88,0x76834e,cement)
   block(253.09,z,2.56,1.88,.98)
   for(let k=-3;k<=3;k++)box(251.78,.331,z+k*.252,.062,.72,.104,0xe7e4dc)
   box(251.78,.56,z,.076,.108,1.888,cream)
   for(let i=0;i<3;i++)shrub(252.24+rand()*1.364,.69,z+.54*(i-1),.68,choose([0x729341,0x7f9c3a,0x984854]),.47,true)
  }
  let z=side>0?-100.14:-106.34
  lift(land)
  for(let i=0;i<2;i++){
   const x=253.39+i*1.72
   rod(x,.027,z,x+1.72,.027,z,.162,0xbbb2a0,.165,6)
  }
 }
 lift()
 for(let [x,z] of [[255.11,-87.1],[258,-122.1],[263.4,-79],[270.8,-112.4],[275.4,-93.67]]){
  const y=land(x,z)
  blossomTree(x,y,z,1.32+rand()*.36,rand()>.61)
 }
 const s=stairs[4]
 for(let side of [-1,1]){
  const z=s.z+side*1.782,mid=(s.b+s.t)*.5,d=(s.d-s.landing)*.5
  guard(s.x,s.b+.22,z,s.x+d,mid+.22,z,false,false,.714)
  if(s.landing)guard(s.x+d,mid+.22,z,s.x+d+s.landing,mid+.22,z,false,false,.714)
  guard(s.x+d+s.landing,mid+.22,z,s.x+s.d,s.t+.22,z,false,false,.714)
 }
}
function rearLawn(){
 // The back path rises only one short flight. A level lawn extends north of its landing.
 lift(land)
 pave(254.88,-103.37,5.14,83.36,-.021,0x87a355,cement,0,4.64,.52)
 pave(270.61,-103.37,28.54,48.71,.012,0x8fa85d,cement,0,4.64,.81)
 pave(270.81,-103.25,28.96,3.27,.031,0xc3bba5,granite,0,2.61,.81)
 pave(283.34,-103.52,2.95,48.26,.046,0xc9c1ac,granite,0,3.16,.78)
 for(let s of [-1,1]){
  const z=-103.25+s*11.2
  for(let j=0;j<6;j++){
   const v=z+s*(j-2.48)*2.86,x=253.88
   lift(land(x,v));box(x,-.497,v,.89,1.614,2.909,0x777f70,cement)
   box(x,.369,v,1.04,.143,2.916,0xacae9d,granite)
   block(x,v,.974,2.901,1.15)
   for(let l=0;l<4;l++)box(x-.47,.138-.18*(l%2),v-1.066+l*.708,.111,.273,.692,choose([0x74736a,0x958878,0x74766b]),cement)
  }
  lift(8.31)
  for(let i=0;i<6;i++){
   const x=258.51+rand()*19.32,v=z+s*(i-2.5)*3.16
   if(i===3)blossomTree(x,0,v,1.28,true);else plant(x,v,1.08+rand()*.57)
  }
  for(let i=0;i<3;i++)ribbonBed(257.31,.345,z+s*(6.18-i*7),260.56,.345,z+s*(6.18-i*7),.57,[0x859b36,0x547639,0x959e5b])
  stoneSeat(279.54,z-.44,-PI/2)
  solar(281.2,0,-103.25+s*6.06,PI)
 }
 lift()
}
function fence(){
 const c=canvas(512,192)
 c.strokeStyle='#424d50';c.lineWidth=5
 for(let j=0;j<32;j++){
  const x=j*16+8
  c.beginPath();c.moveTo(x,192);c.lineTo(x,8);c.stroke()
  c.fillStyle='#566562';c.fillRect(x-4,6,8,9)
 }
 for(let v of [29,43,171]){c.lineWidth=8;c.beginPath();c.moveTo(0,v);c.lineTo(512,v);c.stroke()}
 const bars=lit(texture(c),{alphaTest:.39,side:T.DoubleSide})
 lift(land)
 for(let i=1;i<zone.length;i++){
  const [x,z]=zone[i-1],[X,Z]=zone[i],mx=(x+X)/2,mz=(z+Z)/2
  if(mx<5&&mz>-49||mx<271&&mz>-5||mx>532||mz<-362)continue
  const dx=X-x,dz=Z-z,d=Math.hypot(dx,dz),n=Math.ceil(d/4.76),a=Math.atan2(-dz,dx)
  for(let j=0;j<n;j++){
   const u=x+dx*(j+.5)/n,v=z+dz*(j+.5)/n,L=d/n
   if(v>-6&&u<391&&u>212)continue
   box(u,.25,v,L+.08,.582,.321,0xb4a69a,cement,a)
   box(u,.58,v,L+.11,.13,.41,0xd0ccc6,plain,a)
   plane(u,1.19,v,L+.02,1.33,white,bars,a,undefined,0,false)
   box(x+dx*j/n,1.024,z+dz*j/n,.441,2.17,.411,0xc4b6a1,plates,a)
   box(x+dx*j/n,2.124,z+dz*j/n,.529,.171,.498,cream,plain,a)
   block(u,v,L+.07,.285,2.22,a)
  }
 }
 lift()
}
function approaches(){
 lift(land)
 // Paved access into the hilltop forecourt. Paths disappear behind buildings at the edge of the playable area.
 road(306.21,-219.01,304.23,-250.24,8.85,.026,0xc3c2b9,asphalt,7)
 for(let s of [-1,1])road(306.21+s*4.09,-219.01,304.23+s*4.09,-250.24,.13,.047,0xe9c765,plain,7)
 for(let i=0;i<6;i++){
  let x=295.06+i*3.98
  if(Math.abs(x-305)<6.1)continue
  tree(x,-231.64,1.28+.16*rand())
 }
 for(let [x,z] of [[273,-228],[286,-222],[292,-198],[274,-166],[327,-189],[291,-160],[215,-254],[67,-236],[51,-258],[55,-244],[80,-218]]){
  tree(x,z,1.49+rand()*.43)
 }
 for(let i=0;i<15;i++){
  let x=27.2+i*2.75,z=-225.51-.37*i
  tree(x,z,1.43+rand()*.48,true)
 }
 for(let i=0;i<9;i++){
  let x=28.2+i*7.05,z=-5.62-.17*i
  lift(land(x,z));shrub(x,.68,z,1.78,choose([0x85a137,0x8d3a56,0x748a3b]),.897,true)
 }
 lift()
}
export function edgesAndGardens(){rise();rearLawn();fence();approaches()}
