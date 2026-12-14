const {execute}=require('./testkit.cjs'),records=[]
const esbuild=require('esbuild')
esbuild.buildSync({entryPoints:['spatial.js'],bundle:true,platform:'node',outfile:'temp/spatial.cjs'})
const S=require('../temp/spatial.cjs')
execute(async({page,pause,shot,state,assert,ms})=>{
 console.log('Ready',ms)
 const {length,project,deckLook,yaw}=S
 for(let side of [1,-1])for(let dir of [1,-1]){
  let u=13.44*side,d=dir===1?-2:length+2
  const [x,z]=project(d,u)
  await page.evaluate(a=>demo.set(...a),[x,z,dir===1?deckLook:-yaw,0])
  await page.keyboard.down('Shift');await page.keyboard.down('w')
  let result=await page.evaluate(()=>{
   let total=0,rise=0,err=0,low=0,last=demo.get()
   for(let i=0;i<1350;i++){
    demo.update(.061)
    let r=demo.get()
    if(!r.valid)err++
    if(!r.topDeck)low++
    total+=Math.hypot(r.px-last.px,r.pz-last.pz)
    rise=Math.max(rise,Math.abs(r.height-last.height));last=r
   }
   return {total,rise,err,low,x:last.px,z:last.pz}
  })
  await page.keyboard.up('w');await page.keyboard.up('Shift')
  records.push({type:'walk',side,dir,...result})
  console.log('Walk',side,dir,result)
  assert(result.err===0&&result.low===0&&result.rise<.221&&result.total>403)
 }
 for(let [x,z,a,expect] of [[-142,418,Math.PI/2,39],[-94,176.5,Math.PI/2,37]]){
  await page.evaluate(a=>demo.set(...a),[x,z,a,0])
  await page.keyboard.down('w')
  let r=await page.evaluate(()=>{
   let min=0,max=-99,rise=0,low=0,err=0,last=demo.get()
   for(let i=0;i<372;i++){
    demo.update(.061);let r=demo.get()
    if(!r.valid)err++
    if(!r.topDeck)low++
    rise=Math.max(rise,Math.abs(r.height-last.height));min=Math.min(min,r.height);max=Math.max(max,r.height)
    last=r
   }
   return {low,rise,err,min,max,x:last.px}
  })
  await page.keyboard.up('w');console.log('Underpass',x,z,r)
  records.push({type:'underpass',x0:x,z0:z,...r})
  assert(r.x-x>expect&&r.low>100&&r.err===0&&r.rise<.21)
 }
 if(!process.argv.includes('--quick')){
  await page.keyboard.press('h')
  for(let [i,pos] of Object.entries({deck:[...project(18,13.3),deckLook,.01],prom:[-171,417,1.18,.05],eastBank:[-32,177,-.94,.014],mid:[...project(142,13.49),2.63,.07]})){
   await page.evaluate(a=>demo.set(...a),pos);await shot(i)
  }
 }
 require('fs').writeFileSync('temp/bridge.json',JSON.stringify(records,null,2))
 console.log('PASS')
})
