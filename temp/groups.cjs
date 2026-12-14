require('../checks/testkit.cjs').execute(async({page,pause})=>{
await page.evaluate(()=>demo.set(-112.8,547.5,.185,.034));await pause()
console.log(await page.evaluate(async()=>{
 const map={},c=demo.camera
 let sum=[0,0,0],ct=0
 demo.scene.traverseVisible(o=>{
 if(!o.isMesh)return
 o.onAfterRender=(_r,_s,cam)=>{
 if(cam!==c)return
 let m=o.material,k=m.type+'-'+(m.alphaTest>0?'a':m.map?'t':m.envMap?'e':'s')+'-'+(o.isInstancedMesh?'I':'')+(o.userData.maxDistance?'L':'')+'-'+m.id,g=o.geometry,t=(g.index?g.index.count:g.attributes.position.count)/3*(o.isInstancedMesh?o.count:1)
 let a=map[k]??=[0,0,0];a[0]++;a[1]+=t;if(t<=450)a[2]++;if(o.userData.maxDistance)ct++;sum[0]++;sum[1]+=t
 }
 })
 demo.renderer.render(demo.scene,c)
 return {sum,ct,types:Object.entries(map).sort((a,b)=>b[1][0]-a[1][0]).slice(0,16).map(([k,a])=>[k,...a])}
}))
})
