import {T,PI,plain,lift,white,box,rod,cyl,sphere,plane,put,slab,space,block,sign,canvas,texture,lit,cement,granite,plates,poly,rand,choose,tint,vec} from './base.js'
import {arcStair,letters,windowWall} from './facadeParts.js'
import {land} from './terrain.js'
const ivory=0xfaf9f2,steel=0xb3c1c1,coral=0xc88769,rose=0xc69e8c,blue=0x255b80,F=3.81
const c=canvas(512)
c.fillStyle='#d1cecb';c.fillRect(0,0,512,512)
for(let j=0;j<32;j++)for(let i=0;i<16;i++){
 const v=241+Math.floor(14*rand());c.fillStyle='rgb('+[v,v,v-2]+')';c.fillRect(i*32,j*16,30.6,14.7)
}
const tile=lit(texture(c));tile.userData.tile=true
function tiled(x,y,z,w,h,d,color=ivory,a=0){
 box(x,y,z,w,h,d,color,tile,a)
}
function pane(u,y,v,w,h=2.06,dir=1,hue){
 const shade=hue||choose([0x4d676f,0x54717c,0x3d5e70,0x4c667b])
 box(u,y,v,w,h,.075,shade)
 box(u,y+h*.24,v+dir*.048,w,.055,.06,steel)
 for(let i of [-1,1])box(u+i*w/6,y,v+dir*.049,.046,h,.055,steel)
 box(u,y-h*.5,v+dir*.058,w+.1,.074,.21,ivory)
}
function rail(w,v,y,k=ivory){
 tiled(0,y+.394,v,w,.84,.155,k)
 box(0,y+.83,v,w+.04,.069,.211,0xe5dcd5)
 box(0,y+1.043,v,w,.055,.064,steel)
 for(let i=0,n=Math.ceil(w/2.2);i<=n;i++)box(i*w/n-w/2,y+.94,v,.041,.216,.045,steel)
}
function roof(w,d,h){
 box(0,h,0,w+.59,.283,d+.57,ivory)
 slab(0,0,w,d,h+.16,0xc3c7c3,cement,0,5)
 for(let s of [-1,1]){
  box(0,h+.42,s*d/2,w+.18,.59,.16,ivory)
  box(s*w/2,h+.42,0,.18,.59,d+.16,ivory)
 }
}
// Local X follows the corridor. A deep gallery is cut back from its outer columns.
function wing(x,z,a,w,d,f,n,color=coral,name='',hall=2.12,style=0){
 space(x,z,a)
 const h=F*f,b=d/2,t=b-hall,span=w/n
 block(0,0,w,d,h+.53)
 box(0,-.8,0,w+.18,1.65,d+.14,0x9a948d,cement)
 tiled(0,h/2,-hall/2,w,h,d-hall,style===2?0xe5e8ec:ivory)
 for(let j=0;j<f;j++){
  const y=j*F
  box(0,y+.122,0,w+.31,.237,d+.32,ivory)
  if(hall){
   box(0,y+F-.2,b-.03,w+.19,.43,.36,ivory)
   box(0,y+F-.432,b-.05,w,.055,.29,0xc7bcb6)
   if(j>0)rail(w,b,y+.21,style===1?0xf9f4ec:ivory)
   else box(0,.24,b,w,.24,.32,color)
   if(style===3||style===1||style===4)box(0,y+F-.042,b+.15,w+.24,.149,.37,style===3?0xa54a38:style===4?0xba6b53:0xe0bc7e)
   slab(0,b-hall/2,w,hall,y+.25,style===1?0x84a9c0:0xc49b84,cement,0,3)
  }
  tiled(0,y+.59,-b-.058,w,.89,.14,style===1?0xefeee7:color)
  box(0,y+F-.11,-b-.21,w+.24,.152,.55,ivory)
  for(let k=0;k<n;k++){
   let u=(k+.5)*span-w/2
   pane(u,y+2.114,-b-.083,span*.824,2.02,-1)
   if(!hall||k%2===0){
    pane(u,y+2.1,t+.071,span*.77,1.95,1,hall?0x34484d:null)
   }else{
    box(u-span*.214,y+1.568,t+.058,1.32,2.68,.1,0x40505b)
    box(u-span*.214,y+1.307,t+.131,1.24,2.093,.077,0x879497)
    box(u-span*.214,y+1.89,t+.175,1.01,.645,.054,0x334959)
    box(u+span*.21,y+2.17,t+.068,span*.36,1.65,.11,0x3a5159)
   }
  }
 }
 for(let k=0;k<=n;k++){
  let u=k*span-w/2
  if(hall)tiled(u,h/2,b-.09,.27,h,.366,[1,3,4].includes(style)?ivory:(k%3===0?color:ivory))
  tiled(u,h/2,-b-.108,.18,h,.256,ivory)
 }
 for(let s of [-1,1]){
  tiled(s*w/2,h/2,-hall/2,.26,h,d-hall,color)
  for(let k of [-1,1])tiled(s*(w/2+.15),h/2,-hall/2+k*d*.237,.092,h,.258)
  for(let j=0;j<f;j++){
   box(s*(w/2+.139),j*F+2,-hall/2,.104,2.08,d*.25,0x506a75)
   box(s*(w/2+.2),j*F+2,-hall/2,.061,2.1,.07,steel)
   if(hall)box(s*w/2,j*F+.632,b-hall/2,.18,1,hall,ivory)
  }
 }
 if(name){
  tiled(0,3.5,b+.26,5.62,1.04,.32,0x92483c)
  sign(0,3.51,b+.44,5.44,.969,name,'#8a3d2c','#f7d38b')
  box(0,2.9,b+.77,6.5,.216,1.96,ivory)
 }
 roof(w,d,h)
 space()
}
function link(x,z,w,d,angle=0,f=5){
 space(x,z,angle)
 for(let i=1;i<=f;i++){
  box(0,F*i+.03,0,w,.28,d+.22,ivory)
  if(i<f)for(let s of [-1,1])rail(w,d*.5*s,i*F+.14)
 }
 for(let u of [-.38,0,.38])for(let s of [-1,1]){
  tiled(u*w,F*f/2,s*d*.5,.32,F*f,.32)
  block(u*w,s*d*.5,.32,.32,F*f)
 }
 space()
}
function stairBay(x,z,a,w,d,f,shade){
 space(x,z,a)
 let h=F*f
 block(0,0,w,d,h+.67)
 tiled(0,h/2,0,w,h,d,shade)
 for(let j=0;j<f;j++){
  pane(0,F*j+1.89,d/2+.06,w*.736,2.65,1,0x456372)
  box(0,F*j+.56,d/2+.31,w+.26,.175,.73,ivory)
 }
 for(let s of [-1,1])tiled(s*(w/2-.132),h/2,d/2+.166,.35,h,.42)
 roof(w,d,h+.16);space()
}
function crest(){
 let c=canvas(512)
 c.clearRect(0,0,512,512);c.lineWidth=19;c.strokeStyle='#edc268';c.fillStyle='#547b91'
 c.beginPath();c.arc(256,249,205,0,2*PI);c.fill();c.stroke()
 c.lineWidth=14
 for(let k=0;k<4;k++){
  c.beginPath();c.moveTo(37,246+k*44);c.bezierCurveTo(116,201+k*44,184,231+k*44,256,292+k*44);c.bezierCurveTo(324,231+k*44,391,201+k*44,475,246+k*44);c.stroke()
 }
 for(let i=-1;i<=1;i++){c.beginPath();c.moveTo(210+i*32,246);c.lineTo(297+i*32,49);c.stroke()}
 return lit(texture(c,false),{alphaTest:.38})
}
function office(){
 lift(.55)
 wing(67,-31.1,-PI/2,44,8.4,5,10,rose,'',1.82)
 wing(54.5,-16.55,PI,18.3,8.78,5,4,rose,'',1.66)
 // Curving portico around the inside corner of the L.
 for(let i=0;i<15;i++){
  let a=(i+.5)*PI/30
  space(63-11.3*Math.cos(a),-21-11.3*Math.sin(a),a-PI/2)
  box(0,.23,0,1.505,.5,3.49,0xc0b7aa,granite)
  box(0,4.11,0,1.57,.35,3.57,ivory)
  box(0,4.4,1.63,1.56,.54,.21,rose)
  if(i%3===1){cyl(0,2,1.18,.234,4,ivory);block(0,1.18,.46,.46,4)}
  space()
 }
 space(48.71,-16.55,-PI/2)
 box(0,10.52,0,8.88,21.4,6.82,0xbc9986,plates)
 box(0,19.29,0,10.5,.4,8.04,ivory)
 for(let i=0;i<8;i++)box(0,19.67+i*.253,0,9.23,.101,7.21,ivory)
 box(0,21.81,0,10.63,.36,8.32,ivory)
 box(0,24.19,0,5.75,4.62,4.72,0xb89285,plates)
 for(let s of [-1,1])for(let i=0;i<3;i++)box(s*2.89,22.8+i*1.35,0,.123,1.14,4.24,0x466372)
 for(let k of [-1,1])box(0,24,k*2.37,6.04,5.56,.23,0xb79283,plates)
 plane(0,24.11,2.51,4.58,4.25,white,crest())
 for(let i=0;i<5;i++)pane(0,F*i+2.22,3.45,4.57,2.6)
 block(0,0,8.9,6.9,26.76)
 space()
}
function laboratory(){
 lift(4.15)
 const floors=6,h=F*floors,edge=0xa54d3b
 wing(174.85,-60.65,PI-.029,44.9,13.58,floors,10,0xe1bca6,'',2.82,3)
 wing(190.52,-82.7,-PI/2-.035,31.14,15.13,floors,7,0xe7c3b2,'',2.83,3)
 // OSM's arc bulges towards the forecourt. It is centred on the inner corner of the two wings.
 const cx=182.94,cz=-67.39,R=15.15,N=24
 const boundary=[[cx,cz]]
 for(let i=0;i<N;i++){
  const a=(i+.5)*PI/(2*N),x=cx-R*Math.sin(a),z=cz-R*Math.cos(a)
  boundary.push([x,z])
  space(x,z,PI+a)
  tiled(0,h/2,-2.56,.962,h,.36,0xe8dfd7)
  block(0,0,1.11,.26,h+.3)
  for(let j=0;j<floors;j++){
   let y=j*F
   box(0,y+2.03,-2.31,.855,j===0?3.29:2.44,.14,j===0?0x394b51:j===1?0x3d626e:0x4a626a)
   box(0,y+F-.085,-1.08,1.021,.27,3.13,ivory)
   box(0,y+F+.018,.391,1.082,.145,.29,edge)
   if(j>0){
    tiled(0,y+.543,.16,1.053,.879,.218,ivory)
    box(0,y+1.008,.172,1.058,.086,.252,0x984131)
    box(0,y+1.169,.213,1.06,.042,.072,steel)
   }
   if(j===1)box(0,y+2.34,-.092,1,2.48,.11,0x324f5e)
  }
  if(i%3===0)tiled(0,h/2,.159,.28,h,.381)
  if(i%4===0)box(0,F+2.37,.06,.087,2.51,.16,steel)
  tiled(0,h+.42,.26,1.06,.7,.224)
  space()
 }
 poly(boundary,h+.078,0xc3bfaf,cement)
 // Central drum, a projected balcony on the upper levels and the shorter lower porch.
 space(172.25,-78.1,-PI*.75)
 windowWall(7.04,3.31,.14,-.14,.15,0x235060,6,2)
 box(0,3.51,.8,8.24,.37,2.6,ivory)
 for(let s of [-1,1])tiled(s*3.36,1.89,.84,.38,3.79,.46)
 for(let k=2;k<=floors;k++){
  const y=k*F
  if(k===2){
   tiled(0,y+.26,.74,7.46,1.08,1.16)
   box(0,y+.82,.79,7.63,.116,1.38,edge)
  }else{
   cyl(0,y-.095,-.6,3.67,.318,0xf8f3e7,3.67,28)
   cyl(0,y+.38,-.6,3.51,.86,0xf5f0e2,3.51,28)
   cyl(0,y+.87,-.6,3.59,.129,edge,3.59,28)
   if(k<floors)for(let s of [-1,1])tiled(2.63*s,y+1.94,1.49,.33,F,.36)
  }
 }
 letters(0,2*F+.27,1.346,7.15,.75,'创新 协调 绿色 开放 共享','#ac3332')
 letters(0,4*F+.38,3.01,3.53,.76,'求真务实','#9b322a')
 block(0,.44,6.89,1.13,3.62)
 space()
 arcStair(182.66,-85.19,-PI/2-.034,F,floors,tile,'实验楼')
 arcStair(165.44,-67.69,PI-.03,F,floors,tile)
}
function senior(){
 // The central bay is set back by about ten metres from the two side galleries.
 const a=-PI/2-.03,porcelain=0xf3f0e6
 lift(7.15)
 wing(228.33,-77.45,a,24.35,10,4,6,porcelain,'',2.21,1)
 wing(229.99,-131.1,a,23.76,10,4,6,porcelain,'',2.21,1)
 for(let [x,z] of [[238.85,-87.87],[239.94,-120.49]])stairBay(x,z,PI/2,3.14,10.6,4,0xe9e4d9)
 for(let [x,z,dir] of [[228.91,-88.17,PI],[229.66,-120.63,0]]){
  wing(x,z,dir,10.23,3.1,4,3,porcelain,'',1.98,1)
 }
 lift(8.31)
 wing(239.26,-104.19,a,30.1,10.31,4,8,0xe4dfd3,'',2.29,1)
 space(234.1,-104.01,a)
 windowWall(6.52,15.76,1.64,.99,0,0x2f7884,6,9)
 tiled(0,16.02,1.04,7.72,.53,2.55)
 for(let s of [-1,1]){
  tiled(3.36*s,7.84,.81,.49,15.68,2.5)
  box(3.14*s,7.92,1.98,.087,15.81,.19,0xe9ca99)
  box(s*1.1,1.48,1.946,2.14,2.95,.187,0x22414c)
  for(let j of [-1,1])box(1.1*s+j*.74,1.41,2.054,.076,2.86,.084,steel)
  sign(s*3.37,1.65,2.084,.43,3.13,'','#ad3026')
  letters(s*3.37,1.67,2.107,.378,3.02,s===1?'奋发向上':'勤学笃行','#fbe6b1')
  sign(s*9.34,12.21,.411,10.67,1.16,s===1?'勤学苦练迎高考':'查漏补缺根基牢','#c52321','#fff5cf')
 }
 box(0,3.44,2.53,8.09,.33,3.2,0xdad4bc)
 letters(0,4.12,1.897,4.07,.95,'勤 进 楼')
 block(0,1,7.06,2.08,16.21)
 space()
 lift(7.15)
 for(let [x,z,str] of [[223.21,-77.44,'自 信 自 强    踏 实 勤 奋'],[224.9,-131.19,'志 存 高 远    砥 砺 前 行']]){
  space(x,z,a)
  box(0,8.25,.4,16.59,1.05,.144,0xb42823)
  sign(0,8.258,.494,16.52,1.03,str,'#bd2524','#ffedc1')
  space()
 }
}
function media(){
 // Survey approximation from the four satellite roof fingers, an open polygonal atrium and south entrance.
 lift(7.15)
 const points=[[163,-152],[169,-164],[180.7,-169.8],[190.6,-169],[193,-160.4],[183.4,-151.5],[171,-149.9],[163,-152]]
 for(let i=1;i<points.length;i++){
  let [x,z]=points[i-1],[X,Z]=points[i],a=Math.atan2(z-Z,X-x)
  wing((x+X)/2,(z+Z)/2,a,Math.hypot(x-X,z-Z)+2.1,7.2,5,3,0xba6b61,'',1.54,4)
 }
 for(let [x,z,a,w] of [[163,-168,.91,12.7],[176,-141.72,-PI/2,13.7],[193,-148,-.97,14],[190.8,-181,-PI/2,18]]){
  wing(x,z,a,w,9.62,5,3,0xbe6461,'',0,4)
 }
 space(158.93,-150.34,-1.093)
 block(0,0,14.9,8,20)
 box(0,9.63,-1,14.46,19.3,5,0x0d4878)
 for(let j=-4;j<=4;j++)box(j*1.62,9.39,1.58,.075,18.81,.14,0x163954)
 for(let j=1;j<=10;j++)box(0,1.89*j,1.58,14.2,.081,.131,0x143752)
 for(let s of [-1,1]){
  tiled(s*6.6,10,2.04,2.64,20,4.13,0xe0e4e5)
  tiled(s*4.56,18.68,3.05,6.61,2.74,2.15,0xd8dfe4)
  cyl(s*3.42,9.03,3.64,.25,17.97,0xd4cbb5)
  letters(s*4.56,18.67,4.145,5.33,2.11,s===-1?'全 实':'严 勤','#fcd777')
 }
 space(160.34,-147.51,-1.093)
 cyl(0,20.009,0,4.36,2.14,0xc3c7c6,4.36,48)
 cyl(0,21.012,0,4.53,.3,0x86453d,4.53,48)
 sphere(0,21.02,0,4.24,0x8a8f99,plain,4.09,4.24,32)
 for(let j=0;j<16;j++){
  let a=j*PI/8,u=Math.cos(a)*4.28,v=Math.sin(a)*4.28
  for(let k=0;k<7;k++){
   let t=k*PI/14,r=t+PI/14
   rod(u*Math.cos(t),21+4.14*Math.sin(t),v*Math.cos(t),u*Math.cos(r),21+4.14*Math.sin(r),v*Math.cos(r),.052,0x4d5662)
  }
 }
 space(158.93,-150.34,-1.093)
 box(0,4.22,4.64,14.25,.44,4.5,ivory)
 space()
}
function assembly(){
 lift(4.15)
 space(188.8,-26.58,0)
 block(0,0,45,34.48,17.8)
 box(0,7.42,0,45,19.64,34.5,0xd39b89,tile)
 for(let s of [-1,1]){
  for(let i=-3;i<=3;i++){
   let x=i*6.22
   box(x,9.26,s*17.33,5.43,12.65,.34,0x345261)
   for(let j=1;j<=4;j++)box(x,j*3.52,s*17.59,5.94,.15,.23,0x92a0a5)
   box(x,9,s*17.68,.16,13.68,.25,steel)
  }
  if(s>0)for(let k=-2;k<=2;k++)box(s*22.6,8.84,k*6.39,.49,13.67,4.55,0x37596f)
 }
 roof(45,34.6,17.32)
 box(-1,17.74,0,28.75,.69,20.6,0x81b5ce)
 for(let i=-7;i<=7;i++)box(i*2.03-1,18.14,0,.12,.17,20.6,ivory)
 for(let i=-5;i<=5;i++)box(-1,18.12,i*2.03,28.7,.17,.097,ivory)
 space()
 for(let j=-8;j<=8;j++){
  let a=j*.072
  space(181.31-18.51*Math.cos(a),-26.55+18.51*Math.sin(a),-PI/2+a)
  box(0,8.38,0,1.42,16.78,1.3,0x275259)
  for(let k=0;k<9;k++)box(0,1.6+k*1.74,.699,1.36,.07,.14,steel)
  box(.676,8.44,.684,.069,16.8,.127,steel)
  tiled(0,17.11,.01,1.48,1.33,2.13,0xd19a86)
  tiled(0,4.18,1.01,1.69,.28,3.96)
  block(0,0,1.46,1.38,17.6)
  space()
 }
 space(162.08,-26.55,-PI/2)
 letters(0,17.18,1.045,7.72,1.01,'综 合 楼')
 space()
 lift(7.15)
 wing(223.2,-31.45,1.004,46.66,10.1,5,10,0x7d919e,'',0)
 wing(207.45,-31.55,-PI/2,24.4,8.57,5,5,0x92a09f,'',0)
 link(238,-60.63,10,2.48,-PI/2,4)
}
export function halls(finish){
 office();finish?.('办公楼与校徽塔')
 lift(1.35)
 wing(93.26,-38.1,-PI/2,51.25,9.12,5,12,0xc87954,'全 德 楼',2.12,4)
 stairBay(93.22,-15.03,0,9.13,5.39,5,0xe4c0ab)
 link(104.18,-16.31,13.3,3.56)
 finish?.('全德楼')
 wing(123.82,-22.65,-PI/2,27.58,7.93,5,6,rose,'',1.92,4)
 wing(114.75,-12.8,PI,11,8.85,5,3,rose,'',1.83)
 wing(142.95,-30.6,-PI/2,44.6,10.43,5,10,0xc7917b,'实 益 楼',2.12,4)
 link(132.8,-33.6,10.73,5.19);link(132.8,-11.03,10.63,5.08)
 finish?.('实益楼与附楼连廊')
 laboratory();finish?.('弧廊实验楼')
 media();finish?.('电教楼与观测穹顶')
 assembly();finish?.('综合楼与天窗')
 senior();finish?.('勤进楼与入口平台')
}
