// East gate, stepped pedestrian spine and sheltered parking. Dimensions in metres.
// Mapped path and lawn outlines set the axes. Roof profiles and paving follow the new views.
import {T,PI,tau,put,box,rod,cyl,sphere,slab,strip,poly,sign,plane,canvas,lit,texture,space,lift,block,disk,cement,granite,plates,plain,glass,white,asphalt,near,rand,choose} from './base.js'
import {eastGate as E,podium as pl,hillStart as top,eastFlights as flights,foreStairs,wingFlights,roundV} from './campusLevels.js'
import {land,pave} from './terrain.js'
import {steps,guard,solar,blossomTree,shrub,ribbonBed} from './campusDetails.js'
import {tree} from './park.js'
const chalk=0xeeeae1,ivory=0xfffbee,gray=0xaba89e,lead=0x4e5353,wood=0x594436,straw=0xb6b34e
const ground=(u,v)=>land(...E.at(u,v))
const orient=()=>{space(E.x,E.z,E.a);lift()}
const unit=new T.BoxGeometry()
function tileRoof(x,y,w,d,h){
 // Four curved tilesets meet at the hip ridges, rolled end tiles project past the fascia.
 const L=w/2,D=d/2,R=L-D*.96
 function sample(side,t,k){
  let f=side%2,l=side<2?1:-1
  let u=(f?1:k)*(L-(L-R)*t),v=(f?-k:1)*D*(1-t)
  return [x+l*u,y+h*(.34*t+.66*t*t)+.319*Math.abs(k)**5*(1-t)**2,l*v]
 }
 for(let q=0;q<4;q++){
  let n=Math.ceil((q%2?d:w)/.212),pts=[],idx=[]
  for(let k=0;k<=n;k++){
   let a=2*k/n-1
   for(let j=0;j<=4;j++){
    const v=sample(q,j/4,a);pts.push(...v)
    if(j<4&&k<n){
     const r=k*5+j;idx.push(r,r+5,r+1)
     if(!(q%2&&j===3))idx.push(r+1,r+5,r+6)
    }
    if(!j&&k<n){
     let end=sample(q,0,a+2/n)
     rod(...v,...end,.089,0x52514f,.089,6)
    }
   }
   near(k===0?172:90)
   for(let j=0;j<3;j++){
    let p=sample(q,j/3,a),r=sample(q,(j+1)/3,a)
    if(k===0||!(q%2&&j===2&&k%2))rod(...p,...r,k===0?.098:.038,k===0?0x696863:0x5c6063,undefined,5)
   }
   near()
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setIndex(idx);g.computeVertexNormals()
  put(g,0,0,0,1,1,1,0x404345,plain)
 }
 rod(x-R,y+h,0,x+R,y+h,0,.14,0x505257)
 for(let s of [-1,1]){
  rod(x+R*s,y+h,0,x+(R+.34)*s,y+h+.27,0,.173,lead,.099)
  for(let k of [-1,1])rod(x+s*(L-.47),y+.125,k*(D-.38),x+s*(L+.1),y+.427,k*(D+.1),.118,lead,.058)
 }
 box(x,y-.015,0,w-.34,.16,d-.31,wood)
 for(let j of [-1,1]){
  for(let i=0,n=Math.round((w-2)/1.32);i<=n;i++){
   const u=x+(i/n-.5)*(w-2)
   box(u,y-.48,j*.72,.31,.746,.44,wood)
   for(let k of [-1,1])rod(u,y-.63,j*.85,u+.382*k,y-.124,j*(D-.26),.085,0x92745a,.106,5)
  }
 }
 for(let [dh,ww,dd,b,c] of [[-.86,1.44,1.61,.23,0xb8b3a9],[-1.07,1.71,2.02,.19,chalk],[-1.25,2.18,2.15,.165,0xb5b3ad]]){
  box(x,y+dh,0,w-ww,b,d-dd,c,cement)
 }
}
function arch(){
 lift(pl)
 for(let s of [-1,1])for(let inner of [true,false]){
  const u=s*(inner?4.12:9.54),h=inner?10.69:8.14,w=inner?.967:.838
  box(u,h/2,0,w,h,1.32,chalk,cement)
  for(let k of [-1,1]){
   box(u,h*.47,k*.665,w-.212,h*.896,.065,ivory,plates)
   box(u,h-1.576,k*.69,w+.057,.619,.143,0xe4ded2)
   box(u,h-1.389,k*.735,w+.154,.124,.21,ivory)
  }
  for(let [y,b,a,d,c] of [[.1,.2,w+.88,3.15,0x878889],[.262,.128,w+.481,2.74,0xd0d1cd],[.413,.208,w+.174,2.13,0xebe6d9]]){
   box(u,y,0,a,b,d,c,cement)
  }
  block(u,0,w+.65,2.93,h+1)
 }
 for(let s of [-1,1]){
  const u=6.83*s
  box(u,6.17,0,5.41,1.64,.85,chalk,cement)
  box(u,5.35,0,5.5,.19,1.03,0xd9d3c9)
  box(u,5.18,0,5.49,.164,.927,ivory)
  tileRoof(u,8.14,7.55,3.39,1.15)
 }
 box(0,8.239,0,8.28,2.486,1.031,chalk,cement)
 box(0,6.983,0,8.41,.187,1.21,0xd6d0c6)
 box(0,6.839,0,8.41,.12,1.11,ivory)
 tileRoof(0,10.69,12.05,4.19,1.422)
 const c=canvas(1024,257)
 c.fillStyle='#522921';c.fillRect(0,0,1024,257);c.lineWidth=8
 for(let [n,color] of [[8,'#c3873f'],[24,'#efc56a']]){
  c.strokeStyle=color;c.strokeRect(n,n,1024-2*n,257-2*n)
 }
 c.textAlign='center';c.textBaseline='middle';c.font='bold 154px KaiTi, STKaiti, serif'
 c.fillStyle='#efbc4d';c.shadowColor='#251208';c.shadowBlur=3;c.shadowOffsetY=4
 Array.from('廣東北江中學').forEach((k,i)=>c.fillText(k,123+i*155.6,136))
 const plaque=lit(texture(c,false))
 for(let s of [-1,1]){
  box(0,8.196,.581*s,6.407,1.713,.147,wood)
  plane(0,8.196,.659*s,6.23,1.55,white,plaque,s===1?0:PI)
 }
}
function apron(){
 // Diamond apron inset with a long central striped medallion.
 lift(pl)
 box(2.92,-.937,18.03,53.42,1.88,16.56,0xb9b8b3,granite)
 block(2.92,26.25,53.5,.456,1.27)
 slab(2.92,18,53.44,16.57,.029,0xeac7a4,granite,0,4.9)
 const c=canvas(512)
 c.fillStyle='#efcdaf';c.fillRect(0,0,512,512)
 for(let i=-1;i<=2;i++){
  c.strokeStyle='#cfae90';c.lineWidth=4
  c.beginPath();c.moveTo(i*256,0);c.lineTo(512+i*256,512);c.moveTo(512-i*256,0);c.lineTo(-i*256,512);c.stroke()
 }
 for(let i=0;i<4;i++)for(let j=0;j<4;j++)if((i+j)%2===0){
  c.fillStyle='#f6edde';c.beginPath();c.moveTo(i*128-97,j*128);c.lineTo(i*128,j*128+97);c.lineTo(i*128+97,j*128);c.lineTo(i*128,j*128-97);c.fill()
 }
 slab(2.91,17.94,51.91,15.84,.034,white,lit(texture(c)),0,4)
 box(0,-.203,2.16,28.25,.395,17.72,0xbdb4a4,cement)
 slab(0,2.14,28.28,17.72,.033,0xd7d6cc,granite,0,4.2)
 for(let i=-20;i<=20;i++){
  const u=i*.675,d=8.51-Math.max(0,Math.abs(u)-10.83)*1.7
  slab(u,17.67,.683,d,.047,0xd4d2c7,granite,0,4.15)
  for(let k of [-1,0,1])slab(u,17.67+k*d*.305,.128,d*.223,.052,i%2?0x858887:0x999a93)
 }
 for(let u of [-13.82,-11.93,11.93,13.82])slab(u,1.76,.32,16.98,.049,gray,granite,0,4)
 for(let v of [-5.62,-2.52,2.52,6.68,10.82])slab(0,v,28.17,.16,.053,gray)
 // Front and short returns are parapets. Side stairs leave the front corners clear.
 guard(-23.75,.05,26.12,29.59,.05,26.12,true,false,1.06,0xc6c6c1)
 box(2.92,.39,26.12,53.42,.626,.126,0xe5e5df,cement)
 for(let [i,u] of foreStairs.entries()){
  const s=i?1:-1,edge=u+s*3.92,k=u-s*3.88
  lift()
  steps(u,31.16,0,-1,11,.44,7.65,0,pl,0xa7a8a6,.47)
  box(u,pl/2-.068,19.85,7.86,pl+.12,12.94,0xc8c9c6,granite)
  slab(u,19.33,7.86,13.98,pl+.026,0xe1dfd9,granite,0,4.6)
  slab(u,34.23,8.83,6.12,.023,0xd9d9d5,granite,0,4.6)
  for(let x of [edge,k]){
   put(unit,x,pl*.5-.17,28.74,.342,.922,5.32,0xc6c7c2,cement,0,Math.atan(pl/4.84))
   put(unit,x,pl*.5+.296,28.74,.393,.12,5.32,0xeae9df,plain,0,Math.atan(pl/4.84))
   block(x,28.74,.328,4.98,pl+.27)
   ribbonBed(x+.59*(x>u?1:-1),.59,31.32,x+.59*(x>u?1:-1),pl+.372,26.5,.572,0x546f30)
  }
  guard(edge,pl,13.27,edge,pl,26.28,true,true,.976,0xd6d5ca)
  guard(edge,pl,13.27,s*14.17,pl,13.27,true,true,.976,0xd6d5ca)
  box((edge+s*14.17)*.5,pl+.343,13.27,Math.abs(edge)-14.16,.621,.14,0xe5e5df)
  box(edge,pl+.343,19.77,.14,.621,12.97,0xe5e5df)
  for(let v of [4.48,8.26])ribbonBed(s*13.86,pl+.59,v-1.8,s*13.86,pl+.59,v+1.8,.752,0x58712b)
 }
 lift()
 slab(2.92,31.36,47.70,10.42,.023,0xcecec9,granite,0,4)
 for(let v of [28.25,32.49]){
  slab(2.92,v,46.51,1.86,.029,0x567331,cement,0,6)
  ribbonBed(-20,.53,v,25.64,.53,v,.925,0x537322)
  block(2.82,v,45.72,1.84,1.15)
 }
}

function spine(){
 lift()
 
 for(let i=0;i<flights.length;i++){
  const [start,run,n,b,t]=flights[i],end=start-run*n
  const next=flights[i+1]?.[0]??-44.42,length=end-next
  steps(0,start,0,-1,n,run,14.94,b,t,0xc9c7c0,.557)
  box(0,t-.239,(end+next)/2,14.97,.514,length+.015,0xcdcac2,cement)
  slab(0,(end+next)/2,14.96,length,t+.031,0xe1dfd7,granite,0,4.31)
  for(let s of [-1,1]){
   // Angled ends to the hedges pinch in at each landing.
   let tilt=Math.atan2(t-b,start-end)
   for(let [u,w,y,c] of [[7.43,.534,.137,0x999b96],[7.43,.59,.317,0xd7d7ce],[3.5,.354,.178,0xd0cec6],[4.95,.327,.171,0xd6d4c9]]){
    put(unit,s*u,(b+t)/2+y-.211,(start+end)/2,w,.496,Math.hypot(start-end,t-b)+.17,c,cement,0,tilt)
   }
   box(s*7.43,t-.061,(next+end)/2,.54,.632,length+.04,0xaeaea5,cement)
   box(s*7.43,t+.245,(next+end)/2,.616,.124,length+.04,0xe8e6df,granite)
   block(s*7.43,(next+start)/2,.58,start-next,t+.34)
   put(unit,s*4.23,(b+t)*.5+.148,(start+end)/2,1.42,.268,Math.hypot(start-end,t-b),0x8d9644,cement,0,tilt)
   for(let x of [3.91,4.53])ribbonBed(s*x,b+.392,start,s*x,t+.382,end,.542,[0x959f38,straw,0xb5aa33])
   block(s*4.23,(start+end)*.5,1.817,start-end,t+.74)
   const off=i%2?-.129:-.357
   const island=[[3.39,end],[5.09,end],[5.52+off,end-.583],[5.52+off,end-1.317],[2.58+off,end-1.317],[2.58+off,end-.583]]
   poly(island.map(([x,z])=>[s*x,z]),t+.217,0x88902c,cement,3)
   for(let j=0;j<island.length-1;j++){
    const [x,z]=island[j+1],[X,Z]=island[j]
    box(s*(x+X)/2,t+.17,(z+Z)/2,Math.hypot(x-X,z-Z)+.132,.296,.214,0xd6d4cb,granite,Math.atan2(Z-z,s*(x-X)))
   }
   block(s*(4.05+off),end-.649,2.926,1.37,t+.603)
   ribbonBed(s*(2.67+off),t+.29,end-.904,s*(5.44+off),t+.29,end-.904,.538,0xa1a43c)
   if(i<3)solar(s*6.95,t,end-1.74,-s*PI/2)
   if(i===1||i===2)shrub(s*4.18,t+.626,end-.782,.656,i===2?0x963e42:0x496432,.623)
  }

 }
 // Concentric light and dark bands around one mature tree at the head of the steps.
 lift(land)
 pave(0,-87.93,11.38,65.24,.033,0xd6d4cd,granite,0,4.92,.94)
 for(let u of [-5.44,5.44])pave(u,-87.94,.224,65.26,.05,0xb0ada3,cement,0,4,.82)
 pave(-18.01,roundV,25.24,3.33,.034,0xdbc9a9,granite,0,4.27,.59)
 for(let k of [-1,1])pave(-18.01,roundV+1.53*k,25.25,.158,.051,0xece4d5,cement,0,4.27,.59)
 lift(top)
 let r=[9.91,9.36,8.37,7.34,6.26,5.29,4.29,3.28]
 for(let i=0;i<r.length;i++){
  const g=new T.RingGeometry(r[i+1]??2.92,r[i],80,1)
  put(g,0,.063,roundV,1,1,1,i%2?0xa7aaa7:0xeae8dd,cement,0,-PI/2,0,[4,4],false)
 }
 cyl(0,-.223,roundV,9.91,.509,0xbebdb5,9.91,80,granite)
 cyl(0,.142,roundV,2.983,.284,0xe5e2d6,2.94,44,granite)
 cyl(0,.287,roundV,2.756,.045,0x789840,2.756,44,cement)
 for(let j=0;j<16;j++){
  let a=j*tau/16
  shrub(Math.sin(a)*2,.555,roundV+Math.cos(a)*2,.641,0x5a792c,.456)
 }
 rod(0,.261,roundV,0,4.28,roundV,.33,0x605241,.16,10)
 rod(0,.26,roundV,0,1.33,roundV,.334,0xe4ded1,.293,10)
 for(let j=0;j<18;j++){
  let a=j*tau*.382,r=j<10?1.29:.817,y=j<10?3.812:5.203
  const x=Math.sin(a)*r,z=roundV+Math.cos(a)*r
  rod(0,2.249,roundV,x,y,z,.099,0x534336,.055,6)
  shrub(x,y,z,1.427,choose([0x48622f,0x638338,0x506e27]),1.472)
 }
 shrub(0,5.993,roundV,1.352,0x708536,1.347)
 disk(0,roundV,2.97,6.92)
}
function landscape(){
 // Fill the triangular grassy shoulders right up to the stone coping.
 lift(land)
 for(let s of [-1,1])pave(s*12.79,-23.14,10.43,39.34,.017,0x9db450,cement,0,3.1,.564)
 // Planted banks. Avoid a row of tall trees where the new photographs show open lawn.
 lift(land)
 pave(-36.68,-20.26,48.25,59.77,-.012,0x9fb852,cement,0,3,1.14)
 pave(41.12,.02,46.22,43.26,-.011,0xa3b854,cement,0,4,1.24)
 for(let s of [-1,1]){
  for(let i=0;i<5;i++){
   let u=s*(9.48+rand()*.25),v=-6.85-7.42*i
   lift(ground(u,v));blossomTree(u,0,v,.71+rand()*.207,i%3===0)
  }
  for(let i=0;i<9;i++){
   const u=s*(8.32+.56*Math.sin(i*1.36)),v=-5.6-4.03*i
   lift(ground(u,v));shrub(u,.348,v,.963,choose([0x618131,0x53672c,0x809641]),.647)
  }
  for(let i=0;i<12;i++){
   let u=s*10.3,v=5.26-i*3.86
   lift(ground(u,v));shrub(u,.29,v,.673,0x759549,.691,i%2===1)
  }
  for(let i=0;i<7;i++){
   let u=s*(6.32+rand()*.21),v=-69.4-i*8.16
   lift(ground(u,v));tree(u,v,.522+rand()*.111)
  }
 }
 for(let i=0;i<19;i++){
  const u=-17.04-rand()*39.05,v=7.36-rand()*36.1
  lift(ground(u,v))
  shrub(u,.33,v,.425+rand()*.294,0x719740,.54+rand()*.39)
 }
 for(let [u,v,s] of [[-27.45,-19.72,1.226],[-47.31,-7.27,1.347],[-35.17,-28.21,.903],[40.82,-6.46,1.462],[56.53,-15.23,1.412],[58.86,7.24,1.34],[-61.81,-14.11,1.427],[-34.62,-51.27,1.174]]){
  lift(ground(u,v));tree(u,v,s)
 }
 for(let i=0;i<15;i++){
  let u=-17.15-i*2.4,v=-23.32+Math.sin(i*.63)*1.49
  lift(ground(u,v));shrub(u,.435,v,1.07,0x667f2c,.73,i%2===0)
 }
 // Low memorial court beside the assembly building, below the trees.
 lift(land)
 pave(-48.48,-31.96,17.88,13.41,.035,0xd4c2a6,granite,0,3.79,.58)
 const x=-48.36,z=-32.27
 lift(ground(x,z))
 cyl(x,.183,z,2.09,.39,0xdad2c2,2.09,24,granite)
 cyl(x,.471,z,1.04,.198,chalk,1.04,16)
 box(x,1.079,z,.788,1.16,.78,ivory,cement)
 for(let i=0;i<12;i++){
  let a=i*tau/12,u=x+5.26*Math.cos(a),v=z+5.26*Math.sin(a)
  lift(ground(u,v))
  if(i===6||i===9)continue
  box(u,.297,v,2.08,.541,1.7,0x84806e,granite,-a+PI/2)
  put(unit,u,.577,v,1.769,.221,1.17,0x615e57,plain,-a+PI/2,.317)
  block(u,v,2.13,1.82,.671,-a+PI/2)
 }
 disk(x,z,2.04,1.83)
}

function parking(){
 lift()
 slab(-61.91,22.07,54.13,22.97,.046,0x928a79,asphalt,0,6)
 function shed(x,z,L,w,a=0){
  const points=8,N=Math.max(2,Math.ceil(L/5.27)),c=Math.cos(a),s=Math.sin(a)
  const at=(u,v)=>[x+u*c+v*s,z-u*s+v*c]
  for(let j=0;j<points;j++){
   const v0=w*(j/points-.5),v1=v0+w/points
   const roof=v=>2.91-.367*(v*2/w)**2
   let [u,v]=at(0,(v0+v1)/2),dy=roof(v1)-roof(v0)
   put(unit,u,(roof(v0)+roof(v1))/2,v,L,.068,Math.hypot(v1-v0,dy)+.007,0xf3ebdc,plain,a,-Math.atan2(dy,v1-v0))
  }
  for(let j=0;j<=N;j++){
   const [u,v]=at(L*(j/N-.5),0)
   cyl(u,1.381,v,.069,2.72,0xdbdcd8,.063,8)
   disk(u,v,.071,2.72)
   for(let k of [-1,1]){
    let [X,Z]=at(L*(j/N-.5),k*w*.46)
    rod(u,2.078,v,X,2.516,Z,.036,0xbcbfbb)
   }
  }
  const rows=w>3.45?[-1,1]:[1]
  for(let q of rows){
   for(let i=0,n=Math.round(L/.91);i<=n;i++)slab(...at(L*(i/n-.5),q*.97),.046,2.11,.059,0xffcf52,plain,a)
   for(let v of [0,2.03])slab(...at(0,q*v),L,.052,.058,0xf1bf47,plain,a)
  }
 }
 shed(-59.06,12.08,44.16,2.47);shed(-60,16.61,46.66,2.16)
 shed(-60,22.88,46.66,5.08);shed(-60,28.83,46.66,2.23)
 shed(-83.68,31.31,10.07,2.12,-.488);shed(-35.33,21.62,19.12,2.683,PI/2)
 // Narrow glazed watch room beside the western return of the street wall.
 box(-33.89,1.51,33.25,4.21,3.03,3.43,0xcec9be,granite)
 box(-33.89,1.737,33.25,4.256,1.149,3.564,0x7d9094,glass)
 box(-33.89,3.055,33.25,4.671,.188,3.883,chalk,cement)
 block(-33.89,33.25,4.373,3.67,3.17)
 for(let [x,X] of [[-95.51,-35.8],[38.27,79.37]]){
  guard(x,.1,34.1,X,.1,34.1,false,true,1.71,0x4c5350)
  box((x+X)/2,.293,34.1,X-x,.562,.317,0xaeada6,granite)
  for(let i=0,n=Math.round((X-x)/4.75);i<=n;i++){
   let u=x+(X-x)*i/n
   box(u,1.153,34.1,.461,2.196,.445,0xa4a4a1,granite)
   box(u,2.245,34.1,.572,.151,.534,0xd3cebf)
   sphere(u,2.493,34.1,.19,0xfcebc4,plain,.19,.19,8)
  }
 }
 space()
 const corner=(i,side)=>{
  const a=wingFlights[Math.max(0,i-1)],b=wingFlights[Math.min(2,i)]
  const [x,z]=i===3?a.at(a.d,0):b.at(0,0),r=side*1.751/(1+a.c*b.c+a.s*b.s)
  return [x+(a.s+b.s)*r,z+(a.c+b.c)*r]
 }
 for(let i=0;i<3;i++){
  const w=wingFlights[i],{x,z,a,d,b,t,start:u,run,n}=w,end=u+run*n
  space(x,z,a);steps(u,0,1,0,n,run,3.52,b,t,0xb7b8b2,.653);space()
  for(let j of [0,1]){
   const k=j?end:u,y=j?t:b,edges=[]
   for(let s of [-1,1]){
    const [x,z]=corner(i+j,s),[X,Z]=w.at(k,s*1.752)
    guard(x,y+.033,z,X,y+.033,Z,true,true,.946,0xb9c0bf)
    box((X+x)/2,y-.254,(Z+z)/2,Math.hypot(x-X,z-Z)+.036,.642,.307,0xc6c6bd,cement,a)
    edges.push(j?[X,Z]:[x,z],j?[x,z]:[X,Z])
   }
   poly([edges[0],edges[1],edges[3],edges[2]],y+.037,0xdedbd4,granite,3.7)
  }
  space(x,z,a)
  for(let v of [-1.751,1.751]){
   guard(u,b+.067,v,end,t+.067,v,true,true,.933,0xd1cfc8)
   put(unit,(u+end)/2,(b+t)/2-.104,v,Math.hypot(t-b,end-u)+.13,.642,.306,0xb7b7ac,cement,0,0,Math.atan2(t-b,end-u))
  }
  space()
 }
 orient()
}
function huimin(){
 // Street walls and planting terminate at the two public stair entrances.
 for(let i=0;i<15;i++){
  let u=-25.23+i*7.46
  if(Math.abs(u-33.8)<2.04)continue
  tree(u,39.62,.668+rand()*.221)
  if(i%3===0){
   cyl(u+1.43,4.21,40.24,.108,8.42,chalk,.068,8)
   for(let s of [-1,1])rod(u+1.43,7.658,40.24,u+1.43+1.23*s,8.08,40.24,.061,chalk)
   disk(u+1.43,40.24,.131,8.41)
  }
 }
 space()
 // The existing residential footprints behind the shops are kept in the context layer.
 for(let [x,w,brand,c] of [[276,18,'生活超市','#7b392b'],[295,19.7,'美 的 空 调','#385f82'],[314,18,'北 江 家 居','#497961'],[333,19.37,'优 牙 口 腔','#263746'],[357,25,'惠 民 北 路','#373b3f']]){
  box(x,2.83,43.25,w,5.82,5.9,0xc4bcab,cement)
  box(x,2.06,40.217,w-.34,3.822,.301,0x516468,glass)
  box(x,5.56,40.032,w,.259,.903,0xb6ae99)
  for(let j=0,n=Math.round(w/2.483);j<=n;j++)box(x+w*(j/n-.5),2.075,39.958,.121,4.18,.33,ivory)
  sign(x,4.515,39.877,w-.31,1.903,brand,c,'#faeac3','',PI)
  for(let u of [-4,3.8])tree(x+u,37.71,.867)
 }
 for(let [x,z,w,d,h,rev] of [[285.6,57.45,22.78,22.49,9,1],[332.62,58.45,24.71,24.29,11,-1],[373.78,58.25,25.42,22.75,10,-1]]){
  shopTower(x,z,w,d,h,rev)
 }
}
function shopTower(x,z,w,d,n,rev){
 // Huimin storefronts sit below a mix of inset balconies and a blank tiled stair core.
 const f=3.104,h=f*n,blue=0x88a8cf,apricot=0xbb7a67
 space(x,z,0)
 box(0,h/2,0,w-.5,h,d-.52,0xe8e1d4,plates)
 box(0,h+.021,0,w+.33,.311,d+.232,0x99948d,cement)
 box(-rev*.13*w,h+1.284,-.173*d,w*.26,2.42,d*.28,0xaf9e94,cement)
 box(-rev*.13*w,h+2.48,-.173*d,w*.282,.246,d*.293,0x898882)
 space()
 for(let s of [-1,1])for(let front of [true,false]){
  if(!front&&s>0)continue
  const width=front?w:d,rate=front?7:6,m=width/rate
  space(x+(front?0:s*w/2),z+(front?s*d/2:0),front?(s>0?0:PI):s*PI/2)
  const blank=s<0&&front,flip=rev===1?-1:1
  for(let j=0;j<n;j++){
   const y=j*f
   box(0,y+.235,0,width,.396,.773,j===n-2?apricot:0xd4d0c4,cement)
   for(let i=0;i<rate;i++){
    const a=(i+.5-rate/2)*m
    if(blank&&(rev>0?i<=1:i>=5))continue
    const balcony=(!front&&(i===0||i===2||i===3||i===5))||front&&(i===3||i===4)
    box(a,y+1.886,.013,m-.458,1.994,.072,choose([0x324b52,0x41535f,0x526469,0x5d7477]))
    for(let k of [-1,1])box(a+k*m*.135,y+1.886,.076,.041,2,.07,0xb7c2be)
    if(balcony){
     box(a,y+.356,.39,m-.133,.221,1.43,0xb5ada2)
     box(a,y+.76,1.041,m-.161,.697,.134,j%4===1?0xc98d72:0xe2dbce,plates)
     box(a,y+1.252,1.067,m-.083,.072,.091,0x888e8e)
     box(a+m/2-.111,y+1.81,.449,.208,2.747,1.38,0xece3d7)
    }else if((i+j)%2&&j>0){
     box(a-m*.23,y+.736,.303,.781,.59,.5,0xd5d6d1)
     box(a-m*.221,y+.736,.559,.46,.417,.037,0x868b86)
    }
   }
  }
  if(blank){
   const a=flip*(width/2-m)
   box(a,h*.5,.536,m*2.25,h,1.664,0xeee9df,plates)
   box(a,h-3.315,1.39,2.25*m,6.63,.134,apricot,plates)
   box(a-flip*m*.732,h/2,1.47,m*.921,h+.26,.27,blue,plates)
   for(let j=0;j<5;j++)box(a-flip*m*.732,h-1.617-j*1.135,1.626,.527,.509,.065,0xc8a267)
  }
  box(0,h,.31,width+.312,.297,1.225,0xc5b5a6,cement)
  space()
 }
}
export function eastCampus(finish){
 orient();arch();apron();spine();space();lift();finish?.('三间门楼、东广场与树池长阶')
 orient();landscape();parking();huimin();space();lift();finish?.('综合楼旁停车场、侧阶和惠民北路店面')
}
