import {T,lift,space as local,granite,screenScale,box,block,disk,put,plane,slab,poly,rod,cyl,plain,cement,white,canvas,texture,lit,PI} from './base.js'
import {exerciseZone} from './exerciseZone.js'
import {lowerCourt,upperCourt,courts as C,lowStand as B,field as F,fieldLevel,hillStart,standStep as S} from './campusLevels.js'
import {steps,guard} from './campusDetails.js'
import {land as pitchLand,pave} from './terrain.js'
import {courtDetail} from './dining.js'
import map from './schoolgeo/layout.json'

const ways=map.ways
const half=PI/2
// Rotate each feature onto the longest edge of its OpenStreetMap footprint.
function space(id){
 const p=ways[id].p, dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
 let a=p[0],b=p[1],c=p[2]
 if(dist(a,b)<dist(b,c)){a=b;b=c;c=p[3]}
 let L=dist(a,b),D=dist(b,c),ox=(a[0]+c[0])/2,oz=(a[1]+c[1])/2
 let yaw=Math.atan2(a[1]-b[1],b[0]-a[0])
 if(yaw<-half)yaw+=PI
 if(yaw>half)yaw-=PI
 if(ox<146&&ways[id].t.sport==='volleyball'){
  const i=[1287310656,1431409326,1431409327].indexOf(Number(id))
  if(i>=0){
   ;[ox,oz]=C.at(24.63,11.74+11.73*i)
   yaw=C.a;L=28.45;D=11.41
  }
 }
 const co=Math.cos(yaw),si=Math.sin(yaw)
 function at(x,z){return [ox+co*x+si*z,oz-si*x+co*z]}
 function B(x,y,z,w,h,d,t,m=plain,shadow=true){
  let [u,v]=at(x,z);box(u,y,v,w,h,d,t,m,yaw,shadow)
 }
 function P(x,y,z,w,h,t,m=plain,flip=false,uv){
  let [u,v]=at(x,z);plane(u,y,v,w,h,t,m,yaw+(flip?PI:0),uv)
 }
 function bar(x,y,z,X,Y,Z,r,t,k=6){
  const [u,v]=at(x,z),[q,w]=at(X,Z);rod(u,y,v,q,Y,w,r,t,r,k)
 }
 function stop(x,z,w,d,h){block(...at(x,z),w,d,h,yaw)}
 return {ox,oz,L,D,yaw,at,B,P,bar,stop}
}

// Court markings share one texture. The 400 m oval has 84.39 m straights
// and 36.50 m inner radii. The eight running lanes are 1.22 m wide.
function courts(){
 const W=4096,H=3072,s=screenScale(),c=canvas(W*s,H*s),uv={}
 c.scale(s,s)
 const line=(x,z,a,b)=>{c.beginPath();c.moveTo(x,z);c.lineTo(a,b);c.stroke()}
 const circle=(x,z,r,s=0,e=2*PI)=>{c.beginPath();c.arc(x,z,r,s,e);c.stroke()}
 function begin(name,x,y,w,h,m,n){
   c.save(); c.beginPath();c.rect(x,y,w,h);c.clip()
   c.translate(x+w/2,y+h/2);c.scale(w/m,h/n)
   c.strokeStyle='#fcf9ed';c.lineWidth=s===.5?.115:.09;c.lineJoin='round'
   uv[name]=[w/W,h/H,x/W,1-(y+h)/H]
 }
 const path=(r)=>{
   c.beginPath();c.arc(42.195,0,r,-half,half);c.arc(-42.195,0,r,half,3*half);c.closePath()
 }
 begin('soccer',0,0,4096,2200,180,96)
 path(47.35);c.fillStyle='#c6c4af';c.fill()
 path(47.08);c.fillStyle='#9d6d5c';c.fill()
 path(46.8);c.fillStyle='#b55541';c.fill()
 for(let i=0;i<=8;i++){path(36.5+i*1.22);c.stroke()}
 for(const q of [-1,1]){
   c.save();c.scale(q,q);line(42.195,-36.5,42.195,-46.26)
   for(let i=0;i<8;i++){
     c.save();c.translate(41.24,-37.11-i*1.22);c.rotate(half)
     c.fillStyle='#f5f1e7';c.font='bold 1px Arial';c.textAlign='center';c.textBaseline='middle'
     c.fillText(''+(i+1),0,0)
     c.restore()
     const R=36.5+i*1.22,t=i*1.22*PI*2/R-half
     line(42.195+R*Math.cos(t),R*Math.sin(t),42.195+(R+1.22)*Math.cos(t),(R+1.22)*Math.sin(t))
   }
   c.restore()
 }
 path(36.39);c.fillStyle='#809053';c.fill()
 c.save();c.clip()
 for(let i=-9;i<=9;i++){
   c.fillStyle=i%2?'#73934a':'#79994f'
   c.fillRect((i-.5)*7,-37,7.02,74)
 }
 c.restore();c.lineWidth=.135
 c.strokeRect(-52.5,-34,105,68);line(0,-34,0,34);circle(0,0,9.15);circle(0,0,.14)
 for(let j=0;j<2;j++){
   c.rotate(PI);c.strokeRect(36,-20.16,16.5,40.32);c.strokeRect(47,-9.16,5.5,18.32)
   circle(41.5,0,.14);circle(41.5,0,9.15,PI-.925,PI+.925)
   circle(52.5,-34,1,half,PI);circle(52.5,34,1,PI,3*half)
 }
 c.restore()
 begin('basketball',0,2240,1440,800,30,16)
 c.fillStyle='#235992';c.fillRect(-15,-8,30,16)
 c.fillStyle='#4e9ab7';c.fillRect(-14,-7.5,28,15)
 c.lineWidth=.061;c.strokeRect(-14,-7.5,28,15);line(0,-7.5,0,7.5)
 circle(0,0,1.8);c.fillStyle='#edbc5b';c.fill()
 for(let j=0;j<2;j++){
   c.rotate(PI)
   c.fillStyle='#3273a6';c.fillRect(8.2,-2.45,5.8,4.9);c.strokeRect(8.2,-2.45,5.8,4.9)
   circle(8.2,0,1.8);circle(12.425,0,1.25,half,3*half)
   circle(12.425,0,6.75,half+.22,3*half-.22)
   for(const z of [-6.585,6.585])line(10.94,z,14,z)
 }
 c.restore()
 begin('volleyball',1460,2240,1440,800,28,12.4)
 c.fillStyle='#3475ae';c.fillRect(-14,-6.2,28,12.4)
 c.fillStyle='#579cb6';c.fillRect(-9,-4.5,18,9);c.strokeRect(-9,-4.5,18,9)
 for(let x of [-3,0,3])line(x,-4.5,x,4.5)
 c.restore()
 begin('badminton',2920,2240,1152,800,17.5,10.5)
 c.fillStyle='#397765';c.fillRect(-9,-6,18,12)
 c.strokeRect(-6.7,-3.05,13.4,6.1)
 c.strokeRect(-6.7,-2.59,13.4,5.18)
 for(let q of [-1,1]){
   line(q*1.98,-3.05,q*1.98,3.05);line(q*5.94,-3.05,q*5.94,3.05)
   line(q*1.98,0,q*6.7,0)
 }
 c.restore()
 // A subtle granular surface gives the synthetic track and grass texture at eye level.
 const im=c.getImageData(0,0,c.canvas.width,c.canvas.height),data=im.data
 let seed=9775
 for(let k=0;k<data.length;k+=4){
   seed=(Math.imul(seed,1664525)+1013904223)>>>0
   const q=(seed>>>27)-16
   data[k]+=q;data[k+1]+=q;data[k+2]+=q
 }
 c.putImageData(im,0,0)
 const mat=lit(texture(c,false),{alphaTest:.45}),net=canvas(32)
 net.fillStyle='#e4ebe6';net.fillRect(0,0,2,32);net.fillRect(0,0,32,2)
 const mesh=lit(texture(net),{alphaTest:.23,side:T.DoubleSide})
 function pad(s,type=s.type,x=0,z=0,w=s.L,d=s.D){
   const [u,v]=s.at(x,z)
   plane(u,.046,v,w,d,white,mat,s.yaw,uv[type],-half)
 }
 return {pad,mesh}
}

function football(s,pad,net){
 const {B,P,at,bar,yaw}=s
 pad(s,'soccer',0,0,180,96)
 for(let q of [-1,1]){
   const x=q*52.5,X=q*54.28
   for(let z of [-3.66,3.66]){
     bar(x,.05,z,x,2.48,z,.061,0xf4f5eb)
     bar(x,2.47,z,X,2.45,z,.036,0xcbcfc9)
     bar(X,.05,z,X,2.46,z,.031,0xcbcfc9)
     P((x+X)/2,1.26,z,1.78,2.4,white,net,false,[15,20])
     disk(...at(x,z),.09,2.45)
   }
   bar(x,2.48,-3.66,x,2.48,3.66,.063,white)
   bar(X,2.45,-3.66,X,2.45,3.66,.032,0xe1e9e6)
   let [a,b]=at(X,0)
   plane(a,1.26,b,7.32,2.4,white,net,yaw+half,[61,20])
   ;[a,b]=at((x+X)/2,0)
   plane(a,2.45,b,1.78,7.32,white,net,yaw,[15,61],-half)
   s.stop(X,0,.07,7.33,2.45)
   for(let z of [-34,34]){
     bar(x,.06,z,x,1.55,z,.021,white)
     B(x+.197,1.39,z,.386,.29,.016,0xe55b39)
   }
 }
 // Floodlight clusters beyond the touchlines.
 for(let x of [-61,61])for(let z of [-46.94,48.0]){
   const [u,v]=at(x,z)
   cyl(u,7.3,v,.175,14.6,0x849299,.081,8);disk(u,v,.24,15)
   B(x,14.44,z,2.15,.72,.139,0x52646b)
   for(let i=-2;i<=2;i++)for(let j of [-1,1])
     B(x+i*.421,14.44+j*.17,z-Math.sign(z)*.114,.363,.275,.12,0xe9e7df)
 }
}

function bleachers(s){
 const {B,bar,stop}=s
 const main=s.L>100,q=main?-1:1,rows=main?17:8,bays=main?5:4
 const step=main?.95:.91,H=rows*.338,period=s.L/bays
 stop(0,0,s.L,s.D,H)
 B(0,.17,0,s.L,.36,s.D,0xa8aba5,cement)
 for(let j=0;j<rows;j++){
   const z=q*(-s.D/2+.68+(j+.5)*step),h=.365+.338*j
   B(0,h/2,z,s.L,h,step+.002,0xd1d0c9,cement,false)
   for(let k=0;k<bays;k++){
     const x=(k+.5)*period-s.L/2
     const color=main&&k===2?0x507ea4:k%2?0x355f9e:0xe3b243
     B(x,h+.07,z,period-1.38,.135,.57,color,plain,false)
     B(x,h+.205,z+q*.263,period-1.38,.258,.08,color,cement,false)
     B(x,h+.337,z+q*.263,period-1.42,.034,.092,k%2||main&&k===2?0x779cca:0xe1c254,plain,false)
   }
 }
 const back=q*(s.D/2-.23)
 B(0,H/2,back,s.L,H+.52,.41,0xd2c8bb,cement)
 B(0,H+1.2,back,s.L,.067,.063,0x939ea3)
 for(let i=0;i<=bays*8;i++)B(-s.L/2+s.L*i/(bays*8),H+.64,back,.052,1.04,.051,0x909b9f)
 if(!main)return
 // The covered bay has a pale, folded roof with six spans.
 const steel=0xabbcc0,axis=new T.PlaneGeometry(5.9,19.18,2,1)
 const p=axis.attributes.position
 for(let i=0;i<p.count;i++)p.setZ(i,-p.getY(i)*.0553+(Math.abs(p.getX(i))<.1?.76:0))
 axis.computeVertexNormals()
 const underside=axis.clone()
 underside.index.array.reverse();underside.computeVertexNormals()
 for(let i=-3;i<=3;i++){
   const x=i*5.9
   B(x,5.24,-8,.285,10.54,.32,steel)
   bar(x,9.4,-8,x,10.41,10,.13,steel)
   bar(x,7.06,-8,x,9.828,-.3,.109,steel)
   if(i===3)break
   const [u,v]=s.at(x+2.95,.68)
   put(axis,u,9.99,v,1,1,1,0xe6e9e8,plain,s.yaw,-half)
   put(underside,u,9.97,v,1,1,1,0xe1e7e8,plain,s.yaw,-half)
   for(let q of [-1,1]){
     bar(x+2.95,11.28,10.27,x+2.95+q*2.95,10.52,10.27,.064,0xf9fafb)
   }
 }
}
function playCourt(s,kind,pad,net,tx=0,tz=0,w=s.L,d=s.D){
 const {at,B,bar,yaw}=s
 if(kind==='basketball'&&s.ox>330&&s.ox<364&&s.oz>-128&&s.oz<-66)greenPad(s)
 else pad(s,kind,tx,tz,w,d)
 if(kind==='basketball'){
   const green=0x21599b
   for(let q of [-1,1]){
     const x=q*w*.425,X=q*(w*.5+.125)
     B(X,.175,0,.68,.25,1.26,green)
     B(X,1.416,0,.185,2.779,.19,green)
     bar(X,2.77,0,x,3.25,0,.084,green)
     bar(X,2.22,0,x,3.12,0,.054,green)
     B(x,3.51,0,.065,1.07,1.78,0xd3e4e6)
     for(const z of [-.29,.29])B(x-q*.04,3.276,z,.025,.45,.05,0xe57a42)
     for(const y of [3.06,3.49])B(x-q*.04,y,0,.025,.04,.59,0xe57a42)
     let [u,v]=at(x-q*.268,0)
     put(hoop,u,3.07,v,1,1,1,0xd94022,plain,0,half)
     put(basket,u,2.892,v,1,1,1,white,net,0,0,0,[11,5])
     s.stop(X,0,.52,.63,2.8)
   }
 }else{
   const tennis=kind==='badminton',Z=tennis?3.1:5.01,Y=tennis?1.55:2.36
   for(const z of [tz-Z,tz+Z]){
     bar(tx,.041,z,tx,Y+.07,z,.046,0x497983)
     disk(...at(tx,z),.076,Y)
   }
   B(tx,Y,tz,.035,.065,Z*2,white)
   const [u,v]=at(tx,tz)
   plane(u,Y-.45,v,Z*2,.89,0x46525c,net,yaw+half,[Math.round(Z*20),9])
   s.stop(tx,tz,.035,2*Z,Y)
 }
}
const hoop=new T.TorusGeometry(.23,.019,4,12)
const basket=new T.CylinderGeometry(.221,.132,.334,8,1,true)

function gym(s){
 const {B,stop,L,D,at,yaw}=s
 const w=L/2,d=D/2,stone=0xe6e5d8,blue=0x446285
 stop(0,0,L,D,15.2)
 B(0,6.82,0,L,13.65,D,stone,cement)
 B(0,.62,0,L+.14,1.24,D+.14,0x8a9297,cement)
 B(0,4.349,0,L+.81,.391,D+.81,0xe2e5df)
 B(0,13.4,0,L+1,.83,D+1,0xd5e0dc)
 B(0,13.94,0,L+2,.44,D+2,blue)
 for(let q of [-1,1]){
   for(let j=0;j<9;j++){
     const x=(j-4)*(L-3)/9
     B(x,8.34,q*(d+.046),5.35,6.67,.092,0x53778a)
     for(let k of [-1,0,1])B(x+k*1.328,8.34,q*(d+.136),.086,6.71,.095,0xb3c0c4)
     for(let k of [-1,0,1])B(x,8.34+k*1.66,q*(d+.15),5.4,.086,.095,0xc6cdce)
     B(x,2.56,q*(d+.122),4.82,1.46,.127,0x536a74)
   }
   for(let j=-3;j<=3;j++){
     const z=j*5.26
     B(q*(w+.095),8.41,z,.21,6.71,4.58,0x4f697b)
     for(let k of [-1,0,1])B(q*(w+.26),8.41,z+k*1.102,.17,6.71,.092,0xb2c0c3)
     B(q*(w+.26),8.41,z,.191,.093,4.64,stone)
     B(q*(w+.066),1.9,z,.14,3.74,4.64,0x384e57)
     B(q*(w+.196),1.89,z,.19,3.8,.102,0xb9c5ca)
   }
   if(q===1)B(q*(w+.41),4.2,0,3.82,.295,22.29,0x93a9af)
   if(q===1)for(let i of [-1,1]){
     B(q*(w+1.62),2.087,i*9.94,.45,4.165,.45,0xe3e5e4)
     stop(q*(w+1.62),i*9.94,.41,.41,4.23)
   }
   B(q*12.89,14.28,0,13.9,.32,15.35,0x91b8cc)
   for(let i=0;i<7;i++)B(q*12.89,14.46,-7.56+i*2.52,13.99,.105,.109,blue)
 }
 for(let i=-14;i<=14;i++)B(i*2,14.17,0,.053,.052,D+1.94,0x567196,plain,false)
}

export function sport(){
 const {pad,mesh}=courts()
 lift(fieldLevel)
 poly(ways[1471531294].p,.026,0xafaca2,cement,7)
 football(space(1287310643),pad,mesh)
 bleachers(space(1471531290))
 lowerSeats()
 lift(hillStart)
 gym(space(962945622))
 // The three courts east of the pitch occupy a smaller oval.
 const small=space(1471701719),edge=[]
 for(let q of [1,-1])for(let j=0;j<=24;j++){
   const a=PI*j/24
   edge.push(small.at(q*20.19*Math.cos(a),q*(18.21+20.19*Math.sin(a))))
 }
 smallTrack(small,edge)
 for(const [id,w,d] of [[1431409319,33,48.6],[1431409326,29.8,37.9]]){
   const s=space(id)
   lift(id===1431409319?lowerCourt:upperCourt)
   if(id===1431409319)slab(...C.at(23.81,68.11),33.13,48.92,.027,0x3f81a3,cement,C.a,6)
   else slab(...C.at(24.53,23.38),30.25,35.39,.027,0x3f81a3,cement,C.a,6)
 }
 for(const [id,w] of Object.entries(ways)){
   const k=w.t.sport
   if(!k||k==='soccer')continue
   const s=space(id)
   lift(s.ox<145?(k==='basketball'?lowerCourt:upperCourt):10.6)
   if(k==='badminton'){
     for(let x of [-1,1])for(let z of [-1,1])playCourt(s,k,pad,mesh,x*s.L/4,z*s.D/4,s.L/2,s.D/2)
   }else playCourt(s,k,pad,mesh)
 }
 courtDetail();exerciseZone()
}

let greenSurface
function greenPad(s){
 if(!greenSurface){
  const c=canvas(576,320)
  c.fillStyle='#64967d';c.fillRect(0,0,576,320)
  c.translate(288,160);c.scale(19.2,20);c.lineWidth=.091;c.strokeStyle='#fffae8'
  c.strokeRect(-14,-7.5,28,15)
  const arc=(x,r,t=0,p=2*PI)=>{c.beginPath();c.arc(x,0,r,t,p);c.stroke()}
  arc(0,1.8);c.fillStyle='#c98479';c.fill()
  c.beginPath();c.moveTo(0,-7.5);c.lineTo(0,7.5);c.stroke()
  for(let i=0;i<2;i++){
   c.rotate(PI);c.fillRect(8.2,-2.45,5.8,4.9);c.strokeRect(8.2,-2.45,5.8,4.9)
   arc(8.2,1.8);arc(12.425,6.75,half+.22,3*half-.22)
  }
  greenSurface=lit(texture(c,false))
 }
 plane(s.ox,.052,s.oz,s.L,s.D,white,greenSurface,s.yaw,undefined,-half)
}
function smallTrack(s,edge){
 const c=canvas(728,1382)
 c.fillStyle='#b7554d';c.fillRect(0,0,728,1382)
 c.translate(364,691);c.scale(18,18)
 c.strokeStyle='#ebc6b3';c.lineWidth=.073
 for(let i=0;i<=5;i++){
  const r=20.03-i*.907
  c.beginPath();c.arc(0,18.21,r,0,PI);c.arc(0,-18.21,r,PI,2*PI);c.closePath();c.stroke()
 }
 c.fillStyle='#ce766e';c.fill()
 c.beginPath();c.moveTo(-20,18.21);c.lineTo(-15.42,18.21);c.stroke()
 for(let x of [-14.43,14.43])for(let z of [-23.94,-8.78,8.78,23.94]){
  const [u,v]=s.at(x,z)
  cyl(u,5.36,v,.128,10.68,0xe4e8df,.078,8)
  disk(u,v,.144,10.6)
  s.B(x,10.561,z,.194,.114,1.213,0xd9dcd4)
  for(let k of [-1,1])s.B(x-Math.sign(x)*.14,10.659,z+k*.379,.392,.393,.497,0xfcf8eb)
 }
 // Transparent rounded corners keep the grass visible at all distances.
 c.globalCompositeOperation='destination-in'
 c.beginPath();c.arc(0,18.21,20.17,0,PI);c.arc(0,-18.21,20.17,PI,2*PI);c.closePath();c.fill()
 poly(edge,.035,0xb7554d,cement,5)
 plane(s.ox,.042,s.oz,40.444,76.78,white,lit(texture(c,false),{alphaTest:.47}),s.yaw,undefined,-half)
 // Blue strip visible through the trees along the other side of the approach.
 const b=canvas(230,674)
 b.fillStyle='#3480a6';b.fillRect(0,0,230,674)
 for(let j=0;j<3;j++){
  b.fillStyle='#528fad';b.fillRect(19,19+j*224,192,188)
  b.strokeStyle='#f5f5eb';b.lineWidth=1.82;b.strokeRect(19,19+j*224,192,188)
  b.beginPath();b.moveTo(19,113+j*224);b.lineTo(211,113+j*224);b.stroke()
 }
 // This apron is on the lower shoulder of the hill and follows the local grass grade.
 lift(pitchLand)
 put(new T.PlaneGeometry(12.61,40.48,14,45),295.18,.031,-122.01,1,1,1,white,lit(texture(b,false)),-.013,-PI/2,0,null,false)
 lift(10.6)
}

// Near grandstand seen from the small oval. The promenade is flush with the last tier.
// Three independently traversable aisles each have two foot treads per seating row.
function lowerSeats(){
 const half=2*S.period,run=S.run*2,n=S.rows,end=S.start+n*run,delta=(hillStart-fieldLevel)/n
 local(B.x,B.z,B.a)
 lift()
 for(let j=-1;j<=1;j++){
  let u=j*S.period
  steps(u,S.start,0,1,2*n,S.run,S.gap*2,fieldLevel,hillStart,0xbaa994,.627)
  for(let s of [-1,1])guard(u+s*S.gap,fieldLevel+.09,S.start,u+s*S.gap,hillStart+.096,end,false,true,.862,0x7d878c)
 }
 for(let j=0;j<4;j++){
  let a=-half+j*S.period+(j===0?0:S.gap),b=-half+(j+1)*S.period-(j===3?0:S.gap)
  let u=(a+b)/2,w=b-a
  block(u,(S.start+end)/2,w,end-S.start,hillStart+.19)
  for(let i=0;i<n;i++){
   const v=S.start+(i+.5)*run,y=fieldLevel+(i+1)*delta,h=y-fieldLevel+.36
   box(u,y-h/2+.027,v,w+.008,h,run+.002,0xcbc7bc,cement)
   box(u,y+.031,v-run/2+.051,w,.031,.111,0xe4dfd3)
   if(i===n-1)continue
   const c=j%2?0x4975a9:0xe7ae45
   box(u,y+.08,v+.04,w-.361,.109,.52,c)
   box(u,y+.177,v+.283,w-.361,.218,.06,c)
   for(let k=1;k<10;k++)box(a+k*w/10,y+.14,v,.051,.019,.46,0xb6b0a9)
  }
  guard(a,hillStart+.036,end,b,hillStart+.036,end,false,true,.952,0x708083)
 }
 box(0,hillStart-.216,end+.679,2*half,.505,1.36,0xcecbc0,granite)
 box(0,fieldLevel-.255,S.start-.71,2*half,.575,1.42,0xd1cdc3,granite)
 lift(pitchLand)
 pave(0,end+3.87,100.31,5.17,.031,0xc6c4bc,granite,0,5,.82)
 pave(0,end+5.96,99,.112,.043,0xf1db99,plain,0,5,.6)
 for(let s of [-1,1])pave((half+3.133)*s,-.25,6.414,13.84,.026,0xc1b6a8,cement,0,5,.349)
 local(F.x,F.z,F.a)
 // A continuous low apron follows the big oval under the shade of the far stand.
 pave(0,50.76,177.4,6.54,.029,0xbbbab2,cement,0,5,.785)
 local()
}
