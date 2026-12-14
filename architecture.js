import {T,PI,plain,lift,white,glass,box,rod,cyl,sphere,plane,put,slab,space,block,sign,canvas,texture,lit,cement,granite,plates,poly,rand,choose,tint,vec} from './base.js'
import {arcStair,letters,windowWall} from './facadeParts.js'
import {land} from './terrain.js'
import {tree as shadeTree} from './park.js'
import {guard,steps} from './campusDetails.js'
import {plazaStep,mediaDeck,mediaFrame} from './campusLevels.js'
import {study as Y} from './studyDeck.js'
import {mediaGarden} from './mediaFront.js'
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
 if(style===6)block(0,-hall/2,w,d-hall+.36,h+.53)
 else block(0,0,w,d,h+.53)
 box(0,-.8,0,w+.18,1.65,d+.14,0x9a948d,cement)
 tiled(0,h/2,-hall/2,w,h,d-hall,style===2?0xe5e8ec:ivory)
 for(let j=0;j<f;j++){
  const y=j*F
  box(0,y+.122,0,w+.31,.237,d+.32,ivory)
  if(hall){
   box(0,y+F-.2,b-.03,w+.19,.43,.36,ivory)
   box(0,y+F-.432,b-.05,w,.055,.29,0xc7bcb6)
   if(style===6){ /* Railing openings are cut at both sets of landings below. */ }
   else if(j>0&&style===5){
    for(let q=0;q<5;q++)box(0,y+.39+q*.212,b,w,.055,.06,steel)
    for(let u=-w/2;u<=w/2;u+=1.13)box(u,y+.774,b,.046,1.017,.048,steel)
   }else if(j>0)rail(w,b,y+.21,style===1?0xf9f4ec:ivory)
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
  if(hall&&style!==6)tiled(u,h/2,b-.09,.27,h,.366,[1,3,4,5,6].includes(style)?ivory:(k%3===0?color:ivory))
  tiled(u,h/2,-b-.108,.18,h,.256,ivory)
 }
 for(let s of [-1,1]){
  tiled(s*w/2,h/2,-hall/2,.26,h,d-hall,color)
  for(let k of [-1,1])tiled(s*(w/2+.15),h/2,-hall/2+k*d*.237,.092,h,.258)
  for(let j=0;j<f;j++){
   box(s*(w/2+.139),j*F+2,-hall/2,.104,2.08,d*.25,0x506a75)
   box(s*(w/2+.2),j*F+2,-hall/2,.061,2.1,.07,steel)
   if(hall&&style!==6)box(s*w/2,j*F+.632,b-hall/2,.18,1,hall,ivory)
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
  if(!u&&x===132.8&&s<0)continue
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
 // Six open galleries meet the glazed emblem tower. The photo is taken from the bend above the main gate.
 lift(1.03)
 wing(67,-31.1,-PI/2,44,8.4,6,8,0xd6b7a6,'',2.08,5)
 wing(56.65,-16.55,PI,14.32,8.78,6,4,0xd6b7a6,'',1.98,5)
 space(62.79,-31.08,-PI/2)
 box(-20.24,11.79,.24,3.96,24.01,.88,0xc9a58f,plates)
 box(-20.24,23.67,.24,4.23,1.29,1.08,0xceb4a3,plates)
 letters(-20.24,17.37,.704,2.51,10.21,'办公楼','#f9d784')
 box(0,23.46,.17,44.25,1.39,.7,0xc8ac99,plates)
 letters(-4.92,23.52,.546,26.42,.807,'韶关教育精神　厚德笃行　立己树人','#45614d')
 block(-20.24,.25,3.99,1.05,24.2);space()
 // Lobby glazing and curved entry shelter. The rear return is estimated.
 for(let i=0;i<15;i++){
  const a=(i+.5)*PI/30
  space(63-9.37*Math.cos(a),-21-9.37*Math.sin(a),a-PI/2)
  box(0,.137,0,1.41,.36,4.9,0xc0b7aa,granite)
  box(0,4.11,0,1.41,.35,4.82,ivory)
  box(0,4.41,2.33,1.463,.54,.21,0xc7a390)
  box(0,1.94,-1.85,.896,3.46,.19,0x3c5860)
  box(.403,1.87,-1.717,.046,3.47,.09,steel)
  if(i%3===1){cyl(0,2,1.93,.235,4,ivory);block(0,1.92,.47,.45,4)}
  block(0,-1.84,.99,.266,4)
  space()
 }
 space(48.67,-20.39,-PI/2-.243)
 box(0,14.57,0,6.94,29.48,6.41,0xc6a998,plates)
 for(let s of [-1,1]){
  box(s*3.486,14.19,0,.21,28.82,5.84,0x4a6a7d)
  for(let j=1;j<16;j++)box(3.518*s,j*1.832,0,.231,.11,6.03,ivory)
  for(let t of [-1,1])box(s*3.544,14.63,2.93*t,.232,29.24,.27,0xc2a691,plates)
 }
 box(0,29.39,.04,7.25,.25,6.83,0xd2c3b3)
 plane(0,25.34,3.238,5.5,5.49,white,crest())
 letters(1.83,21.89,3.246,.79,1.95,'校风','#913233')
 letters(-.49,18.26,3.249,1.96,9.58,'全实严勤','#9e2825')
 for(let j=0;j<3;j++)pane(0,2.16+j*F,3.24,4.83,2.84)
 block(0,0,7.16,6.83,29.51)
 space()
}
// Open diagonal stair from c3a3/efc4, seen through the bridges between the two classroom wings.
function yardPaving(){
 // Open to the sky between the two galleries. The tile grid follows the strips in the elevated view.
 const c=canvas(512,896),cols=74,rows=132,w=512/cols,d=896/rows
 c.fillStyle='#646c6f';c.fillRect(0,0,512,896)
 for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
  const e=Math.min(i,cols-i-1),k=Math.min(j,rows-j-1)
  const blue=(e>=4&&e<16||e>=19&&k<30)&&k>3&&k!==17&&k!==18
  c.fillStyle=blue?choose(['#5684a3','#58829f','#658fae','#638ca7']):choose(['#bfc1ba','#c6c5be','#d1cfc8'])
  c.fillRect(i*w+.39,j*d+.39,w-.83,d-.83)
 }
 lift()
 plane(132.77,2.009,-21.85,9.86,17.75,white,lit(texture(c,false)),0,undefined,-PI/2)
 // The gold motto runs along the inner face of each second-storey gallery.
 for(let [x,s,str] of [[127.938,1,'学会合作'],[137.57,-1,'学会学习']]){
  for(let j=1;j<5;j++){
   const y=j*F+1.35
   box(x,y+.051,-22.31,.159,.384,17.335,ivory,tile)
   for(let i=0;i<48;i++)box(x,y+1.116,-30.87+i*.36,.032,.211,.035,steel)
   box(x,y+1.019,-22.335,.082,.047,17.335,ivory)
  }
  for(let [i,t] of [...str].entries())letters(x+.063*s,F+2.38,-22.14+s*(1.5-i)*3.02,1.484,.899,t,'#997039',s*PI/2)
 }
 // A low noticeboard occupies the solid portion under the first half landing.
 box(132.774,2.927,-31.026,3.464,1.182,.144,0x9c2f29)
 box(132.774,2.925,-30.935,3.343,1.048,.038,0xf6eadd)
 for(let j=0;j<5;j++)box(132.774,2.602+.152*j,-30.91,2.993-j*.168,.048,.035,0xad7561)
}
function studyCourt(){
 yardPaving()
 const h=5*F,{base,start,end,flight,n,half,south,north,outside,centres}=Y
 const mid=(start+end)/2,span=north-south,centre=(north+south)/2
 const mat=0xb7b7ae
 const beam=(x,y,z,w,h,d)=>tiled(x,y,z,w,h,d)
 function alongZ(x,a,b,y){
  const z=(a+b)/2,w=b-a
  beam(x,y+.386,z,.156,.801,w)
  box(x,y+.801,z,.212,.072,w,0xeceae0)
  rod(x,y+1.056,a,x,y+1.056,b,.038,ivory)
  for(let i=0,k=Math.ceil(w/.241);i<k;i++)box(x,y+.917,a+(i+.5)*w/k,.031,.236,.031,ivory)
 }
 function alongX(x,w,y,z){
  beam(x,y+.377,z,w,.854,.159)
  box(x,y+.837,z,w,.072,.204,0xeceae0)
  rod(x-w/2,y+1.058,z,x+w/2,y+1.058,z,.036,ivory)
  for(let i=0,k=Math.ceil(w/.266);i<=k;i++)box(x-w*.5+w*i/k,y+.961,z,.031,.222,.031,ivory)
 }
 lift()
 // Galleries flank an open court. Their parapets stop before the stair openings.
 for(const x of [south,north]){
  const a=centres[0]+half+.088,b=centres[1]-half-.088
  for(const z of [outside[0]+.12,a,-25.03,-18.71,b,outside[1]-.12]){
   beam(x,base+h/2,z,.262,h,.263)
   block(x,z,.252,.253,base+h)
  }
  for(let j=1;j<5;j++)alongZ(x,a,b,base+j*F)
 }
 for(let j=0;j<5;j++){
  const y=base+j*F
  if(j)alongZ(north,-52.9,outside[0],y)
  else box(north,y-.008,-44.33,.154,.116,17.14,0xe0d2ca)
 }
 for(let z=-51.84;z< -36;z+=5.22)beam(north,base+h/2,z,.271,h,.294)
 // Both stacks rise towards +X (north), with an outside return corridor on each floor.
 for(const [i,z] of centres.entries()){
  const s=i?1:-1,out=outside[i],edge=z+s*half,depth=Math.abs(out-edge),side=(out+edge)/2
  for(let j=0;j<5;j++){
   const y=base+j*F
   if(j){
    beam(centre,y-.139,side,span+.24,.278,depth+.044)
    slab(centre,side,span,depth,y+.002,0xc8b7a4,granite,0,3)
    alongX(centre,span,y,out)
   }else box(centre,y-.124,side,span+.05,.245,depth+.057,0xc6bdb2,cement)
   // End landings meet the two open corridors across their full width.
   for(let [lo,hi] of [[south-.035,start],[end,north+.035]]){
    beam((lo+hi)/2,y-.116,z,hi-lo+.02,.232,2*half+.065)
    if((lo===end&&j===0)||(lo<start&&j===4))alongZ(lo===end?lo:hi,z-half,z+half,y)
   }
   // Rail along the return corridor, above the final run only.
   if(j===4){alongX(mid,end-start,y,edge);continue}
   for(let k=0;k<2;k++){
    const x=k?end-flight:start,b=y+k*F/2,m=x+flight/2
    steps(x,z,1,0,n,flight/n,2*half-.071,b-.032,b+F/2-.032,0xc8bfb4,.254)
    const a=Math.atan2(F/2,flight),len=Math.hypot(flight,F/2)
    put(new T.BoxGeometry(),m,b+F*.25-.187,z,len+.089,.216,2*half+.126,ivory,tile,0,0,a,true)
    for(let v of [z-half,z+half]){
     put(new T.BoxGeometry(),m,b+F*.25+.326,v,len+.168,.987,.153,ivory,tile,0,0,a,true)
     rod(x,b+1.042,v,x+flight,b+F/2+1.042,v,.041,steel)
    }
   }
   beam(mid,y+F*.5-.112,z,end-start-2*flight+.035,.224,2*half+.144)
   for(let v of [z-half,z+half]){
    beam(mid,y+F*.5+.351,v,1.562,.926,.153)
    box(mid,y+F*.5+1.042,v,1.47,.07,.089,steel)
   }
  }
  beam(centre,base+h-.247,(z-s*half+out)/2,span+.42,.34,Math.abs(out-z+s*half)+.53)
  // The high end of the first flight stays open as a passage into the courtyard.
  box((start+Y.pass)/2,base+.22,z,Y.pass-start,.424,2*half-.046,mat,cement)
  if(!i)letters(centre,base+3*F+.38,out-.105,5.13,.836,'实 益 楼','#d9c792',PI)
 }
 space()
 // A four-step plinth with a shallow centre ramp.
 lift();space(plazaStep.x,plazaStep.z,0)
 for(let s of [-1,1]){
  steps(s*3.25,-1.83,0,1,4,1.83/4,3.67,1.35,1.97,0xb9a399)
  box(3.266*s,1.67,.5,3.764,.656,1.01,0xd9c9b9,granite)
  rod(1.36*s,1.464,-4.86,1.36*s,2.084,.94,.084,0xc1ad92,undefined,4)
 }
 put(new T.BoxGeometry(),0,1.615,-1.96,2.67,.168,5.87,0xe2d3bf,cement,0,-.1065,0,true)
 space()
 lift(1.35)
 space(123.7,-36.55,PI)
 // Openwork concrete screen on the short end, with a storied square grid.
 box(0,h*.5,.12,7.76,h,.33,0x8a8781,cement)
 for(let i=0;i<=4;i++)box(-3.82+i*1.91,h*.5,.38,.132,h,.348,ivory,tile)
 for(let j=0;j<=9;j++)box(0,j*2.103,.38,7.86,.127,.347,ivory,tile)
 for(let j=0;j<9;j++)for(let i=0;i<4;i++){
  let x=-3.82+i*1.91,y=.08+j*2.103
  for(let a of [-1,1])rod(x,y+(a>0?0:1.967),.533,x+1.91,y+(a>0?1.967:0),.533,.045,ivory,undefined,5)
 }
 block(0,.32,7.86,.53,h)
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
 lift(mediaDeck)
 const points=[[163,-152],[169,-164],[180.7,-169.8],[190.6,-169],[193,-160.4],[183.4,-151.5],[171,-149.9],[163,-152]]
 for(let i=1;i<points.length;i++){
  let [x,z]=points[i-1],[X,Z]=points[i],a=Math.atan2(z-Z,X-x)
  wing((x+X)/2,(z+Z)/2,a,Math.hypot(x-X,z-Z)+2.1,7.2,5,3,i===1?0xe5e6e5:0xba6b61,'',1.54,4)
 }
 for(let [x,z,a,w] of [[163,-168,.91,12.7],[176,-141.72,-PI/2,13.7],[193,-148,-.97,14],[190.8,-181,-PI/2,18]]){
  wing(x,z,a,w,9.62,5,3,x===163?0xe6e7e4:0xbe6461,'',0,4)
 }
 space(mediaFrame.x,mediaFrame.z,mediaFrame.a)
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
 // The dome is centred on the same local u=0 as the glazed entrance and its paired columns.
 // Its drum stands on a continuous roof slab instead of intersecting the front fascia.
 box(0,19.28,-1.72,14.66,.315,10.916,0xe1e0d8,cement)
 const dome=mediaFrame.at(0,-1.43)
 space(...dome,mediaFrame.a)
 cyl(0,19.615,0,4.618,.483,0xd6d5cc,4.618,48)
 cyl(0,20.129,0,4.36,1.793,0xc3c7c6,4.36,48)
 for(let i=0;i<36;i++)cyl(Math.sin(i*PI/18)*4.355,20.419,Math.cos(i*PI/18)*4.355,.042,1.131,0xe6e4dd,.042,6)
 cyl(0,21.012,0,4.53,.3,0x86453d,4.53,48)
 put(new T.SphereGeometry(1,36,12,0,2*PI,0,PI/2),0,21.02,0,4.24,4.09,4.24,0x90969d)
 for(let j=0;j<16;j++){
  let a=j*PI/8,u=Math.cos(a)*4.28,v=Math.sin(a)*4.28
  for(let k=0;k<7;k++){
   let t=k*PI/14,r=t+PI/14
   rod(u*Math.cos(t),21+4.14*Math.sin(t),v*Math.cos(t),u*Math.cos(r),21+4.14*Math.sin(r),v*Math.cos(r),.052,0x4d5662)
  }
 }
 space(mediaFrame.x,mediaFrame.z,mediaFrame.a)
 box(0,4.22,4.64,14.25,.44,4.5,ivory)
 space();lift();mediaGarden()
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
 // The uphill wing is carried on a retaining base down to parking level.
 space(223.2,-31.45,1.004)
 box(0,-3.983,0,46.64,8.19,10.091,0xa2a094,cement)
 for(let i=0;i<15;i++){
  const u=-21.75+i*3.105
  box(u,-3.914,5.069,3.036,7.853,.171,0x767d7d,plates)
  box(u,9.495,5.21,3.028,18.711,.284,0x47616b,glass)
  for(let j=0;j<10;j++)box(u,.383+1.862*j,5.39,3.107,.066,.101,0x717b7e)
  box(u+1.521,9.382,5.39,.101,19.16,.095,0x72797c)
 }
 for(let u of [-22.85,22.85])box(u,9.413,5.49,.943,19.1,.421,0xc5876f,plates)
 space()
 wing(223.2,-31.45,1.004,46.66,10.1,5,10,0x7d919e,'',0)
 wing(207.45,-31.55,-PI/2,24.4,8.57,5,5,0x92a09f,'',0)
 link(238,-60.63,10,2.48,-PI/2,4)
}
export function halls(finish){
 office();finish?.('办公楼与校徽塔')
 lift(1.35)
 wing(93.26,-38.1,-PI/2,51.25,9.12,5,12,0xc87954,'全 德 楼',2.12,4)
 stairBay(93.22,-15.03,0,9.13,5.39,5,0xe4c0ab)
 annexLink()
 finish?.('全德楼')
 lift(Y.base-.25)
 wing(123.82,-22.65,PI/2,27.58,7.93,5,6,0xe6dbd6,'',1.92,6)
 wing(114.75,-12.8,PI,11,8.85,5,3,rose,'',1.83)
 wing(142.95,-30.6,-PI/2,44.6,10.43,5,10,0xe0d2ca,'',2.12,6)
 studyCourt()
 finish?.('实益楼与附楼连廊')
 laboratory();finish?.('弧廊实验楼')
 media();finish?.('电教楼与观测穹顶')
 assembly();finish?.('综合楼与天窗')
 senior();finish?.('勤进楼与入口平台')
}

// OSM 1471531274 turns through a right angle. View 3b53 shows solid tile upstands,
// a horizontal bend and tubular rails. There are no steps on this link.
function annexLink(){
 const h=F*5
 space(104.82,-24.425,.00941)
 for(let j=1;j<=5;j++){
  const y=j*F
  box(0,y-.054,0,14.36,.346,3.821,ivory)
  box(0,y-.284,0,14.36,.191,3.536,0xdcd9d1)
  if(j<5){
   tiled(7.105,y+.536,-.055,.18,.921,3.556)
   for(let k=0;k<=14;k++)box(7.105,y+1.136,-1.817+k*.25,.041,.263,.041,ivory)
   for(let dy of [1.096,1.278])rod(7.105,y+dy,-1.834,7.105,y+dy,1.683,.039,ivory)
  }
  for(let s of [-1,1]){
   const z=1.826*s
   tiled(0,y-.141,z,14.093,.506,.254)
   if(j===5)continue
   const left=-7.02,right=s<0?7.104:4.67,w=right-left,u=(left+right)/2
   tiled(u,y+.536,z,w,.922,.174)
   box(u,y+1.023,z,w+.03,.084,.237,0xf3efe8)
   for(let dy of [1.094,1.278])rod(left,y+dy,z,right,y+dy,z,dy<1.18?.023:.044,ivory,undefined,7)
   for(let i=0,n=Math.floor(w/.294);i<=n;i++)box(left+i*w/n,y+1.146,z,.03,.266,.032,ivory)
  }
 }
 for(let u of [-6.741,-1.036,4.658,7.075])for(let s of [-1,1]){
  if(u>7&&s===1)continue
  tiled(u,h/2,1.775*s,.412,h,.414)
  block(u,1.775*s,.407,.418,h)
 }
 // Continuous level return towards the annex. Clear ground underneath except at the columns.
 space(110.704,-19.862,0)
 for(let j=1;j<=5;j++){
  const y=j*F
  box(0,y-.054,0,2.647,.346,5.719,ivory)
  box(0,y-.284,0,2.537,.191,5.715,0xdcd9d1)
  for(const k of [-1,1]){
   const x=1.238*k
   tiled(x,y-.139,0,.237,.508,5.653)
   if(j===5)continue
   tiled(x,y+.536,0,.177,.922,5.653)
   box(x,y+1.023,0,.237,.084,5.651,0xf3efe8)
   for(let dy of [1.094,1.278])rod(x,y+dy,-2.845,x,y+dy,2.826,dy<1.18?.023:.044,ivory)
   for(let a=-2.71;a<2.86;a+=.292)box(x,y+1.146,a,.031,.266,.032,ivory)
  }
 }
 for(let x of [-1.235,1.235]){
  tiled(x,h/2,2.417,.348,h,.346)
  block(x,2.417,.341,.344,h)
 }
 space()
 for(let [x,z] of [[103.08,-34.38],[111.53,-33.695]]){
  cyl(x,.111,z,1.151,.208,0x8c8273,1.151,18,cement)
  cyl(x,.222,z,1.034,.048,0x667e4d,1.034,18,cement)
  block(x,z,2.09,2.054,.28)
  shadeTree(x,z,x>110?1.194:1.423)
 }
}
