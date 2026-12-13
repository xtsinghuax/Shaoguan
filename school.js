import {T,seedModel,lift,PI,tau,canvas,texture,lit,basic,plain,cement,plates,granite,white,unlit,asphalt,emit,rod,slab,strip,box,sign,plane,poly,put,cyl,sphere,rand,choose,tint,vec,block,disk,space,ao,flush} from './base.js'
import {campus,gateAngle,outline,lake,contains,noGo} from './schoolData.js'
import {gate} from './gate.js'
import {sport} from './sport.js'
import {residences} from './residences.js'
import {hills} from './horizon.js'
import {tree,courtyards,grove,entrance,hillside,outerGardens} from './campusGrounds.js'
import {palm} from './palms.js'
import {land,pave,road as route,buildSteps} from './terrain.js'
import {halls} from './architecture.js'
import {tree as plant,bench,pole,hedge,bin} from './park.js'
import {vehicle} from './streets.js'
const cream=0xfffbec,rose=0xc89782,grey=0xd1d0c9,teal=0x426c77
const edges=(p,fn)=>{for(let i=1;i<p.length;i++)fn(...p[i-1],...p[i],i)}
const axis=(x,z,X,Z)=>Math.atan2(z-Z,X-x)
function wall(x,z,X,Z,h=1.8){
 const a=axis(x,z,X,Z),d=Math.hypot(x-X,z-Z)
 box((x+X)*.5,h*.5,(z+Z)*.5,d,h,.28,0xdad6c8,plates,a)
 box((x+X)*.5,h,(z+Z)*.5,d,.11,.35,0x767977,plain,a)
 for(let j=0;j<d;j+=5.2)box(x+j*Math.cos(a),h*.525,z-j*Math.sin(a),.41,h*1.05,.41,0xb0a99c,cement,a)
 block((x+X)/2,(z+Z)/2,d,.29,h,a)
}
function futureLake(){
 const c=canvas(256)
 c.fillStyle='#365f54';c.fillRect(0,0,256,256)
 for(let j=0;j<680;j++){
  c.fillStyle=rand()<.6?'#c2f4ef40':'#244c4640';c.fillRect(rand()*256,rand()*256,rand()*13+2,.9)
 }
 poly(lake,.038,white,lit(texture(c)),6)
 const g=canvas(640,175)
 g.fillStyle='#e4dfd2';g.fillRect(0,0,640,175)
 g.strokeStyle='#8d7a62';g.lineWidth=4;g.strokeRect(7,7,626,161)
 g.textAlign='center';g.font='46px KaiTi,serif';g.fillStyle='#39302a'
 g.fillText('接天莲叶无穷碧',320,70);g.fillText('映日荷花别样红',320,136)
 const verse=lit(texture(g))
 const lily=new T.CircleGeometry(1,9,0,tau-.31)
 for(let i=0;i<4030;i++){
  let x=rand()*105,z=-148+rand()*84
  if(!contains(lake,x,z))continue
  let y=.073+rand()*.44,s=.25+rand()*.32
  if(y>.156)rod(x,.03,z,x,y,z,.014,0x557639,.009,4)
  put(lily,x,y,z,s,s,1,choose([0x759643,0x739d4c,0x6f8a39,0x5c8137,0x8fad4c]),plain,rand()*tau,-1.57+.32*rand(),0,null,false)
  if(i%26===0){
   cyl(x,.32,z,.013,.64,0x5a7538,.01,5)
   for(let k=0;k<6;k++)sphere(x+.067*Math.sin(k*1.047),.65,z+.067*Math.cos(k*1.047),.05,k%2?0xe7879f:0xffbdca,plain,.085,.051,6)
  }
 }
 edges(lake,(x,z,X,Z,i)=>{
  const l=Math.hypot(X-x,Z-z),a=axis(x,z,X,Z),n=Math.ceil(l/2.39),w=l/n
  space((x+X)/2,(z+Z)/2,a)
  box(0,.018,2.05,l+1.11,.034,4.2,0x9a5044,cement,0,false)
  for(let k of [.41,3.77])slab(0,k,l+.08,.093,.046,0xf5efe4)
  box(0,-.164,.02,l+.12,.76,.76,0xac9f91,cement)
  box(0,.141,0,l+.07,.208,.49,0xd4cfc0)
  box(0,1,0,l+.072,.121,.211,0xf3efe7)
  block(0,0,l+.12,.21,1.05)
  for(let k=0;k<n;k++){
   let u=-l/2+k*w
   box(u,.6,0,.241,1.21,.245,0xf2eee3)
   box(u,1.218,0,.304,.096,.32,0xf6f1e9)
   box(u+w/2,.606,0,w,.582,.092,0xece9e0)
   if(w>1.5&&k%4===1)plane(u+w/2,.606,.049,w-.13,.539,white,verse)
  }
  space()
 })
}
function flank(){
 for(let i=0;i<17;i++){
  let x=2.1+i*5.79
  palm(x,-142.6-x*.106,.94+rand()*.19)
 }
 for(let j=0;j<8;j++)palm(1.53+j*.599,-123.09+j*7.91,.86+rand()*.21)
}
function walkway(cropped){
 // Land base, street surfaces and garden paths.
 lift(land)
 pave(252,-173,620,441,-.13,0x9ab377,cement,0,7,1.89)
 pave(155,-295,349,119,-.047,0xc4cab6,granite,0,7,1.76)
 pave(187,-197,208,138,-.064,0xb8bcaa,granite,0,7,1.64)
 {lift();slab(253,-135,1640,1360,-.47,0x9ab377,cement,0,12);lift(land)}
 pave(251,23,750,48,-.051,0xc5c6be,granite,0,8,2.9)
 pave(70,-30,176,64,-.033,0xd8d5cc,granite,0,8)
 pave(178,-64,148,130,-.031,0xc0c4b8,granite,0,8,.82)
 pave(6,-21.8,49,53,.001,0xc9c9bb,asphalt,0,9)
 pave(11,3.05,61,20,.007,0xd3cfc3,asphalt,0,7)
 pave(31,-40,42,32,-.014,0xd5d5d0,asphalt,0,9)
 pave(53,-27,22,23,.006,0xe2dccc,granite,0,6)
 buildSteps()
 for(let [i,o] of Object.entries(campus)){
  let kind=o.t.highway
  if(i==="1431409321"||i==="1471531314"||i==="1471531315"||i==="1471531305"||i==="1471531313"||!kind||i==='1471531287')continue
  if(o.t.name==='惠民北路'){
   edges(o.p,(x,z,X,Z)=>{
    if(Math.min(x,X)>668||Math.max(x,X)<-402)return
    route(x,z,X,Z,10.66,.004,0xcacbce,asphalt,7.7)
    let d=Math.hypot(x-X,z-Z),a=axis(x,z,X,Z)
    for(let s of [-1,1])route(x+s*4.98*Math.sin(a),z+s*4.98*Math.cos(a),X+s*4.98*Math.sin(a),Z+s*4.98*Math.cos(a),.117,.019,0xf9f3dc,plain,1)
    for(let k=0;k<d-2;k+=6)slab(x+k*Math.cos(a),z-k*Math.sin(a),2.55,.129,.016,white,plain,a)
   })
   continue
  }
  if(kind==='footway'||kind==='service'||kind==='steps'||kind==='residential'||kind==='secondary'){
   let road=kind==='service'||kind==='residential'||kind==='secondary'
   edges(o.p,(x,z,X,Z)=>{
    if(Math.min(x,X)>629||Math.max(x,X)<-224||Math.min(z,Z)>170||Math.max(z,Z)<-395||Math.hypot(x-X,z-Z)>302)return
    let a=axis(x,z,X,Z),w=road?6.79:2.44,k=road?.012:.008
    route(x-.61*Math.cos(a),z+.61*Math.sin(a),X+.61*Math.cos(a),Z-.61*Math.sin(a),w,k,road?0xd5d2cd:0xd4cfbf,road?asphalt:granite,7.2)
   })
  }
 }
 lift(land)
 grove();courtyards();hillside()
 lift(land)
 for(let i=0;i<9;i++)vehicle(22+2.75*i,-25.8,-.14, 'car',i,.021)
 for(let i=0;i<6;i++)vehicle(-1.88+i*1.65,-12.14-i*4.65,1.17,'car',4+i,.012)
 for(let i=0;i<8;i++)vehicle(18+2.21*i,-43-i*1.42,-.58,'car',2+i,.012)
 space(26,-50,.566)
 hedge(0,0,13,1.6)
 for(let x of [-3,3])box(x,2.1,0,.22,4.25,.22,0x484b49)
 box(0,3.31,0,8.7,4.26,.37,0x423f40)
 sign(0,3.31,.195,8.28,3.91,'广 东 北 江 中 学','#95282b','#ffdfa1','公 诚 廉 毅     全 实 严 勤')
 space()
 for(let x=-15;x<286;x+=19){
  tree(x,37.55,.93);if(x>12)tree(x+1,25.66,.65)
  if(x>12)tree(x,10.8,.81)
  if(x>30)pole(x+2,12.8)
 }
 for(let i=0;i<10;i++)vehicle(22+i*23,i%2?18.6:29.76,i%2?-PI/2:PI/2,'car',i,.012)
 entrance();lift(land)
 wall(-10.27,-3.82,-15.1,-5.7);wall(-15.1,-5.7,3.4,-41.9);wall(10.27,3.82,20,7);wall(20,7,175,6.1);wall(187.5,6.1,271,6)
 for(let i=0;i<14;i++)tree(22+i*17.8,3.97,.93+rand()*.36)
}
function landscape(cropped){
 for(let i=0;i<12;i++){
  let x=i*7+11
  tree(x,-34-.635*x,1.31+rand()*.39)
  if(i%3===0)bench(x+2,-31.4-x*.635,.56)
 }
 for(let i=0;i<9;i++){
  tree(10+i*10.55,-149-1.19*i,1.16+rand()*.16)
  tree(78.7+i*3.2,-50.1-.22*i,1.05,true)
 }
 for(let i=0;i<8;i++){
  tree(-3.8+i*.64,-131+i*8,1.4)
  if(i<4||i>6)tree(105+i*6.77,-101.4-i*3.27,1.17)
 }
 for(let i=0;i<10;i++){
  if(i<3)tree(103.26,-35-i*4.36,1.07)
  tree(81,-4.5-6.49*i,1.08)
  if(i<3||i>7)tree(220+rand()*1.5,-58-i*9.39,1.16)
  tree(251,-59-i*9.39,1.42)
 }
 for(let i=0;i<8;i++)if(i!==3&&i!==4&&i!==5)tree(14+i*5.9,-18.61,1.24)
 for(let i=0;i<6;i++){
  tree(28.3+i*4.84,-8.93,1.08)
  tree(4.97-i,-44.62-i*3.95,1.33)
 }
 for(let i=0;i<4;i++)tree(131,-103.16-6.8*i,1.21)
 for(let i=0;i<10;i++)tree(208+7*i,-149-i*4.02,1.37)
 for(let i=0;i<9;i++)tree(256+i*6.2,-59-7*i,1.54)
 for(let i=0;i<13;i++)tree(305.43,-9-i*11.5,1.27)
 for(let i=0;i<10;i++)tree(289.3+i*2.8,-188-i*6.29,1.54)
 for(let i=0;i<12;i++){
  tree(90.3-i*3.02,-194-i*6.33,1.07)
  tree(123.3+i*5.3,-168.6-i*3.62,1.23)
 }
 for(let i=0;i<18;i++)tree(352+i*8.23,-302+3.57*i,1.41,false)
 for(let i=0;i<17;i++)tree(-19,-10-i*13.7,1.46,true)
 for(let i=0;i<18;i++)tree(58+i*16.4,-300+rand()*22,1.66,true)
 for(let i=0;i<15;i++)tree(12+i*6.8,-156-i*.28,1.2,true)
 for(let i=0;i<18;i++)tree(508+rand()*6,-290+12*i,1.5,true)
 for(let i=0;i<8;i++){let q=124+rand()*5;if(i<2||i>4)tree(q,-64-i*4.1,1.13)}
 for(let i=0;i<8;i++)tree(143+rand()*3,-55-i*2.45,1.07)
 for(let i=0;i<6;i++)tree(59+i*6,-65-2.1*i,1.37)
 for(let i=0;i<11;i++)tree(56-i*5,-317+rand()*27,1.48,true)
 for(let i=0;i<23;i++)tree(-26-rand()*12,-155+i*10,1.6,true)
 for(let i=0;i<11;i++)tree(261+i*4.5,-8.6+rand()*2,1.22)
 for(let i=0;i<12;i++)tree(267+rand()*4,-35-i*10,1.14)
 for(let i=0;i<8;i++){
  const x=i*4.7+27,z=-54.8-i*2.7
  if(i%3===0)bench(x,z,.52)
 }
 for(let j=0;j<10;j++)tree(22.3+j*9.5,-251-3.64*j,1.35)
 for(let i=0;i<22;i++)tree(123+i*6.09,-338+2.85*i,.98+rand()*.32,true)
 for(let i=0;i<15;i++)tree(160.3+i*5.54,-344+7.77*i,1.12)
}
export const campusParts={
 grounds(finish){
  seedModel(7421);walkway(!!finish);lift();finish?.('校园道路、台阶和前场')
  lift(.55);futureLake();flank();lift();finish?.('未来湖与沿湖步道')
 },
 academy(finish){
  seedModel(7422)
  lift();space(0,0,-gateAngle);gate();space();finish?.('广东北江中学校门')
  halls(finish);lift()
 },
 living(finish){
  seedModel(7423);residences(finish);lift()
 },
 sports(finish){
  seedModel(7424)
  lift(10.6);sport();lift();finish?.('体育馆与运动场')
 },
 gardens(finish){
  seedModel(7425)
  lift(land);landscape(!!finish);outerGardens();lift();finish?.('校园绿化')
 }
}
export async function campusModel(pause){
 for(let [key,title] of [['grounds','铺设校道与台阶'],['academy','搭建校门与教学楼'],['living','布置未来湖畔与宿舍'],['sports','绘制运动场'],['gardens','种植沿路林荫']]){
  if(pause)await pause(title)
  campusParts[key]();flush()
 }
 hills(true);flush()
}
