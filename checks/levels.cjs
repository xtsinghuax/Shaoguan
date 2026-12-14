// The editable survey assumptions get checked against runtime collision, snapping and elevation.
const {execute}=require('./testkit.cjs'),fs=require('node:fs'),es=require('esbuild')
es.buildSync({entryPoints:['campusLevels.js'],bundle:true,platform:'node',outfile:'temp/levels.cjs'})
const {arcAt,mediaFrame:M,stairArc:A,courts:C,library:L,avenueX}=require('../temp/levels.cjs')
const arcs=[]
for(let s of [-1,1])for(let r of [5.24,6.15,7.06]){
 const points=[]
 for(let j=18;j>0;j--)points.push(M.at(s*(A.u+r),A.v+j*.065))
 for(let j=0;j<=216;j++)points.push(M.at(...arcAt(s,j/216,r)))
 for(let j=1;j<=54;j++)points.push(M.at(s*(A.u-.065*j),A.v-r))
 for(let dir of [1,-1])arcs.push({s,r,dir,points:dir>0?points:points.slice().reverse()})
}
const road=Array.from({length:802},(_,i)=>{const w=99.82+i*154.34/801;return [avenueX(w),-w]})
const court=[C.at(38,67),C.at(59.36,68.7)]
let garden=[],rear=[]
for(let i=-16;i<=16;i++)for(let v=14;v<=37;v++)garden.push(M.at(i,v))
for(let x=257;x<284;x++)for(let z=-124;z<=-83;z++)rear.push([x,z])
const avenue=[]
for(let i=0;i<251;i++)for(let k=-4;k<=4;k++)avenue.push([77.62+41.28*i/250+k*.515,-75-24.8*i/250+k*.857])
execute(async({page,assert})=>{
 const out=await page.evaluate(({arcs,road,court,garden,rear,avenue})=>{
  const range=pts=>{let h=pts.map(([x,z])=>demo.ground(x,z));return [Math.min(...h),Math.max(...h)]}
  let a=arcs.map(({s,r,dir,points})=>{
   demo.set(...points[0],0,.11)
   let last=demo.get(),start=last.height,maxStep=0,steps=0,worst=0,firstBad=null
   for(let [x,z] of points){
    demo.moveTo(x,z)
    let p=demo.get(),err=Math.hypot(p.px-x,p.pz-z)
    if((!p.valid||err>.02)&&!firstBad)firstBad={x,z,h:p.height,err}
    worst=Math.max(worst,err)
    const dy=Math.abs(p.height-last.height)
    if(dy>.13)steps++
    maxStep=Math.max(maxStep,dy)
    last=p
   }
   return {s,r,dir,steps,rise:last.height-start,worst,maxStep,firstBad}
  })
  const pitches=[]
  let blocked=[]
  for(let i=1;i<road.length;i++){
   const [x,z]=road[i],[X,Z]=road[i-1]
   pitches.push(180/Math.PI*Math.atan2(demo.ground(x,z)-demo.ground(X,Z),Math.hypot(x-X,z-Z)))
   if(!demo.valid(x,z))blocked.push([x,z])
  }
  const treeObstacles=[]
  for(let [x,z] of avenue){
   for(let q of demo.collisionSet(x,z)){
    if(q.round&&Math.hypot(q.x-x,q.z-z)<q.w+.27&&!treeObstacles.some(t=>t.x===q.x&&t.z===q.z))
      treeObstacles.push({x:q.x,z:q.z,r:q.w})
   }
  }
  return {arcs:a,road:{n:road.length,min:Math.min(...pitches),max:Math.max(...pitches),low:road[pitches.indexOf(Math.min(...pitches))],high:road[pitches.indexOf(Math.max(...pitches))],blocked:blocked.length,first:blocked[0]},court:range(court),garden:range(garden),rear:range(rear),treeObstacles}
 },{arcs,road,court,garden,rear,avenue})
 fs.writeFileSync('temp/levels.json',JSON.stringify(out,null,2))
 const bad=out.arcs.filter(x=>x.firstBad||x.maxStep>.2||x.steps!==24)
 console.log('curved stairs',out.arcs.length,'failed',bad.length,bad[0]||out.arcs[0],out.road,out.court,out.garden,out.rear,'avenue trees',out.treeObstacles.slice(0,4))
 assert(!bad.length)
 assert(out.road.min>=1&&out.road.max<=2&&!out.road.blocked)
 assert(out.court[1]-out.court[0]>3)
 for(let [a,b] of [out.garden,out.rear])assert(b-a<.065)
 assert(!out.treeObstacles.length)
},{campus:true})
