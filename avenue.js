import {T,PI,box,block,disk,poly,slab,strip,space,lift,put,plain,cement,asphalt,granite,cyl,rod,plane,rand,choose,tau,white,canvas,texture,lit} from './base.js'
import {land,pave,road} from './terrain.js'
import {frame} from './campusLevels.js'
import {guard,ribbonBed,shrub,solar} from './campusDetails.js'
import {palm} from './palms.js'
import {tree} from './campusGrounds.js'
const edge=0xc6b9aa,green=[0x819b41,0x719239,0x8cab40,0x587836],rust=[0x813746,0x984343,0x693b3c]
const axis=frame(14.67,-35.09,.561)
function lawn(){
 // The planted slope and applied red characters occupy the inside of the entrance bend.
 const path=[[32.5,-31.59],[55.9,-47.72],[60.61,-50.54],[60.61,-32.21],[52.76,-26.14],[38.21,-27.56]]
 // Fill the planted bed so a map click inside it will be redirected to the pavement.
 for(let x=33.2;x<60.5;x+=.67){
  const lo=Math.max(-50.36,-31.49-.681*(x-32.55)),hi=x<38.3?-31.5+.6*(x-32.5):x<52.76?-28.06+.112*(x-38.2):-26.44-.783*(x-52.76)
  if(hi>lo)block(x,(lo+hi)*.5,.71,hi-lo,2.3)
 }
 const height=(x,z)=>.798+Math.max(0,Math.min(1.18,(.56*(x-32.5)+.825*(z+31.59))*.139))
 const g=new T.ShapeGeometry(new T.Shape(path.map(([x,z])=>new T.Vector2(x,-z))))
 const attr=g.attributes.uv
 for(let i=0;i<attr.count;i++)attr.setXY(i,attr.getX(i)/3.6,attr.getY(i)/3.6)
 lift(height)
 put(g,0,0,0,1,1,1,0x709144,cement,0,-PI/2)
 for(let i=0;i<path.length;i++){
  let [x,z]=path[i],[X,Z]=path[(i+1)%path.length],a=Math.atan2(z-Z,X-x),l=Math.hypot(x-X,z-Z)
  box((x+X)/2,-.804,(z+Z)/2,l+.082,1.66,.181,edge,cement,a)
  block((x+X)/2,(z+Z)/2,l,.16,.4,a)
 }
 lift()
 for(let [x,z,X,Z,t] of [[32.67,-31.66,55.94,-47.33,green],[37.12,-27.73,52.71,-26.35,rust],[56,-47.02,60.57,-49.1,rust],[60.17,-44.84,60.44,-32,green],[52.96,-26.24,59.91,-31.67,green]]){
  ribbonBed(x,height(x,z)+.15,z,X,height(X,Z)+.15,Z,.48,t)
 }
 for(let [x,z,r] of [[39.2,-30,1.29],[57.7,-36.2,1.21],[46.3,-29.3,1.54],[55,-30.16,1.11],[59,-40.24,1.05]]){
  shrub(x,height(x,z)+.43,z,r,choose(green))
 }
 const title=canvas(1024,128)
 title.font='bold 93px KaiTi, Microsoft YaHei, sans-serif'
 title.textAlign='center';title.textBaseline='middle'
 title.fillStyle='#63272c';title.fillText('公   诚   廉   毅       全   实   严   勤',515,71,989)
 title.fillStyle='#d23735';title.fillText('公   诚   廉   毅       全   实   严   勤',512,64,989)
 plane(45.15,1.327,-36.99,20.39,2.01,white,lit(texture(title,false),{alphaTest:.4}),.591+PI,undefined,-1.19)
 for(let [x,z] of [[37.75,-28.91],[54.1,-39.2]])palm(x,z,1.06)
 lift();solar(36.31,.58,-33.6,PI)
}
function board(){
 const [x,z]=axis.at(15.9,-12.13)
 lift(land(x,z));space(x,z,axis.a-.32)
 box(0,3.21,0,8.71,4.37,.39,0xcecfca)
 box(0,3.21,.199,8.29,3.95,.048,0x232831)
 for(let u of [-3.54,3.54])box(u,.71,0,.316,1.55,.334,0x909795)
 block(0,0,8.67,.41,5.45);space()
}
export function avenue(){
 lift(land)
 // Keep the main driveway clear to the lakeside notice boards.
 space(axis.x,axis.z,axis.a)
 pave(27.25,-2.54,55.21,15.48,.038,0xc7c6c2,asphalt,0,7,.64)
 for(let i=0;i<18;i++){
  const u=3+i*2.78
  slab(u,-7.54,.079,4.88,.062,0xd4b96e)
 }
 pave(26.63,-5.14,48.08,.113,.061,0xdcc480)
 pave(28.06,4.49,72.4,.098,.057,0xe1c86c)
 space()
 board()
 for(let i=0;i<6;i++){
  const [x,z]=axis.at(4.03+8.35*i,-10.78)
  const [X,Z]=axis.at(12.38+8.35*i,-10.78)
  lift()
  ribbonBed(x,land(x,z)+.43,z,X,land(X,Z)+.43,Z,.74,i===1?rust:green)
  block((x+X)/2,(z+Z)/2,8.33,1.08,1.57,axis.a)
 }
 for(let j=0;j<8;j++){
  let [x,z]=axis.at(4.1+j*6.92,-13.66-rand()*1.98)
  if(j!==2)tree(x,z,1.8+rand()*.53)
 }
 lawn()
 // Low gateposts, typical pale paving strips and edge planting beside the classroom courtyard.
 for(let j=0;j<7;j++){
  const [x,z]=axis.at(51.2,-4.46+j*1.46)
  lift(land(x,z))
  cyl(x,.366,z,.115,.721,0x939b9e,.113)
  cyl(x,.545,z,.117,.126,0xf6dc6c)
  block(x,z,.217,.217,.75)
 }
 twinBeds()
 for(let [x,z,r] of [[118.9,-41.7,3.19]]){
  lift(land(x,z))
  cyl(x,.211,z,r,.435,0xb07f6a,r,36,cement)
  cyl(x,.447,z,r+.03,.093,0xd5b19d,r+.03,36)
  cyl(x,.505,z,r-.152,.058,0x795e4a,r-.152,34)
  disk(x,z,r+.017,.73)
  for(let j=0;j<20;j++)shrub(x+(r-.396)*Math.sin(j*PI/10),.723,z+(r-.396)*Math.cos(j*PI/10),.591,choose(green),.469,j%3===0)
  tree(x,z,r>3?1.48:1.27)
 }
 lift(land)
 pave(132.37,-46.25,10.72,10.47,.057,0xd8d2c3,granite,0,2.5,.61)
 lift()
}

function twinBeds(){
 // Paired scallops in red tile, continuous coping and clipped hedge around a small tree.
 const x=133.68,z=-60.53,p=[],n=64
 lift(land(x,z))
 for(let i=0;i<n;i++){
  const a=tau*i/n,k=1-.217*Math.cos(2*a)
  p.push([x+2.243*Math.cos(a)*k,z+3.319*Math.sin(a)*k])
 }
 poly(p,.426,0x684936,cement,2.8)
 for(let i=0;i<n;i++){
  const [u,v]=p[i],[U,V]=p[(i+1)%n],a=Math.atan2(v-V,U-u),w=Math.hypot(u-U,v-V)
  box((u+U)/2,.286,(v+V)/2,w+.017,.546,.232,0xb76143,cement,a)
  box((u+U)/2,.579,(v+V)/2,w+.047,.088,.281,0xc98868,cement,a)
  if(i%2===0)shrub(x+.827*(u-x),.883,z+.837*(v-z),.626,choose([0x8aa837,0x819d31,0x75942e]),.478)
 }
 for(let q of [-1,0,1])disk(x,z+q*2.146,q===0?1.891:1.83,1.246)
 cyl(x,1.721,z,.143,2.927,0x5c4a36,.074,8)
 for(let i=0;i<9;i++)shrub(x+.791*Math.cos(i*2.4),2.807+rand()*1.169,z+.81*Math.sin(i*2.4),.836,0x476e28,.816)
 for(let [u,v,d] of [[99.76,-52.54,5.92],[99.76,-61.3,6.76],[108.61,-38.82,6.25]]){
  lift(land(u,v));space(u,v,u<105?PI/2:0)
  box(0,.14,0,d,.251,1.29,0x849557,cement)
  for(let j=0,count=Math.round(d/.21);j<count;j++){
   let x=(j+.5)*d/count-d/2
   box(x,.293,.663,.077,.579,.06,0xf3eee2)
  }
  for(let y of [.176,.394])box(0,y,.691,d,.042,.047,0xf7efe5)
  ribbonBed(-d/2,.425,-.285,d/2,.425,-.285,.643,0x607a2e)
  block(0,0,d,1.44,.736);space()
 }
 for(let u of [103.76,111.81]){
  lift(land(u,-52.11))
  slab(u,-52.11,7.99,13.38,.042,0x9e7764,granite,0,3.82)
 }
}
