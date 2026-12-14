// Same coordinates and heading on both builds. The camera can retract around newly added walls and follows each surface.
const {test,local}=require('./testkit.cjs'),fs=require('node:fs'),path=require('node:path')
const original=process.env.SG_V1||'../../outputs/韶关漫步.html'
const views=[
 ['fore','站前广场',0,[-2.05,46.3,0,.055],'展板、站房、雨棚及广场动线'],
 ['street','站南路',0,[80.61,64.3,.25,.026],'沿街商铺、树池和站区设施'],
 ['river','浈江东岸',0,[18.67,183.95,-2.48,-.034],'曲江桥、两岸驳岸和西岸城区'],
 ['bus','公交站场',0,[-39.85,58.8,-1.51,-.07],'候车区、站台和街面'],
 ['gate','学校正门',1,[-5.73,15.53,.356,.113],'进校轴线、门前网格线和绿化'],
 ['lake','未来湖',1,[47.47,-75.86,.138,.047],'居住楼立面、梯井和湖岸棕榈'],
 ['office','办公楼',1,[20.6,-31.5,1.507,.306],'六层外廊、校徽塔与入口坡地花坛'],
 ['lab','实验楼',1,[152.26,-98.64,2.342,.261],'弧廊、转角和开敞楼梯间'],
 ['court','实益楼',1,[132.96,-52.41,3.142,.246],'连廊、外楼梯、花格和地面坡道'],
 ['food','敬廉楼',1,[93.92,-234.01,-.712,.133],'波形屋面、百叶、蓝色球场'],
 ['book','北江书院',1,[303.83,-236.81,-.036,.221],'中间花带、分向石阶和书院前墙'],
 ['gym','体育馆侧门',1,[203.29,-269.51,-2.349,.083],'外廊、台阶、不锈钢扶手和黄线'],
 ['senior','勤进楼',1,[205.6,-103.74,1.57,.147],'中间凹入、入口玻璃和两侧楼身'],
 ['dome','电教楼',1,[133.68,-139.3,1.137,.261],'平地花坛、两侧弧梯和地面层入口']
]
const extra=[
 ['eastMain','东校门长阶',1,21],['eastGarden','上校道圆形树池',1,22],['cross','花坛至篮球场',1,23],
 ['arched','惠民北路望东校门',1,[308.65,-4.01,.069,.209]],
 ['wingway','综合楼侧阶',1,[226.00,-14.21,.281,.227]],
 ['twoLobes','智睿广场旁的花池',1,[140.7,-58.44,-1.326,-.147]],
 ['qt','曲江桥东桥头',0,6],['quay','西岸滨江步道',0,9],['rail','铁路和站台',0,14],['pan','桥上望江',0,7],['west','解放路',0,11],['view','桥上鸟瞰',0,7,1],
 ['yard','智睿广场',1,2],['field','田径场',1,5],['court2','篮排球场',1,15],['shuyuan','书院上层平台',1,13],['training','体锻区',1,17],['homes','宿舍区',1,8],['hill','书院转台',1,[306.88,-263.92,.079,.254]],['lakeApproach','林荫道入口',1,[17.08,-40,1.035,.062]],['over','校园鸟瞰',1,2,1],
 ['curves','电教楼 · 弧梯与台球室外门',1,19],['media','电教楼前花坛',1,7],
 ['grass','勤进楼后草坪',1,[280,-103.25,-1.57,.041]],['rear','草坪短阶',1,18],
 ['gentle','智睿广场往敬廉楼',1,[112.67,-125,-.235,-.013]],
 ['clinic','低球场与校医室台阶',1,20],['row','湖边林荫校道',1,[78.46,-75.63,1.027,.05]],
 ['shift','敬廉楼与球场',1,14],['bars','旧图书馆旁的单杠',1,[238.71,-174.91,.478,.011]]
]
const out='audit',folder=out+'/images'
fs.mkdirSync(folder,{recursive:true})
const shotPath=(id,old=false)=>folder+'/'+(old?'V1-':'V2-')+id+'.jpg'
async function render(old){
 await test(async({page,pause,state,assert})=>{
  await page.keyboard.press('h')
  const list=old?views:[...views,...extra]
  let rec=[]
  for(const campus of [0,1]){
   if(campus)await page.evaluate(async()=>{await demo.setSite(true,()=>demo.home(0));demo.home(0)})
   for(let [id,title,s,pose,extraAir] of list){
    if(s!==campus)continue
    await page.evaluate(([p,a])=>{
     if(demo.get().aerial)demo.setAerial(false)
     if(typeof p==='number')demo.home(p);else demo.set(...p)
     if(a===1)demo.setAerial(true)
    },[pose,extraAir]);await pause(7)
    let t=await state()
    rec.push({id,title,school:t.school,x:t.px,z:t.pz,y:t.height,angle:t.rot,valid:t.valid,camera:t.cam})
    if(!old)assert(t.valid,id+' invalid')
    await page.screenshot({path:shotPath(id,old),quality:90,timeout:60000})
   }
  }
  fs.writeFileSync('temp/compare-'+(old?1:2)+'.json',JSON.stringify(rec,null,2))
  console.log(old?'V1':'V2',rec.length,'frames',rec.filter(i=>!i.valid).map(i=>i.id))
  if(!old){
   await require('./photoposes.cjs').shoot(page,pause,undefined,folder+'/V2-')
   await sheets(page)
  }
 },{file:old?original:local,width:1280,height:720})
}
async function sheets(page){
 await page.goto('about:blank')
 const names={...Object.fromEntries([...views,...extra].map(v=>[v[0],v[1]])),fromwing:'综合楼上方望东门',oval:'圆形树池、小跑道与田径场',eastpass:'东校道望门楼',canteenwalk:'电教楼前往篮球场',upperwalk:'综合楼侧望停车棚',insidequad:'实益楼露天天井',bank:'东门广场与花阶',"observatory":"电教楼天文台","redcourt":"实验楼边的红砖平台","profile":"大、小田径场高差","rim":"从小场看台顶望大场","roadD":"敬廉楼方向的林荫校道","approach":"十字路口至高三楼","corridor":"高一楼与高二附楼连廊","roadC":"校医室路口"}
 for(let [title,idlist,both] of [
  ['北中道路与高差校正',["observatory","redcourt","profile","rim","roadD","approach","corridor","roadC"],false],
  ['东校门与花径',['fromwing','oval','eastpass','bank','canteenwalk','insidequad'],false],
  ['北中新图步行视角',['eastMain','arched','eastGarden','cross','wingway','twoLobes'],false],
  ['北中实拍校正后',['gate','office','lab','court','food','book','gym','training'],false],
  ['北中八处校正',['court','media','rear','training','gentle','clinic','shift','row'],false],
  ['北中楼梯与草坪',['curves','grass','bars','court2'],false],
  ['东站与浈江',['fore','street','rail','qt','quay','view'],false],
  ['新旧对照-站区',['fore','street','river'],true],
  ['新旧对照-校园',['office','food','book','gym'],true]
 ]){
  let html='<meta charset="utf-8"><style>*{box-sizing:border-box}html,body{margin:0;background:#102929;color:white;font-family:"Microsoft YaHei",sans-serif}header{display:flex;align-items:center;padding:0 24px;height:76px;font-weight:bold;font-size:29px;letter-spacing:1px}header span{margin-left:auto;font:16px Arial;color:#dae2d5}main{display:grid;grid-template-columns:1fr 1fr;gap:5px;padding:0 6px}div{position:relative}img{display:block;width:100%;height:auto}b{position:absolute;left:16px;bottom:14px;font-size:19px;border-left:4px solid #eec287;background:#09221edb;padding:6px 13px}footer{font-size:15px;color:#c5d7d2;padding:12px 22px}</style><header>韶关漫步 　'+title+'<span>'+(both?'左侧为 V1　 /　 右侧为 V2':'V2　　 /　　 3D 漫游截图')+'</span></header><main>'
  for(let k of idlist)for(let old of (both?[true,false]:[false])){
   html+='<div><img src="data:image/jpeg;base64,'+fs.readFileSync(shotPath(k,old),'base64')+'"><b>'+(both?(old?'V1　':'V2　'):'')+names[k]+'</b></div>'
  }
  html+='</main><footer>场景比例与细部含推算　 ·　 地图 © OpenStreetMap contributors　 ·　 天空与路面 Poly Haven</footer>'
  await page.setViewportSize({width:1620,height:720});await page.setContent(html,{waitUntil:'load'})
  await page.screenshot({path:out+'/'+title+'.jpg',quality:93,fullPage:true})
 }
}
function viewer(){
 const template=fs.readFileSync('checks/gallery.html','utf8')
 fs.writeFileSync('audit/新旧对照.html',template.replace('/*VIEWS*/',()=>JSON.stringify(views)))
}
;(async()=>{
 if(!process.argv.includes('v2'))await render(true)
 await render(false);viewer()
})().catch(e=>{console.error(e);process.exitCode=1})
