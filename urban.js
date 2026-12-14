import {T,PI,box,plane,lit,canvas,texture,poly,block,sign,near,space,choose,rand,plain,cement,plates,granite,glass,darkglass,asphalt,tint,white,cyl,slab,strip,lift,rod,disk,sphere} from './base.js'
import {core,windows} from './city.js'
import {rect,metrics} from './footprints.js'
import {facade,estimate} from './quarter.js'
import {town,bankLevel,axial,blocks,west,east} from './spatial.js'
import {vehicle} from './streets.js'
import {ribbon} from './qujiang.js'
import {tree,pole,hedge,bench} from './park.js'
const iv=0xf6f0e3,rose=0xb78372,cream=0xe7d6bb,ink=0x253942,steel=0x7c8787,yellow=0xf6cb50
const handcrafted=new Set(core.map(i=>i[0]))
const specials={
 1476348195:[3,0xddd2bf,0],1476348210:[2,0xddc7af,0],1476348194:[10,0xb8bdc4,2],
 1287310639:[5,0xe9dcc4,2],1431376400:[5,0xbab8ad,2],1037615281:[5,0xe3d6c2,2],
 1431372592:[4,0xddd7c7,1],1431372593:[3,0xf2e3db,1],1473734932:[1,0xc2c4ad,2],1519844687:[3,0xdbc1a8,0],
 1473744260:[5,0xe5dbcf,1],1520887544:[12,0xe8c5a2,4],1520887545:[13,0xe0b39d,1]
}
export function neighbourhood(){
 for(let q of blocks.all){
  const {x,z,p,id,t,area,tMin,b}=q
  if(handcrafted.has(id))continue
  let {levels,color,type}=estimate(q)
  if(specials[id])[levels,color,type]=specials[id]
  const westSide=z>390
  const contact=x>-377&&x<319&&z>-74&&z<710
  const detail=contact&&((x>-286&&x<220&&z>-39&&z<182)||(x>-305&&x<98&&z<640&&z>399))
  const retail=t.building==='retail'||t.building==='commercial'||t.shop==='mall'||id===1037615281
  const base=westSide?bankLevel(x,tMin):0,low=Math.min(base-.44,-.46)
  let shopfront=retail&&levels>1&&((mx,mz,a,w)=>{
   if(id===1476348195||id===1431376400)return false
   if(w<4.5||blocks.has(mx+Math.sin(a)*1.4,mz+Math.cos(a)*1.4))return false
   if(z<0)return Math.cos(a)>.48
   return z>398?Math.cos(a)<-.38||Math.abs(Math.sin(a))>.6:mz>128?Math.cos(a)>.4:Math.abs(Math.sin(a))>.5||Math.cos(a)>.82
  })
  let cols=id===1287310639||id===1431376400||id===1037615281
  facade(p,levels,color,type,{base,low,contact,detail,shopfront,cast:contact&&area>64,terrace:cols?0xc4b494:detail&&levels>=5&&type===1?iv:null,mullion:cols?cream:null})
 }
 waterfrontLandmarks()
}
function waterfrontLandmarks(){
 // The mapped shopping-centre and hotel polygons give the base, photo-matched upper volumes are estimates.
 let x=-221,z=468.81,h=11.53
 facade(rect(x,z,58,25,.019),19,0xc5c6bf,3,{base:h,height:60.8,mullion:0xe1d1b7,detail:true,panel:({w})=>{
  let m=w>45?10:4
  for(let i=0;i<m;i++){
   let u=-w/2+(i+.5)*w/m
   box(u,42.01,.42,2.75,60.6,.83,0x645749)
   plane(u,42.01,.845,2.42,60.15,0x92abb6,windows[2],0,[.25,4.75])
   for(let s of [-1,1])box(u+1.52*s,42.1,.54,.58,61.08,1.11,0xffe9c3)
  }
 }})
 space(x,z,.019)
 for(let s of [-1,1]){
  for(let u of [-28.36,-18,18,28.36])box(u,42.4,12.72*s,1.89,62.17,1.15,0xe7d7bc,cement)
  for(let i of [-1,1])box(i*21,44.7,12.98*s,2.14,59,.97,0x586977,darkglass)
 }
 box(0,73.06,0,59.45,1.45,26.55,0xeddbc0)
 box(0,74.35,0,49.16,1.22,21.86,0xc6b396)
 box(0,76.28,0,17.96,4.73,13.32,0xe1d4bf)
 for(let m of [-1,1]){
  box(0,75.76,10.25*m,25.1,.21,.21,steel)
  sign(0,76.24,10.55*m,22.6,3.1,'风 度 华 美 达','#8b302a','#fff2cd','RAMADA',m===1?0:PI)
 }
 space()
 const towers=[[-37,460,44,19,-.219],[-62.1,490.7,18.44,40.22,-.243],[-58,524.9,41.12,18.25,-.181],[-29.65,501,16.78,31.2,-.243]]
 towers.forEach(([x,z,w,d,a],i)=>{
  let levels=i===3?15:17,h=levels*3.13
  facade(rect(x,z,w,d,a),levels,0xadb6ba,1,{base:11.53,height:h,mullion:0xc8c7be,terrace:0xdad5c9,detail:true,panel:({w})=>{
   if(w<21)return
   let groups=Math.floor((w-8)/10)
   for(let j=0;j<groups;j++){
    let u=(j-(groups-1)/2)*9.8
    box(u,11.53+h/2,.62,6.77,h,1.29,0x394f57)
    plane(u,11.53+h/2,1.29,6.68,h,0xa6bdc1,windows[2],0,[.5,levels/4])
    for(let k=0;k<=levels;k++){
     box(u,11.54+k*3.13,1.28,7.62,.23,1.42,0xd3cbc3)
     box(u,11.91+k*3.13,1.94,7.56,.62,.126,0xa9b5b3)
    }
    for(let s of [-1,1])box(u+s*3.8,11.9+h/2,.82,.46,h+1.61,2.55,0xe2dbce)
   }
  }})
  space(x,z,a)
  for(let s of [-1,1]){
   box(s*(w/2-2.68),12.9+h/2,0,5.44,h+3.27,d+1.56,0x929da0,cement)
   for(let t of [-1,1]){
    plane(s*(w/2-2.68),11.53+h/2,(d/2+.81)*t,4.36,h,0x96a9b0,windows[2],t===1?0:PI,[.25,levels/4])
   }
   plane((w/2+.04)*s,11.53+h/2,0,d,h,0xbeccd0,windows[2],s*PI/2,[Math.max(1,Math.round(d/3.7))/4,levels/4])
   box((w/2-2.68)*s,h+14.49,0,5.73,.38,d+1.99,iv)
  }
  if(!i)sign(0,14.02+h,-d/2,21,3.16,'雍 华 广 场','#e9ddce','#733e38','',PI)
  space()
 })
 space(-34.8,449.27,-.211)
 box(0,10.35,-3,50,1.97,1.47,0x485362)
 sign(0,10.4,-3.8,47.3,1.82,'雍 华 广 场     ·     商 业 中 心','#42586f','#f9e9c7','',PI)
 for(let j=0;j<6;j++){
  let u=19-j*7.44
  box(u,3.22,-3.08,6.69,11.43,.74,steel)
  sign(u,3.16,-3.51,6.53,11.19,['悦','食','衣','住','行','游'][j],['#81413b','#29696e','#d39042','#364759','#8f5747','#477783'][j],'#fff2dc','',PI)
 }
 space()
 // Fēngdù commercial block and sports-hall roof across the approaches.
 for(let [x,z,w,d,h,a] of [[-208,569,26,50,22,-.17],[-263,606,25,68,20,-.14],[-249,666,72,20,14,-.07]]){
  facade(rect(x,z,w,d,a),h,0xd0c1ab,3,{base:16.35,mullion:0xd7c5ac,detail:true,terrace:0xc7b7a4})
 }
 for(let [x,z,r,h] of [[96,593,31,12],[148,523,24,8.8]]){
  cyl(x,h+1.4,z,r,2.92,0xa7bac0,r*.87,30)
  sphere(x,h+2.75,z,r*.87,0xc3cbca,plain,5.5,r*.87,30)
 }
}
function sideRoads(){
 const major=new Set([1476348202,1430342799,1520201279,1520201275,1552083226,637750849,637750854,637750853,695677461,1430342801,637761589,300635962])
 lift(bankLevel)
 for(let [k,o] of Object.entries(town)){
  const id=+k,p=o.p,kind=o.t.highway,main=major.has(id)
  if(!main&&!['service','residential','unclassified','footway','path'].includes(kind))continue
  let foot=kind==='footway'||kind==='path'
  let w=main?(kind==='trunk'?10.7:kind==='tertiary'?8.69:6.6):foot?2.28:kind==='residential'?5.7:4.22
  for(let j=1;j<p.length;j++){
   let [x,z]=p[j-1],[X,Z]=p[j],dx=X-x,dz=Z-z,d=Math.hypot(dx,dz),cx=x+dx*.5,cz=z+dz*.5
   if(d>450||d<.21||cx<-530||cx>490||cz>765||cz< -339||cz>east(cx)&&cz<west(cx))continue
   if(!main&&(cx> -115&&cx<140&&cz<184&&cz> -66||cz>385&&cz<573&&cx>-198&&cx<-18||cz< -64&&cz>-191))continue
   if(id===1552083226&&cx<154||id===637750853&&cx<236||id===1430342801&&cx>-292||id===695677461&&cx>-290)continue
   dx/=d;dz/=d
   let a=x-dx*.55,b=z-dz*.55,A=X+dx*.55,B=Z+dz*.55
   if(main)ribbon(a,b,A,B,w+3.9,-.029,0xd1caba,granite,5)
   ribbon(a,b,A,B,w,foot?.006:-.016,foot?0xe6dfcc:0xc8c6bf,foot?granite:asphalt,6)
   if(main&&d>8){
    ribbon(x,z,X,Z,.105,.012,0xe5c781,plain,4)
    for(let s of [-1,1]){
     let u=dz*s*(w/2-.26),v=-dx*s*(w/2-.26)
     ribbon(x+u,z+v,X+u,Z+v,.105,.013,iv,plain,3)
    }
   }
  }
 }
 lift()
}
function coaches(){
 poly(town[1088044063].p,.008,0xd2d1c8,asphalt)
 for(let [x,z,w,d] of [[-182.36,85.61,19.8,39.7],[-232.89,104.91,15.3,10.5]]){
  box(x,5.16,z,w,.25,d,0xe8dfd2)
  for(let s of [-1,1])for(let i=0;i<=d-2;i+=8.3){
   box(x+(w/2-1.8)*s,2.56,z-d/2+i+1,.27,5.21,.34,steel)
   block(x+(w/2-1.8)*s,z-d/2+i+1,.37,.43,5.4)
  }
  for(let i=-w/2;i<w/2;i+=.91)box(x+i,5.34,z,.17,.098,d,0xb3bec5,plain,0,false)
 }
 for(let i=0;i<5;i++){
  vehicle(-182.5,70.02+i*6.9,PI*.5,'bus',i,.027)
  strip(-192,73.2+i*6.9,-173.05,73.2+i*6.9,.18,.025,yellow)
 }
 for(let i=0;i<4;i++){
  vehicle(-212-i*6.81,126,.03,'bus',i+1,.027)
  strip(-215-i*6.81,118,-215-i*6.81,137,.18,.035,yellow)
 }
 space(-220,151.65,.024)
 box(0,8.29,0,55,2.42,.86,0xf2ece0)
 sign(0,8.28,.448,49.44,2.22,'韶 关 汽 车 客 运 东 站','#eeeeea','#b82923','SHAOGUAN EAST COACH STATION')
 for(let i=-3;i<=3;i++){
  let u=i*6.86
  box(u,3.72,.66,6.8,6.25,.22,0x295c73,glass)
  box(u+3.27,3.49,.89,.29,6.96,.97,iv)
  sign(u,3.32,.91,5.38,.65,i===-2?'售 票 处':i===0?'候 车 厅':i===2?'出 站 口':'韶 关 客 运','#216188','#ffffff')
  block(u,.53,6.9,1.03,7)
 }
 box(0,4.28,1.44,50.6,.31,3.05,0x98a6a6)
 space()
 for(let i=0;i<6;i++){
  vehicle(-194-i*13.6,163.92+(i%2)*6.5,i%2?PI/2:-PI/2,i===1?'bus':i%3===0?'taxi':'car',i)
  pole(-195-i*15,155.03,1)
 }
 sign(-154,6.12,124,25,1.37,'韶 关 汽 车 客 运 东 站','#1b5b82','#fff2de','',PI/2)
}
function streetFurniture(){
 // Accessible divided crossing, bus information panels and directional signs.
 for(let [x,z,a,txt,sub] of [[-61,112,.15,'← 北站街区    曲江桥 ↑','QUJIANG BRIDGE'],[-24,151,-1.78,'韶关东站 →    ← 曲江桥','SHAOGUAN EAST RAILWAY STATION'],[75,122,PI-.21,'韶关东站 ↑    站南路 →','ZHANNAN ROAD'],[-115,563,PI-.17,'解放路 ↑     环园路 →','JIEFANG ROAD'],[-151,566,-.2,'曲江桥 ↑     韶关东站','QUJIANG BRIDGE']]){
  space(x,z,a)
  cyl(0,3.58,0,.106,7.16,steel);disk(0,0,.149,7.24)
  box(2.73,6.34,0,5.68,1.83,.18,steel)
  sign(2.73,6.34,.097,5.53,1.73,txt,'#2166a0','#fafbf2',sub)
  rod(0,4.94,0,3.45,6.42,0,.048,steel)
  space()
 }
 for(let [x,z,a] of [[37.14,161.11,-.213],[-101.4,144.3,.29],[-24.5,432,-.115],[-207.3,429.9,.014]]){
  lift(bankLevel(x,z));space(x,z,a)
  for(let u of [-3,0,3]){
   box(u,1.5,0,.106,3,.16,steel);block(u,0,.16,.19,3)
  }
  box(0,3,.53,7.71,.19,1.84,0x327184)
  box(0,1.65,0,5.94,1.84,.16,iv)
  let title=z<300?'浈江大道北':'环园路'
  sign(0,2.79,.61,6.75,.51,title+'    公 交 站','#155274','#fffbec')
  for(let j=0;j<8;j++)sign(-2.54+j*.72,1.64,.087,.63,1.71,String(j+1),'#d4e4e2','#22657c')
  block(0,0,6.13,.23,2.7)
  space()
 }
 lift()
}
function greenery(){
 // Keep street planting clear of the carriageways, the river and building interiors.
 const plant=(x,z,s,far=false)=>{
  if(blocks.has(x,z)||z>east(x)-.1&&z<west(x)+.4||Math.abs(axial(x,z)[1])<18&&z>150&&z<552)return
  lift(bankLevel(x,z));tree(x,z,s,far)
 }
 for(let i=0;i<42;i++){
  let x=-369+i*6.49
  plant(x,east(x)-12.7,.7+rand()*.43,x<-311)
 }
 for(let i=0;i<39;i++){
  let x=43+i*7.6
  plant(x,east(x)-12,.66+rand()*.59,x>248)
 }
 for(let i=0;i<32;i++){
  let x=-313+18.69*i
  plant(x,west(x)+22.5,.77+rand()*.68,Math.abs(x)>232)
 }
 for(let i=0;i<17;i++){
  let z=442.88+6.97*i
  plant(-142-(z-444)*.224,z,.8+rand()*.38)
  plant(-86-(z-444)*.24,z,1.01+rand()*.38)
 }
 for(let i=0;i<12;i++){
  let x=143+i*9.01,z=1-(i<8?i*1.26:10)
  plant(x,z,.76+rand()*.59);if(i%3===1)pole(x+1.21,z)
 }
 lift()
 let park=town[300635920].p
 poly(park,-.031,0x7b9751,cement)
 for(let i=0;i<180;i++){
  let x=rand()*355+5,z=632+rand()*204
  if(x>170&&z<669||x<66&&z<658)continue
  plant(x,z,1.11+rand()*1.24,true)
 }
 lift()
 for(let id of [1160872040,1473734900,1473734901])poly(town[id].p,.002,0x719753,cement)
 // River side retaining wall follows the down-slope, with trees rooted on the upper terrace.
 for(let x=-155;x<-13;x+=2.61){
  let a=east(x)-15.73,b=east(x+2.61)-15.73,u=x+1.305,v=(a+b)/2,k=Math.atan2(a-b,2.61),d=Math.hypot(a-b,2.61)
  if(Math.abs(axial(u,v)[1])<16.6)continue
  let h=bankLevel(u,v-1.03)
  box(u,h-2.77,v,d+.19,5.48,1.97,0xb4a797,cement,k)
  box(u,h+.06,v,d+.2,.2,2.08,0xd1c2a9,cement,k)
  if(x<-94||x>-30)plant(u,v-.58,.65+rand()*.38)
  lift()
 }
 lift()
}
export function streetscape(){
 sideRoads();coaches();streetFurniture();greenery()
 // Small silhouette groups carry the river bend into the distant fog. They are not surveyed addresses.
 for(let dir of [-1,1])for(let side of [-1,1]){
  const edge=side<0?east:west
  for(let x=dir*405;Math.abs(x)<696;x+=dir*24.75){
   const z=edge(x)+(38+rand()*12)*side
   if(blocks.has(x,z)||blocks.has(x,z+7)||blocks.has(x+9,z))continue
   const a=Math.atan2(edge(x-9)-edge(x+9),18)
   const h=12+Math.floor(9*rand())*3.31,w=13+rand()*8,d=13+rand()*5
   const b=bankLevel(x,z),t=choose([0xe6d6bb,0xbdbfb9,0xd2bd9d,0xdacabb])
   space(x,z,a)
   box(0,b+h/2-1,0,w,h+2,d,t,cement,0,false)
   box(0,h+b,0,w+.81,.71,d+.67,0xccc8bc,plain,0,false)
   for(let k of [-1,1])plane(0,b+h*.5,k*(d*.5+.12),w-.07,h-.39,white,windows[k>0?1:2],k<0?PI:0,[1,h/13])
   space()
  }
 }
}
