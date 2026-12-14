import {T,PI,scene,optimizeWeb,vec,env,glass,darkglass,prepare,flush,clamp,fade,rand,sky} from './base.js'
import {groups,pin} from './atlas.js'
let water,wave
import {east,west,insideTown,underDeck,onBridge,axial,worldHeight,bankLevel,crown,length,cityName,riverside} from './spatial.js'
import {hills} from './horizon.js'
import {createPerson} from './people.js'
const $=s=>document.getElementById(s)

import {school,setSite,setupSites,loading,culling,siteStarts,collisionSet,ground,exhibit,setupMap,light,destination,notify} from './districts.js'
import {allowed} from './schoolData.js'
import {nearStudy,studyHeight,studyCamera,clearance,studyLabel} from './studyDeck.js'
let displayMap
const main=$('world'),camera=new T.PerspectiveCamera(58,1,.09,1980)
let renderer,player,time=0,hidden=false,first=false,zoom=5.05,rot=0,pitch=0,px=0,pz=0,moveX=0,moveZ=0,facing=0,amount=0,phase=0,hgt=0,walkRun=false,mouse=null,cameraDistance=5
let sunDir=vec(-1.02,1,.94),ctx=false
const people=[], keys=new Set(),pressed=(...a)=>a.some(k=>keys.has(k)),dialog=()=>document.querySelector('dialog[open]')
const shad=new T.MeshBasicMaterial({color:0x15192a,transparent:true,opacity:.35,stencilWrite:true,stencilRef:0,stencilFunc:T.EqualStencilFunc,stencilZPass:T.IncrementStencilOp,side:T.DoubleSide,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,forceSinglePass:true})
const shadeMat=new T.MeshBasicMaterial({map:fade,transparent:true,depthWrite:false,opacity:.74,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1})
function human(i){
 const root=createPerson(i);scene.add(root)
 let body;root.traverse(o=>{if(o.isSkinnedMesh)body=o;if(o.isMesh){o.castShadow=false;o.receiveShadow=true}})
 let shadow=new T.SkinnedMesh(body.geometry,shad)
 shadow.bindMode=T.DetachedBindMode
 shadow.bind(body.skeleton,new T.Matrix4())
 shadow.matrixAutoUpdate=false;shadow.frustumCulled=false
 let ao=new T.Mesh(new T.PlaneGeometry(1.08,.86),shadeMat);ao.rotation.x=-PI/2
 scene.add(shadow,ao)
 return {root,shadow,ao}
}
function position(p,x,y,z,theta,cycle,weight,running,air=0){
 p.root.position.set(x,y+air,z);p.root.rotation.y=theta
 p.root.userData.pose(cycle,weight,running,time,Math.min(1,air*2.35))
 if(p===player)p.ao.scale.setScalar(1+air*.23)
 p.ao.position.set(x,y+.014,z)
 const {x:k,y:v,z:m}=sunDir
 p.shadow.matrix.set(1,-k/v,0,k*y/v, 0,0,0,y+.011, 0,-m/v,1,m*y/v, 0,0,0,1)
 p.shadow.matrixWorldNeedsUpdate=true
}
function crowd(){
 const paths=[
  [-12.34,22,-12.34,76],[4.17,83,4.17,26],[11.1,54,11.1,28],[-7.8,96,-7.8,39],
  [-19.59,6.44,14.12,6.44],[12.25,13.3,-30,13.3],[-16,1.71,15,1.71],
  [13.45,15.5,-22,15.5],[-35.2,19,-53,17],[-41,51,-74,51],
  [21.11,33,31.4,33],[36,17.22,61,17.22],[77,46,77,105],
  [-13,171,49,179],[24.41,13.2,52,13.2],[-43,2.1,-11,2.1],[-.13,1.36,-.13,1.36],[1.84,-1.26,1.84,-1.26],
  [-8,19.58,-8,19.58],[-7.12,19.11,-7.12,19.11],[15.81,25.64,15.81,80]
 ]
 for(let i=0;i<paths.length;i++){
  let [x,z,X,Z]=paths[i],l=Math.hypot(X-x,Z-z)
  people.push({...human(1+i%6),x,z,dx:X-x,dz:Z-z,l,shift:rand(),speed:.93+rand()*.45})
 }
}
function updateCrowd(){
 for(const p of people){
  if(school){p.root.visible=p.ao.visible=p.shadow.visible=false;continue}
  let t=(p.shift+(p.l?time*p.speed/(p.l*2):0))%1,f=t<.5?t*2:2-2*t
  let x=p.x+p.dx*f,z=p.z+p.dz*f
  if(Math.hypot(x-px,z-pz)>90){p.root.visible=p.ao.visible=p.shadow.visible=false;continue}
  p.root.visible=p.ao.visible=p.shadow.visible=true
  let theta=p.l?Math.atan2(-p.dx,-p.dz)+(t<.5?0:PI):p.shift*2*PI
  position(p,x,ground(x,z)+.009,z,theta,2*PI*(p.shift+time*p.speed/1.36),p.l?1:0,false)
 }
}
let topDeck=true,aerial=false,photoFov=0,range=161,tilt=-.786,prevPitch=0
// The position of the supporting surface is independent of the feet while airborne.
// The same x,z can lie on the plaza, under the high end of a stair or on four upper levels.
let floorY=0,footY=0,vy=0,jumping=false,onKerb=false
const gravity=9.81,launch=3.54
function settle(){
 floorY=footY=ground(px,pz,topDeck)
 vy=0;jumping=false;onKerb=false
}
function jump(){
 if(jumping||aerial||loading||dialog()||!player)return
 jumping=true;vy=launch
}
function gravityStep(dt){
 if(!jumping){footY=floorY;return}
 footY+=vy*dt-.5*gravity*dt*dt;vy-=gravity*dt
 if(school){
  const stop=floorY+clearance(px,pz,floorY)
  if(footY>stop){footY=stop;vy=Math.min(0,vy)}
 }
 if(footY<=floorY+.00001&&vy<=0){footY=floorY;vy=0;jumping=false}
}
function obstacle(x,z,r,upper=-999,top=topDeck,all=false){
 let max=-Infinity
 for(const a of collisionSet(x,z)){
  if(upper>a.height)continue
  if(!school&&a.surface===1&&(!top||!onBridge(x,z)))continue
  if(!school&&a.surface===2&&top&&onBridge(x,z))continue
  const dx=x-a.x,dz=z-a.z
  if(Math.abs(dx)>a.w+a.d+r||Math.abs(dz)>a.w+a.d+r)continue
  if(a.round?dx*dx+dz*dz<(a.w+r)**2:Math.abs(dx*a.cs-dz*a.sn)<a.w+r&&Math.abs(dx*a.sn+dz*a.cs)<a.d+r){
   if(!all)return a.height
   max=Math.max(max,a.height)
  }
 }
 return max
}
function at(x,z,r,upper=-999,top=topDeck){
 return obstacle(x,z,r,upper,top)>-Infinity
}
function valid(x,z,r=.274,top=true,from=null){
 if(school){
  const y=studyHeight(x,z,from,r)
  if(y===null?!allowed(x,z):!Number.isFinite(y))return false
 }else if(!insideTown(x,z,top,r))return false
 return !at(x,z,r,from==null?-999:from+.002,top)
}
function moveTo(x,z){
 if(x===px&&z===pz)return
 let top=true,y
 if(school){
  const p=studyHeight(x,z,floorY)
  if(p===null){
   if(!allowed(x,z))return
   y=ground(x,z)
  }else{
   if(!Number.isFinite(p))return
   y=p
   if(jumping&&footY-y>clearance(x,z,y)+.038)return
  }
 }else{
  const before=onBridge(px,pz),after=onBridge(x,z)
  if(after){
   if(before)top=topDeck
   else{
    const [d]=axial(px,pz)
    if(d>.05&&d<length-.05)top=false
   }
  }else if(before&&topDeck){
   const [d]=axial(x,z)
   if(d>.02&&d<length-.02)return
  }
  if(!insideTown(x,z,top,.274))return
  y=worldHeight(x,z,top)
 }
 // Low kerbs may be cleared, but a wall, tree or rail cannot be climbed by repeated jumps.
 const high=obstacle(x,z,.274,-999,top,jumping||onKerb)
 const kerb=high>-Infinity
 if(kerb){
  if(!(jumping||onKerb)||high>y+.699||high>footY+.003||high<y+.008)return
  y=high
 }
 const dy=y-floorY
 if(dy>=.32&&(!jumping||dy>.699||y>footY+.002))return
 if(dy<=-.32){
  if(!(jumping||onKerb)||dy<-.76)return
  if(!jumping){jumping=true;vy=0}
 }
 px=x;pz=z;topDeck=top;onKerb=kerb;floorY=y
 if(!jumping)footY=y
 else if(footY<y){footY=y;vy=0;jumping=false}
}
function stop(){keys.clear();moveX=moveZ=0;mouse=null;$('knob').style.transform=''}
function home(i=0){
 if(aerial)setAerial(false)
 $('toast').hidden=true
 topDeck=true
 let s=siteStarts[+school][i]
 const p=destination(s[1],s[2],valid,.279)||[s[1],s[2]]
 px=p[0];pz=p[1];rot=s[3];pitch=s[4];facing=-rot
 setView(false);if(s[5]==='aerial'){prevPitch=.05;tilt=-.79;setAerial(true);prevPitch=.067};light(px,pz)
 settle();hgt=floorY;zoom=5.05;phase=0;amount=0;stop();cameraDistance=zoom
 if(Array.isArray(s[5])){
  // Orbit around a walkable landing. Returning to ground never drops the player onto the rooftop.
  let [x,y,z,f]=s[5],dx=px-x,dz=pz-z,dy=hgt+1.609-y
  setAerial(true);photoFov=f;rot=Math.atan2(dx,-dz)
  pitch=Math.atan2(dy,Math.hypot(dx,dz));range=Math.hypot(dx,dy,dz)
  updateLens()
 }
 if(i===0)setView(false)
 update(0);setLabel()
}
function transfer(x,z,change){
 if(aerial)setAerial(false)
 $('toast').hidden=true
 px=x;pz=z;topDeck=true
 if(change)rot=0
 pitch=.035
 if(change)setView(false)
 facing=-rot;settle();hgt=floorY;cameraDistance=zoom;phase=0;amount=0;stop()
 light(px,pz);update(0);setLabel()
}
function setView(value){
 if(aerial)setAerial(false)
 first=value;$('mode').textContent=first?'第一人称':'第三人称'
 cameraDistance=first?0:zoom
}
function setAerial(value){
 if(value===aerial)return
 aerial=value
 if(aerial){prevPitch=pitch;pitch=tilt;range=school?148:167;footY=floorY;jumping=false;vy=0}
 else{
  tilt=photoFov?-.786:pitch;pitch=prevPitch
  if(photoFov){photoFov=0;updateLens()}
 }
 $('leap').disabled=aerial
 $('air').classList.toggle('on',aerial)
 $('air').setAttribute('aria-pressed',String(aerial))
 $('air').querySelector('span').textContent=aerial?'落地':'鸟瞰'
 renderer.shadowMap.needsUpdate=true
}
function update(dt){
 let dx=moveX+Number(pressed('KeyD','ArrowRight'))-Number(pressed('KeyA','ArrowLeft'))
 let dz=moveZ+Number(pressed('KeyW','ArrowUp'))-Number(pressed('KeyS','ArrowDown'))
 let running=pressed('ShiftLeft','ShiftRight')||walkRun,sp=running?5.02:1.83
 rot+=dt*1.82*(Number(pressed('KeyE'))-Number(pressed('KeyQ')))
 let cs=Math.cos(rot),sn=Math.sin(rot),m=Math.max(1,Math.hypot(dx,dz)),vx=(dx*cs+dz*sn)*sp*dt/m,vz=(dx*sn-dz*cs)*sp*dt/m
 const ox=px,oz=pz
 const steps=Math.max(1,Math.ceil(sp*dt/.09),jumping?Math.ceil(dt*90):0)
 for(let i=0;i<steps;i++){
  gravityStep(dt/steps)
  moveTo(px+vx/steps,pz)
  moveTo(px,pz+vz/steps)
 }
 let dist=Math.hypot(px-ox,pz-oz)
 if(dist>.000001){
  let a=Math.atan2(ox-px,oz-pz)-facing
  facing+=Math.atan2(Math.sin(a),Math.cos(a))*(1-Math.exp(-dt*17))
 }
 phase+=dist*PI*2/(running?2.3:1.38)
 amount+=(clamp(dist/(sp*dt||1))-amount)*(1-Math.exp(-dt*15))
 const y=floorY+.009,air=Math.max(0,footY-floorY)
 hgt+=(y+air-hgt)*(1-Math.exp(-dt*(jumping?31:19)))
 position(player,px,y,pz,facing,phase,amount,running,air)
 if(aerial){
  player.root.visible=player.shadow.visible=true
  let ahead=range*Math.cos(pitch)
  camera.position.set(px-ahead*sn,hgt+1.6-range*Math.sin(pitch),pz+ahead*cs)
  camera.rotation.set(pitch,-rot,0,'YXZ')
  return
 }
 let reach=zoom
 for(let l=.12;l<=zoom;l+=.115){
  let qx=px-l*sn,qz=pz+l*cs,ey=hgt+1.62+.077*l-Math.min(0,pitch)*l*.9
  if(school&&studyCamera(qx,qz,ey,.115)||at(qx,qz,.115,ey)||(!school&&((qz< -5.36&&qz> -52&&qx>-60&&qx<75)||(qz< -2.58&&qz> -5.36&&ey>3.21&&Math.abs(qx+1)>6.2&&qx<75&&qx>-60)||(!topDeck&&underDeck(qx,qz)&&ey>crown(axial(qx,qz)[0])-1.17)))){
   reach=Math.max(0,l-.19);break
  }
 }
 cameraDistance=Math.min(reach,cameraDistance+(zoom-cameraDistance)*(1-Math.exp(-dt*10)))
 let d=first||cameraDistance<1.98?0:cameraDistance
 player.root.visible=d>0;player.shadow.visible=true
 let camH=d?Math.min(1.88,.371*d+.08)+.028*d+Math.max(0,-pitch-.02)*d*.92:1.636+.021*Math.sin(phase*2)*amount
 let angle=d?clamp(pitch,-.85,1.34):pitch
 if(d&&pitch>.155){camH=Math.max(.77,camH-(pitch-.155)*.98*d)}
 if(d&&d<3.85){angle=clamp(angle-.073*(3.85-d),-.89,1.35)}
 camera.position.set(px-d*sn,Math.max(hgt+camH,ground(px-d*sn,pz+d*cs,topDeck&&(!onBridge(px-d*sn,pz+d*cs)||onBridge(px,pz)))+.39),pz+d*cs)
 camera.rotation.set(angle,-rot,0,'YXZ')
}
function setLabel(){
 exhibit(px,pz,rot)
 if(school&&nearStudy(px,pz))$('area').textContent=studyLabel(px,pz,floorY)
}
function openModal(id){
 if(dialog()){dialog().close();return}
 stop()
 if(id==='map')displayMap()
 $(id).showModal()
}
function fullScreen(){
 if(document.fullscreenElement)document.exitFullscreen()
 else document.documentElement.requestFullscreen?.().catch(()=>{})
}
function hide(v){hidden=v;document.body.classList.toggle('clean',v)}
function inputs(){
 document.querySelectorAll('.close').forEach(b=>b.onclick=()=>b.closest('dialog').close())
 for(let d of document.querySelectorAll('dialog')){
  d.addEventListener('click',e=>{if(e.target===d){let r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}})
  d.onclose=()=>main.focus({preventScroll:true})
 }
 displayMap=setupMap(()=>[px,pz,rot],home,valid,transfer)
 $('view').onclick=()=>setView(!first)
 $('air').onclick=()=>setAerial(!aerial)
 $('info').onclick=()=>openModal('help')
 $('full').onclick=fullScreen
 $('miniWrap').onclick=$('mapBtn').onclick=()=>openModal('map')
 window.addEventListener('keydown',e=>{
  if(loading||e.altKey||e.metaKey||e.ctrlKey)return
  if(dialog()){
   if(e.key==='Escape')return
   if(e.code==='KeyR'){dialog().close();home();return}
   if(e.code==='KeyM'||e.code==='KeyI'){dialog().close();return}
   if($('map').open&&/^[1-9]$/.test(e.key))$('jumps').children[Number(e.key)-1]?.click()
   return
  }
  if(e.code.startsWith('Arrow')||e.code==='Space')e.preventDefault()
  keys.add(e.code)
  if(e.repeat)return
  switch(e.code){
   case 'Space':jump();break
   case 'KeyB':$('change').click();break
   case 'KeyG':setAerial(!aerial);break
   case 'KeyV':setView(!first);break
   case 'KeyM':openModal('map');break
   case 'KeyI':openModal('help');break
   case 'KeyF':fullScreen();break
   case 'KeyH':hide(!hidden);break
   case 'KeyR':home();break
   case 'Escape':if(aerial)setAerial(false);hide(false);break
  }
 })
 window.addEventListener('keyup',e=>keys.delete(e.code));window.addEventListener('blur',stop)
 main.oncontextmenu=e=>e.preventDefault()
 main.onpointerdown=e=>{main.setPointerCapture(e.pointerId);mouse={id:e.pointerId,x:e.clientX,y:e.clientY}}
 main.onpointermove=e=>{
  if(mouse?.id!==e.pointerId)return
  const t=e.pointerType==='touch'?.006:.0043
  rot+=(e.clientX-mouse.x)*t;pitch=clamp(pitch-(e.clientY-mouse.y)*t,aerial?-1.53:-.89,aerial?(photoFov?-.162:-.38):1.37)
  mouse.x=e.clientX;mouse.y=e.clientY
 }
 main.onpointerup=main.onpointercancel=()=>mouse=null
 main.onwheel=e=>{if(aerial)range=clamp(range+e.deltaY*.174,62,362);else zoom=clamp(zoom+e.deltaY*.004,2.87,9);e.preventDefault()}
 let stick=$('joystick')
 function push(e){
  let r=stick.getBoundingClientRect(),x=e.clientX-r.left-r.width*.5,y=e.clientY-r.top-r.height*.5,l=Math.max(35,Math.hypot(x,y))
  moveX=x/l;moveZ=-y/l
  $('knob').style.transform='translate('+moveX*35+'px,'+-moveZ*35+'px)'
 }
 stick.onpointerdown=e=>{stick.setPointerCapture(e.pointerId);push(e)}
 stick.onpointermove=e=>{if(stick.hasPointerCapture(e.pointerId))push(e)}
 stick.onpointerup=stick.onpointercancel=()=>{moveX=moveZ=0;$('knob').style.transform=''}
 $('leap').onpointerdown=e=>{e.preventDefault();jump()}
 $('leap').onclick=e=>{if(!e.detail)jump()}
 $('run').onclick=()=>{$('run').classList.toggle('active',walkRun=!walkRun)}
}
let res=1
function updateLens(){
 const a=innerWidth/innerHeight
 camera.aspect=a;camera.fov=clamp((photoFov||58)+Math.max(0,1.22-a)*27,37,85);camera.updateProjectionMatrix()
}
function resize(){
 updateLens()
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.6,Math.sqrt(2360000/(innerWidth*innerHeight)))*res)
 renderer.setSize(innerWidth,innerHeight,false)
}
const riverBounds=[],frustum=new T.Frustum(),viewProjection=new T.Matrix4()
function riverInView(){
 if(school||!aerial&&(pz<29||pz>635))return false
 camera.updateMatrixWorld()
 frustum.setFromProjectionMatrix(viewProjection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
 for(let box of riverBounds)if(frustum.intersectsBox(box))return true
 return false
}
async function makeCity(pause){
 for(let x=-735;x<735;x+=35){
  const a=Math.min(east(x),east(x+35))-6,b=Math.max(west(x),west(x+35))+6
  riverBounds.push(new T.Box3(vec(x,-8.91,a),vec(x+35,-8.72,b)))
 }
 const {buildTown,river,riverState}=await import('./townModel.js')
 await pause('布置站房与街道')
 buildTown(['station','square'])
 await pause('连接曲江桥与滨江步道')
 buildTown(['qujiang']);river()
 ;({water,wave}=riverState())
 await pause('补齐站台和两岸街区')
 buildTown(['town','railway']);hills();flush()
 await pause('生成日照和玻璃倒影')
}
async function run(){
 renderer=new T.WebGLRenderer({canvas:main,antialias:true,stencil:true,powerPreference:'high-performance',alpha:false})
 const {shadowMap}=renderer
 shadowMap.enabled=true;shadowMap.type=T.PCFSoftShadowMap;shadowMap.autoUpdate=false
 resize();addEventListener('resize',resize)
 optimizeWeb();await prepare()
 const sun=new T.DirectionalLight(0xffedd3,3.06)
 sun.target.position.set(1,0,69)
 sun.position.copy(sunDir).multiplyScalar(175).add(sun.target.position)
 camera.layers.enable(1);sun.shadow.camera.layers.enable(1)
 const shadow=sun.shadow;shadow.mapSize.setScalar(Math.min(matchMedia('(pointer:coarse)').matches?2048:4096,renderer.capabilities.maxTextureSize))
 Object.assign(shadow.camera,{near:30,far:530,left:-143,right:143,top:134,bottom:-134})
 shadow.camera.updateProjectionMatrix();shadow.normalBias=.043;shadow.bias=-.00014
 sun.castShadow=true;scene.add(sun,sun.target,new T.HemisphereLight(0xddeaff,0xcac5c4,1.45))
 const rim=new T.DirectionalLight(0xd9edff,.46);rim.position.set(30,45,-90);scene.add(rim)
 scene.fog=new T.FogExp2(0xd5e6f2,.00268)
 const query=new URLSearchParams(location.search)
 const campus=query.get('site')==='school'||location.hash==='#beijiang'
 setupSites(sun,renderer,makeCity,stop)
 await setSite(campus)
 const point=Number(query.get('point'))
 player=human(0);if(!campus)crowd()
 home(Number.isInteger(point)&&siteStarts[+school][point]?point:0);inputs();updateCrowd()
 let last=performance.now(),tick=0,ac=0,elapsed=0
 function frame(now){
  requestAnimationFrame(frame)
  if(document.hidden||loading||dialog()){last=now;return}
  let raw=(now-last)*.001,dt=clamp(raw,0,.095);last=now;time+=dt
  if(time>1&&raw<.35&&raw>0){elapsed+=raw;ac++}
  if(ac>45){
   if(elapsed/ac>.036&&res>.67){res=Math.max(.67,res-.14);resize()}
   ac=elapsed=0
  }
  if(!school&&!people.length)crowd()
  tick+=dt;update(dt);culling(px,pz,aerial);light(px,pz);updateCrowd()
  if(water){wave.value=time;water.visible=riverInView()}
  if(tick>.07){setLabel();tick=0}
  renderer.render(scene,camera)
 }
 renderer.render(scene,camera)
 $('boot').hidden=true;main.focus()
 requestAnimationFrame(frame)
 if(location.hash==='#test')window.demo={pin,groups,ground,collisionSet,moveTo,setAerial,near:(x,z)=>destination(x,z,valid),home,transfer,setSite,get:()=>({school,aerial,px,pz,rot,pitch,first,time,fps:ac/elapsed,progress:amount,render:renderer.info.render,topDeck,valid:valid(px,pz,.274,topDeck,floorY),height:floorY,footY,jumping,vy,onKerb,cam:camera.position.toArray()}),valid,scene,renderer,player:player.root,set:(x,z,a,p=.04)=>{topDeck=true;px=x;pz=z;rot=a;pitch=p;facing=-rot;hgt=ground(x,z);cameraDistance=zoom;settle();update(0);setLabel()},camera,update,jump}
}
run().catch(e=>{console.error(e);$('boot').hidden=false;$('status').textContent='无法启动场景，请用启用硬件加速的 Chrome 或 Edge 浏览器打开。 '+e.message})
