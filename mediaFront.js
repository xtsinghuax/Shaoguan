// Exterior only. Deck, curved treads, rails and the player share the same polar parameterization.
import {T,PI,box,slab,block,space,rod,cyl,lift,put,plain,cement,granite,plates,glass,sign,choose,rand,canvas,texture,lit,white,poly,near,tau,disk} from './base.js'
import {mediaFrame as M,mediaGround as base,mediaDeck as top,stairArc as A,arcAt,flowerV,flowerFlights,courts as C,lowerCourt} from './campusLevels.js'
import {land,pave} from './terrain.js'
import {guard,ribbonBed,shrub,solar,steps,blossomTree,petalSpray} from './campusDetails.js'
import {letters} from './facadeParts.js'
import {tree as plant} from './park.js'
const stone=0xbbafa1,edge=0xe9e6dd,metal=0x7c898c,olive=0x67914b,ink=0x263d42
function arcStairs(s){
 const R=A.r,L=R-A.half,H=R+A.half
 const y=t=>base+(top-base)*t
 for(let i=0;i<A.n;i++){
  const a=i/A.n,b=(i+1)/A.n,h=y(b)
  const points=[arcAt(s,a,L),arcAt(s,a,H),arcAt(s,b,H),arcAt(s,b,L)]
  const profile=new T.Shape(points.map(([x,z])=>new T.Vector2(x,-z)))
  const g=new T.ExtrudeGeometry(profile,{depth:h-base+.157,bevelEnabled:false,steps:1})
  put(g,0,base-.126,0,1,1,1,i%2?stone:0xb5aca3,cement,0,-PI/2,0,true)
  const liftEdge=arcAt(s,a,L+.03),end=arcAt(s,a,H-.03)
  rod(liftEdge[0],h+.035,liftEdge[1],end[0],h+.035,end[1],.023,edge,.023,5)
  for(let r of [L,H]){
   let [x,z]=arcAt(s,a,r),[X,Z]=arcAt(s,b,r)
   const d=Math.hypot(X-x,Z-z),ang=Math.atan2(z-Z,X-x)
   box((x+X)/2,h-.034,(z+Z)/2,d+.025,.479,.191,0xeceae1,plates,ang)
   rod(x,y(a)+.277,z,X,y(b)+.277,Z,.112,0xf4f3ed,.112,4)
   block((x+X)/2,(z+Z)/2,d+.027,.154,h+1.135,ang)
   for(let dy of [.44,.735,1.069])rod(x,y(a)+.099+dy,z,X,y(b)+.099+dy,Z,dy>1?.048:.022,metal,undefined,7)
   if(i%3===0)cyl(x,y(a)+.685,z,.048,.984,metal)
  }
 }
 for(let r of [L,H]){
  let [x,z]=arcAt(s,1,r)
  cyl(x,top+.565,z,.051,1.158,metal)
 }
}
export function mediaGarden(){
 space(M.x,M.z,M.a)
 // A level terrace, with open paths through the flower beds to the lower billiards entrance.
 lift(land)
 pave(0,23.03,40.7,43.46,.028,0xb7ab9c,granite,0,5,.89)
 for(let u of [-17.4,-13.23,-5.28,-3.15,3.15,5.28,13.23,17.4])pave(u,27.81,.159,30.72,.039,0x997f74,cement,0,3,.64)
 for(let v of [13.5,21.34,27.11,36.11,41.03])pave(0,v,40.3,.162,.038,0x9e8879,cement,0,3,.76)
 lift()
 // Dark glazed ground floor set beneath the first-floor landing.
 box(0,base+1.862,-4.63,33.68,4.43,13.47,0xc6bfaf,plates)
 box(0,base+1.826,4.33,7.16,4.02,5.43,0xd5d3ca,cement)
 box(0,base+1.743,7.091,6.64,3.391,.155,ink,glass)
 for(let u of [-3.22,-2.03,-1.26,0,1.26,2.03,3.22]){
  box(u,base+1.674,7.184,.077,3.18,.128,metal)
 }
 for(let s of [-1,1])box(.124*s,base+1.315,7.315,.055,.675,.091,edge)
 for(let h of [.104,2.67,3.26])box(0,base+h,7.197,6.62,.078,.125,metal)
 sign(0,base+3.146,7.26,3.46,.681,'台 球 室','#28524d','#f3ebce')
 box(0,top-.142,5.46,7.19,.363,3.568,0xebe2d3,granite)
 block(0,7.14,7.09,.174,top+1.08)
 guard(-3.55,top+.049,7.14,3.55,top+.049,7.14,false,false)
 box(0,top+1.598,3.87,6.296,3.121,.266,ink,glass)
 for(let i=-2;i<=2;i++)box(i*1.491,top+1.61,4.04,.069,3.127,.139,edge)
 box(0,top+2.58,4.079,6.26,.084,.093,edge)
 letters(0,top+3.544,4.162,3.43,.689,'电 教 楼','#e2bf72')
 block(0,3.975,7.16,.196,top+3.59)
 for(let s of [-1,1]){
  arcStairs(s)
  // Closed ends prevent entering the void behind the bend.
  block(12.21*s,1.85,17.23,.61,top)
  block(3.51*s,3.87,.21,.82,top+1)
  lift(base)
  for(let v of [17.72,31.62]){
   const u=9.38*s,d=v<20?7.06:9.05,w=7.61
   lowBed(u,v,w,d,v<20?.746:1.58)
   if(v<20){
    ribbonBed(u+s*2.83,.452,v-2.83,u+s*2.83,.452,v+2.53,.543,[0x738e33,0x4f7531,0x668832])
    for(let j=-2;j<=2;j++)shrub(u+j*1.155,.472,v-2.83,.766,choose([0x618233,0x94a836,0x5c7a2d]),.46,true)
   }else if(s===1){
    ribbonBed(u-3.11,.344,v+3.65,u+3.11,.344,v+3.65,.451,[0xab394f,0xd78781],true)
    shrub(u,.713,v,1.49,0x618546,1.116)
   }
  }
  for(let z of [8.62,10.32])cycad(5.58*s,z)
  for(let z of [12.32,34.44])plant(18.79*s,z,1.348)
  solar(14.64*s,0,32.97,-PI*.5*s)
  if(s>0){
   plant(18.3,22.5,1.5)
   blossomTree(13.14,0,29.23,1.23,true)
  }
  lift()
 }
 flowerWalk()
 space();lift()
}
// Fine grass is baked into one small tile. The rounded stone bed has a real edge and a low lip.
let grass
function sod(){
 if(grass)return grass
 const c=canvas(256)
 c.fillStyle='#465b27';c.fillRect(0,0,256,256)
 for(let k=0;k<3630;k++){
  let x=rand()*256,y=rand()*256
  c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x-2,y-5,x-8+rand()*16,y-10+rand()*6)
  c.lineWidth=1+rand()
  c.strokeStyle=choose(['#627d33','#8b9441','#536f30','#637739','#98a257']);c.stroke()
 }
 return grass=lit(texture(c))
}
function lowBed(u,v,w,d,r){
 let p=[]
 for(let j=0;j<4;j++){
  const a=j*PI/2,cx=u+(j===0||j===3?1:-1)*(w/2-r),cz=v+(j<2?1:-1)*(d/2-r)
  for(let i=0;i<=6;i++)p.push([cx+r*Math.cos(a+i*PI/12),cz+r*Math.sin(a+i*PI/12)])
 }
 poly(p,.169,white,sod(),2.42)
 for(let i=0;i<p.length;i++){
  let [x,z]=p[i],[X,Z]=p[(i+1)%p.length]
  box((x+X)/2,.098,(z+Z)/2,Math.hypot(x-X,z-Z)+.043,.202,.164,0xc6bbac,granite,Math.atan2(z-Z,X-x))
 }
 block(u,v,w-.24,d-.19,.255)
}
function cycad(u,v){
 cyl(u,.31,v,.386,.62,0x50483f,.576,12,cement)
 cyl(u,.608,v,.59,.12,0xb5aa8e,.603,12)
 cyl(u,.873,v,.175,.697,0x5b492c,.111,7)
 for(let i=0;i<19;i++){
  const a=i*tau*.38197,r=i<12?.846:.583,h=i<12?1.35:1.627
  const x=u+Math.sin(a)*r,z=v+Math.cos(a)*r
  rod(u,1.029,v,x,h,z,.071,0x204c28,.135,4)
  rod(x,h,z,u+1.46*(x-u),h-.162,z+(z-v)*.442,.123,0x33622e,.009,4)
 }
 disk(u,v,.589,1.78)
}
function flowering(u,v){
 // Whitewashed base, rough bark and sparse pink blossom over a green canopy.
 rod(u,.099,v,u-.136,2.99,v+.09,.301,0x594438,.165,9)
 rod(u,.146,v,u-.049,1.322,v+.04,.317,0xe3e2d5,.272,10)
 disk(u,v,.331,3.472)
 for(let i=0;i<13;i++){
  let a=2.4*i,r=i<7?1.692:1.027,h=(i<7?3.39:4.69)+rand()*.79
  let x=u+Math.cos(a)*r,z=v+Math.sin(a)*r
  rod(u-.087,i<7?1.873:2.847,v+.095,x,h,z,.095,0x564639,.049)
  shrub(x,h,z,.977,choose([0x476d2d,0x728439,0x69843b]),.891)
  for(let k=0;k<5;k++){
   const b=k*1.2566+rand()*.523,dx=Math.cos(b)*.94,dz=Math.sin(b)*.94
   let y=h+rand()*.77-.058
   rod(x,h-.15,z,x+dx*.82,y,z+dz*.82,.029,0x5b4a39,.016,5)
   petalSpray(x+dx,y,z+dz,.52+rand()*.383,.452,choose([0xffdee8,0xf4cce1,0xffe6ef,0xe2b1cb]))
  }
 }
}
function flowerWalk(){
 lift(base)
 flowering(-10.914,28.241)
 lift(land)
 pave(-31.16,flowerV,22.77,12.41,.021,0xab9d8e,granite,0,4.33,.431)
 pave(-43.72,flowerV,8.17,19.52,.019,0xb1a79e,granite,0,4,.59)
 for(let s of [-1,1]){
  const z=flowerV+s*9.69
  pave(-30.57,z,20.32,8.93,.025,0x688137,sod(),0,3,.47)
 }
 lift()
 let left=19.11
 for(let [a,r,n,b,t] of flowerFlights){
  const end=a+r*n
  box(-(left+a)/2,b-.173,flowerV,a-left+.026,.403,10.14,0xb8ad9f,cement)
  slab(-(left+a)/2,flowerV,a-left,10.17,b+.041,0xbeb5a9,granite,0,4.74)
  steps(-a,flowerV,-1,0,n,r,10.18,b,t,a>30?0x976055:0x847d74,.521)
  for(let j of [-1,1]){
   const v=flowerV+5.125*j
   box(-(left+a)/2,b-.107,v,a-left+.083,.683,.36,0xa99b89,cement)
   put(new T.BoxGeometry(),-(end+a)/2,(b+t)/2-.108,v,Math.hypot(r*n,t-b)+.06,.875,.361,0xa39a8a,cement,0,0,-Math.atan2(t-b,end-a))
   block(-(left+end)/2,v,end-left,.422,t+.352)
   if(a>30)ribbonBed(-a,b+.434,v+j*.55,-end,t+.424,v+j*.55,.934,0x396528)
  }
  left=end
 }
 box(-(left+43.06)/2,lowerCourt-.162,flowerV,43.06-left,.398,10.19,0xb8afa7,cement)
 for(let [x,z,s] of [[-20.8,31.41,1.7],[-26.44,30.47,1.76],[-29.78,36.02,1.64],[-35.51,32.17,1.69],[-26.24,16.72,1.72],[-32.26,13.68,1.51],[-23.62,8.31,1.734],[-37.21,17.57,1.589]]){
  const y=land(...M.at(x,z))
  lift(y);plant(x,z,s)
  rod(x,-.142,z,x,1.389,z,.315*s,0xe5e2d6,.272*s,10)
 }
 for(let j of [-1,1]){
  let v=flowerV+6.674*j
  for(let i=0;i<7;i++){
   let u=-21-i*2.45
   lift(land(...M.at(u,v)))
   if(i%3!==1)shrub(u,.51,v,1.007,0x4c6c2c,.849)
  }
 }
 // The lettering is reproduced on the retaining wall of the blue courts.
 lift();space(C.x,C.z,C.a)
 for(let [i,t] of [...'团结友爱'].entries())letters(49.868,4.75,79.12+i*3.23,1.356,1.052,t,'#234e8a',-PI/2)
}