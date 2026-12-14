// Real pointer, keyboard, touchscreen and on-canvas jump tests. No external network services.
const {test}=require('./testkit.cjs'),fs=require('node:fs')
const offline=process.argv.includes('offline')
async function run(mobile){
 const name=(offline?'offline-':'web-')+(mobile?'touch':'desktop')
 await test(async({page,ms,assert,pause,state,served,shot})=>{
  const stats={name,ms,pins:[],corrections:[],initialBytes:served.reduce((s,r)=>s+r[1],0),initialFiles:served.map(r=>r[0])}
  const tap=async sel=>{let b=page.locator(sel);if(mobile)await b.tap();else await b.click()}
  const key=k=>page.keyboard.press(k)
  const ready=school=>page.waitForFunction(v=>demo.get().school===v&&document.querySelector('#boot').hidden&&!document.querySelector('#map').open,school,{timeout:45000})
  const coords=async([x,z])=>{
   const {x:l,y:t,width:w,height:h}=await page.locator('#chart').boundingBox(),s=Math.min(w/1000,h/810)
   const a=l+w/2+(x-500)*s,b=t+h/2+(z-405)*s
   if(mobile)await page.touchscreen.tap(a,b);else await page.mouse.click(a,b)
  }
  let initial=await state()
  assert(initial.school===mobile&&initial.valid)
  assert(!served.some(([p])=>p.includes(mobile?'townModel-':'school-')))
  if(mobile){
   const cdp=await page.context().newCDPSession(page)
   let p=await page.locator('#joystick').boundingBox()
   assert(p)
   const touch=(type,x,y)=>cdp.send('Input.dispatchTouchEvent',{type:'touch'+type,touchPoints:type==='End'?[]:[{x,y,id:0}]})
   await tap('#run');await touch('Start',p.x+p.width*.5,p.y+p.height*.5)
   await touch('Move',p.x+p.width*.5,p.y+2);await page.waitForTimeout(410);await touch('End')
   const after=await state()
   stats.joystickDistance=Math.hypot(after.px-initial.px,after.pz-initial.pz)
   assert(stats.joystickDistance>.7)
   await touch('Start',170,360);await touch('Move',211,422);await touch('End')
   await pause(3);assert(Math.abs((await state()).rot-initial.rot)>.11)
   await tap('#run');await tap('#view');assert((await state()).first)
   await tap('#air');assert((await state()).aerial)
   await tap('#view');assert(!(await state()).aerial)
   await tap('#info');await tap('#help .close')
  }else{
   await page.keyboard.down('Shift');await page.keyboard.down('w');await page.waitForTimeout(385)
   await page.keyboard.up('w');await page.keyboard.up('Shift')
   stats.keyboardDistance=initial.pz-(await state()).pz;assert(stats.keyboardDistance>.68)
   await page.mouse.move(600,360);await page.mouse.down();await page.mouse.move(675,311,{steps:3});await page.mouse.up()
   assert(Math.abs((await state()).rot-initial.rot)>.18)
   await key('v');assert((await state()).first)
   await key('g');assert((await state()).aerial)
   await page.mouse.wheel(0,-300);await pause(3);await key('Escape');assert(!(await state()).aerial)
   await key('i');assert(await page.locator('#help').isVisible());await key('Escape')
   await key('h');assert(await page.locator('body.clean').count());await key('Escape')
   await key('f');await page.waitForFunction(()=>document.fullscreenElement!==null,null,{timeout:4000});await key('f')
   await page.waitForFunction(()=>!document.fullscreenElement)
   await key('m');await key('1');await ready(false)
  }
  const groups=await page.evaluate(()=>demo.groups.map(({tab,pins,view},g)=>({tab,view,pins:pins.map((_,i)=>demo.pin(g,i))})))
  function goMap(){return tap('#mapBtn')}
  for(let m of (mobile?[1,2,0]:[0,2,1])){
   let {tab,view,pins}=groups[m]
   for(let pin of pins){
    await goMap();await tap('#'+tab)
    await coords([pin.cx,pin.cy]);await ready(m===1);await pause(2)
    let {px,pz,valid,aerial}=await state(),delta=Math.hypot(px-pin.x,pz-pin.z)
    assert(valid&&delta<.05,pin.name+' misplaced '+delta)
    assert.equal(aerial,['站台鸟瞰','综合楼俯瞰','小跑道俯瞰'].includes(pin.name))
    if(aerial&&m===1){
     const expected=pin.name==='综合楼俯瞰'?[234.8,36.84,-44.8]:[240.96,35.25,-61.78]
     const p=await state();assert(Math.hypot(...p.cam.map((x,j)=>x-expected[j]))<.08)
     if(mobile)await tap('#air');else await key('g')
     await pause(2);const q=await state()
     assert(!q.aerial&&q.valid&&Math.hypot(q.px-px,q.pz-pz)<.055)
    }
    stats.pins.push({name:pin.name,x:px,z:pz,delta})
   }
   console.log(name,tab,pins.length,'ok')
   const tests=m===0?[[0,-28],[-300,-31]]:m===1?[[42,-115],[181,-68],[496,-32],[58,-293]]:[[65,310],[61,262],[-218,474]]
   for(let [x,z] of tests){
    await goMap();await tap('#'+tab)
    const [s,u,v]=view,t0=Date.now()
    await coords([s*x+u,s*z+v]);await ready(m===1);await pause(2)
    let {px,pz,valid}=await state(),delta=Math.hypot(x-px,z-pz)
    assert(valid)
    const original=await page.evaluate(([x,z])=>demo.valid(x,z),[x,z])
    if(!original)assert(delta>.25,'unchanged obstacle')
    stats.corrections.push({tab,x,z,original,px,pz,ms:Date.now()-t0})
   }
   await goMap();await tap('#'+tab)
   if(mobile)await tap('#reset');else await key('r')
   let reset=await state();assert(reset.valid&&!reset.aerial)
   let target=mobile?pins[0]:groups[+(m===1)].pins[0]
   assert(Math.hypot(reset.px-target.x,reset.pz-target.z)<.2,tab+' reset')
  }
  const before=(await state()).school
  if(mobile)await tap('#change');else await key('b')
  await ready(!before);await pause(2);assert((await state()).valid)
  assert(stats.pins.length===groups.reduce((n,g)=>n+g.pins.length,0)&&stats.corrections.length===9)
  assert(!await page.evaluate(()=>demo.renderer.getContext().isContextLost()))
  fs.writeFileSync('temp/travel-'+name+'.json',JSON.stringify(stats,null,2))
  console.log(name,ms,'ms',stats.pins.length,'pins',stats.corrections.filter(t=>!t.original).length,'automatic corrections')
 },{web:!offline,campus:mobile,mobile,width:1440,height:900})
}
;(async()=>{
 if(!process.argv.includes('mobile'))await run(false)
 if(!process.argv.includes('desktop'))await run(true)
})().catch(e=>{console.error(e);process.exitCode=1})
