import {T,PI,vec,scene,put,box,slab,plane,sign,way,poly,plain,lit,block,rand,canvas,texture,choose,tint,white,cement,glass,darkglass,rod,cyl} from './base.js'
import {tree} from './park.js'
import {near,ao,space,disk} from './base.js'
export const colors=[0xe6ded1,0xdbc598,0xa99e95,0xe5ded7,0xbf9180,0xf2e4ca,0xb2c2c8,0xccc4b3]
function front(type){
 let c=canvas(1024),f=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
 f(0,0,1024,1024,'#ece3d9')
 for(let y=0;y<4;y++)for(let x=0;x<4;x++){
  c.save();c.translate(x*256,y*256)
  let base=['#f7f5ee','#f4f3ef','#fffcf7','#e6e6e3'][type]
  f(0,0,256,256,base)
  for(let i=0;i<16;i++)f(0,i*16,256,1,'#cac6bf')
  let ox=[45,23,31,39][type],oy=[57,25,38,32][type],w=256-ox*2,h=222-oy
  f(ox-6,oy-5,w+12,h+12,'#fcfbf3')
  f(ox,oy,w,h,'#525854')
  let fill=c.createLinearGradient(0,oy,0,220)
  fill.addColorStop(0,choose(['#859eaf','#687d90','#74899b','#4e5861']))
  fill.addColorStop(1,choose(['#343b3d','#384043','#305167']))
  f(ox+6,oy+9,w-12,h-15,fill)
  if(rand()>.32){
   for(let i=0;i<1+rand()*10;i++)f(ox+6+i*7,oy+9,7,h-14,choose(['#b5b5af','#c3c5be','#c3c2b7']))
  }
  for(let i=1;i<3;i++)f(ox+i*w/3-2,oy,4,h,'#c5c5bb')
  f(ox,oy+28,w,4,'#c6c7c4')
  f(ox-6,221,w+12,6,'#bcbeb3')
  if(type===0&&rand()>.26){
   f(128,192,74,53,'#88817a');f(125,186,72,48,'#d3d2ca')
   c.fillStyle='#777b7e';c.beginPath();c.arc(149,210,19,0,PI*2);c.fill()
   for(let i=0;i<9;i++)f(125,190+i*5,60,1.7,'#b5b9b4')
  }
  if(type===1){
   f(0,190,256,62,'#ebe2d5');f(0,24,256,4,'#b5aba2')
   f(0,214,256,7,'#bfbfbd');f(0,225,256,31,'#a69389')
  }
  if(type===2){f(0,0,256,10,'#b9c8c7');f(0,17,256,8,'#d8e1df');f(8,0,8,256,'#bac4bd')}
  if(type===3){f(0,190,256,31,'#b7a899');f(0,0,18,256,'#a4907c')}
  c.restore()
 }
 const m=lit(texture(c),{side:T.DoubleSide});m.map.anisotropy=4;return m
}
export const windows=[0,1,2,3].map(front)
export function building(p,h,color,type=0,detail=false){
 const n=p.length-1
 let side=0,l=0,r=0
 for(let j=0;j<n;j++){const [x,z]=p[j],[a,b]=p[j+1];side+=x*b-z*a;l+=x/n;r+=z/n}
 poly(p,h+.06,0xbbb6aa,cement)
 for(let i=0;i<n;i++){
  let [x,z]=p[i],[X,Z]=p[i+1];if(side>0){[x,X]=[X,x];[z,Z]=[Z,z]}
  const w=Math.hypot(X-x,Z-z),a=Math.atan2(z-Z,X-x),mx=(x+X)/2,mz=(z+Z)/2
  if(w<.1)continue
  let levels=Math.max(1,Math.round(h/3.35)),bays=Math.max(1,Math.round(w/3.66))
  plane(mx,h/2-.055,mz,w,h+.2,color,windows[type],a,[bays/4,levels/4],0,true)
  function part(u,y,delta,b,g,d,c,m=plain){
   box(mx+Math.sin(a)*delta+Math.cos(a)*u,y,mz+Math.cos(a)*delta-Math.sin(a)*u,b,g,d,c,m,a)
  }
  part(0,h,.006,w+.22,.43,.6,0xebebe2)
  if(!detail)continue
  block(mx,mz,w,.48,h,a)
  if(w>4&&h>6){
   part(0,1.92,.071,w,3.85,.28,0x253239,darkglass)
   part(0,4.05,.28,w+.25,.39,1.8,0xc6c4be)
   for(let u=-w*.5;u<=w*.5;u+=w/bays){
    part(u,1.96,.231,.42,4.08,.68,0xcfc7be)
    if(u>w*.5-.2)continue
    part(u+w/bays*.5,1.28,.24,.072,2.7,.085,0x8c9899)
    part(u+w/bays*.5,1.19,.24,w/bays,.06,.08,0xcaa14d)
   }
   if(type===1||type===2)for(let j=1;j<levels;j++)part(0,h-j*h/levels,.081,w,.195,.48,0xe3dfd9)
   if(type===3)for(let j=0;j<bays;j++)part(-w/2+j*w/bays,h/2+1.7,.15,.253,h-3.5,.45,0xe3ddd5)
   if((mx<0&&Math.sin(a)>.6)||(mx>0&&Math.sin(a)<-.65)||(mz<10&&Math.cos(a)>.7)){
    let k=Math.max(1,Math.round(w/7.2))
    for(let j=0;j<k;j++){
     let offset=-w/2+(j+.5)*w/k
     const s=choose(['韶关特产','便 民 超 市','粤 北 风 味','旅　店','牛 腩 粉 面','便 利 店','快 餐','小 吃 店'])
     sign(mx+Math.cos(a)*offset+Math.sin(a)*.69,3.25,mz-Math.sin(a)*offset+Math.cos(a)*.69,w/k-.1,1.12,s,choose(['#24695c','#b32d23','#19548e','#7d2221','#176986','#a14924']),'#ffefd0','',a)
     near(111)
     if(j%3===0){
      const c=choose([0xb34430,0x51867c,0x37618a])
      part(offset,2.65,.85,w/k,.14,1.72,c)
      part(offset,2.55,1.71,w/k,.29,.085,c)
      for(let n=0;n<9;n++)part(offset+w/k*(n/9-.452),2.57,1.771,.14,.26,.046,0xe9d5b1)
     }
     const tx=mx+Math.cos(a)*offset,tz=mz-Math.sin(a)*offset
     space(tx,tz,a)
     let half=w/k/2
     for(let s of [-1,1]){
      box(half*s*.84,1.2,.425,.19,2.46,.13,0xd9cebf)
      box(s*.171,1.21,.428,.041,.69,.081,0xc7c7b9)
      box(s*.477,1.22,.416,.8,.047,.049,0xe3c063)
     }
     if(j%4===1){
      box(0,1.31,.366,w/k-.52,2.62,.098,0x898988)
      for(let m=0;m<12;m++)box(0,.113+.212*m,.429,w/k-.53,.046,.046,0x6c716e)
     }else{
      box(half*.56,1.51,.388,1.16,1.49,.076,0xdacbaf)
      sign(half*.56,1.94,.435,1.015,.51,'欢 迎 光 临','#aa4437','#f6e9c8')
      for(let m=0;m<4;m++)box(half*.56,1.54-.161*m,.441,.86-m*.084,.061,.029,0x865f39)
      box(-half*.55,.51,.44,1.17,1.03,.13,0x35646e)
      sign(-half*.55,.76,.517,1.06,.36,'营 业 中','#29605d','#ece4c9')
     }
     if(j%2===1&&h>9){
      box(half*.63,5.03,.451,1.53,.79,.65,0xc6c5b7)
      for(let i=0;i<7;i++)box(half*.63-.12,4.77+i*.084,.794,.919,.043,.064,0x7e8988)
      for(let i of [-1,1])box(half*.63+i*.61,4.56,.381,.099,.13,.98,0x746e63)
     }
     space();near()
    }
   }
  }
 }
 if(h>11){
  box(l,h+1.09,r,6.2,2.24,4.9,0xd7d3c8,cement)
  if(detail)for(let j=0;j<3;j++)cyl(l+4+j*1.41,h+.98,r,.64,1.95,0x949592)
 }
}
export function city(){
 // Footprints are from the local OpenStreetMap extract. Heights here are visual estimates.
 for(let [id,h,c,t] of core){
  building(way(id),h,colors[c],t,true)
 }
 function roofSign(x,z,y,w,s,a=0,bg='#f8f8f0',fg='#106c72'){
  box(x,y,z,w+.15,2.84,.35,0xe1dbcd,plain,a)
  sign(x+Math.sin(a)*.19,y,z+Math.cos(a)*.19,w,2.74,s,bg,fg,'',a)
 }
 roofSign(-83,-12,29.3,21,'城 市 便 捷 酒 店')
 roofSign(-64.71,-20,29.3,13,'城市便捷酒店',PI/2)
 roofSign(-113.8,-4,44.21,26,'新 粤 通 大 厦',PI/2,'#ad3a34','#ffede1')
 roofSign(96.97,55,26.3,18,'悦 来 酒 店',-1.61,'#8e352c','#ffde9e')
 roofSign(100.01,115.4,47.42,15,'财 富 广 场',-PI/2)
}
export const core=[[1476348223,28,6,2],[1476348226,43,3,2],[1476348206,7.5,0,1],[1476348216,21,4,1],[1476348214,21,4,1],[1476348194,38,1,3],[1476348207,10.5,0,0],[1476348255,25,1,3],[1429441099,46,3,2],[1476348251,32,2,1],[1476348246,40,6,2],[1476348252,23,5,2],[1476348261,13,0,0],[1476348262,10,0,2],[1519844660,10,5,0],[1476348232,20,5,1]]
