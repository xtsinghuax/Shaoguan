import {T,PI,tau,put,space,lift,box,rod,cyl,plane,slab,strip,sign,sphere,poly,ao,block,disk,near,plain,cement,granite,plates,glass,darkglass,asphalt,white,rand,choose,tint,canvas,texture,lit} from './base.js'
import {exercise,field as F,library as L,mediaFrame as M,avenueX,seniorRoad as S,southRoad as R,courts as C} from './campusLevels.js'
import {outline,gateAngle,lake,contains,buildings,zone} from './schoolData.js'
import {land,baseSkin,embankment,pave,road} from './terrain.js'
import {tree as plant,bench,hedge,bin,pole} from './park.js'
import {letters,stoneSeat} from './facadeParts.js'
const yellow=0xe9bf43,ivory=0xf2eee4,pine=0x506f43,trim=0xa34e36,steel=0x858d89,iron=0x313e43,bronze=0x76503a,brick=0xb4856d
const safe=(x,z)=>!buildings.has(x,z)&&!(x<108&&z<-62&&z>-150&&contains(lake,x,z))
export function tree(x,z,s=1,small=false){
 if(x>213&&x<398&&z> -64&&z<16||x>279&&x<384&&z> -153&&z<=-64)return
 if(M.u(x,z)<-9&&M.u(x,z)>-48&&Math.abs(M.v(x,z)-24.17)<14)return
 if(x>=132&&x<=137.2&&z<-54&&z> -67)return
 if(S.u(x,z)>5&&S.u(x,z)<107&&Math.abs(S.v(x,z))<8.34)return
 if(R.v(x,z)<-.01&&R.v(x,z)>-67&&R.u(x,z)>-14&&R.u(x,z)<13.75)return
 if(C.u(x,z)>40.13&&C.u(x,z)<50.15&&C.v(x,z)>2&&C.v(x,z)<98)return
 if(Math.abs(F.u(x,z))<90.53&&Math.abs(F.v(x,z))<48.55)return
 if(!safe(x,z)||x>245.6&&x<251.84&&z<-80&&z> -128||x>246.3&&x<288&&z< -100.44&&z> -106.1)return
 // No ad hoc scatter on either the carriageway, its approach, the exercise strip or the media entry.
 if(x>46&&x<120&&Math.abs(z+26.28+.62*x)<6.94)return
 if(z< -99.3&&z> -255&&Math.abs(x-avenueX(-z))<4.08)return
 if(Math.abs(M.u(x,z))<18.7&&M.v(x,z)>1&&M.v(x,z)<44.6)return
 if(L.u(x,z)>-33&&L.u(x,z)<-.22&&L.v(x,z)>-9.8&&L.v(x,z)<34)return
 if(x>253&&x<281&&z< -80&&z> -129)return
 if(x>164&&x<276&&z<-192&&z>-314){
  const u=exercise.u(x,z),v=exercise.v(x,z)
  if(u> -38.03&&u< -28.96&&v>-42&&v<24||u>-32&&u<28&&v>22&&v<31)return
 }
 lift(land(x,z));plant(x,z,s,small);lift(land)
}
function fenceMat(){
 let c=canvas(512,128)
 c.strokeStyle='#f5f4ed';c.lineWidth=5
 for(let j=0;j<23;j++){
  const x=j*23.27,k=7+12*Math.cos(x/512*tau)
  c.beginPath();c.moveTo(x,112);c.lineTo(x,25+k);c.stroke()
 }
 for(let y of [94,103]){c.beginPath();c.moveTo(0,y);c.lineTo(512,y);c.stroke()}
 c.lineWidth=9;c.beginPath();c.moveTo(0,42);c.quadraticCurveTo(256,-1,512,42);c.stroke()
 return lit(texture(c),{side:T.DoubleSide,alphaTest:.42})
}
function avenueLamp(x,z){
 let shade=0xa5aeac
 cyl(x,4.31,z,.138,8.62,shade,.094);disk(x,z,.178,8.7)
 for(let s of [1,-1]){
  let p=[x,8.14,z]
  for(let j=1;j<=6;j++){
   const a=j*.29,b=[x,8.14+1.96*Math.sin(a),z+2.65*s*(1-Math.cos(a))]
   rod(...p,...b,.073,shade);p=b
  }
  box(p[0],p[1]-.08,p[2],.36,.18,1.25,0x6e7678)
  box(p[0],p[1]-.17,p[2],.29,.043,1.12,ivory)
 }
}
export function billboard(x,z,a,w,msg,sub,large=false){
 space(x,z,a)
 for(let s of [-1,1]){
  let u=s*(w/2-.24)
  box(u,1.36,0,.124,2.72,.146,steel)
  box(u,.25,0,.238,.48,.23,0xb8b6ad)
 }
 box(0,1.62,0,w,1.68,.18,0xc8cdcc)
 box(0,1.62,.093,w-.098,1.52,.048,0xeceae2)
 sign(0,2.24,.127,w-.211,.325,msg,large?'#9e3134':'#1c699b','#fffde8')
 sign(0,1.88,.126,w-.31,.28,sub,'#eeeadd','#9e3529')
 for(let j=-2;j<=2;j++){
  let u=j*w*.182
  if(j%2===0)box(u,1.52,.137,w*.16,.35,.032,choose([0x7693aa,0x8fac77,0xd8816f,0x7697a8]))
  for(let k=0;k<(j%2===0?3:7);k++)box(u,1.046+k*.089,.143,w*(.106+.056*rand()),.034,.018,0x8f9497)
 }
 box(0,2.64,0,w+.34,.091,.78,0xe6e2da)
 for(let s of [-1,1])put(new T.BoxGeometry(),0,2.714,.236*s,w+.47,.083,.53,large?0x884338:0x9f4e3d,plain,0,.22*s)
 block(0,0,w,.38,2.75)
 space()
}
export function entrance(){
 lift()
 // The hatch is painted in the same frame as the gate and stops at the street.
 space(0,0,-gateAngle)
 const grid=canvas(1024,540)
 grid.strokeStyle='#e6b638';grid.lineWidth=7
 grid.strokeRect(6,6,1012,528)
 for(let j=-12;j<=12;j++)for(let s of [-1,1]){
  grid.beginPath();grid.moveTo(j*102,0);grid.lineTo(j*102+540*s,540);grid.stroke()
 }
 grid.clearRect(245,170,534,210);grid.strokeRect(251,176,522,198)
 grid.fillStyle='#efc342';grid.textAlign='center';grid.textBaseline='middle';grid.font='bold 58px Microsoft YaHei, sans-serif'
 grid.fillText('消防通道',514,237);grid.fillText('禁止停车',514,321)
 slab(0,7.89,21.7,11.13,.019,0xc8c7be,asphalt,0,7)
 plane(0,.045,7.89,21.19,10.98,white,lit(texture(grid,false),{alphaTest:.22}),0,undefined,-PI/2)
 for(let x of [-5,-4,-3,-2,-1,0,1,2,3,4,5]){
  if(Math.abs(x)<=1)continue
  const u=1.919*x
  cyl(u,.31,13.55,.218,.626,0xe0dcca,.179,16,cement)
  for(let h of [.28,.505])cyl(u,h,13.55,.212,.071,0xb82a22,.21,14)
  disk(u,13.55,.217,.62)
 }
 for(let i=-8;i<8;i++)box(.5*i+.25,.077,3.63,.497,.101,.319,i%2?0xffce51:0x313336)
 for(let s of [-1,1])hedge(s*9.39,3.64,2.75,1.02)
 space()
 for(let i=0;i<5;i++){
  let x=-16+i*2.92,z=-8.03-i*5.68
  billboard(x,z,1.102,5.62,['北中校讯','校园风采','广东北江中学','文明校园','校园文化'][i],'公诚廉毅　全实严勤',true)
 }
 for(let j=0;j<4;j++){
  let x=-19.11+j*3.04,z=-8-j*6.51
  tree(x,z,1.16+.17*rand())
 }
 for(let j=0;j<4;j++)tree(13.53+j*3.52,2.28-j*3.13,1.45+.24*rand())
 lift()
 const fence=fenceMat()
 for(let x=-70;x<413;x+=3.72){
  if(x> -19&&x<3)continue
  let z=25.76+.45*Math.cos((x+2)/52)+Math.max(0,-10-x)*.138
  const a=x< -24?.137:0
  box(x,.096,z,.319,.184,.56,0x939690,cement,a)
  box(x,.684,z,.102,1.16,.096,ivory)
  plane(x+1.86,.661,z-(x<-24?.255:0),3.76,1.21,white,fence,a)
  block(x+1.86,z-(x<-24?.255:0),3.78,.155,1.16,a)
 }
 for(let x=-31;x<347;x+=31.3)avenueLamp(x,25.82+(x< -16?3.07:0))
 for(let k=0;k<8;k++)slab(-8.82+k*.65,26, .38,20.33,.036,0xede7db,plain,-.011)
}
function curvedLamp(x,z){
 lift(land(x,z));cyl(x,1.32,z,.078,2.64,iron,.055);disk(x,z,.106,3.8)
 let p=[x,2.57,z]
 for(let j=1;j<=7;j++){
  let a=j*PI/7,q=[x,2.57+.77*Math.sin(a),z-.55*(1-Math.cos(a))]
  rod(...p,...q,.042,iron);p=q
 }
 cyl(p[0],2.51,p[2],.265,.257,0x34403d,.067)
 sphere(p[0],2.38,p[2],.137,ivory)
 lift(land)
}
export function grove(){
 const r=outline(1431409321)
 for(let j=2;j<r.length;j++){
  let [x,z]=r[j-1],[X,Z]=r[j],a=Math.atan2(z-Z,X-x),l=Math.hypot(x-X,z-Z)
  let c=Math.cos(a),s=Math.sin(a)
  const width=j>3&&j<6?11.72:7.68
  road(x-c,z+s,X+c,Z-s,width,.025,0xccccca,asphalt,8)
  for(let k of [-1,1]){
   if(j===4)continue
   let o=k*(width/2-.33)
   road(x+s*o,z+c*o,X+s*o,Z+c*o,.128,.054,yellow,plain,1)
  }
  if(j<4||j>5)continue
  for(let d=j===4?58.2:4.2;d<l-3;d+=8.7){
   let tx=x+c*d+s*9.11,tz=z-s*d+c*9.11
   lift(land(tx,tz));space(tx,tz,a)
   box(0,.151,0,2.027,.261,1.245,0xbfae88,cement)
   box(0,.29,0,1.65,.056,1.023,0x6e7952)
   for(let k of [-1,1])box(0,.174,.558*k,2.11,.246,.12,yellow)
   block(0,0,2.06,1.22,.29)
   plant(0,0,1.53+rand()*.24)
   cyl(0,.591,0,.439,1.144,0xe2e1d7,.34,11,cement)
   space();lift(land)
  }
  if(j===5)for(let i=0;i<4;i++){
   let d=6+i*6.34,tx=x+c*d+s*6.67,tz=z-s*d+c*6.67
   lift(land(tx,tz))
   billboard(tx,tz,a+PI,5.73,['北中风采','学校简介','校园文化','公诚廉毅'][i],['百年北中　薪火相传','广东北江中学','勤学　守纪　求实　创新','全 实 严 勤'][i])
   // Restore procedural elevations after this fixed-height panel.
   lift(land)
  }
 }
 for(let [x,z,a] of [[76.85,-74.48,.537],[115,-97.4,.512],[138.63,-109.94,.475]]){
  lift(land);space(x,z,a)
  for(let i=-9;i<=9;i++)box(0,.078,i*.564,.43,.089,.562,i%2?yellow:0x333538)
  space()
 }
 for(let j=0;j<5;j++)curvedLamp(...S.at(11.76+j*16.33,-4.36))
 for(let j=0;j<5;j++){
  let x=120+j*5.45,z=-70-j*2.09
  if(j<2||j===4)continue
  lift(land(x,z));space(x,z,.4)
  hedge(0,0,4.7,1.66);space()
 }
 lift(1.35)
 space(131.98,-91.58,.26)
 for(let s of [-1,1]){
  for(let j=-1;j<=1;j++){
   box(j*2.61,1.48,s*1.32,.189,2.93,.189,bronze)
   block(j*2.61,s*1.32,.22,.22,3.21)
  }
  box(0,2.89,s*1.32,6.81,.179,.162,bronze)
 }
 for(let j=-6;j<=6;j++)box(j*.544,3.034,0,.144,.133,3.66,bronze)
 space();lift(land)
}
function paving(){
 let c=canvas(512,512)
 const s=26.87,d=512/11
 c.fillStyle='#8e7567';c.fillRect(0,0,512,512)
 for(let i=-1;i<=7;i++)for(let j=-1;j<13;j++){
  const r=512/12
  let x=i*3*r+.01,y=j*d+((i%2)?d*.5:0),v=Math.floor(rand()*19)
  for(let k=0;k<2;k++){
   let u=x+k*r*1.5,q=y+k*d*.5
   c.beginPath()
   for(let a=0;a<6;a++)c.lineTo(u+Math.cos(a*PI/3)*(r-.86),q+Math.sin(a*PI/3)*s*.95)
   c.closePath();c.fillStyle='rgb('+(165+v)+','+(111+v)+','+(92+v)+')';c.fill()
   c.strokeStyle='#957b6d';c.lineWidth=1.7;c.stroke()
  }
 }
 return lit(texture(c))
}
function stone(x,z,a,s){
 lift(land(x,z));space(x,z,a)
 cyl(0,.22,0,2.31*s,.49,0xc4b8a2,2.55*s,24,cement)
 cyl(0,.481,0,2.23*s,.078,0x6f873e,2.23*s,24)
 const rock=new T.DodecahedronGeometry(1,1),v=rock.attributes.position
 for(let i=0;i<v.count;i++){
  let y=v.getY(i),x=v.getX(i),z=v.getZ(i)
  v.setXYZ(i,x+.132*y,y+.13*Math.sin(x*4.02+z),z+.15*Math.cos(y*2.74+x*2))
 }
 rock.computeVertexNormals()
 put(rock,0,1.251*s,0,2.01*s,1.414*s,.814*s,0xd3ab6c,cement,0,0,.06,true)
 for(let i=0;i<14;i++)sphere(1.91*s*Math.cos(i*.45),.673,1.6*s*Math.sin(i*.45),.48*s,choose([0x799142,0x637d32,0xa9b04e]),plain,.49*s,.471*s,8)
 block(0,0,5.01*s,4.84*s,2.74)
 space();lift(land)
}
export function courtyards(){
 // All surfaces are graded against the same terrain as the approach and the walks.
 lift(land)
 pave(119.38,-60.01,42.59,47.26,.013,0xc9c4bb,granite,0,6)
 for(let k=0;k<6;k++)road(98.13,-39.55-k*8.22,140.48,-39.55-k*8.22,.353,.028,0x555959,cement,3)
 for(let k=0;k<6;k++)road(99.36+k*7.74,-37,99.36+k*7.74,-85,.317,.03,0x555859,cement,3)
 for(let i of [0,1,3])stoneSeat(136.14,-44-7.66*i,-PI/2)
 for(let [x,z] of [[103,-43],[102,-57],[102.3,-68],[135.06,-70.6]]){
  lift(land(x,z))
  box(x,.152,z,2.04,.245,2.02,0xaaa39a,cement)
  box(x,.293,z,1.87,.08,1.85,0x6b8052);block(x,z,2,2,.3)
  tree(x,z,1.67+rand()*.39)
 }
 stone(128.4,-86.0,-2.06,1.16)
 lift(land)
 pave(203,-97.64,22.77,7.22,.007,0xc4c7b1,granite,0,4.8,.369)
 // Laboratory forecourt, contrasting granite bands and a circular inlay.
 pave(171.54,-87.86,37.54,44.53,.017,0xe2d1c4,granite,0,7,.72)
 for(let i=0;i<6;i++)road(154.25,-74-i*6.41,183.4,-74-i*6.41,.28,.041,i%2?0x6d786a:0x94594d,cement,3)
 for(let i=0;i<5;i++)road(156.78+i*6.41,-70,156.78+i*6.41,-106,.28,.043,i%2?0x677765:0x94594d,cement,3)
 lift(4.15)
 for(let i=0;i<4;i++)cyl(164.6,.05+i*.006,-86.89,5.17-i*.266,.019,[0x546f65,0xeae4d5,0x93604c,0xf2dcca][i],5.17-i*.266,56,cement)
 lift(land)
 for(let [x,z] of [[180.49,-99.5],[178.6,-96.8],[179.64,-93.4],[155.06,-73.31],[157.92,-72.36],[160.22,-71.55]]){
  let s=1.15+rand()*.33
  lift(land(x,z));cyl(x,.186,z,s,.38,0xc7c2ae,s,20,cement)
  sphere(x,.855,z,s*.93,choose([0x52803d,0x67953e,0x889a48]),plain,1.013,s*.93,11)
  disk(x,z,s,1.74)
 }
 stone(159.35,-99.47,.961,.9)
 for(let [x,z,a,w] of [[148,-74.97,0,12.91],[148,-87.11,0,12.96],[191.51,-110.76,0,15.39]]){
  lift(land)
  for(let j=0;j<5;j++){
   let X=x+(j-2)*w/5
   lift(land(X,z));space(X,z,a)
   hedge(0,0,w/5,1.72);space()
  }
 }
 lift(land)
 const pavingMat=paving()
 pave(202.87,-104.07,6.94,77,.039,0xf3efee,pavingMat,0,2.73,.72)
 pave(221.74,-104.07,30.8,77,.039,0xf3efee,pavingMat,0,2.73,.78)
 lift()
 // The raised edge stops on either side of the existing stair, with a continuous coping.
 for(let [lo,hi] of [[-98.34,-65.55],[-135.73,-109.47]]){
  const z=(lo+hi)*.5,d=hi-lo
  box(198.923,5.482,z,.966,3.31,d,0xb4a493,cement)
  box(198.923,7.162,z,1.05,.145,d,0xe1dbcc,granite)
  block(198.923,z,1.037,d,8.113)
  for(let j=0,n=Math.ceil(d/2.79);j<=n;j++)box(199.14,7.67,lo+j*d/n,.078,1.025,.083,0x778181)
  for(let j=0;j<4;j++)box(199.14,7.454+.239*j,z,.068,.052,d,0x818b8a)
 }
 lift(land)
 // Mature shade trees and stone seats beside the clear approach to the central bay.
 for(let side of [-1,1])for(let k=0;k<4;k++){
  const x=214.65+((k+1)%2)*2.07,z=-103.67+side*(9.27+k*7.82)
  tree(x,z,1.56+rand()*.494)
  lift(land(x,z));stoneSeat(x-2,z,PI/2);stoneSeat(x+2,z,-PI/2)
  stoneSeat(x,z+1.91*side,0)
 }
 lift(land)
 for(let k=0;k<=5;k++)tree(249.41,-65.83-k*14.1,1.48)
}
export function hillside(){
 lift(land)
 // Reinforced slope behind the back straight and the rising approach to the hilltop buildings.
 for(let i=0;i<18;i++){
  const x=283+i*3.64,z=-embankment(x)
  if(x<326)continue
  for(let j=0;j<9;j++){
   let a=x,b=x+3.64,d=j*3,Z=-embankment(b)
   if(i<17)rod(a,.038,z-d,b,.038,Z-d,.115,0xc1beae,.115,4)
   rod(a,.061,z-d,a,.061,z-d-3,.13,0xc5c1b0,.13,4)
  }
  if(i<17)rod(x,.106,z-27,x+3.64,.106,-embankment(x+3.64)-27,.164,ivory,.164,4)
 }
 for(let i=0;i<7;i++)tree(324+i*3.74,-273-1.35*i,1.08)
 for(let i=0;i<8;i++)tree(337+i*4.23,-302-i*1.82,1.56)
 for(let i=0;i<6;i++)tree(300.5-i*2.1,-135+i*9,1.73)
 lift(land)
}

export function outerGardens(){
 // Complete the transition to Huimin Road and maintain a continuous canopy along the plot edges.
 // Sink the outer background below the finer campus mesh. Its 5 m cells must never cut stair flights.
 lift((x,z)=>baseSkin(x,z)-(x>-52&&x<557&&z>-387&&z<43?12:0))
 pave(183,-92,817,647,-.243,0x9ab377,cement,0,7,4.9)
 lift(land)
 pave(-87.24,-60.45,138,172,-.117,0xaeb890,cement,0,7,3.71)
 pave(22.72,72,217.26,74,-.094,0xc0c2af,granite,0,6,4.82)
 for(let x=-171;x< -17;x+=7.51){
  let z=38.49+9.31*Math.cos((x+145)/62)
  tree(x,z+9.2,1.08+rand()*.44,true)
  tree(x,z-18.6,1.12+rand()*.47,true)
 }
 for(let x=-22;x<177;x+=8.06){
  tree(x,41.2+rand()*1.9,1.3+rand()*.22,true)
  tree(x,70.31+rand()*2.3,1.35+rand()*.31,true)
  if(x>25&&x<111)tree(x,11.76,.91+rand()*.4)
 }
 for(let j=0;j<85;j++){
  let x=-42-rand()*64,z=-rand()*177
  if(x>-70&&z>-46)continue
  tree(x,z,1.46+rand()*.76,true)
 }
 for(let x=54;x<93;x+=11.1){
  tree(x,-13.71-.62*x,1.18+rand()*.34,true)
 }
 for(let j=0;j<15;j++){
  if(j<8)tree(49.65+j*3.96,-72.56-j*1.126,1.04+rand()*.51,true)
  tree(30.87+j*4.13,-144.36-j*.59,1.29+rand()*.32,true)
 }
 for(let j=0;j<15;j++){
  const x=106.21+j*1.629,z=-114-j*3.96
  if(j<4||j>8)tree(x+3.1,z,1.27+rand()*.46,true)
 }
 for(let j=0;j<10;j++){
  let x=132.11+j*6.1,z=-100-j*3.19
  if(j<7)tree(x,z,1.26+rand()*.41,true)
  tree(x+23,z-5.8,1.11+rand()*.4,true)
 }
 for(let j=0;j<50;j++){
  let x=262+rand()*33,z=-29-rand()*101
  tree(x,z,1.21+rand()*.64,true)
 }
 for(let j=0;j<51;j++){
  const x=340+rand()*165,z=-301-rand()*24
  tree(x,z,1.08+rand()*.77,true)
 }
 for(let x=0;x<450;x+=11.7)tree(x,-354.26-rand()*19,1.46+rand()*.49,true)
 for(let x=3;x<76;x+=18.9){
  const z=52.13+rand()*9
  space(x,z,0)
  for(let j=0;j<6;j++)slab(-7+j*2.71,0,.091,5,.011,0xe9ede0)
  space()
 }
 lift()
}
