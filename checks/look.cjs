const {execute}=require('./testkit.cjs')
const fs=require('node:fs')
const args=process.argv.slice(2),campus=args.includes('school'),diag=args.includes('diag')
execute(async({page,shot,pause,ms,state,assert})=>{
 console.log('Ready',ms)
 await page.keyboard.press('h')
 if(campus){
  let t=Date.now()
  await page.keyboard.press('b');await page.waitForFunction(()=>demo.get().school)
  await pause(3)
  console.log('Campus',Date.now()-t)
 }
 let count=campus?12:12
 let images=[]
 for(let i=0;i<count;i++){
  await page.evaluate(i=>demo.home(i),i)
  await pause(2)
  let {px,pz,valid,height,rot,pitch,cam,render}=await state()
  console.log(i,px.toFixed(1),pz.toFixed(1),height.toFixed(2),valid,cam.map(i=>i.toFixed(1)).join(','),render.calls,render.triangles)
  let n=(campus?'s':'t')+i
  if(!diag){await shot(n);images.push(n)}
 }
 console.log('Scene',await page.evaluate(()=>{
  let n=0,tri=0,verts=0,total=0,tex=new Set()
  demo.scene.traverse(o=>{if(!o.isMesh)return
   let g=o.geometry;n++;verts+=g.attributes.position.count;tri+=(g.index?.count||g.attributes.position.count)/3*(o.isInstancedMesh?o.count:1)
   if(o.isInstancedMesh)total+=o.instanceMatrix.array.byteLength+(o.instanceColor?.array.byteLength||0)
   total+=Object.values(g.attributes).reduce((a,b)=>a+b.array.byteLength,0)+(g.index?.array.byteLength||0)
   if(o.material?.map)tex.add(o.material.map)
  })
  return {n,tri,verts,total,maps:tex.size,current:demo.renderer.info.memory}
 }))
 if(!diag)await sheet(page,images,campus?'school':'town')
},{web:args.includes('web'),width:1120,height:700})
async function sheet(page,images,name){
 let content='<style>html,body{margin:0;background:#141820;color:white;font:14px Arial}body{display:grid;grid-template-columns:repeat(3,1fr)}div{position:relative}img{width:100%;display:block}b{position:absolute;left:5px;top:5px;background:#000a;padding:3px}</style>'
 for(let n of images)content+='<div><img src="data:image/jpeg;base64,'+fs.readFileSync('temp/'+n+'.jpg','base64')+'"><b>'+n+'</b></div>'
 await page.goto('about:blank');await page.setViewportSize({width:1548,height:1080})
 await page.setContent(content);await page.screenshot({path:'temp/'+name+'-look.jpg',quality:93,fullPage:true})
}
