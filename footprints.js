// Metric geometry shared by the renderer, the collision solver and the atlas.
export function metrics(p){
 let l=Infinity,r=-Infinity,t=Infinity,b=-Infinity,s=0,x=0,z=0
 for(let i=0;i<p.length-1;i++){
  const [a,c]=p[i],[d,e]=p[i+1],u=a*e-c*d
  l=Math.min(l,a);r=Math.max(r,a);t=Math.min(t,c);b=Math.max(b,c);s+=u;x+=(a+d)*u;z+=(c+e)*u
 }
 return {l,r,tMin:t,b,area:Math.abs(s)*.5,sign:Math.sign(s),x:s?x/(3*s):0,z:s?z/(3*s):0}
}
export function inside(x,z,p){
 let flag=false
 for(let i=0,j=p.length-1;i<p.length;j=i++){
  let a=p[i],b=p[j]
  if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])flag=!flag
 }
 return flag
}
export function footprints(data,filter=()=>true){
 const all=[],grid=new Map(),key=(x,z)=>Math.floor(x/16)*2048+Math.floor(z/16)
 for(let [id,o] of Object.entries(data)){
  let {p,t}=o
  if(!t.building||['bridge','roof'].includes(t.building)||p.length<4||p[0][0]!==p.at(-1)[0]||p[0][1]!==p.at(-1)[1])continue
  const q={...metrics(p),id:+id,p,t}
  if(q.area<3||!filter(q))continue
  all.push(q)
  for(let x=Math.floor(q.l/16);x<=Math.floor(q.r/16);x++)for(let z=Math.floor(q.tMin/16);z<=Math.floor(q.b/16);z++){
   let k=x*2048+z,a=grid.get(k)
   if(!a)grid.set(k,a=[])
   a.push(q)
  }
 }
 const has=(x,z)=>{
  let set=grid.get(key(x,z))
  if(!set)return false
  for(let q of set)if(x>=q.l&&x<=q.r&&z>=q.tMin&&z<=q.b&&inside(x,z,q.p))return true
  return false
 }
 return {all,has}
}
export function rect(x,z,w,d,a=0){
 const cs=Math.cos(a),sn=Math.sin(a)
 return [[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]].map(([u,v])=>[x+u*w*.5*cs+v*d*.5*sn,z-u*w*.5*sn+v*d*.5*cs])
}
