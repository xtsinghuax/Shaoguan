// One metric source for the deck mesh, collisions, map pins, camera and both banks.
import data from './geo/layout.json'
import extra from './geo/context.json'
import {footprints} from './footprints.js'
export const town={...data.ways,...extra.ways}
export const blocks=footprints(town,q=>q.x>=-600&&q.x<=560&&q.z>=-405&&q.z<=819&&q.id!==300656010&&q.id!==1476348220&&q.id!==1476348197&&q.id!==1476348199)
export const clip=(x,a=0,b=1)=>Math.max(a,Math.min(b,x))
export const smooth=(x,a,b)=>{const t=clip((x-a)/(b-a));return t*t*(3-2*t)}
const outline=town[1475614994].p
const mid=(i,j)=>outline[i].map((v,k)=>(v+outline[j][k])/2)
const [x0,z0]=mid(2,10),[x1,z1]=mid(0,13)
export const length=Math.hypot(x1-x0,z1-z0),yaw=Math.atan2(x1-x0,z1-z0),sn=Math.sin(yaw),cs=Math.cos(yaw)
export const project=(d,u=0)=>[x0+cs*u+sn*d,z0+cs*d-sn*u]
export const axial=(x,z)=>[(x-x0)*sn+(z-z0)*cs,(x-x0)*cs-(z-z0)*sn]
export const onBridge=(x,z)=>{let [d,u]=axial(x,z);return d>=0&&d<=length&&Math.abs(u)<=16}
// Extents include the approaches to Jiefang Road. Heights are relative and only illustrative.
export function crown(d){
 let rise=clip((d+1)/length)
 return 1.82*Math.sin(Math.PI*rise)+.24*Math.sin(2*Math.PI*rise)
}
export const sidewalk=u=>Math.abs(u)>10.98
export const deckY=(d,u=0)=>crown(d)+(sidewalk(u)?.154:.031)
const q=town[84022140].p
export const eastEdge=q.slice(q.findIndex(a=>a[0]===-733.52),q.findIndex(a=>a[0]===735.25)+1)
export const westEdge=q.slice(q.findIndex(a=>a[0]===715.6),q.findIndex(a=>a[0]===-722.41)+1).reverse().filter((a,i,v)=>!i||a[0]>v[i-1][0])
function sample(p,x){
 let i=0,j=p.length-1
 while(j-i>1){let k=(i+j)>>1;if(p[k][0]<x)i=k;else j=k}
 let [a,b]=p[i],[c,d]=p[j]
 return b+(d-b)*clip((x-a)/(c-a))
}
export const east=x=>sample(eastEdge,x),west=x=>sample(westEdge,x)
export function bankLevel(x,z){
 // The western promenade and ring road go under the bridge. The approach meets Jiefang at grade.
 if(z>333)return -4.82*(1-smooth(z,455,546))
 if(z<150||x> -14||x< -158)return 0
 let k=smooth(x,-158,-104)*(1-smooth(x,-48,-14))
 return -4.32*k*smooth(z,east(x)-17,east(x)-10.3)
}
export function worldHeight(x,z,top=true){
 if(top&&onBridge(x,z))return deckY(...axial(x,z))
 if(z>146)return bankLevel(x,z)+.033
 if(x>-60.2&&x<74.8&&z<4.8&&z>-9){
  let h=.125*clip(Math.ceil((4.8-z)/.38),0,3)
  if(z<-2.55)h+=.11*clip(Math.ceil((-2.55-z)/.32),0,3)
  return h
 }
 if(z>14.8&&z<110&&x>-28-.016*z&&x<27-.015*z)return .052
 return .018
}
export function insideTown(x,z,top=true,r=.28){
 if(x< -315||x>253||z< -57||z>648)return false
 if(z<5){
  if(x>-61&&x<75)return z>=-5.17
  if(z< -49||x< -142&&z< -10||x>=123&&z< -26)return false
 }
 if(blocks.has(x,z))return false
 if(z<152)return true
 if(onBridge(x,z)){
  const [d,u]=axial(x,z)
  if(top)return Math.abs(u)<=15.77-r
  if(crown(d)-bankLevel(x,z)<3.48)return false
 }
 return z<=east(x)-.78-r||z>=west(x)+.88+r
}
export const siteMain=[-2.05,46.3]
export const cityBounds=[-315,-57,253,648]
export const deckLook=Math.PI-yaw
export const riverside=[
 ['东桥头',...project(18,13.3),deckLook,.014],
 ['桥上望江',...project(116,13.5),2.03,.027],
 ['西桥头',...project(length-7,13.4),-yaw,.034],
 ['滨江步道',-170.7,416.45,1.18,.05],
 ['环园路',-75,436,-.31,.03],
 ['解放路',-125,606,.02,.088]
]
export const underDeck=(x,z)=>onBridge(x,z)&&crown(axial(x,z)[0])-bankLevel(x,z)>3.48
export function cityName(x,z,top=true){
 if(top&&onBridge(x,z))return '曲江桥 · '+(sidewalk(axial(x,z)[1])?'人行道':'桥面')
 if(z>west(x)-1){
  if(z<west(x)+15)return '浈江西岸 · 滨江步道'
  if(z<455)return x< -126?'环桥北路':'环园路'
  if(z>=554&&Math.abs(x+139)<42)return '解放路'
  if(x< -174)return '风度华美达周边'
  if(x>10)return '园前东路'
  return '雍华广场周边'
 }
 if(z< -26)return '站台外侧'
 if(x< -148&&z>42&&z<145)return '汽车客运东站'
 if(x< -104&&z>14&&z<120)return '安全北路街区'
 if(x>192&&z<145)return '站前一路'
 if(z>east(x)-12)return '浈江东岸 · 滨江步道'
 if(z>Math.max(162,154+x*.22))return x< -40?'曲江桥东岸':'浈江沿岸'
 if(z>Math.max(111,119+x*.214))return '浈江大道北'
 if(z<=4.9&&x>-60&&x<75)return x<-11?'售票厅外':x>9?'出站口外':'候车室门前'
 if(x>78)return '站南路'
 if(x< -79)return '东站北通道'
 if(z<16)return '站前落客区'
 if(x< -28-.016*z)return '公交站场'
 if(x>27-.016*z)return '南广场'
 return '站前广场'
}
