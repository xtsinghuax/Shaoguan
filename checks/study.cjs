// Walk the exterior stair stacks without jumping. A correct result needs 24 individual
// risers each way, two end landings, an intermediate landing, and a continuous return.
const {execute}=require('./testkit.cjs'),fs=require('fs')
execute(async({page,assert,pause,shot})=>{
 const stats=await page.evaluate(()=>{
  const a=[]
  for(let end=0;end<2;end++)for(let lane of [-.82,0,.82]){
   demo.home(end?33:32)
   const lo=126.986,hi=138.714,z=demo.get().pz+lane,base=demo.get().height
   const hall=end?-9.69:-34.857
   let result={end,lane,start:demo.get().valid,flights:[],passages:0,steps:0,maxRise:0,error:null}
   function walk(x,z,stairs=false){
    if(result.error)return
    const before=demo.get()
    const m=Math.ceil(Math.hypot(x-before.px,z-before.pz)/.069)
    let up=0,down=0,previous=before
    for(let i=1;i<=m;i++){
     const u=before.px+(x-before.px)*i/m,v=before.pz+(z-before.pz)*i/m
     demo.moveTo(u,v)
     let p=demo.get()
     if(!p.valid||Math.hypot(p.px-u,p.pz-v)>.001||p.jumping){
      result.error={now:[p.px,p.pz,p.height],next:[u,v],valid:p.valid,obstacles:demo.collisionSet(u,v).filter(o=>Math.abs((u-o.x)*o.cs-(v-o.z)*o.sn)<o.w+.28&&Math.abs((u-o.x)*o.sn+(v-o.z)*o.cs)<o.d+.28)}
      return
     }
     if(p.height-previous.height>.1)up++
     if(previous.height-p.height>.1)down++
     result.maxRise=Math.max(result.maxRise,Math.abs(previous.height-p.height))
     result.steps++
     previous=p
    }
    if(stairs)result.flights.push({n:up-down,rise:+(previous.height-before.height).toFixed(4),height:+previous.height.toFixed(4)})
    else result.passages++
   }
   walk(lo,z)
   for(let j=0;j<4;j++){
    walk(hi,z,true)
    if(j<3){walk(hi,hall);walk(lo,hall);walk(lo,z)}
   }
   // At the top go along the gallery and descend by the other set.
   const next=(end?-32.53:-12.02)+lane,ret=end?-34.857:-9.69
   walk(hi,next)
   for(let j=0;j<4;j++){
    walk(lo,next,true)
    if(j<3){walk(lo,ret);walk(hi,ret);walk(hi,next)}
   }
   walk(lo,z)
   result.rest=demo.get().height-base
   a.push(result)
  }
  return a
 })
 fs.writeFileSync('temp/study.json',JSON.stringify(stats,null,2))
 for(const r of stats)console.log(r.end,r.lane,r.flights.map(a=>a.n).join(' '),r.error?JSON.stringify(r.error):'OK')
 for(const r of stats){
  assert(r.start&&!r.error)
  assert(r.flights.length===8&&r.flights.every((s,i)=>s.n===(i<4?24:-24)&&Math.abs(Math.abs(s.rise)-3.81)<.002))
  assert(r.maxRise<.17&&Math.abs(r.rest)<.002)
 }
},{campus:true,web:!process.argv.includes('offline')})
