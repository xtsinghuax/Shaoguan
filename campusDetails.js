import {T,PI,tau,plain,put,box,plane,rod,cyl,block,disk,near,cement,granite,slab,rand,choose,canvas,texture,lit,white} from './base.js'
const ash=0xb8b8b2,silver=0xa7b6b8,lead=0x575f63
// Calls inside a local space, like box(). The driver supplies the lower edge and the direction of ascent.
export function steps(x,z,dx,dz,n,run,w,b,t,color=0xc2bdb3,depth=.37){
 const a=Math.atan2(-dx,-dz)
 for(let j=0;j<n;j++){
  const u=x+dx*run*(j+.5),v=z+dz*run*(j+.5),y=b+(t-b)*(j+1)/n
  box(u,y-depth*.5+.029,v,w,depth,run+.004,color,cement,a)
  slab(u,v,w,run,y+.032,0xf2eee0,granite,a,4.2)
  box(u-dx*(run/2-.028),y+.034,v-dz*(run/2-.028),w,.021,.055,0xfff7dd,plain,a,false)
 }
}
export function guard(x,y,z,X,Y,Z,stone=false,stop=true,h=1.015,color=silver){
 const dx=X-x,dz=Z-z,dY=Y-y,l=Math.hypot(dx,dz),a=Math.atan2(-dz,dx)
 const n=Math.max(1,Math.ceil(l/(stone?2.48:2.24)))
 if(stop)block((x+X)/2,(z+Z)/2,l+.03,stone?.237:.096,Math.max(y,Y)+h,a)
 for(let i=0;i<=n;i++){
  const f=i/n,u=x+f*dx,v=z+f*dz,b=y+f*dY,r=stone?.19:.065
  box(u,b+h*.49,v,r,h+.18,r,stone?0xd2d2ce:color,plain,a)
  if(stone){
   box(u,b+.1,v,.259,.26,.259,ash,cement,a)
   box(u,b+h+.08,v,.232,.117,.232,0xe1ded7,plain,a)
   box(u,b+h+.165,v,.166,.077,.166,0xcdcac4,plain,a)
  }
 }
 for(let q of [.12,.81,1])rod(x,y+h*q,z,X,Y+h*q,Z,q===1?.042:.027,color,undefined,6)
 near(167)
 const count=n*Math.max(2,Math.round(l/n/.163))
 for(let j=1;j<count;j++){
  const f=j/count
  if(j%(count/n)===0)continue
  box(x+f*dx,y+f*dY+h*.47,z+f*dz,.022,h*.71,.026,color,plain,a,false)
 }
 near()
}
export function solar(x,y,z,a=0){
 const sn=Math.sin(a),cs=Math.cos(a),t=0x5a6569
 box(x,y+.18,z,.256,.38,.256,0xbcbeb8,cement,a)
 box(x,y+2.03,z,.132,4.07,.134,t,plain,a)
 rod(x,y+3.33,z,x+.947*sn,y+4.11,z+.947*cs,.071,t)
 put(new T.BoxGeometry(),x+.53*sn,y+3.84,z+.53*cs,.6,.112,1.47,t,plain,a,-.57)
 put(new T.BoxGeometry(),x+.53*sn,y+3.923,z+.53*cs,.529,.063,1.34,0x395267,plain,a,-.57)
 box(x+.431*sn,y+3.34,z+.431*cs,.372,.131,.822,0xe5e4d6,plain,a)
 disk(x,z,.145,y+4.36)
}
// One alpha-tested canopy and one low-poly mass per clump. No photographic cutouts.
let sprig
function leaves(){
 if(sprig)return sprig
 const c=canvas(192)
 for(let i=0;i<680;i++){
  let a=tau*rand(),r=Math.sqrt(rand())*85,x=96+Math.cos(a)*r,y=96+Math.sin(a)*r
  let v=Math.round(130+rand()*101+(192-y)*.12)
  c.fillStyle='rgb('+v+','+v+','+v+')'
  c.beginPath();c.ellipse(x,y,3+rand()*9,3+rand()*3,rand()*PI,0,tau);c.fill()
 }
 sprig=lit(texture(c,false),{side:T.DoubleSide,alphaTest:.55})
 return sprig
}
const blob=new T.DodecahedronGeometry(1,0)
export function shrub(x,y,z,r,c,h=.72*r,blossom=false){
 const a=rand()*PI
 put(blob,x,y,z,r*.9,h*.89,r*.81,c,plain,a,0,0,null,false)
 near(127)
 for(let i=0;i<3;i++)plane(x,y+.065,z,r*2.53,h*2.46,c,leaves(),a+i*1.047,undefined,i===2?-1.1:-.27,false)
 if(blossom)for(let j=0;j<6;j++){
  let theta=rand()*tau,scale=.16*r
  put(blob,x+Math.cos(theta)*r*.65,y+h*(.42+rand()*.64),z+Math.sin(theta)*r*.63,scale,.112*r,scale,choose([0xf39ab0,0xb74760,0xf0d1bb]),plain,a,0,0,null,false)
 }
 near()
}
export function ribbonBed(x,y,z,X,Y,Z,r,tone=0x739037,flowers=false){
 const n=Math.max(2,Math.ceil(Math.hypot(x-X,z-Z)/r))
 for(let j=0;j<n;j++){
  const f=(j+.5)/n
  shrub(x+(X-x)*f,y+(Y-y)*f,z+(Z-z)*f,r*(.83+rand()*.28),Array.isArray(tone)?choose(tone):tone,r*.72,flowers&&j%2===0)
 }
}
export function blossomTree(x,y,z,s=1,light=false){
 let c=light?[0xe6d9c5,0xf3dfdb,0xdabac5]:[0xc96a81,0xdb879c,0xe9aba3]
 rod(x,y,z,x,y+2.41*s,z,.133*s,0x584538,.083*s)
 disk(x,z,.23*s,y+3.5*s)
 for(let j=0;j<8;j++){
  const a=j*2.39,r=s*(j<5?1.41:.69),u=x+Math.cos(a)*r,v=z+Math.sin(a)*r,k=y+s*(j<5?2.84:3.91)+rand()*.53*s
  rod(x,y+(j<5?1.37:2.19)*s,z,u,k,v,.078*s,0x755142,.037*s)
  shrub(u,k-.19*s,v,s*.769,choose([0x607a36,0x687a39,0x8d934c]),s*.474)
  petalSpray(u,k+.082*s,v,s*(1.02+rand()*.45),s*(.78+rand()*.46),choose(c))
  if(j%2===0)petalSpray(u+.42*s,k+.497*s,v-.29*s,.966*s,.795*s,choose(c))
 }
}

// A loose spray of twiglets and small petal clusters. The same cutout is reused for
// the pink trees above the gate and the whitewashed tree by the garden crossing.
let spray
export function petalSpray(x,y,z,r,h,c){
 if(!spray){
  const g=canvas(256)
  for(let i=0;i<38;i++){
   const a=rand()*tau,d=rand()**.59*101,u=128+Math.cos(a)*d,v=128+Math.sin(a)*d
   g.beginPath();g.lineWidth=1.17;g.strokeStyle='#675d58'
   g.moveTo(128,128);g.quadraticCurveTo(u-4,126,u,v);g.stroke()
   for(let j=0;j<17;j++){
    const X=u+rand()*36-18,Y=v+rand()*33-16
    const l=(j+1)%3===0?3:5.6
    g.fillStyle=choose(['#ffeade','#efe4eb','#fffaf4','#f0d6df','#c59fab','#d3aca7'])
    for(let k=0;k<4;k++){
     const a=k*1.57+rand()
     g.beginPath();g.ellipse(X+l*.71*Math.cos(a),Y+l*.71*Math.sin(a),l,l*.661,a,0,tau);g.fill()
    }
   }
  }
  spray=lit(texture(g,false),{side:T.DoubleSide,alphaTest:.43})
 }
 const a=rand()*PI
 for(let i=0;i<4;i++){
  plane(x,y+h*.08,z,r*2.34,h*2.23,c,spray,a+i*1.165,undefined,i===3?-1.26:-.09-i*.157,i===0)
 }
}
