import {T,PI,tau,canvas,lit,texture,box,slab,block,disk,sign,plane,rod,cyl,put,sphere,space,plain,white,cement,granite,plates,asphalt,near,strip,choose,rand,ao} from './base.js'
import {tree,bench,hedge,bin} from './park.js'
import {vehicle} from './streets.js'
const edge=0x9b958e,iv=0xf4eddf,steel=0x818b8c,ink=0x2c3b3b,sun=0xf0c74a
function exhibit(){
 // Freestanding red lattice mounts visible next to the plaza booth. The illustrations are procedural.
 const c=canvas(1536,288)
 for(let j=0;j<3;j++){
  c.save();c.translate(512*j,0);c.beginPath();c.rect(0,0,512,288);c.clip()
  const g=c.createLinearGradient(0,0,0,288)
  g.addColorStop(0,['#456375','#438ba2','#406a91'][j]);g.addColorStop(.59,'#e8e3c6');g.addColorStop(1,'#7aa6a5')
  c.fillStyle=g;c.fillRect(0,0,512,288)
  c.fillStyle='#ffe2a0';c.beginPath();c.arc(380,72,29,0,tau);c.fill()
  for(let k=0;k<4;k++){
   c.fillStyle=['#9eb5b0','#659b91','#46796f','#2e6456'][k]
   c.beginPath();c.moveTo(-20,275)
   for(let i=0;i<=40;i++)c.lineTo(i*13,97+k*39+Math.sin(i*.35+k+j)*32+Math.sin(i*.94+j)*10+rand()*5)
   c.lineTo(540,287);c.lineTo(-20,287);c.fill()
  }
  if(j===0)for(let i=0;i<5;i++){
   let x=110+i*59,y=65+rand()*77
   c.fillStyle=i%2?'#a65c3d':'#b77755';c.fillRect(x,y,79,156)
   c.fillStyle='#81452f';c.fillRect(x+19,y+6,14,142)
   c.fillStyle='#395f43';c.fillRect(x-2,y-7,86,17)
  }
  if(j===1)for(let i=0;i<4;i++){
   let x=248,y=183-i*46,w=126-i*16
   c.fillStyle='#893c31';c.fillRect(x-w*.7,y-4,1.4*w,55)
   c.fillStyle='#f7c05d'
   for(let l=-2;l<=2;l++)c.fillRect(x+l*.27*w-6,y+6,11,27)
   c.fillStyle='#274354';c.beginPath();c.moveTo(x-w,y-14);c.quadraticCurveTo(x-w*.68,y+5,x,y-31);c.quadraticCurveTo(x+w*.68,y+5,x+w,y-14);c.lineTo(x+w*.81,y+5);c.lineTo(x-w*.81,y+5);c.fill()
  }
  if(j===2){
   c.fillStyle='#5e9696';c.fillRect(0,177,512,111)
   c.fillStyle='#e7ddbc';c.fillRect(0,145,512,16)
   for(let k=0;k<7;k++)c.fillRect(k*82,158,16,56)
   for(let k=0;k<35;k++)c.fillRect(k*16,129,4,23)
   c.fillRect(0,125,512,6)
  }
  c.fillStyle='#f6d388';c.font='bold 27px KaiTi,serif';c.fillText(['丹霞山','风采楼','曲江桥'][j],26,49)
  c.restore()
 }
 const mat=lit(texture(c,false))
 space(7.58,25.94,-PI/2)
 box(0,1.28,0,11.68,2.49,.44,0xb09c86,plates)
 box(0,2.56,0,11.87,.169,.54,0xbcac9b)
 block(0,0,11.9,.56,2.63)
 for(let i=0;i<3;i++){
  let u=(i-1)*3.82
  for(let s of [-1,1]){
   plane(u,1.36,.231*s,3.09,1.556,white,mat,s>0?0:PI,[1/3,1,i/3,0])
   for(let t of [-1,1]){
    box(u,1.36+t*.866,.254*s,3.57,.086,.095,0x702f21)
    box(u+t*1.742,1.36,.254*s,.094,1.67,.075,0x702f21)
    for(let v of [-1,1])rod(u+t*1.7,1.36+v*.43,.26*s,u+t*1.26,1.36+v*.86,.26*s,.046,0x6e2c22,.046,4)
   }
  }
 }
 space()
}
export function stationRoof(){
 const sky=0x80acc1,shale=0x9fa7a5
 const N=20
 for(let i=0;i<N;i++){
  const t=(i+.5)/N,u=t*47.5-24.81,y=15.88+Math.sin(t*PI)*1.94,a=Math.atan(Math.cos(t*PI)*1.94*PI/47.5)
  put(new T.BoxGeometry(),u,y,-28.2,2.423,.24,35.17,sky,plain,0,0,a)
  box(u,y+.13,-28.2,.059,.12,35.32,0xb5c4c9)
 }
 for(let x of [-50,-37,36,53,63]){
  box(x,11.85,-39,7.94,.99,5.41,0xc6c8be)
  for(let i=0;i<3;i++){
   let u=x+(i-1)*2.34
   box(u,12.49,-39,1.98,.38,3.94,shale)
   for(let s of [-1,1])cyl(u,12.71,-39+s*.99,.767,.082,0x677677,.767,12)
  }
 }
 for(let i=0;i<31;i++){
  let x=-26.31+i*1.67
  box(x,15.49,-2.963,.023,1.233,.038,0x989388,plain,0,false)
  box(x,14.819,-4.125,.036,.047,2.43,0x9f9687,plain,0,false)
 }
}
function walkway(x,z,X,Z,w,side=1){
 const d=Math.hypot(X-x,Z-z),a=Math.atan2(z-Z,X-x)
 space((x+X)/2,(z+Z)/2,a)
 slab(0,0,d,w,.012,0xe1dbcf,granite,0,5.83)
 box(0,.034,side*(w/2-.094),d,.103,.196,0xb3ada0,cement,0,false)
 slab(0,side*(w/2-1.54),d,.47,.026,0xe0b258,granite,0,2.2)
 for(let i=0;i<4;i++)slab(0,side*(w/2-1.685+i*.099),d,.032,.034,0xeac278)
 for(let i=-d/2+.44;i<d/2-.38;i+=5.77)slab(i,side*(w/2-.38),.81,.23,.039,0x635f5c)
 space()
}
function signals(x,z,a){
 space(x,z,a)
 cyl(0,3.45,0,.14,6.9,0x87918f,.095)
 disk(0,0,.185,7.08)
 box(5.63,6.51,0,11.51,.19,.176,steel)
 rod(0,5.52,0,4.64,6.48,0,.064,steel)
 for(let u of [4.72,9.34]){
  box(u,6.12,0,2.47,.829,.251,0x232c2d)
  for(let i=0;i<3;i++){
   let t=u+i*.749-.749
   rod(t,6.125,.16,t,6.125,.29,.276,0x0d1519,.276,14)
   rod(t,6.125,.295,t,6.125,.316,.219,i===0?0xf73523:0x253832,.219,14)
  }
 }
 space()
}
function advert(x,z,a,name,bg,label){
 space(x,z,a)
 box(0,1.58,0,1.63,3.15,.27,0x677474)
 for(let s of [-1,1]){
  sign(0,2.48,s*.145,1.46,.862,name,bg,'#fffce6','',s>0?0:PI)
  sign(0,1.2,s*.148,1.46,1.58,label,'#f1eadd','#225358','',s>0?0:PI)
  box(0,.22,0,1.96,.36,.73,0x999387)
 }
 block(0,0,1.95,.72,3.19);space()
}
export function stationStreet(){
 exhibit()
 walkway(76.87,17.3,75.84,118.4,7.61,-1)
 walkway(95,18.9,96.09,119.24,4.65,1)
 walkway(-90.87,21,-91.39,123.29,3.37,-1)
 walkway(-77.97,35,-78.68,117.21,3.61,1)
 walkway(-105.8,3.23,-60,3.23,7.54)
 walkway(152.36,-3.72,232.52,-8.41,4.13,-1)
 walkway(109,141.1,196,160.1,3.44,1)
 for(let i=0;i<6;i++){
  const z=23.6+i*17.26
  hedge(73.64,z,2.13,6.14)
  tree(73.63,z+1,.97+rand()*.29)
  if(i%2===0)bench(76.09,z-.8,PI/2)
 }
 for(let [x,z,a] of [[-36.1,151,-.22],[-71,127,PI-.2],[75.62,133,-1.79],[-73.6,150,1.29]])signals(x,z,a)
 advert(27.41,26.14,PI/2,'出租车','#216978','候车区')
 advert(-28.9,21.86,.36,'公 交','#175999','站场入口')
 advert(75.82,94.54,PI/2,'停 车','#235d89','南广场')
 advert(-78.82,109.53,PI/2,'韶关东站','#184960','公交站场')
 for(let [x,z,a] of [[-28.56,85.18,PI/2],[71.86,37.81,-PI/2],[-78.15,72.92,-1.57]]){
  space(x,z,a)
  box(0,2.85,0,16.8,.19,3.52,0x53819d)
  box(0,2.95,0,16.82,.099,3.64,0x91a8ae)
  for(let i=0;i<4;i++){
   let u=-7.7+i*5.13
   box(u,1.39,-1.34,.133,2.81,.136,steel);block(u,-1.34,.161,.16,2.87)
   rod(u,2.12,-1.34,u,2.81,1.46,.077,0xc6d2ce)
  }
  for(let i=0;i<5;i++){
   let u=-6.44+i*3.22
   sign(u,2.52,1.44,2.74,.53,i<3?'请 排 队 候 车':'注 意 安 全','#1e5074','#e8f3e7')
  }
  space()
 }
 for(let j=0;j<9;j++){
  let x=-114-j*6.52
  if(j%3!==0)vehicle(x,11.75,.1,'car',j)
 }
 for(let j=0;j<8;j++){
  let x=181+j*8.21
  vehicle(x,-10.23-j*.29,-PI/2,j%3===0?'taxi':'car',j)
 }
 for(let i=0;i<6;i++)tree(-138.6-i*11.84,-3.7,.94+rand()*.36)
}
