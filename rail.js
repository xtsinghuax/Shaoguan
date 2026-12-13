import {T,PI,put,box,plane,lit,canvas,texture,poly,sign,near,space,choose,rand,plain,cement,plates,granite,glass,darkglass,white,cyl,slab,strip,lift,rod,disk,block} from './base.js'
import {town} from './spatial.js'
import {windows} from './city.js'
const steel=0x748282,iv=0xecebe5,ink=0x2b383a,gold=0xf0bd48
function ballast(){
 const c=canvas(512,256)
 c.fillStyle='#716b63';c.fillRect(0,0,512,256)
 for(let i=0;i<15200;i++){
  let x=rand()*512,y=rand()*256,w=rand()*4+1
  c.fillStyle=choose(['#4a453f','#817972','#928880','#645c57','#a89a87','#574c41'])
  c.fillRect(x,y,w,rand()*4+.77)
 }
 for(let i=0;i<10;i++){
  c.fillStyle='#453b30';c.fillRect(i*51.2,31,23,194)
  c.fillStyle='#b6aba0';c.fillRect(i*51.2,31,19,191)
  for(let j of [65,184]){
   c.fillStyle='#4a372b';c.fillRect(i*51.2,j-12,23,23)
  }
 }
 return lit(texture(c))
}
function tracks(){
 let mat=ballast()
 for(let {t,p} of Object.values(town)){
  if(t.railway!=='rail')continue
  for(let j=1;j<p.length;j++){
   let [x,z]=p[j-1],[X,Z]=p[j]
   if(Math.min(x,X)>581||Math.max(x,X)<-496||Math.min(z,Z)>-53||Math.max(z,Z)<-222)continue
   const dx=X-x,dz=Z-z,d=Math.hypot(dx,dz)
   if(d<.23||d>1800||Math.abs(dx)<.27*d)continue
   let t1=Math.min((-498-x)/dx,(580-x)/dx),t2=Math.max((-498-x)/dx,(580-x)/dx)
   t1=Math.max(0,t1);t2=Math.min(1,t2)
   const mid=(t1+t2)/2,len=(t2-t1)*d
   if(len<=0||z+dz*mid> -52||z+dz*mid<-226)continue
   space(x+dx*mid,z+dz*mid,Math.atan2(-dz,dx))
   plane(0,.016,0,len,3.57,white,mat,0,[len/6.21,1],-PI/2)
   for(let s of [-1,1]){
    box(0,.103,.7175*s,len,.141,.093,0x796454,plain,0,false)
    box(0,.18,.7175*s,len,.042,.112,0xb1b9b2,plain,0,false)
   }
   space()
  }
 }
}
function platforms(){
 let k=0
 for(let id of [376327431,376327433,376327435]){
  let p=town[id].p,center=[-68.52,-92.84,-117.78][k],x0=[-172.73,-60,-36][k],x1=[406.5,534,538][k],w=[9.4,9.62,10.19][k]
  poly(p,1.21,0xe5e1d8,granite)
  for(let i=1;i<p.length;i++){
   let [x,z]=p[i-1],[a,b]=p[i],d=Math.hypot(x-a,z-b),rot=Math.atan2(z-b,a-x)
   box((x+a)/2,.59,(z+b)/2,d,1.22,.23,0xafa99f,cement,rot)
   if(d>1.1){
    let s=z>center+.009*x?-1:1
    strip(x,z+s*.22,a,b+s*.22,.19,1.223,gold)
    strip(x,z+s*.76,a,b+s*.76,.37,1.227,0xd4b766,cement,.6)
   }
  }
  let start=Math.max(-173,x0),end=Math.min(354,x1)
  space(0,center,-.009)
  const wid=w-.4
  for(let m=0;m<2;m++){
   let a=m===0?start:7,b=m===0?-4:end
   if(b<=a)continue
   box((a+b)/2,6.16,0,b-a,.31,wid,0xe9e8e2,cement)
   for(let s of [-1,1])box((a+b)/2,6.14,wid*.496*s,b-a,.41,.149,iv)
   for(let i=-4;i<=4;i++)box((a+b)/2,6.356,i,b-a,.07,.134,0xced7d9,plain,0,false)
   for(let x=a+2.59,i=0;x<b;x+=12.1,i++){
    box(x,3.64,0,.61,4.91,.73,0xddd5c9,cement)
    box(x,5.77,0,.43,.44,wid,0xe4dfd4)
    for(let s of [-1,1]){
     rod(x,4.54,0,x,5.88,s*3.87,.128,0xd9d9ce,.17,4)
     if(x<160&&x>-102&&i%3===0){
      box(x,4.47,s*1.52,.11,.87,2.57,0x244b76)
      sign(x+.066,4.47,s*1.52,2.53,.82,(k+1)+' 站台','#215081','#fff','Platform '+(k+1),PI/2)
      sign(x-.066,4.47,s*1.52,2.53,.82,'韶 关 东','#215081','#fff','SHAOGUAN EAST',-PI/2)
     }
    }
   }
  }
  space();k++
 }
 // Covered footbridge over the mapped track alignment.
 for(let x of [-1.8,5.12]){
  box(x,9.44,-84.6,.22,3.37,75.38,0xbad5da,glass)
  for(let i=0;i<25;i++)box(x,9.43,-48-i*3.058,.39,3.4,.22,iv)
  for(let h of [7.99,8.56,10.93])box(x,h,-84.6,.28,.26,75.36,iv)
 }
 box(1.66,7.58,-84.6,7.29,.73,75.38,0xdedbd3,cement)
 box(1.66,11.34,-84.6,7.78,.32,75.98,0x9cc6ce)
 for(let z of [-68.46,-92.81,-117.71]){
  for(let x of [-1.35,4.8])box(x,4.14,z,.71,6.61,5.23,0xd7d1c6)
  box(15.64,5.65,z,21.55,6.22,4.25,0xe1e4e0)
  for(let s of [-1,1])plane(15.64,6.84,z+2.13*s,21.44,2.63,0xcbdee2,windows[2],s<0?PI:0,[2.5,.25])
  box(15.62,8.81,z,22.25,.16,4.79,iv)
 }
}
function trains(){
 // Representative exterior of conventional intercity coaches. No timetable or interior model.
 for(let [x,z,n,a,col] of [[-128,-75.94,13,-.0099,0x325449],[46,-104.63,10,-.0074,0x396681]]){
  space(x,z,a)
  for(let j=0;j<n;j++){
   let u=j*25.25
   box(u,.95,0,23.9,1.14,2.99,ink)
   box(u,2.58,0,24.49,2.91,3.1,col)
   box(u,4.08,0,24.34,.34,2.93,0xb5b8af)
   box(u,4.26,0,24.26,.22,2.42,0xc6c9c1)
   if(j<n-1)box(u+12.51,2.42,0,1.61,2.92,2.12,ink)
   for(let s of [-1,1]){
    box(u,2.05,s*1.556,24.49,.16,.028,0xf4d781)
    box(u,3.69,s*1.556,24.49,.11,.028,0xffe7ad)
    for(let i=0;i<11;i++){
     let v=u+(i-5)*1.81
     box(v,2.95,s*1.571,1.31,.98,.041,0xc0c4bd,plain,0,false)
     box(v,2.94,s*1.603,1.216,.911,.042,0x263844,darkglass,0,false)
    }
    for(let v of [-11.3,11.3]){
     box(u+v,2.44,s*1.57,1.04,2.54,.045,0x426555,plain,0,false)
     box(u+v,2.92,s*1.61,.65,.98,.054,0x233943,plain,0,false)
    }
   }
  }
  space()
 }
}
export function rail(){
 tracks();platforms();trains()
 for(let x=-401;x<510;x+=36){
  let z=-107+.009*x
  for(let end of [-1,1]){
   let v=z+(end<0?-33:47)
   box(x,4.8,v,.27,9.62,.32,steel)
   box(x,8.04,v-end*1.13,.19,.2,2.49,steel)
  }
  box(x,9.33,z+7,.21,.23,80.27,steel)
  for(let k of [-22,-2,6,26,30]){
   let v=z+k
   box(x,7.84,v,.088,3.17,.087,steel,plain,0,false)
   rod(x,6.57,v,x+36,6.57,v+.323,.031,ink,.031,4)
  }
 }
 for(let s of [1,-1]){
  box(7.2+s*67.5,6,-27.64,.49,11.7,44.61,iv,plates)
  for(let h of [4.42,9.1])plane(7.2+s*67.79,h,-29,40.28,3.35,0xe1ede8,windows[2],s*PI/2,[3.25,.25])
 }
 for(let i=-8;i<10;i++){
  let x=7.2+i*7.1
  box(x,6.14,-50.17,.69,12.42,.69,iv,plates)
  if(i<9)for(let h of [3.89,8.38])plane(x+3.55,h,-50.04,6.62,3.6,0xe0dcd6,windows[2],PI,[.5,.25])
 }
 box(7.2,11.7,-49.84,135.3,.47,1.87,iv)
 slab(7,-57.3,135,13.95,.012,0xd1cec4,granite,0,7)
 for(let s of [-1,1]){
  let x=s===1?190:-212
  box(x,.73,-54,229,1.46,.27,0xb6afa2,cement)
  for(let j=0;j<35;j++)box(x-111+j*6.57,1.28,-54,.37,2.62,.39,0xb7b2a6,cement)
  for(let j=0;j<3;j++)box(x,1.63+j*.37,-54,229,.041,.063,steel)
 }
}
