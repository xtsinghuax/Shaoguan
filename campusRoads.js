// The two roads beyond the lakeside junction follow different grades and planting schemes.
import {T,PI,tau,space,lift,box,cyl,rod,slab,put,plane,block,disk,lit,canvas,texture,white,plain,cement,granite,asphalt,plates,near,rand,choose} from './base.js'
import {seniorRoad as S,southRoad as R,courts as C,lowerCourt,courtFoot,cornerStep as J,clinicLevel} from './campusLevels.js'
import {land,pave} from './terrain.js'
import {tree} from './park.js'
import {billboard} from './campusGrounds.js'
import {guard,shrub,ribbonBed} from './campusDetails.js'
const ivory=0xf1efe4,tar=0x999c9d,yellow=0xe4c261,deep=0x394345,ink=0x293537,unit=new T.BoxGeometry()
function set(F){space(F.x,F.z,F.a);lift(land)}
function shade(F,x,z,r=1.53,curb=false){
 const [u,v]=F.at(x,z)
 lift(land(u,v))
 if(curb){
  cyl(x,.096,z,1.081,.201,0xaaa08d,1.081,16,cement)
  cyl(x,.204,z,.953,.036,0x6d7c49,.953,16)
  disk(x,z,1.08,.25)
 }
 tree(x,z,r)
 rod(x,-.039,z,x,1.245,z,.31*r,0xdadbd2,.272*r,10)
 lift(land)
}
function junction(){
 set(S)
 pave(55.83,0,109.65,8.15,.049,0xa2a4a0,asphalt,0,6,.59)
 pave(52.83,-5.11,86.09,2.58,.043,0xc2bfb1,granite,0,5,.47)
 for(let k of [-1,1])pave(54.87,3.745*k,101.1,.118,.072,yellow,plain,0,4,.38)
 for(let [a,b] of [[10.87,27.68],[35.12,47.91],[55.65,83.06]]){
  pave((a+b)/2,-5.38,b-a,2.09,.069,0x648246,cement,0,4,.49)
  box((a+b)*.5,.132,-4.297,b-a,.154,.169,0x9a9281,cement)
  if(a<15)guard(a,.063,-5.93,b,.06,-5.93,false,true,.758,ivory)
 }
 for(let n=0;n<11;n++){
  const u=10.76+n*7.647
  if(n!==3&&n!==5)shade(S,u,-4.93,1.641+rand()*.375)
  if(n!==4&&n!==9)shade(S,u+1.04,6.674,1.62+rand()*.291)
 }
 // Low red-brown curb and a run of roofed noticeboards on the raised side of the climb.
 for(let [a,b] of [[8.03,40.42],[43.49,78.34]]){
  const n=Math.ceil((b-a)/1.771),s=(b-a)/n
  for(let i=0;i<n;i++){
   let x=a+(i+.5)*s
   box(x,.262,4.619,s+.007,.506,.381,0x985f51,cement)
   box(x,.562,4.619,s+.008,.097,.421,0xc5866e,granite)
   block(x,4.619,s+.012,.413,.59)
   shrub(x,.589,5.821,1.001,choose([0x648236,0x587132,0x769045]),.556)
  }
 }
 for(let [i,t] of ['校园风采','师生园地','北中校讯','社团活动','校园文化'].entries()){
  const [x,z]=S.at(11.57+i*5.982,4.89)
  lift(land(x,z));billboard(x,z,S.a+PI,5.758,t,'广东北江中学')
  space(S.x,S.z,S.a)
 }
 lift(land)
 // Open stone revetment with white marks and mature planting on top.
 for(let j=0;j<11;j++){
  const x=45.21+j*3.087
  box(x,.641,4.996,3.097,1.197,.463,0x727363,cement)
  for(let i=0;i<6;i++)box(x-1.331+.51*i,.374+.324*((i+j)%3),4.726,.326,.235,.094,0xc9c5ad,cement)
  block(x,4.996,3.104,.491,1.37)
 }
 for(let u of [12.6,14.44]){
  box(u,1.124,-5.08,.149,2.177,.154,0x9b3131)
  box(u,1.472,-5.08,1.378,1.042,.191,0x9e342d)
  box(u,1.472,-4.961,1.19,.863,.052,0xf4e7c8)
 }
 space();lift()
}
function cornerSteps(){
 set(R)
 const {u,v,n,run,w,back}=J,d=n*run
 // Both legs end in the same mitre. Each successive tread is a little shorter.
 for(let i=0;i<n;i++){
  const a=u+i*run,b=v-i*run,t=(i+1)/n
  const tread=(x,z)=>courtFoot(z)+(lowerCourt-courtFoot(z))*t
  lift(tread(0,v))
  box((w+a)*.5,-.256,b-run/2,w-a,.576,run+.004,0x995748,cement)
  box((w+a)*.5,.037,b-.037,w-a,.027,.079,0xcdab8d)
  const m=5,len=(b-run-back)/m
  lift((x,z)=>tread(0,R.v(x,z)))
  for(let j=0;j<m;j++){
   let k=back+(j+.5)*len
   box(a+run/2,-.261,k,run+.006,.586,len+.004,0xa75f4c,cement)
   box(a+.036,.035,k,.072,.028,len,0xd2ad91)
  }
 }
 lift(lowerCourt)
 slab((u+d+w)/2,(back+v-d)/2,w-u-d,v-d-back,.039,0xbf7b60,granite,0,3.89)
 lift(land)
 pave(11.32,-15.88,8.283,31.96,.019,0xb3a091,granite,0,3,.392)
 for(let z of [-11.62,-18.53,-25.53])shade(R,9.76,z,1.643+rand()*.21,true)
}
function awning(){
 // Shallow curved blue shelter at the yellow housing block on the left of the dining road.
 const x=90.12,z=-175.19,a=1.465
 lift(land);space(x,z,a)
 for(let j=0;j<8;j++){
  const b=(j-4)*.504,k=b+.504,f=t=>3.23-.127*t*t
  put(unit,0,(f(b)+f(k))/2,b+.252,21,.071,Math.hypot(.504,f(b)-f(k))+.009,0x416f77,plain,0,Math.atan2(f(b)-f(k),.504))
 }
 for(let u of [-10.37,-6.215,-2.079,2.079,6.215,10.37]){
  for(let s of [-1,1]){
   cyl(u,1.364,s*1.81,.049,2.76,0xa5b7b3,.043)
   rod(u,2.633,s*1.85,u,3.174,0,.049,0xa2b2ac)
   disk(u,s*1.81,.075,2.74)
  }
 }
 for(let z of [-1.44,1.44])box(0,.162,z,21.04,.266,.161,0xb7aa94,cement)
 for(let u=-9.02;u<10.02;u+=1.37){
  const color=choose([0x466277,0x626260,0x763b33,0x425059])
  box(u,.51,.09,.499,.574,1.416,color,plain,.169)
  box(u,.846,-.227,.477,.141,.72,0x343638)
  rod(u,.541,.742,u,1.189,.496,.05,ink)
  rod(u-.313,1.172,.5,u+.313,1.172,.5,.047,ink)
  for(let d of [-.553,.689])rod(u-.08,.267,d,u+.08,.267,d,.234,0x222527,.234,10)
 }
 block(0,0,20.94,2.984,1.223);space()
}
function diningRoad(){
 set(R)
 pave(0,-43.15,8.24,87.07,.046,tar,asphalt,0,6,.492)
 for(let s of [-1,1])pave(s*3.83,-42.02,.106,83.13,.066,yellow,plain,0,3,.424)
 pave(4.34,-22.72,.628,43.17,.023,0x938c79,cement,0,4,.29)
 pave(-7.293,-21.85,6.67,41.02,.022,0xa2a29e,asphalt,0,5,.67)
 for(let i=0;i<6;i++){
  let z=-4.17-6.383*i
  shade(R,-4.976,z,1.62+rand()*.293,true)
  if(i<3)slab(-2.98,z+1.9,.136,2.076,.083,0xf1cf70)
 }
 for(let z of [-32.64,-40.86,-50.24])shade(R,5.42,z,1.633+rand()*.198,true)
 for(let i=0;i<16;i++)box(-3.68+i*.479,.089,-1.324,.47,.102,.291,i%2?yellow:0x393b34)
 spellMark(-1.251,-3.57)
 cornerSteps();awning()
}
function spellMark(u,v){
 const c=canvas(416,192)
 c.fillStyle='#dcbf72';c.textAlign='center';c.font='bold 72px Microsoft YaHei'
 c.fillText('减 速 慢 行',208,121,390)
 plane(u,.087,v,3.76,2.06,white,lit(texture(c,false),{alphaTest:.43}),0,undefined,-PI/2)
}

function hospitalRoad(){
 set(C)
 const base=0x343f44
 // The black fence runs along the blue upper courts up to the junction.
 box(41.19,.14,21.41,.331,.262,33.62,0xcac9bf,granite)
 guard(41.19,.228,4.63,41.19,.228,38.23,false,true,.973,base)
 for(let i=0;i<=14;i++){
  let v=4.63+2.4*i
  box(41.19,.739,v,.143,1.167,.141,base)
  box(41.19,1.348,v,.205,.092,.21,base)
  cyl(41.19,1.458,v,.119,.175,base,.035,5)
  if(i<14)for(let s of [-1,1])for(let j of [-1,1]){
   rod(41.25,.687+.307*s,v+1.2,41.25,.687,v+1.2+.328*j,.027,base)
  }
 }
 // Short transverse curb, painted road lines, and black and yellow speed cushion.
 for(let u of [41.88,48.83])pave(u,25.33,.12,27.02,.083,yellow,plain,0,3,.46)
 for(let i=0;i<15;i++)box(41.88+i*.486,.112,35.18,.484,.119,.364,i%2?0x544f41:0xbe9c48)
 for(let v of [37.55,42.61])pave(45.39,v,7.22,.113,.087,yellow,plain,0,3,.5)
 spellMark(45.58,39.49)
 // Gray tiled cap and hand-drawn landscape panels. The road branches at the end of the wall.
 for(let i=0;i<5;i++){
  const v=13.38+i*5.095,u=50.069
  box(u,1.442,v,.537,3.071,5.111,0xe2ded2,plates)
  box(u,.283,v,.618,.494,5.111,0xa29685,cement)
  box(u,3.033,v,.754,.174,5.116,0x596269)
  box(u,2.858,v,.636,.098,5.127,0x9e9d98)
  const c=canvas(384,176)
  c.fillStyle='#e6e3d6';c.fillRect(0,0,384,176)
  for(let j=0;j<3;j++){
   c.fillStyle=['#afc8bf','#8da7a1','#72968d'][j];c.beginPath();c.moveTo(9,153)
   for(let k=0;k<35;k++)c.lineTo(9+k*10.7,88+j*22+15*Math.sin(k*.482+i)+rand()*12)
   c.lineTo(374,156);c.fill()
  }
  c.fillStyle='#545f5c';c.font='bold 25px KaiTi'
  c.fillText(['公诚廉毅','笃学','求实','勤奋','北江中学'][i],29,54)
  plane(u-.276,1.647,v,4.798,2.058,white,lit(texture(c,false)),-PI/2)
  block(u,v,.639,5.117,3.14)
  if(i%2===0)shade(C,51.98,v,1.638)
  if(i!==0)shade(C,40.67,v,1.487)
 }
 for(let j=0;j<7;j++)shade(C,52.33,41.46+j*7.75,1.427)
 space();lift()
}
export function campusRoads(){junction();diningRoad();hospitalRoad();space();lift()}
