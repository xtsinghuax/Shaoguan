const {test,local}=require('./testkit.cjs')
const fs=require('node:fs'),path=require('node:path')
const args=process.argv.slice(2)
const quick=args.includes('quick'),initial=args.includes('initial'),fileV1=process.env.SG_V1||'../../outputs/韶关漫步.html'
const frames=quick?68:180
const modes=[
 ['站前广场',[-2.05,46.3,0,.055]],
 ['浈江东岸',[18.67,183.95,-2.48,-.034]],
 ['桥面',[-62,276.8,2.03,.027],true],
 ['西桥头',[-112.8,547.5,.185,.034],true],
 ['校门',[-5.73,15.53,.356,.113]],
 ['未来湖',[47.47,-75.86,.138,.047]],
 ['实验楼',[150.81,-97.42,2.342,.316]],
 ['田径场',[396,-176,.39,.025]],
 ['敬廉楼',[93.92,-234.01,-.712,.133],true],
 ['北江书院',[303.83,-236.81,-.036,.221],true],
 ['体育馆侧门',[203.29,-269.51,-2.349,.083],true],
 ['电教楼花坛',[124.16,-132.34,1.093,.153],true],
 ['体锻区',[249.1,-169.67,-.233,.033],true],
 ['后草坪',[248.54,-103.25,1.571,.063],true],
 ['东校门',[311.05,-68.18,3.158,-.092],true],
 ['球场花径',[128.01,-137.18,.136,.045],true],
 ['看台顶',[358.716,-140.394,.43,-.119],true],
 ['十字路口',[124.557,-103.166,1.096,.073],true],
 ['校医室路口',[126.78,-243.99,-.545,.053],true]
]
async function measure(old,mobile){
 let results=[]
 let entry={version:old?'V1':'V2',mode:mobile?'mobile':'desktop',frames,results}
 await test(async({page,pause,shot,state,assert,ms,served})=>{
  let d=await page.evaluate(()=>{
   const gl=demo.renderer.getContext(),ext=gl.getExtension('WEBGL_debug_renderer_info')
   return {renderer:ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER),size:[innerWidth,innerHeight],dpr:devicePixelRatio,browser:navigator.userAgent.split(' ').find(i=>i.includes('Chrome')),ready:Math.round(performance.now())}
  })
  Object.assign(entry,d,{firstBytes:old?fs.statSync(fileV1).size:served.reduce((a,v)=>a+v[1],0),files:old?1:served.length})
  console.log(entry.version,entry.mode,d.renderer,d.ready,entry.firstBytes)
  for(let [name,pose,extra] of modes){
   if(old&&extra)continue
   if(name==='校门'){
    let ms=await page.evaluate(async()=>{
     let t=performance.now()
     await demo.setSite(true,()=>demo.home(0));demo.home(0)
     await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
     return Math.round(performance.now()-t)
    })
    entry.campus=ms;entry.totalBytes=old?entry.firstBytes:served.reduce((a,v)=>a+v[1],0)
   }
   await page.evaluate(p=>demo.set(...p),pose);await pause(quick?5:17)
   let data=await page.evaluate(async n=>{
    const arr=[],counts=[]
    const frame=()=>new Promise(resolve=>requestAnimationFrame(resolve))
    const {rot,pitch}=demo.get()
    let last=await frame()
    for(let i=0;i<n;i++){
     // Fixed-amplitude left/right look with identical angles at both frame rates.
     let q=demo.get()
     demo.set(q.px,q.pz,rot+.29*Math.sin(i*Math.PI*2/n),pitch)
     const now=await frame();arr.push(now-last);last=now
     counts.push({...demo.renderer.info.render})
    }
    const sorted=arr.slice().sort((a,b)=>a-b),sum=arr.reduce((a,b)=>a+b,0)
    const gl=demo.renderer.getContext()
    const props=new Set(),geometries=new Set()
    let geometryBytes=0
    demo.scene.traverse(o=>{
     if(o.isMesh){
      if(o.isInstancedMesh)geometryBytes+=o.instanceMatrix.array.byteLength+(o.instanceColor?.array.byteLength||0)
      if(!geometries.has(o.geometry)){
       geometries.add(o.geometry)
       for(let att of Object.values(o.geometry.attributes))geometryBytes+=att.array.byteLength
       geometryBytes+=o.geometry.index?.array.byteLength||0
      }
      if(o.material?.map)props.add(o.material.map)
     }
    })
    return {fps:+(1000*n/sum).toFixed(1),median:+sorted[n>>1].toFixed(2),p95:+sorted[Math.ceil(n*.95)-1].toFixed(2),max:+sorted.at(-1).toFixed(2),long:arr.filter(t=>t>50).length,calls:Math.round(counts.reduce((a,r)=>a+r.calls,0)/n),triangles:Math.round(counts.reduce((a,r)=>a+r.triangles,0)/n),pixels:[gl.drawingBufferWidth,gl.drawingBufferHeight],geometryBytes,materialMapBytes:Math.round([...props].reduce((n,v)=>n+(v.image?.width||0)*(v.image?.height||0)*4*(v.generateMipmaps===false?1:4/3),0)),webglLost:gl.isContextLost(),textures:demo.renderer.info.memory.textures,valid:demo.get().valid}
   },frames)
   results.push({name,...data})
   console.log(name,data.fps,data.p95,data.long,data.calls,data.triangles,data.pixels.join('x'))
   assert(!data.webglLost)
  }
  fs.writeFileSync('temp/bench-'+(initial?'initial-':'')+entry.version+'-'+entry.mode+'.json',JSON.stringify(entry,null,2))
 },{file:old?fileV1:local,web:!old,mobile,width:1440,height:900})
}
;(async()=>{
 for(let old of [true,false]){
  if(old&&(!fs.existsSync(fileV1)||args.includes('v2'))||!old&&args.includes('v1'))continue
  for(let mobile of [false,true]){
   if(mobile&&args.includes('desktop')||!mobile&&args.includes('mobile'))continue
   await measure(old,mobile)
  }
 }
})().catch(e=>{console.error(e);process.exitCode=1})
