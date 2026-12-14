import {T,PI,tau,V,vec,canvas,texture,lit,unlit,plain,sign,plane,slab,plates,cement,box,block,disk,sphere,cyl,rod,ao,rand,tint,choose,white,ground,put,near} from './base.js'
const steel=0x727572, iron=0x3d474c, stone=0xd6cec2
function leafMaterial(){
 let g=canvas(512)
 // Leaves are grouped into individual twig sprays, in crossing planes around each branch.
 for(let j=0;j<42;j++){
  let a=rand()*tau,b=Math.sqrt(rand())*188,x=256+Math.cos(a)*b,y=256+Math.sin(a)*b
  g.lineWidth=1.65;g.strokeStyle='#584e39';g.beginPath();g.moveTo(256,256);g.lineTo(x,y);g.stroke()
  for(let i=0;i<74;i++){
   let k=rand()*tau,dist=Math.sqrt(rand())*65,p=x+Math.cos(k)*dist,q=y+Math.sin(k)*dist,l=6+rand()*10
   g.save(); g.translate(p,q);g.rotate(k+rand()*2)
   let shade=Math.floor(80+rand()*160);g.fillStyle='rgb('+shade+','+Math.round(shade*1.027)+','+Math.floor(shade*.87)+')'
   g.beginPath();g.moveTo(-l,0);g.quadraticCurveTo(l*.17,-l*.92,l,0);g.quadraticCurveTo(l*.1,l*.82,-l,0);g.fill()
   g.restore()
  }
 }
 const m=lit(texture(g,false),{side:T.DoubleSide,alphaTest:.42})
 m.map.anisotropy=2
 return m
}
const leaves=leafMaterial(),leaf=new T.PlaneGeometry()
export function tree(x,z,s=1,small=false){
 const dark=0x574431,h=s*(2.15+rand()*.57),r=.2*s
 let greens=choose([[0x739743,0x92b447,0x4c782d],[0x4b7a39,0x619540,0x71933e],[0x63853b,0x8aab4a,0x789e35]])
 let ox=x+(rand()-.5)*s*.39,oz=z+(rand()-.5)*s*.39
 rod(x,-.41,z,ox,h,oz,.285*s,dark,r,10)
 rod(x,-.35,z,x+(ox-x)*.71/h,.727,z+(oz-z)*.71/h,.302*s,0xd3c8b1,.282*s,10)
 if(!small){disk(x,z,.26*s,h+1);ao(x,z,4,4,ground(x,z)+.014)}
 let count=small?5:9
 const jitter=rand()*tau
 for(let i=0;i<count;i++){
  let a=jitter+i*2.4,dx=Math.cos(a),dz=Math.sin(a)
  let rad=i===0?.25:s*(1.6+rand()*.8)*(i%3===1?.64:1)
  let cy=h+s*(i===0?4.1:(i%3===1?3.34:1.84)+rand()*.83),cx=ox+rad*dx,cz=oz+rad*dz
  near(177)
  rod(ox,h-.22*s,oz,ox+rad*.54*dx,h+(cy-h)*.56,oz+rad*.54*dz,.136*s,dark,.077*s)
  rod(ox+rad*.54*dx,h+(cy-h)*.56,oz+rad*.54*dz,cx,cy,cz,.077*s,dark,.038*s)
  near()
  const size=(2.9+rand()*.93)*s
  for(let k=0;k<(small?3:7);k++){
   const ang=a+k*2.07,hy=(rand()-.5)*1.9*s,tx=cx+Math.cos(ang)*s*.7,tz=cz+Math.sin(ang)*s*.7
   if(k%2===1){near(109);rod(cx,cy-.52*s,cz,tx,cy+hy,tz,.037*s,dark,.011*s,4);near()}
   put(leaf,tx,cy+hy,tz,size,size*.83,1,tint(choose(greens),1.1+hy*.32),leaves,ang,(k%3?1.08:.25)+rand()*.61,rand()*3,null,!small)
  }
 }
}
export function hedge(x,z,w,d){
 box(x,.12,z,w,.3,d,0xc6bca6,cement)
 box(x,.31,z,w-.33,.18,d-.33,0x587135)
 let nx=Math.ceil(w/1.25),nz=Math.ceil(d/1.25)
 for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){
  let px=x-w/2+(i+.5)*w/nx,pz=z-d/2+(j+.5)*d/nz
  let c=choose([0x7a9e38,0x8fae4f,0x659027,0x69973c])
  for(let k=0;k<3;k++)put(leaf,px,.55+rand()*.19,pz,1.98,1.63,1,c,leaves,k*1.53+.39,rand()*1.2,rand()*tau)
 }
 block(x,z,w,d,.89)
}
export function bench(x,z,a=0){
 const part=(dx,y,dz,w,h,d,c)=>box(x+dx*Math.cos(a)+dz*Math.sin(a),y,z-dx*Math.sin(a)+dz*Math.cos(a),w,h,d,c,plain,a)
 for(let s of [-1,1]){
  part(.74*s,.29,0,.146,.46,.495,iron)
  part(.74*s,.65,-.21,.074,.74,.067,iron)
  part(.74*s,.55,.2,.06,.37,.06,steel)
  part(.74*s,.715,0,.08,.05,.46,iron)
 }
 for(let i=0;i<5;i++)part(0,.485,-.21+.108*i,1.95,.071,.094,0xa86438)
 for(let i=0;i<3;i++)part(0,.696+i*.12,-.242,1.95,.103,.068,0xa86438)
 block(x,z,1.96,.59,1.02,a);ao(x,z,3.6,1.19,.068,a)
}
export function lamp(x,z,large=false){
 const bronze=0x675e54,bright=0xfff5db
 let h=large?12.9:8.05
 disk(x,z,.33,h)
 cyl(x,.18,z,.49,.36,0x9c9a92,.43)
 cyl(x,.73,z,.265,.87,bronze,.197)
 cyl(x,h/2+.32,z,.179,h-.38,bronze,.096)
 for(let y of [1.13,h-.54,h-.46,h])cyl(x,y,z,.22,.076,0xbb9752)
 for(let i=0;i<8;i++){
  let dx=Math.cos(i*PI/4),dz=Math.sin(i*PI/4),tx=x+dx*1.25,tz=z+dz*1.25
  rod(x,h-.39,z,x+dx*.87,h-.22,z+dz*.87,.038,bronze)
  rod(x+dx*.87,h-.22,z+dz*.87,tx,h+.36,tz,.039,bronze)
  rod(x,h-.12,z,tx,h+.34,tz,.028,bronze)
  cyl(tx,h+.35,tz,.105,.15,bronze,.155)
  sphere(tx,h+.61,tz,.231,bright,plain,.253,.231,10)
 }
 cyl(x,h+.24,z,.14,.6,bronze)
 sphere(x,h+.83,z,.323,bright)
 ao(x,z,1.84,1.7,ground(x,z)+.02)
}
export function pole(x,z,dir=1){
 disk(x,z,.14,9)
 cyl(x,4.7,z,.118,9.4,0x878f90,.071)
 rod(x,9.18,z,x+dir*1.9,9.63,z,.065,0x777b78)
 box(x+dir*2,9.64,z,1,.12,.38,iron)
 box(x+dir*2,9.576,z,.86,.03,.35,0xf3f1ed)
}
export function bin(x,z){
 box(x,.55,z,.885,1,.53,0x667476)
 box(x,1.116,z,1,.115,.62,0x4b5a60)
 for(let j of [-1,1]){
  box(x+.205*j,.47,z,.388,.69,.58,j>0?0x66836e:0x436080)
  box(x+.205*j,.929,z,.325,.16,.585,0x1c2021)
  box(x+.205*j,.535,z,.138,.13,.598,0xe4e4dc)
 }
 block(x,z,.96,.61,1.2);ao(x,z,1.86,1.28)
}
export function park(){
 for(let s of [-1,1]){
  for(let z of [26,38,54,78,92]){
   let x=-1+s*22.35-.018*z
   hedge(x,z,5.36,8.96)
   tree(x+.4*s,z-2,1.02+rand()*.33);tree(x-s*.52,z+2.15,.94+rand()*.36)
   bench(x-s*3.42,z-1.7,-s*PI/2)
   if(z%3===2)bin(x-s*3.44,z+1)
  }
  for(let z of [20.4,46.1,67,100.9])lamp(-1+s*18.84-.018*z,z)
  hedge(s*8-1.8,104.45,13,4.5)
  for(let i=-1;i<2;i++)tree(s*8-1.8+i*4.36,104.45,.93)
  for(let k=0;k<4;k++){const z=34+k*22;bench(-1+14.2*s,z,-s*PI/2)}
 }
 // The mapped high mast.
 let x=-3.63,z=67.5
 cyl(x,.37,z,1.06,.76,0xaaa59e,.89,24);disk(x,z,1,2)
 cyl(x,13.3,z,.39,25.7,0xdcdbd4,.13,18)
 cyl(x,25.67,z,1.7,.27,steel,1.74,20)
 for(let j=0;j<14;j++){
  const a=j*tau/14
  box(x+1.59*Math.sin(a),26,z+1.59*Math.cos(a),.57,.73,.28,iron,plain,a)
  box(x+1.744*Math.sin(a),26,z+1.744*Math.cos(a),.49,.58,.056,white,plain,a)
 }
 for(let i=0;i<18;i++){
  let a=i*2.39996;cyl(x+2.03*Math.sin(a),.324,z+2.03*Math.cos(a),.098,.59,steel)
 }
 // Blue and cream station service booth with external stair.
 x=10.95;z=18.73
 box(x,2.46,z,7.12,4.86,3.5,0xf0ebdb,plates)
 box(x,4.08,z,7.22,1.31,3.58,0x2c454f)
 box(x,4.97,z,7.46,.46,3.83,0x354875)
 for(let j=-3;j<=3;j++)box(x+j,4.1,z,.055,1.34,3.65,0xbbbbb1)
 sign(x,4.95,z+1.93,7.26,.42,'韶 关 东 站     便 民 服 务','#233e7e')
 box(x,2.74,z,7.31,.19,3.84,0x5c5d63)
 box(x+.73,3.67,z+1.835,5.35,1.63,.065,0x364872)
 sign(x+.73,3.95,z+1.883,5.14,.7,'平 安 出 行    温 馨 相 伴','#263965','#d6dbe6')
 box(x-2.65,3.56,z+1.858,1.15,1.84,.075,0x1f3341)
 box(x-2.62,3.53,z+1.917,.931,1.72,.057,0x516875)
 for(let i=0;i<2;i++){
  const u=x-1.3+i*3.05
  box(u,1.86,z+1.817,2.66,1.07,.12,0x3765a1)
  box(u,1.81,z+1.89,2.57,.84,.033,0xe4e9e7)
  sign(u,2.292,z+1.897,2.63,.168,i?'旅 客 出 行 提 示':'站 前 广 场 示 意 图','#204e86')
  for(let j=0;j<5;j++){
   box(u+.46,2.074-j*.117,z+1.915,1.19-.089*(j%3),.035,.022,0x7790a0)
   box(u-.619+j*.063,1.813,z+1.918,.051,.62,.015,j%2?0x63957a:0x997871,plain,0)
  }
  let v=x+2.81-i*1.11
  box(v,.54,z+1.92,.96,.65,.42,0xd6d1bf)
  sphere(v,.527,z+2.141,.235,0x65665f,plain,.235,.029,12)
  for(let j=0;j<8;j++)box(v,.321+j*.063,z+2.185,.64,.018,.012,0xcdc9c0)
 }
 for(let j=0;j<3;j++)box(x+3.47-j*3.43,1.37,z+1.775,.105,2.65,.199,0xb4b3a9)
 box(x-2.66,3.09,z+2.82,1.63,.054,.05,0x33434c)
 for(let j=0;j<7;j++)box(x-3.48+j*.245,2.99,z+2.83,.039,.79,.047,0x303a41)
 
 for(let j=0;j<13;j++)box(x+1.96-j*.304,.22+j*.19,z+2.34,.32,.19,1.09,0x4f575c)
 rod(x+2.08,1.13,z+2.89,x-1.99,3.68,z+2.89,.05,iron)
 for(let i=0;i<14;i++)box(x+2.06-i*.31,.655+i*.19,z+2.89,.048,.95,.048,iron)
 box(x-2.7,2.59,z+2.32,1.64,.19,1.13,iron)
 block(x,z,7.29,3.69,5.31);block(x-.65,z+2.33,5.83,1.19,3.11)
}
