// Independent vertical mesh probe. Run route.cjs first to regenerate the measured endpoints.
const {execute}=require('./testkit.cjs'),fs=require('node:fs')
const {tests}=JSON.parse(fs.readFileSync('temp/routes.json','utf8'))
execute(async({page,assert,pause})=>{
 const out=await page.evaluate(tests=>{
  const grid=new Map(),probes=[]
  const hash=(i,j)=>(i+256)*4096+j
  function point(name,x,z){
   const y=demo.ground(x,z)
   let q={name,x,z,y,top:-99}
   const h=hash(Math.floor(x/2),Math.floor(z/2))
   if(!grid.has(h))grid.set(h,[])
   grid.get(h).push(q);probes.push(q)
  }
  for(let i=0;i<tests.length;i+=2){
   let {name,to:[x,z]}=tests[i+1],{to:[X,Z]}=tests[i],n=Math.ceil(Math.hypot(x-X,z-Z)/.115)
   for(let j=0;j<=n;j++)point(name,x+(X-x)*j/n,z+(Z-z)*j/n)
  }
  for(let i=0;i<demo.groups[1].pins.length;i++){demo.home(i);let {px,pz}=demo.get();point('pin'+i,px,pz)}
  for(let z=-325.35;z<35;z+=4.29)for(let x=-18.2;x<505;x+=4.29){
   if(demo.valid(x,z))point('grid',x,z)
  }
  function sample(ax,ay,az,bx,by,bz,cx,cy,cz){
   const ex=bx-ax,ez=bz-az,fx=cx-ax,fz=cz-az,det=ex*fz-ez*fx
   if(det>=-.000001)return
   const l=Math.max(-30,Math.floor(Math.min(ax,bx,cx)/2)),r=Math.min(260,Math.floor(Math.max(ax,bx,cx)/2))
   const a=Math.max(-179,Math.floor(Math.min(az,bz,cz)/2)),b=Math.min(22,Math.floor(Math.max(az,bz,cz)/2))
   for(let i=l;i<=r;i++)for(let j=a;j<=b;j++){
    const list=grid.get(hash(i,j))
    if(!list)continue
    for(const q of list){
     const x=q.x-ax,z=q.z-az
     const u=(x*fz-z*fx)/det,v=(z*ex-x*ez)/det
     if(u<-.00001||v<-.00001||u+v>1.00001)continue
     const h=ay+u*(by-ay)+v*(cy-ay)
     if(h>q.top&&h<q.y+.45){
      q.top=h
      if(Math.abs(h-q.y)>.129)q.tri=[ax,ay,az,bx,by,bz,cx,cy,cz].map(t=>+t.toFixed(2))
     }
    }
   }
  }
  const v=new Float32Array(72)
  demo.scene.traverse(o=>{
   if(!o.isMesh||o.isSkinnedMesh||o.material?.alphaTest||o.material?.transparent||!o.parent?.isGroup)return
   const g=o.geometry,p=g.attributes.position.array,idx=g.index?.array,m=o.instanceMatrix?.array
   if(!idx)return
   for(let n=0;n<(m?o.count:1);n++){
    if(m){
     const f=n*16
     for(let i=0;i<72;i+=3){
      const x=p[i],y=p[i+1],z=p[i+2]
      v[i]=x*m[f]+y*m[f+4]+z*m[f+8]+m[f+12]
      v[i+1]=x*m[f+1]+y*m[f+5]+z*m[f+9]+m[f+13]
      v[i+2]=x*m[f+2]+y*m[f+6]+z*m[f+10]+m[f+14]
     }
    }
    const t=m?v:p
    for(let i=0;i<idx.length;i+=3){
     let j=3*idx[i],l=3*idx[i+1],k=3*idx[i+2]
     sample(t[j],t[j+1],t[j+2],t[l],t[l+1],t[l+2],t[k],t[k+1],t[k+2])
    }
   }
  })
  let result={}
  for(let q of probes){
   const name=q.name.startsWith('pin')?'pins':q.name
   let a=result[name]??={samples:0,max:0,under:0,above:0,worst:null}
   const d=+(q.y-q.top).toFixed(3)
   a.samples++
   if(q.name==='grid'&&Math.abs(d)>.195)(a.exceptions??=[]).push([...([q.x,q.z,d].map(t=>+t.toFixed(2))),q.tri])
   if(d>.195)a.under++
   if(d<-.195)a.above++
   if(Math.abs(d)>Math.abs(a.max)){a.max=d;a.worst=[q.x,q.y,q.z,q.top].map(t=>+t.toFixed(2));if(q.tri)a.hit=q.tri}
  }
  return result
 },tests)
 fs.writeFileSync('temp/feet.json',JSON.stringify(out,null,2))
 console.log(Object.entries(out).map(([k,v])=>k+' '+v.max+'m '+(k==='grid'?[v.under,v.above].join('+'):v.under||v.above?JSON.stringify(v):'')).join('\n'))
 if(!process.argv.includes('probe'))for(let [k,v] of Object.entries(out))if(k!=='grid')assert(!v.under&&!v.above,k)
},{campus:true})
