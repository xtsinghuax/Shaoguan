import {T,tau,put,basic,tint,white} from './base.js'
import data from './geo/ridges.json'
// Maintain the relative skyline angles. Compress distance and use atmospheric colours to keep depth precision.
const skyland=basic(null,{side:T.DoubleSide,fog:false})
export function hills(school=false){
 let lines=data[school?'school':'town']
 lines.forEach((p,k)=>{
  const r=(school?750:857)+k*169,n=p.length
  let g=new T.BufferGeometry(),pos=[],cols=[],ix=[]
  for(let j=0;j<n;j++){
   let a=j*tau/n,x=Math.sin(a),z=Math.cos(a)
   let u=.98+.022*Math.sin(3.3*j)+.022*Math.cos(.42*j)
   let h=Math.max(2,r*p[j]/2000),shade=.97+.05*Math.cos(.14*j)+.05*Math.sin(.54*j)+.022*Math.sin(.93*j)
   for(let [rad,y,f] of [[r-84,-54,1.31],[r-59,h*.49,1.12],[r*u,h,1]]){
    pos.push(rad*x,y,rad*z)
    let c=tint([0x91adab,0xa3babe,0xb4c6cf][k],shade*f)
    cols.push(c.r,c.g,c.b)
   }
   let i=j*3,b=(j+1)%n*3
   for(let l=0;l<2;l++)ix.push(i+l,b+l,b+l+1,i+l,b+l+1,i+l+1)
  }
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('color',new T.Float32BufferAttribute(cols,3))
  g.setIndex(ix);g.computeVertexNormals()
  put(g,school?84:0,0,school?-94:101,1,1,1,white,skyland,0,0,0,null,false,false)
 })
}
