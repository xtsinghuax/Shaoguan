import {T,PI,tau,put,box,slab,space,sign,rod,plane,strip,block,disk,lit,canvas,texture,plain,asphalt,granite,cement,plates,white,near,layer,lift,choose,rand,cyl,sphere,vec} from './base.js'
import {east,west,eastEdge,westEdge,bankLevel,project,axial,crown,yaw,length,deckY,sn,cs,smooth,clip,town} from './spatial.js'
import profile from './geo/haunch.json'
import {bench,tree,bin,pole} from './park.js'
import {vehicle} from './streets.js'
const bone=0xf3f0e9,cream=0xe9e5da,amber=0xe4bb4d,iron=0x515655,steel=0x959e9d,stone=0xb2aba1,pale=0xfdf0c9
function fencing(){
 const ctx=canvas(512,160)
 ctx.clearRect(0,0,512,160)
 const line=(x,y,w,h,color)=>{ctx.fillStyle=color;ctx.fillRect(x,y,w,h)}
 for(let i=0;i<27;i++){
  line(i*19,12,5.5,138,'#909593');line(i*19,12,3.1,138,'#fffcf1')
 }
 for(let y of [6,136]){line(0,y,512,10,'#908a7c');line(0,y,512,6,'#fffcf1')}
 ctx.strokeStyle='#a23d32';ctx.lineWidth=15;ctx.beginPath();ctx.moveTo(0,18);ctx.quadraticCurveTo(256,212,512,18);ctx.stroke()
 const mat=lit(texture(ctx),{side:T.DoubleSide,alphaTest:.42})
 mat.map.anisotropy=4
 return mat
}
const baluster=fencing()
function qujiangLamp(x,z,y,scale=1){
 lift(y)
 const s=scale
 cyl(x,4.03*s,z,.133*s,8.06*s,0xe8e0c7,.085*s,10)
 cyl(x,.56*s,z,.243*s,1.12*s,0x64645c,.204*s,8)
 for(let h of [1.1,6.74,7.62])cyl(x,h*s,z,.163*s,.17*s,0xb49352,.156*s,9)
 disk(x,z,.23,8.3*s)
 near(162)
 for(let i=0;i<5;i++){
  let a=i*tau/5,u=Math.cos(a)*s,v=Math.sin(a)*s
  rod(x,6.9*s,z,x+.72*u,6.65*s,z+.72*v,.045*s,0xab8740)
  rod(x+.72*u,6.65*s,z+.72*v,x+u,7.44*s,z+v,.043*s,0xb79b5f)
  cyl(x+u,7.44*s,z+v,.134*s,.18*s,0xb68b47)
  sphere(x+u,7.71*s,z+v,.196*s,pale,plain,.244*s,.196*s,8)
 }
 sphere(x,8.16*s,z,.25*s,pale,plain,.31*s,.25*s,10)
 near();lift()
}
function supports(){
 const shape=new T.Shape(profile.map(([x,y])=>new T.Vector2(x,y)))
 const g=new T.ExtrudeGeometry(shape,{depth:.98,bevelEnabled:false}).translate(0,0,-.49)
 const start=7.65,span=24.4
 layer(2)
 for(let i=0;i<=11;i++){
  const d=start+span*i,y=crown(d),[x,z]=project(d)
  space(x,z,yaw)
  box(0,y-2.74,0,29.52,.54,2.72,stone,cement)
  for(let j of [-1,0,1]){
   const u=j*9.62
   box(u,y-7.18,0,8.55,8.74,2.2,0xb7ac9e,cement)
   for(let s of [-1,1])cyl(u+s*4.21,y-7.21,0,1.31,8.75,0xbeb5a6,1.02,20,cement)
   box(u,y-3.43,0,9.61,.56,2.69,0xb1aaa1,cement)
   block(u,0,10.7,2.56,y-2.44)
  }
  space()
  if(i===11)continue
  for(let u of [-14.85,-8.9,0,8.9,14.85]){
   const [a,b]=project(d+span/2,u)
   put(g,a,crown(d+span/2)-.37,b,1,1,1,0xedeae5,cement,yaw-PI/2,0,Math.atan2(crown(d+span)-y,span),true)
  }
 }
 // Approach piers are shorter upstream of the high ground.
 for(let j=0;j<6;j++){
  const d=276.05+j*20.38,[x,z]=project(d),y=crown(d)
  space(x,z,yaw)
  box(0,y-1.05,0,30,1.28,2.02,0xc1bbae,cement)
  for(let k of [-10.9,0,10.9]){
   cyl(k,y-4.43,0,1.18,6.43,0xbcb7a8,1,14,cement)
   disk(k,0,1.23,y)
  }
  space()
 }
 layer()
}
function spiral(){
 // Architectural landmark on the lower bank. Isolated from the traversable deck by its parapet.
 const [x,z]=project(13.1,-20.25),top=crown(13.1)+.15,low=bankLevel(x,z)
 space(x,z,yaw);layer(2)
 disk(0,0,4.37,3.9)
 cyl(0,(top+3.54+low)/2,0,.82,top+3.54-low,0xece9e1,.82,32,cement)
 cyl(0,top+3.48,0,3.94,.25,ivory(),3.94,42)
 sphere(0,top+3.76,0,.092,amber)
 const n=33,TW=tau*.898
 for(let i=0;i<n;i++){
  let a=i*TW/n,k=(i+.5)*TW/n,y=top-(top-low)*i/n
  const u=Math.cos(a)*4.013,v=Math.sin(a)*4.013
  const U=Math.cos(a+TW/n)*4.013,V=Math.sin(a+TW/n)*4.013
  box(Math.cos(k)*2.43,y-.197,Math.sin(k)*2.43,3.25,.396,.74,0xe4e0da,cement,-k)
  box(Math.cos(k)*4,y+.071,Math.sin(k)*4,.15,.92,.739,0xf2efe7,plain,-k)
  for(let q of [.76,1.025])rod(u,y+q,v,U,y+q-(top-low)/n,V,.033,0xc6cac7)
  if(i%2===0)rod(u,y+.41,v,u,y+1.04,v,.036,steel)
 }
 box(3.85,top-.13,0,1.88,.26,3.31,bone)
 space();layer()
}
function ivory(){return 0xf5f2e9}
function bridge(){
 // Local X is transverse, local Z follows the bridge axis.
 const [x,z]=project(0)
 layer(1);space(x,z,yaw)
 const num=114,w=length/num
 for(let i=0;i<num;i++){
  const d=(i+.5)*w
  lift((x,z)=>crown(axial(x,z)[0]))
  box(0,-.269,d,31.98,.526,w+.006,0xbbb6a9,cement)
  slab(0,d,22.12,w+.002,.009,0xc0bcb5,asphalt,0,8)
  if(i%8===7)box(0,.021,d+w*.5,21.98,.011,.1,0x706c63,plain,0,false)
  for(let s of [-1,1]){
   box(13.51*s,.048,d,5,.166,w+.01,0xe3dbca,cement)
   slab(13.54*s,d,4.78,w+.003,.139,0xede7dd,granite,0,6)
   box(s*15.88,.24,d,.28,.29,w+.014,cream)
   box(s*15.8,.79,d-w/2,.224,1.38,.252,bone)
   box(s*15.8,1.44,d,.206,.119,w+.07,ivory())
   plane(s*15.8,.867,d,w,1.12,white,baluster,PI/2)
   block(s*15.9,d,.29,w+.05,1.5)
   // Lane separators, cycling lane and tactile curb strip.
   for(let u of [7.28,10.77])slab(s*u,d,.154,w+.001,.024,cream)
   slab(s*12.05,d,.372,w+.003,.146,0xcdb37b,cement,0,1.3)
   if(!(i%2))slab(s*3.62,d,.13,w*.95,.026,cream)
   slab(s*.195,d,.126,w+.001,.026,0xffcf4f)
   if(i%4===0){
    box(s*7.53,.258,d,.28,.48,1.45,0xbcc4b7)
    box(s*7.53,.604,d,.23,.22,1.21,0x658141)
    block(s*7.53,d,.3,1.49,.74)
   }
  }
 }
 for(let s of [-1,1])for(let i of [2.1,length-2.1]){
  let u=15.53*s
  box(u,.973,i,.672,1.94,2.86,0xb59b83,plates)
  box(u,1.968,i,.82,.122,3.05,0xf5eadd)
  sign(u-s*.352,.997,i,2.68,1.12,'曲 江 桥','#78513a','#ffdda0','QUJIANG BRIDGE',-s*PI/2)
  block(u,i,.72,2.93,2)
 }
 space();lift()
 for(let s of [-1,1]){
  for(let i=0;i<14;i++){
   let d=8+i*29.24
   qujiangLamp(...project(d,s*11.48),crown(d)+.149)
  }
  for(let i=0;i<15;i++){
   let d=12+i*25.67+rand()*5,u=s*(i%3===0?5.22:1.96)
   lift(crown(d));vehicle(...project(d,u),yaw+(s<0?PI:0),i===10?'bus':i%5===0?'taxi':'car',i,.019)
  }
 }
 layer();lift();supports();spiral()
}
// Broad ribbon tiles sample a common height field; no screen-space shortcuts or arbitrary gaps.
export function ribbon(x1,z1,x2,z2,w,y,col,mat,interval=3){
 const d=Math.hypot(x1-x2,z1-z2)
 if(d<.01)return
 const a=Math.atan2(z1-z2,x2-x1)
 let g=new T.PlaneGeometry(d+.02,w,Math.ceil(d/interval),Math.max(1,Math.ceil(w/interval)))
 put(g,(x1+x2)*.5,y,(z1+z2)*.5,1,1,1,col,mat,a,-PI/2,0,[d/7,w/7],false)
}
function groundBand(edge,side,baseY){
 const p=[],uv=[],idx=[],depth=side>0?[0,3,6,12,22,31,42,54,67,77,87,97,107,119,133,153,191,260,390,570]:[0,4,8,10,11,12,13,14,15,16,17,20,27,40,65,140,260,380,780]
 let xlist=[]
 for(let x=-700;x<700;x+=x>=-165&&x< -10?1:6)xlist.push(x)
 for(let [x] of (side>0?westEdge:eastEdge))if(x>=-700&&x<700&&Math.abs(x-Math.round(x))>.01)xlist.push(x)
 xlist=[...new Set(xlist)].sort((a,b)=>a-b)
 const n=depth.length
 for(let i=0;i<xlist.length;i++)for(let j=0;j<n;j++){
  const x=xlist[i],z=edge(x)+depth[j]*side
  p.push(x,bankLevel(x,z)+baseY,z);uv.push(x/8,-z/8)
  if(i*j){
   const k=i*n+j
   if(side>0)idx.push(k-n-1,k-n,k,k,k-1,k-n-1)
   else idx.push(k-n-1,k-1,k,k,k-n,k-n-1)
  }
 }
 let g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(p,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals()
 put(g,0,0,0,1,1,1,side<0?0xc5beb1:0xbac5af,cement,0,0,0,null,false)
}
function embankment(edge,sgn){
 layer(2)
 const incr=3.62
 for(let i=-430;i<430;i+=incr){
  const a=edge(i),b=edge(i+incr),angle=Math.atan2(a-b,incr),d=Math.hypot(incr,b-a)
  const x=i+incr/2,z=(a+b)/2+sgn*.42
  lift(bankLevel)
  box(x,-6.82,z,d+.22,13.59,.91,0x999388,cement,angle)
  box(x,-.16,z,d+.25,.39,1.12,0xccc4b2,plain,angle)
  const u=i,v=a+sgn*.78
  const U=u+incr,V=b+sgn*.78
  const mid=sgn>0?6.01:5.01
  if(Math.abs(x)<345){
   ribbon(i,a+sgn*mid,i+incr,b+sgn*mid,sgn>0?11:8.9,.003,0xe2ddd4,granite,.84)
   ribbon(i,a+sgn*(mid+3),i+incr,b+sgn*(mid+3),1.72,.015,sgn===1?0xb07758:0xb39279,cement,1)
  }
  if(i< -339||i>296)continue
  {
   box(u,.631,v,.298,1.35,.28,0xe3ddd1,cement,angle)
   box(u,1.315,v,.346,.102,.345,ivory(),plain,angle)
   box(x,1.147,(v+V)/2,d+.12,.123,.16,0xe4e3d7,plain,angle)
   plane(x,.593,(v+V)/2,d,1.06,0xc6c0b6,baluster,angle)
  }
  block(x,(v+V)/2,d+.15,.27,1.39,angle)
 }
 lift()
 for(let i=-348,j=0;i<302;i+=10.5,j++){
  let x=i+rand()*1.6,z=edge(x)+sgn*(sgn>0?10.6:9.37)
  if(Math.abs(axial(x,z)[1])<26)continue
  lift(bankLevel(x,z))
  if(sgn>0||x< -107||x>64)tree(x,z,.87+rand()*.54,Math.abs(x)>220)
  if(j%3===0){bench(x+2,z-sgn*3.9,sgn>0?PI:0);bin(x+.43,z-sgn*3.9)}
  if(j%3===1)qujiangLamp(x,z-sgn*6,bankLevel(x,z-sgn*6),.59)
 }
 lift();layer()
}
function upperBanks(){
 // Low-detail continuation outside the walking boundary. Stay on the measured river outline.
 lift()
 for(let side of [-1,1])for(let dir of [-1,1]){
  const edge=side<0?east:west
  for(let j=0;j<47;j++){
   let x=dir*(343+8*j),X=x+8.08*dir
   let z=edge(x),Z=edge(X),a=Math.atan2(z-Z,X-x),w=Math.hypot(X-x,Z-z)
   let u=(x+X)*.5,v=(z+Z)*.5,h=bankLevel(u,v+side*.8)
   if(j>=10){
    box(u,h-5.67,v+.63*side,w+.9,11.27,1.65,0x8e968b,cement,a,false)
    box(u,h-.047,v+side*3.2,w+1.46,.33,6.8,0xa6ac94,plain,a,false)
   }
   let p=v+(4.7+2.6*rand())*side,b=bankLevel(u,p),r=2.55+1.81*rand()
   box(u,b+2.3,p,.57,4.93,.57,0x5a5043,plain,0,false)
   sphere(u,b+4.51,p,r,choose([0x547145,0x72894d,0x698554]),plain,r*1.1,r,6)
  }
 }
}
export function shores(){
 groundBand(east,-1,-.044);groundBand(west,1,-.093)
 embankment(east,-1);embankment(west,1);upperBanks()
}
export function roadsAcross(){
 layer(2);lift(bankLevel)
 for(let id of [637761593,637761595,637761597,1475614995,1430869690,1475412285,1476329429,637761576,1476329430,1474021588,1473744261,1474075885,1474075886]){
  const o=town[id],p=o.p
  const w=o.t.highway==='primary'?10.94:o.t.highway==='tertiary'?10.2:5.56
  for(let j=1;j<p.length;j++){
   let [x,z]=p[j-1],[X,Z]=p[j],dist=Math.hypot(X-x,Z-z),dx=(X-x)/dist,dz=(Z-z)/dist
   if(dist<.02)continue
   ribbon(x-dx*2,z-dz*2,X+dx*2,Z+dz*2,w+4.35,-.048,0xcccbbf,granite)
   ribbon(x-dx*1.4,z-dz*1.4,X+dx*1.4,Z+dz*1.4,w,-.008,0xcacacc,asphalt)
   for(let k=3;k<dist-1;k+=6.32)ribbon(x+dx*k,z+dz*k,x+dx*(k+2.86),z+dz*(k+2.86),.13,.008,0xf0f0df,plain)
   if(dist>17)for(let side of [-1,1]){
    let a=side*dz*(w/2-.38),b=-side*dx*(w/2-.38)
    ribbon(x+a,z+b,X+a,Z+b,.115,.009,0xf2eee2,plain)
   }
  }
 }
 for(let id of [1473741732,1475615005,1473741739,1475614997,1430869678,1430869679,1475615003,1475615004]){
  let p=town[id].p
  for(let i=1;i<p.length;i++)ribbon(...p[i-1],...p[i],3.18,.014,0xe6dfcf,granite)
 }
 for(let [x,z,a] of [[-70,435,1.57],[-49,438,1.46],[-19,437,-1.68],[27,447,-1.66],[60,446,1.45],[-195,530,1.61],[-148,611,-.214],[-135,595,2.92],[97,475,.69],[-97,497,2.92],[-166,482,.18]]){
  vehicle(x,z,a,rand()<.3?'taxi':'car',Math.floor(rand()*9),.019)
 }
 for(let i=0;i<12;i++){
  let x=-192+i*27,z=west(x)+15.5
  if(Math.abs(axial(x,z)[1])<22)continue
  pole(x,z,i%2?1:-1)
 }
 layer();lift()
}
export {bridge}
