const {execute}=require('./testkit.cjs')
const esbuild=require('esbuild')
esbuild.buildSync({entryPoints:['schoolData.js'],bundle:true,platform:'node',outfile:'temp/starts.cjs'})
const S=require('../temp/starts.cjs')
esbuild.buildSync({entryPoints:['campusLevels.js'],bundle:true,platform:'node',outfile:'temp/levels.cjs'})
const {academyHill:A,canteen:D,courts:C,exercise:E,dormStep:R,plazaStep:P,mediaFrame:M,library:L,eastGate:G,wingFlights:W,roundV,flowerV,lowStand:B,seniorRoad:H,standStep:K,southRoad:R2}=require('../temp/levels.cjs')
const road=S.gateAngle
const routes={
 throughLink:[[105.68,-35.69],[105.68,-13.01]],
 wrapCourt:[R2.at(10,-3.74),R2.at(10,-9)],
 wrapSide:[R2.at(3.57,-15),R2.at(8.41,-15)],
 uphill:[H.at(0,0),H.at(108.18,0)],
 redCourt:[[201.78,-67.05],[201.78,-139.42]],
 redCentre:[[207.076,-67.05],[207.076,-139.42]],
 aisleL:[B.at(-K.period,-9),B.at(-K.period,9)],
 aisleC:[B.at(0,-9),B.at(0,9)],
 aisleR:[B.at(K.period,-9),B.at(K.period,9)],
 grandstand:[B.at(-45.74,5.61),B.at(44.8,5.61)],
 service:[C.at(45.12,91),C.at(45.12,12.02)],
 studyYard:[[136.48,-5.59],[136.48,-37.54]],
 courtyard1:[[126.985,-34.87],[138.71,-34.87]],
 courtyard2:[[126.985,-9.626],[138.71,-9.626]],
 underReturn:[[101.73,-19.777],[117.66,-19.777]],
 eastGate:[G.at(0,23.74),G.at(0,-46.33)],
 eastSide:[G.at(-5.98,-4.82),G.at(-5.98,-43.36)],
 eastNorth:[G.at(33.8,39.28),G.at(33.8,17.04)],
 eastSouth:[G.at(-27.5,39.28),G.at(-27.5,17.04)],
 eastPlaza:[G.at(-27.5,20),G.at(33.8,20)],
 eastWalk:[G.at(-4.4,-44),G.at(-4.4,-117)],
 ...Object.fromEntries(W.map((a,i)=>['eastWing'+i,[a.at(0,0),a.at(a.d,0)]])),
 flowerPath:[M.at(-2.69,flowerV),M.at(-44.58,flowerV)],
 gate:[[-Math.sin(road)*16,Math.cos(road)*16],[Math.sin(road)*35, -Math.cos(road)*35]],
 plaza:[[119.68,-96.28],[122.3,-91.42]],
 lab:[[138,-81.45],[156.3,-81.45]],
 senior:[[180.12,-104.12],[204.12,-103.88]],
 landing:[[222.2,-103.84],[231.62,-103.84]],
 trail:[[251.48,-103.25],[278.08,-103.25]],
 green:[[248.4,-85.27],[248.4,-124.41]],
 clinic:[C.at(45.55,68.7),C.at(59.81,68.7)],
 hallFront:[M.at(0,38.37),M.at(0,7.68)],
 parallel:[L.at(-16.9,29.26),L.at(-16.9,-4.5)],
 lane:[L.at(-10.53,28.68),L.at(-10.53,-1.1)],
 avenue:[[69.6,-69.91],[114.68,-97.2]],
 gentleA:[[118.9,-99.8],[102.6,-167.6]],
 gentleB:[[102.6,-167.6],[80.2,-254.2]],
 track:[[369,-203],[435,-174]],
 centreL:[A.at(-3.34,44),A.at(-3.34,18.27)],
 centreR:[A.at(3.34,44),A.at(3.34,18.27)],
 sideL:[A.at(-3.34,18.27),A.at(-14.47,18.27)],
 sideR:[A.at(3.34,18.27),A.at(14.47,18.27)],
 summitL:[A.at(-14.47,18.27),A.at(-14.47,5.38)],
 summitR:[A.at(14.47,18.27),A.at(14.47,5.38)],
 canteen:[D.at(1.31,10),D.at(1.31,.46)],
 courts:[C.at(18.53,48),C.at(18.53,37)],
 gym:[E.at(-36.5,.35),E.at(-30.55,.35)],
 gymL:[E.at(-30.56,.35),E.at(-30.56,-19.82)],
 gymR:[E.at(-30.56,.35),E.at(-30.56,19.82)],
 link:[R.at(-1.21,0),R.at(13.88,0)],
 ramp:[P.at(0,-8.7),P.at(0,.76)],
 plazaWing:[P.at(-2.3,-7),P.at(-2.3,.7)],
}
execute(async({page,pause,state,assert})=>{
 await page.keyboard.press('b');await page.waitForFunction(()=>demo.get().school)
 await pause(2)
 let failed=0,tests=[]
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
   tests.push({name,ok,...r});if(!ok)console.log(ok?'PASS':'FAIL',name,'dy',r.dy.toFixed(2),'max',r.dh.toFixed(3),ok?'':r)
   if(!ok)failed++
  }
 }
 const pins=await page.evaluate(async starts=>starts.map(([label,x,z],i)=>{
  let permitted=demo.valid(x,z)
  demo.home(i)
  let s=demo.get(),r=Math.hypot(s.cam[0]-s.px,s.cam[2]-s.pz)
  return [label,permitted,s.valid,Math.round(r*100)/100,Math.hypot(s.px-x,s.pz-z)]
 }),S.schoolStarts)
 console.log(tests.length,'walks',failed,'failed. Pins',pins.length,pins.filter(i=>!i[1]||!i[2]||i[4]>.1))
 require('fs').writeFileSync('temp/routes.json',JSON.stringify({tests,pins},null,2))
 assert(!pins.some(r=>!r[1]||!r[2]||r[4]>.1));assert.equal(failed,0)
})
