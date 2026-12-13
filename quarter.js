import {T,PI,box,plane,lit,canvas,texture,poly,block,sign,near,space,choose,rand,plain,cement,plates,glass,darkglass,tint,white,cyl,slab} from './base.js'
import {windows,colors} from './city.js'
import {metrics,inside} from './footprints.js'

// Reusable wall, shutter and shop modules. The original photos are visual references only.
const charcoal=0x455255,ivory=0xf1ede4
function life(){
 const c=canvas(1024,512)
 function r(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
 for(let i=0;i<4;i++)for(let j=0;j<2;j++){
  c.save();c.translate(i*256,j*256)
  r(0,0,256,256,'#f7f7ef');r(10,15,236,211,'#c1b8a9')
  r(14,24,228,199,'#454d50')
  for(let k=0;k<4;k++){
   let g=c.createLinearGradient(0,25,0,216)
   g.addColorStop(0,choose(['#788991','#46575e','#89a4a7','#718594']))
   g.addColorStop(.57,choose(['#293c43','#506574','#39545c']))
   g.addColorStop(1,'#485961')
   r(15+k*57,28,52,184,g)
   if(rand()>.52)r(15+k*57,47,28,143,'#c9bdb0')
   r(13+k*57,24,4,190,'#dbdbd2')
  }
  for(let k=0;k<2;k++)r(12,52+k*111,232,5,'#ece6dd')
  for(let k=0;k<20;k++)r(14+k*12,32,2,182,'#a0aba5')
  for(let k=0;k<3;k++)r(8,95+k*34,241,4,'#a2a8a2')
  r(0,213,256,43,'#e9e1d7');r(0,214,256,6,'#96918d');r(0,245,256,11,'#ab7662')
  if((i+j)%3!==0){
   r(163,163,85,58,'#655f56');r(159,159,84,55,'#efece0')
   c.beginPath();c.fillStyle='#626766';c.arc(187,185,23,0,PI*2);c.fill()
   for(let k=0;k<12;k++)r(160,163+k*4,60,1.5,'#c5c5be')
   r(221,161,15,7,'#8e3e34')
  }
  c.restore()
 }
 return lit(texture(c),{side:T.DoubleSide})
}
const housing=life()
export const variants=[...windows,housing]
export const shopNames=['粤 北 特 产','肠 粉 • 云 吞','客 家 饭 店','士 多 店','便 民 药 房','山 水 豆 腐 花','南 雄 米 饼','报 刊 书 店','水 果 店','牛 腩 粉','旅行用品','文 具 店','茶 叶 行','粮 油 食 杂','小 食 店','韶 关 米 酒','南 华 素 饼','大 排 档']
const signColors=['#9a392e','#275b50','#812925','#176788','#8c4133','#3c4749','#a1271e','#304977']
export function shop(w,base,style=0){
 const k=Math.max(1,Math.round(w/6.3)),m=w/k
 box(0,base+1.94,.13,w,3.98,.39,0x29363b,darkglass)
 box(0,base+4.12,.54,w+.22,.36,1.6,0xcdc2ae,cement)
 for(let i=0;i<k;i++){
  let u=-w/2+(i+.5)*m
  let c=choose(signColors),label=choose(shopNames)
  box(u-m/2+.14,base+1.99,.32,.39,4,.52,0xe7decf,plates)
  sign(u,base+3.36,.61,m-.09,1.21,label,c,'#fff0d3')
  if((style+i)%4===1){
   box(u,base+1.33,.38,m-.55,2.69,.13,0x889594,cement)
   for(let j=0;j<11;j++)box(u,base+.12+j*.228,.458,m-.55,.026,.063,0xadada4)
  }else{
   for(let j=-1;j<=1;j++)box(u+m*.22*j,base+1.35,.355,.079,2.69,.07,0xc9d0ce)
   box(u,base+1.21,.376,m,.081,.052,0xd1a360)
   if((style+i)%3===0){
    box(u,base+2.7,1.02,m-.1,.11,1.97,c)
    box(u,base+2.6,1.96,m-.1,.26,.11,c)
   }
  }
 }
}
export function facade(p,levels,col,type=0,opt={}){
 const {height=levels*3.27,base=0,low=base-.28,contact=false,detail=false,shopfront=false,
        cast=detail,roof=0xc1b9ac,mullion=false,terrace=false,panel=null,step=0}=opt
 const {sign:side,x:cx,z:cz,area}=metrics(p)
 poly(p,base+height,roof,cement,8)
 for(let i=0;i<p.length-1;i++){
  let [x,z]=p[i],[X,Z]=p[i+1]
  if(side>0){[x,X]=[X,x];[z,Z]=[Z,z]}
  const w=Math.hypot(X-x,Z-z)
  if(w<.13)continue
  let a=Math.atan2(z-Z,X-x),mx=(x+X)/2,mz=(z+Z)/2
  const bays=Math.max(1,Math.round(w/(type===4?3.9:3.45)))
  space(mx,mz,a)
  plane(0,base+height/2,0,w,height+.02,col,variants[type],0,[bays/4,levels/(type===4?2:4),0,0],0,cast)
  if(low<base)plane(0,(base+low)/2,0,w,base-low+.04,0xa79882,cement,0,[w/3,1],0,false)
  if(contact)block(0,0,w+.08,.23,base+height)
  if(detail||mullion){
   box(0,base+height+.13,0,w+.19,.42,.43,ivory,plain,0,cast)
   if(w>3&&mullion){
    for(let j=0;j<=bays;j++)box(-w/2+w/bays*j,base+height/2,.24,j%3?.19:.45,height,.49,mullion,plain,0,cast)
   }
   if(terrace&&w>5){
    for(let k=1;k<levels;k++)box(0,base+k*height/levels,.095,w,.175,.46,terrace,plain,0,cast)
   }
   if(detail&&w>4){
    near(137)
    if(shopfront&&(typeof shopfront!=='function'||shopfront(mx,mz,a,w)))shop(w,base+step,i)
    else if(w>8&&levels>=3){
     for(let end of [-1,1]){
      const u=end*(w/2-.34)
      box(u,base+height/2,.11,.24,height,.23,0xcbbca6)
      for(let j=0;j<levels;j++)box(u,base+1.3+height/levels*j,.115,.36,.084,.27,charcoal)
     }
    }
    near()
   }
  }
  if(panel)panel({w,a,mx,mz,i,bays,base,height})
  space()
 }
 if(detail&&area>124&&inside(cx,cz,p)){
  box(cx,base+height+.87,cz,4.85,1.74,3.51,0xd2c6b2,cement)
  box(cx,base+height+1.82,cz,5.19,.17,3.76,0xddd9ce)
  if(terrace)for(let i=0;i<2;i++)cyl(cx+1.96*i,base+height+2.48,cz,.8,1.29,0x959e9f)
 }
}
export function estimate({t,id,area,x,z}){
 let k=(Math.imul(id,2654435761)>>>0)%197,b=t.building
 let levels=+t['building:levels']||(b==='retail'?2+k%3:b==='apartments'?6+k%5:b==='commercial'?5+k%6:b==='residential'?4+k%5:b==='shed'||b==='bungalow'?1:3+k%5)
 if(area<78)levels=Math.min(3,levels)
 const color=colors[k%colors.length],type=b==='commercial'||b==='office'?2:b==='apartments'||b==='residential'?(k%3===0?1:k%2?4:0):k%4
 return {levels,color,type}
}
