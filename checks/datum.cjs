// Independent tests of the live scene. No survey accuracies are assumed.
const es=require('esbuild'),fs=require('node:fs'),{execute}=require('./testkit.cjs')
es.buildSync({entryPoints:['campusLevels.js'],bundle:true,platform:'node',outfile:'temp/levels.cjs'})
const {mediaFrame:M,field:F,lowStand:B,standStep:K,seniorRoad:S,fieldLevel,hillStart}=require('../temp/levels.cjs')
const red=[],big=[],parapet=[],smaller=[],road=[],flights=[]
for(let x=199.45;x<223.08;x+=.712)for(let z=-142.37;z<=-65.66;z+=.736)red.push([x,z])
for(let x=-87;x<=87;x+=2)for(let z=-47;z<=47;z+=2)big.push(F.at(x,z))
for(let x=-46;x<=46;x+=.72)parapet.push(B.at(x,4.288))
for(let x=335;x<362;x+=1.4)for(let z=-120;z<=-70;z+=1.37)smaller.push([x,z])
for(let i=0;i<=541;i++)road.push(S.at(i*.2,0))
for(let u of [-K.period,0,K.period])for(let off of [-.83,0,.83]){
 const path=[]
 for(let v=-6;v<=6;v+=.044)path.push(B.at(u+off,v))
 flights.push(path)
}
execute(async({page,assert})=>{
 const results=await page.evaluate(({red,big,parapet,smaller,road,flights,media})=>{
  const heights=p=>p.map(([x,z])=>demo.ground(x,z)),range=p=>{
   let l=heights(p)
   return {n:l.length,min:Math.min(...l),max:Math.max(...l),spread:Math.max(...l)-Math.min(...l)}
  }
  let steps=flights.map(p=>{
   let h=heights(p),d=h.slice(1).map((y,j)=>y-h[j])
   return {n:d.filter(a=>a>.12).length,max:Math.max(...d),up:h.at(-1)-h[0],blocked:p.filter(([x,z])=>!demo.valid(x,z)).length}
  })
  const ramp=heights(road),slopes=ramp.slice(1).map((y,i)=>Math.atan2(y-ramp[i],.2)*180/Math.PI)
  // The observatory eave is a ring at y≈26.7. Measure its horizontal extents in the façade frame.
  const [xx,zz,c,s]=media
  let minU=Infinity,maxU=-Infinity,minV=Infinity,maxV=-Infinity,apex=-1,n=0
  demo.scene.traverse(obj=>{
   if(!obj.isMesh||obj.isInstancedMesh||!obj.parent?.isGroup)return
   let p=obj.geometry.attributes.position.array
   for(let i=0;i<p.length;i+=3){
    const h=p[i+1]
    if(h<26.477||h>31.22)continue
    const x=p[i]-xx,z=p[i+2]-zz,u=x*c-z*s,v=x*s+z*c
    if(Math.abs(u)>4.64||v< -6.15||v>3.19)continue
    apex=Math.max(h,apex)
    if(h>26.91)continue
    minU=Math.min(u,minU);maxU=Math.max(u,maxU);minV=Math.min(v,minV);maxV=Math.max(v,maxV);n++
   }
  })
  const dome={vertices:n,across:(minU+maxU)/2,forward:(minV+maxV)/2,width:maxU-minU,apex}
  const distance=(a,b)=>Math.hypot(a.cx-b.cx,a.cy-b.cy)
  let pins=demo.groups[1].pins.map((_,i)=>demo.pin(1,i)),separation={d:Infinity}
  for(let [i,p] of pins.entries())for(let q of pins.slice(i+1))if(distance(p,q)<separation.d)separation={a:p.name,b:q.name,d:distance(p,q)}
  return {red:range(red),big:range(big),parapet:range(parapet),smaller:range(smaller),steps,dome,separation,
   slope:{n:slopes.length,rise:ramp.at(-1)-ramp[0],start:ramp[0],end:ramp.at(-1),min:Math.min(...slopes),minAt:slopes.indexOf(Math.min(...slopes))*.2,max:Math.max(...slopes),blocked:road.filter(([x,z])=>!demo.valid(x,z)).length}}
 },{red,big,parapet,smaller,road,flights,media:[M.x,M.z,M.c,M.s]})
 fs.writeFileSync('temp/datum.json',JSON.stringify(results,null,2))
 const {steps,...compact}=results
 console.log(JSON.stringify({...compact,firstStair:steps[0]}))
 for(let k of ['red','big','parapet','smaller'])assert(results[k].spread<.003,k+' slope or dip')
 assert(Math.abs(results.smaller.min-results.parapet.min)<.003)
 assert(Math.abs(results.big.min-results.smaller.min+hillStart-fieldLevel)<.003)
 assert(steps.every(x=>x.n===16&&x.blocked===0&&x.max<.18))
 assert(results.dome.vertices>60&&Math.abs(results.dome.across)<.012&&results.dome.width>8.9&&results.dome.apex>30.72)
 assert(results.slope.max<6&&results.slope.min>-.01&&results.slope.blocked===0&&results.slope.rise>6.5)
},{campus:true,web:true})
