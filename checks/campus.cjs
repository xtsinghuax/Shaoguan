const {execute}=require('./testkit.cjs'),fs=require('node:fs'),es=require('esbuild')
es.buildSync({entryPoints:['campusLevels.js'],bundle:true,platform:'node',outfile:'temp/levels.cjs'})
const {academyHill:A,canteen:D,courts:C,exercise:E,dormStep:R,plazaStep:P,mediaFrame:M,library:L,eastGate:G,wingStair:W,roundV,flowerV,lowStand:B,field:F,seniorRoad:S}=require('../temp/levels.cjs')
const args=process.argv.slice(2)
const shots={
 roadmark:[...C.at(45.64,40.33),-.545,.053],
 rampmark:[...S.at(6.57,-.406),1.096,.073],
 southmark:[101.086,-172.33,-.211,.045],
 bend:[...S.at(4.2,-.58),1.096,.063],
 upRoad:[...S.at(42.3,-.78),1.096,.052],
 red:[201.92,-67.77,.129,.003],
 red2:[207.05,-131.76,3.06,-.052],
 clinicRoad:[...C.at(45.79,50.16),-.406,.039],
 tofood:[102.52,-168.3,-.252,.036],
 bleacher:[...B.at(0,9.91),.43,-.091],
 lower:[...B.at(-12.51,-16.79),-3.24,.037],
 fieldbird:[...F.at(-12,3),1.76,-.813,true],
 linking:[105.68,-35.19,3.02,.349],
 dome:[...M.at(0,31.66),1.093,.433],
 highDome:[...M.at(-1.48,13.73),1.041,-.64,true],
 flowers2:[...M.at(-2.53,33.51),.136,.045],
 beds:[...M.at(-2.53,31.9),.079,.052],
 court6:[140.7,-58.44,-1.326,-.147],
 east:[...G.at(0,-41.91),Math.PI-G.a,-.092],
 east2:[...G.at(-1.35,22.3),.069,.209],
 plaza:[...G.at(-27.5,33.16),.342,.161],
 central:[...G.at(2,-2),-.102,.276],
 round:[...G.at(-5.58,roundV-7.93),2.525,.038],
 shed:[...G.at(-83.1,19.05),1.62,.059],
 down:[...G.at(-31,-6),1.88,-.51,true],
 highgate:[...G.at(1,-32),2.32,-.64,true],
 hightrack:[...G.at(32,-71),1.49,-.59,true],
 wing:[...W.at(2,0),.281,.227],
 flowers:[...M.at(-.57,28.912),-.143,.059],
 back:[...M.at(-39,24.57),2.677,.007],
 stair:[...A.at(-1.58,53.6),-.036,.221],
 turn:[...A.at(3.01,26.71),.079,.254],
 hall:[...A.at(1.96,13.41),-.2,.168],
 dining:[...D.at(14.82,35.3),-.712,.123],
 pitch:[...C.at(44.26,18.26),2.837,.055],
 steps:[...C.at(36.25,62.3),-1.042,.107],
 office:[20.6,-31.5,1.507,.276],
 drive:[17.08,-40,1.035,.062],
 flags:[12.43,-32.22,-2.77,.104],
 path:[248.48,-103.46,1.576,.234],
 green:[248.27,-93.28,.05,.014],
 ramp:[132.96,-52.41,3.142,.201],
 grille:[114.64,-55.17,.921,.179],
 lab:[150.1,-100.2,2.321,.242],
 gym:[...E.at(-36.46,22.98),.61,.139],
 lane:[...E.at(-35.6,-10.1),-2.349,.083],
 rail:[...E.at(-30.83,19.16),-2.28,-.12],
 dorm:[...E.at(-35.61,-13.31),1.306,.287],
 sport:[...L.at(-10.36,30.07),-.233,.033],
 opposite:[...L.at(-10.27,-1.21),2.624,.002],
 angle:[...L.at(-17.8,28.13),.11,.026],
 bars2:[...L.at(-17.91,21.21),.478,.011],
 grove2:[78.46,-75.63,1.027,.05],
 frontGarden:[...M.at(0,39.15),1.093,.13],
 close:[...M.at(14.32,12.85),.28,.206],
 base:[253.26,-103.25,1.571,.027],
 grass:[280,-103.25,-1.57,.041],
 sideCourt:[133.1,-45.11,Math.PI,.49],
 clinic2:[...C.at(44.64,59.21),1.968,.19],
 qj:[...L.at(-23,14.8),-2.54,-.58,true],
 highclinic:[...C.at(42.68,75.4),1.07,-.37,true],
 highM:[...M.at(1,24.3),1.02,-.51,true],
 bars:[...L.at(-19,3.83),1.43,.054],
 media:[...M.at(0,35.31),-M.a,.213],
 arc:[...M.at(0,15.16),-M.a,.156],
 gardenfront:[...M.at(-16,40),1.42,.12],
 side:[...M.at(15.4,13.05),-.1,.167],
 flat:[...M.at(1.7,5.83),-2.047,-.3],
 lawn:[260.8,-103.25,1.482,.038],
 clinic:[...C.at(43.73,68.7),1.165,.194],
 gentle:[112.67,-125,.0,-.061],
 grove:[84.76,-79.46,1.014,.083],
 garden:[...R.at(-2,0),1.01,.056],
 campus:[133.6,-139.4,1.15,-.8,true],
 front:[-5.73,15.53,.356,-.6,true],
 upper:[...A.at(7,43),-.057,-.87,true],
 west:[...C.at(12,42),-.44,-.89,true]
}
execute(async({page,pause,shot,state})=>{
 await page.keyboard.press('h');await page.keyboard.press('b');await page.waitForFunction(()=>demo.get().school)
 let keys=args.length?args:Object.keys(shots)
 for(let name of keys){
  let v=shots[name]
  await page.evaluate(v=>{demo.setAerial(!!v[4]);demo.set(...v)},v)
  await shot('v-'+name)
  let s=await state()
  console.log(name,s.valid?'ok':'BAD',s.px.toFixed(2),s.pz.toFixed(2),s.height.toFixed(2),Math.hypot(s.cam[0]-s.px,s.cam[2]-s.pz).toFixed(1))
 }
 let html='<style>body{display:grid;margin:0;grid-template-columns:repeat(3,1fr);background:#182a2c}div{position:relative}img{display:block;width:100%}b{position:absolute;top:3px;left:5px;padding:2px;background:#0b1b2fab;color:white;font:14px Segoe UI}</style>'
 for(let k of keys)html+='<div><img src="data:image/jpeg;base64,'+fs.readFileSync('temp/v-'+k+'.jpg','base64')+'"><b>'+k+'</b></div>'
 await page.goto('about:blank');await page.setViewportSize({width:1230,height:253})
 await page.setContent(html);await page.screenshot({path:'temp/camlook.jpg',quality:93,fullPage:true})
},{width:1120,height:690})
