import {T,canvas,texture,lit,plane,white,PI,box,plain,rod,near,space,cement,sign,block,cyl,put,granite,slab,plates,rand,choose,glass} from './base.js'
const glints=new Map()
export function letters(x,y,z,w,h,text,ink='#f0c866',a=0){
 let key=text+'|'+ink+'|'+(w/h).toFixed(1),m=glints.get(key)
 if(!m){
  const vertical=w/h<.56
  let W=Math.max(72,Math.min(1024,Math.round(132*w/h))),H=vertical?Math.min(1024,Math.round(144*h/w)):132
  const c=canvas(W,H)
  c.textAlign='center';c.textBaseline='middle'
  c.font='bold '+Math.floor(vertical?Math.min(W*.95,H/text.length*.95):H*.9)+'px KaiTi, Microsoft YaHei, sans-serif'
  function draw(color,dx,dy){
   c.fillStyle=color
   if(vertical)[...text].forEach((t,i)=>c.fillText(t,W/2+dx,(i+.54)*H/text.length+dy,W*.94))
   else c.fillText(text,W*.5+dx,H*.55+dy,W*.98)
  }
  draw('#645143',2,3);draw(ink,0,0)
  m=lit(texture(c,false),{alphaTest:.39});glints.set(key,m)
 }
 plane(x,y,z,w,h,white,m,a)
}
const cream=0xfffbee,trim=0xa95342,alum=0x98a6a4
export function arcStair(x,z,a,floor,levels,tile,name){
 // Recessed and ventilated stair-tower openings. The landings are visible from the court.
 space(x,z,a)
 const h=floor*levels,r=3.31
 block(0,0,r*2,r*1.9,h+1.45)
 box(0,h/2,-.95,r*2,h,4.77,0xf9f6f0,tile)
 for(let j=0;j<=levels;j++){
  const y=floor*j
  cyl(0,y+.06,0,r+.18,.35,0xf6f4ed,r+.18,32)
  if(j<levels){
   box(0,y+1.9,1.47,5.41,3.5,.29,0x6a6a5e)
   for(let k=0;k<2;k++){
    let s=k===0?1:-1
    rod(-2.57*s,y+.41+k*1.6,1.91,2.57*s,y+1.98+k*1.6,1.91,.162,0xb2a38b,.162,4)
    rod(-2.57*s,y+1.09+k*1.6,1.94,2.57*s,y+2.66+k*1.6,1.94,.043,0xe6d6b8)
   }
  }
 }
 for(let j=-10;j<=10;j++){
  let t=j*.143,l=r*Math.sin(t),v=r*Math.cos(t)
  if(Math.abs(j)>6){
   box(l,h/2+.35,v,.53,h+.73,.315,cream,tile,t)
  }else for(let k=0;k<levels;k++){
   const y=k*floor
   box(l,y+.62,v,.511,1.16,.252,cream,tile,t)
   box(l,y+floor-.239,v,.511,.55,.277,cream,tile,t)
   for(let q of [1.19,floor-.52])box(l,y+q,v,.53,.142,.34,0xddaf77,plain,t)
  }
 }
 cyl(0,h+.65,0,r+.027,1.22,0xf7f4ee,r+.027,32)
 cyl(0,h+1.27,0,r+.19,.117,trim,r+.19,32)
 for(let s of [-1,1])box(s*2.67,h*.5,1.81,.45,h,.662,0xd8ae81)
 if(name){
  let u=-3.83
  box(u,h*.5,1.35,1.57,h+1.14,3.38,cream,tile)
  letters(u,h-3.15,3.06,1.17,4.63,name,'#ca922e')
 }
 space()
}
export function windowWall(w,h,depth,z,bottom=0,color=0x306875,bx=5,by=5){
 box(0,bottom+h/2,z,w,h,depth,color,glass)
 const f=z+depth/2+.029
 for(let j=0;j<=by;j++)box(0,bottom+j*h/by,f,w,.078,.085,alum)
 for(let j=0;j<=bx;j++)box(j*w/bx-w/2,bottom+h/2,f,.087,h,.091,0x909f9c)
}
export function stoneSeat(x,z,a){
 space(x,z,a)
 for(let s of [-1,1])box(.81*s,.238,0,.214,.417,.49,0xada9a2,cement)
 box(0,.483,0,2.27,.147,.55,0xd0ccc3,cement);block(0,0,2.26,.54,.56)
 space()
}
