import {T,PI,tau,put,space,lift,box,rod,cyl,plane,slab,strip,sign,sphere,poly,ao,block,disk,near,plain,cement,granite,plates,glass,darkglass,asphalt,white,rand,choose,tint,canvas,texture,lit} from './base.js'
import {land} from './terrain.js'
const mat=lit(null,{side:T.DoubleSide})
const frond=new T.BufferGeometry()
{
 let p=[],index=[],colors=[]
 for(let j=0;j<28;j++){
  let t=j/28,x=t*2.47,y=.97*Math.sin(t*PI*1.24),k=1-t*.62,w=.48*Math.sin(t*PI)**.58
  for(let s of [-1,1]){
   const i=p.length/3,b=.14+.4*Math.sin(t*PI*.6)
   p.push(x,y,0,x+.095,y+.073*Math.cos(t*4),0,x+b+.06,y-.14,.91*s*w,x+b,y-.185,s*w)
   for(let v of [1,1,.76,.59])colors.push(k*v,k*v,k*v)
   index.push(i,i+1,i+2,i,i+2,i+3)
  }
 }
 frond.setAttribute('position',new T.Float32BufferAttribute(p,3));frond.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 frond.setIndex(index);frond.computeVertexNormals()
}
export function palm(x,z,s){
 lift(land(x,z));space(x,z,rand()*tau)
 const h=7.61*s
 cyl(0,h*.5,0,.292,h,0x957b60,.233,11,cement)
 cyl(0,.66,0,.32,1.34,0xd9d3bc,.307,11,cement)
 cyl(0,h-.47,0,.27,1.72,0x788645,.26,10)
 disk(0,0,.29,h)
 near(122)
 for(let j=0;j<18;j++)cyl(0,1.51+j*(h-2.71)/18,0,.281,.052,0xa69275,.27,8)
 near()
 for(let i=0;i<17;i++){
  const t=i/17,a=i*2.4
  put(frond,0,h-.27+t*.4,0,s,s,s*1.3,choose([0x608836,0x7b9837,0x416c36,0x749d42]),mat,a,0,-.72+t*1.72,null,false)
 }
 space();lift(land)
}
