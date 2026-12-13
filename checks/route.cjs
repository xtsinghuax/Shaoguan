const {execute}=require('./testkit.cjs')
const esbuild=require('esbuild')
esbuild.buildSync({entryPoints:['schoolData.js'],bundle:true,platform:'node',outfile:'temp/starts.cjs'})
const S=require('../temp/starts.cjs')
const road=S.gateAngle
const routes={
 gate:[[-Math.sin(road)*16,Math.cos(road)*16],[Math.sin(road)*35, -Math.cos(road)*35]],
 plaza:[[119.68,-96.28],[122.3,-91.42]],
 lab:[[138,-81.45],[156.3,-81.45]],
 senior:[[180.12,-104.12],[204.12,-103.88]],
 landing:[[222.2,-103.84],[231.62,-103.84]],
 track:[[369,-203],[435,-174]],
}
execute(async({page,pause,state,assert})=>{
 await page.keyboard.press('b');await page.waitForFunction(()=>demo.get().school)
 await pause(2)
 let failed=0
 for(let [name,way] of Object.entries(routes)){
  for(let [start,end] of [way,way.slice().reverse()]){
   let r=await page.evaluate(([a,b])=>{
    let x=b[0]-a[0],z=b[1]-a[1],l=Math.hypot(x,z)
    demo.set(...a,Math.atan2(x,-z),0)
    let first=demo.get(),last=first,dh=0,bad=0,stuck=0
    window.dispatchEvent(new KeyboardEvent('keydown',{code:'KeyW'}))
    const n=Math.ceil(l/.075)
    for(let i=0;i<n;i++){
     demo.update(l/1.83/n)
     let s=demo.get()
     if(!s.valid)bad++
     if(Math.hypot(last.px-s.px,last.pz-s.pz)<.001)stuck++
     dh=Math.max(dh,Math.abs(s.height-last.height))
     last=s
    }
    window.dispatchEvent(new KeyboardEvent('keyup',{code:'KeyW'}))
    const gap=Math.hypot(last.px-b[0],last.pz-b[1])
    return {bad,stuck,gap,dy:last.height-first.height,dh,to:[last.px,last.pz]}
   },[start,end])
   let ok=r.gap<.18&&r.dh<.227&&!r.bad
   console.log(ok?'PASS':'FAIL',name,'dy',r.dy.toFixed(2),'max',r.dh.toFixed(3),ok?'':r)
   if(!ok)failed++
  }
 }
 const pins=await page.evaluate(async starts=>starts.map(([label,x,z],i)=>{
  let permitted=demo.valid(x,z)
  demo.home(i)
  let s=demo.get(),r=Math.hypot(s.cam[0]-s.px,s.cam[2]-s.pz)
  return [label,permitted,s.valid,Math.round(r*100)/100,Math.hypot(s.px-x,s.pz-z)]
 }),S.schoolStarts)
 console.log(pins)
 assert(!pins.some(r=>!r[1]||!r[2]||r[4]>.1));assert.equal(failed,0)
})
