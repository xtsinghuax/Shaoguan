// Recreate reference directions with model-only frames. No source images are read or copied.
const fs=require('node:fs')
const poses={
 fromwing:[[234.8,36.84,-44.8],[289.5,1.58,-16.26],47],
 oval:[[240.96,35.25,-61.78],[347,10.61,-81.06],37],
 eastpass:[[311.015,12.22,-68.3],[310.36,7.81,-26.28],58],
 canteenwalk:[[128.01,3.34,-137.178],[130.9,4.36,-163.03],72],
 upperwalk:[[222.91,36.12,-29.08],[291,1.34,-16.22],47],
 insidequad:[[132.83,10.7,-13.94],[132.83,7.43,-32.51],65],
 approach:[[123.04,2.216,-102.682],[146.16,3.799,-114.57],62],
 roadD:[[101.4,4.12,-170.8],[96.026,4.87,-198.41],63],
 roadC:[[127.89,5.849,-242.32],[115.96,6.32,-259.94],63],
 corridor:[[118.82,14.91,-23.73],[101.51,11.34,-34.09],68],
 rim:[[358.68,12.36,-140.31],[382.48,8.55,-186.51],51],
 profile:[[314.46,22.64,-124.03],[373.67,9.16,-160.88],44],
 redcourt:[[201.46,10.66,-68.36],[204.8,8.1,-111.4],56],
 observatory:[[133.7,41.8,-143.1],[160.2,22.1,-151.0],52],
 bank:[[333.6,18,9.5],[294,4,-29],54],
}
async function shoot(page,pause,ids=Object.keys(poses),folder='temp/ref-'){
 for(let id of ids){
  let [p,t,f]=poses[id]
  await page.evaluate(([x,z])=>{demo.setAerial(false);demo.set(x,z,0,.045)},[p[0],p[2]])
  await pause(3)
  const data=await page.evaluate(([p,t,f])=>{
   const {scene,renderer,camera,player}=demo
   let visible=player.visible;player.visible=false
   const eye=camera.clone()
   eye.position.set(...p);eye.fov=f;eye.lookAt(...t);eye.updateProjectionMatrix()
   renderer.render(scene,eye);player.visible=visible
   return renderer.domElement.toDataURL('image/jpeg',.935).split(',')[1]
  },[p,t,f])
  fs.writeFileSync(folder+id+'.jpg',Buffer.from(data,'base64'))
 }
}
if(require.main===module)require('./testkit.cjs').execute(async({page,pause})=>{
 const names=process.argv.length>2?process.argv.slice(2):Object.keys(poses)
 await shoot(page,pause,names)
 await page.goto('about:blank')
 const html='<style>body{display:grid;grid-template-columns:1fr 1fr;margin:0}img{width:100%}</style>'+names.map(k=>'<img src="data:image/jpeg;base64,'+fs.readFileSync('temp/ref-'+k+'.jpg','base64')+'">').join('')
 await page.setViewportSize({width:1260,height:260});await page.setContent(html);await page.screenshot({path:'temp/review.jpg',fullPage:true,quality:94})
},{campus:true,width:1280,height:800,web:true})
module.exports={poses,shoot}
