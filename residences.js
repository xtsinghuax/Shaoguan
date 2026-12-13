import {T,PI,space,lift,box,plane,slab,sign,block,cyl,rod,put,near,poly,glass,darkglass,cement,plates,plain,white,choose,rand} from './base.js'
import {primary,dorms,dwellings,buildings,outline} from './schoolData.js'
import {land} from './terrain.js'
import {facade,estimate,variants} from './quarter.js'
import {rect,metrics} from './footprints.js'
import {letters,windowWall} from './facadeParts.js'

const ivory=0xf7f1e7,ochre=0xddbb99,gray=0xb1b6b5,red=0x9d4d3d,green=0x407272,steel=0x818786
function home(q){
 let {p,x,z,id}=q
 const base=land(x,z),F=3.27,levels=7,H=levels*F
 // Recesses, lightly framed closed balconies, red-brown slab edges and a blue-green elevator addition.
 facade(p,levels,0xf6eada,4,{base,height:H,low:base-5.52,contact:true,detail:true,terrace:red,roof:0xafa595,panel:({a,w,base})=>{
  if(w>30){
   for(let s of [-1,0,1]){
    let u=s*16.54
    box(u,base+H/2,1.07,7.18,H,2.23,ivory,plates)
    plane(u,base+H/2,2.2,6.68,H-.1,0xebeeec,variants[4],0,[.5,levels/2])
    for(let k=1;k<=levels;k++)box(u,base+k*F,1.1,7.43,.188,2.65,red)
    for(let r of [-1,1]){
     box(u+3.51*r,base+H/2,1.19,.239,H,2.49,0xf6e5d4,plates)
     plane(u+3.646*r,base+H/2,1.18,1.94,H-.12,0xf9efd8,variants[0],r*PI/2,[.25,levels/4])
    }
    block(u,.96,7.23,2.69,base+H)
   }
   return
  }
  if(Math.cos(a)<.58)return
  for(let s of [-1,1]){
   const b=(w-3.1)/2
   let u=s*(w/2-b/2)
   box(u,base+H/2,.52,b,H,1.22,ivory,plates)
   for(let j=0;j<levels;j++){
    let y=base+j*F
    box(u,y+1.97,1.19,b-.34,2.11,.16,0x3d676b,darkglass)
    for(let k=-2;k<=2;k++)box(u+k*(b-.3)/5,y+1.94,1.306,.055,2.14,.07,gray)
    box(u,y+2.547,1.31,b-.23,.069,.07,0xcbd4cb)
    box(u,y+.62,1.26,b-.18,.22,.3,red)
    box(u,y+F,1.38,b+.07,.15,.31,0xb16e53)
    near(146)
    box(u+1.14*s,y+.44,1.48,1,.59,.43,0xdcded5)
    for(let k=-2;k<=2;k++)box(u+1.14*s,y+.44+k*.072,1.704,.67,.042,.024,steel)
    near()
   }
   block(u,.54,b,1.51,base+H)
  }
  const h=H+2
  box(0,base+h/2,1.88,3.17,h,3.67,0x94cdd2)
  for(let j=0;j<levels*2;j++)box(0,base+(.4+j)*h/(levels*2),1.96,3.29,.097,3.79,0xd9d9cb)
  for(let u of [-1.57,-.53,.53,1.57])box(u,base+h/2,3.74,.115,h,.107,ivory)
  for(let s of [-1,1]){
   box(s*1.58,base+h/2,3.68,.21,h,.21,ivory)
   box(s*1.58,base+h/2,1.99,.16,h,.137,ivory)
  }
  box(0,base+1.22,3.74,2.54,2.46,.15,0x375361)
  box(0,base+2.63,3.86,3.35,.21,1.64,0xc9b49f)
  put(new T.BoxGeometry(),0,base+h+.27,2.23,3.98,.21,4.75,0x759598,plain,0,-.123)
  block(0,1.84,3.27,3.98,base+h)
 }})
}
function dorm(q){
 let {p,x,z,id}=q,levels=[1471533656,1471851258,1471851257].includes(id)?7:6,base=land(x,z)
 let f=3.41
 facade(p,levels,0xf1e3cd,0,{base,low:base-4.31,height:levels*f,contact:true,detail:true,terrace:0xc69172,
  panel:({w,a,height})=>{
   if(w<16){
    let bw=Math.min(3.54,w*.36)
    box(0,base+height/2,.26,bw+.68,height,.6,0xb68a79,plates)
    for(let j=0;j<levels;j++){
     box(0,base+f*(j+.51),.583,bw,2.61,.092,0x536970)
     for(let k=-1;k<=1;k++)box(k*bw*.26,base+f*(j+.51),.665,.089,2.6,.126,0xa3a8a0)
     box(0,base+f*(j+.52),.631,bw,.096,.114,ivory)
    }
    block(0,.37,bw+.48,.61,base+height);return
   }
   const n=Math.round(w/3.88),step=w/n
   if(Math.sin(a)>.1){
    for(let i=0;i<=n;i++)box(-w/2+i*step,base+height/2,.3,.284,height,.7,0xf4e6ce)
    return
   }
   for(let j=0;j<levels;j++){
    let y=base+j*f
    box(0,y+.04,.91,w+.4,.23,2.14,ivory)
    box(0,y+.108,1.98,w+.26,.16,.21,red)
    if(j>0){
     box(0,y+.509,1.91,w,.726,.16,0xf2e1cd,plates)
     box(0,y+1.08,1.94,w,.058,.083,steel)
    }
    for(let i=0;i<n;i++){
     let u=-w/2+(i+.5)*step
     box(u-.79,y+1.4,.13,1.26,2.65,.25,0x576974)
     box(u+.77,y+1.99,.15,1.34,1.31,.139,0x496879)
    }
   }
   for(let i=0;i<=n;i++){
    let u=-w/2+i*step
    box(u,base+height/2,1.86,.259,height,.33,ivory)
    if(i%3===0)box(u+.18,base+height/2,2.03,.115,height,.123,0x8a9791)
   }
   box(0,base+height+.12,.94,w+.66,.35,2.62,0xe2dbcd)
   block(0,1.16,w,1.92,base+height)
  }})
}
function hall(q){
 let {id,p,x,z}=q
 const dining=id===1287310653,levels=dining?3:id===1287310651?4:5
 const base=dining?9.85:10.6
 facade(p,levels,dining?0xeae0d3:0xe3decf,dining?2:0,{base,height:levels*3.81,low:base-3.3,detail:true,contact:true,mullion:dining?0xeee1c8:null,terrace:0xb97555})
 if(dining){
  space(66.57,-263.53,.247)
  box(0,base+4.11,1.07,18.91,.44,6.51,ivory)
  for(let u of [-7.71,-3.71,3.71,7.71]){
   cyl(u,base+1.88,3.15,.28,4.32,ivory)
   block(u,3.15,.55,.55,base+4.3)
  }
  box(0,base+5,3.99,11.5,1.67,.49,0x793829)
  letters(0,base+5.01,4.25,9.21,1.32,'敬 廉 楼')
  for(let i=0;i<3;i++)box(0,base+.22-i*.17,3.64+i*.36,16.71,.21,1.01,0xc2b5aa)
  space()
 }
 if(id===1287310651){
  space(159.33,-203.42,-.49)
  sign(0,14.32,2.49,6,1.14,'校 医 院','#f0eeeb','#b83533')
  space()
 }
}
function leftRow(){
 // The apartment row immediately to the left of the gate is visible in the panorama but is not mapped in detail.
 for(let [x,z,w,d,a] of [[-26.32,-25.61,39.7,12.5,1.12],[-13.92,-59.73,34.6,12.4,1.66],[-17.12,-97.4,37.7,13.06,1.68]]){
  const base=land(x,z),h=20.4
  facade(rect(x,z,w,d,a),6,0xe9c89e,4,{base,height:h,low:base-1.36,detail:true,contact:true,terrace:0xc7ad8c,panel:({w,a})=>{
   if(w<18||Math.sin(a)<.25)return
   for(let u of [-12.2,6.2]){
    box(u,base+h/2,.88,5.44,h,2.1,0xe6c9a6,plates)
    for(let j=0;j<6;j++){
     let y=base+j*3.4
     box(u,y+1.71,1.98,4.61,2.96,.116,0x5c554b)
     rod(u-2.11,y+.32,2.054,u+2.11,y+1.79,2.054,.189,0xbca888,.189,4)
     rod(u+2.11,y+1.79,2.054,u-2.11,y+3.49,2.054,.189,0xc8b999,.189,4)
     box(u,y+.119,1.95,5.69,.23,.9,0xe4cfb4)
     box(u,y+.87,2.09,4.76,.093,.099,0xa89a84)
    }
    block(u,.93,5.53,2.31,base+h)
   }
  }})
 }
}
export function residences(finish){
 for(let q of buildings.all){
  if(dwellings.includes(q.id))home(q)
  if([1287310651,1471533654,1287310653].includes(q.id))hall(q)
 }
 finish?.('湖畔住宅、校医院与敬廉楼')
 for(let q of buildings.all)if(dorms.includes(q.id))dorm(q)
 finish?.('生活区宿舍外立面')
 leftRow()
 const hill=[1471822547,1471822548,1471822549,1471822550]
 for(let q of buildings.all){
  if(primary.includes(q.id)||q.t.building==='grandstand')continue
  let {levels,color,type}=estimate(q),{p,id,x,z}=q
  let base=land(x,z)
  if(q.id===1501274979||q.id===1501274978)levels=2
  const contact=x>-47&&x<515&&z>-363&&z<41
  if(hill.includes(id)){levels=3;type=0;color=0xf8f6ec}
  facade(p,levels,color,type,{base,low:base-6.7,contact,detail:contact&&z>-350,terrace:hill.includes(id)?0x808577:null,cast:contact||z<81})
  if(hill.includes(id)){
   let w=q.r-q.l,d=q.b-q.tMin
   const g=new T.ConeGeometry(1,1,4).rotateY(PI/4)
   put(g,x,base+levels*3.27+1.39,z,w*.73,2.72,d*.73,0x434d57,plain,.063)
  }
 }
 finish?.('坡顶校舍与惠民北路街区')
}
