import {T,PI,scene,optimizeWeb,vec,env,glass,darkglass,prepare,flush,clamp,fade,rand,sky} from './base.js'
import {buildTown} from './townModel.js'
import {river,wave,water} from './streets.js'
import {insideTown,underDeck,onBridge,axial,worldHeight,bankLevel,crown,length,cityName,riverside} from './spatial.js'
import {hills} from './horizon.js'
import {createPerson} from './people.js'
const $=s=>document.getElementById(s)

import {school,setSite,setupSites,loading,culling,siteStarts,collisionSet,ground,exhibit,setupMap,light,destination,notify} from './districts.js'
import {allowed} from './schoolData.js'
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
function position(p,x,y,z,theta,cycle,weight,running){
 p.root.position.set(x,y,z);p.root.rotation.y=theta
 p.root.userData.pose(cycle,weight,running,time)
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
let topDeck=true,aerial=false,range=161,tilt=-.786,prevPitch=0
function at(x,z,r,upper=-999,top=topDeck){
 for(const a of collisionSet(x,z)){
  if(upper>a.height)continue
  if(!school&&a.surface===1&&(!top||!onBridge(x,z)))continue
  if(!school&&a.surface===2&&top&&onBridge(x,z))continue
  const dx=x-a.x,dz=z-a.z
  if(Math.abs(dx)>a.w+a.d+r||Math.abs(dz)>a.w+a.d+r)continue
  if(a.round){if(dx*dx+dz*dz<(a.w+r)**2)return true;continue}
  if(Math.abs(dx*a.cs-dz*a.sn)<a.w+r&&Math.abs(dx*a.sn+dz*a.cs)<a.d+r)return true
 }
 return false
}
function valid(x,z,r=.274,top=true){
 if(school)return allowed(x,z)&&!at(x,z,r)
 return insideTown(x,z,top,r)&&!at(x,z,r,-999,top)
}
function moveTo(x,z){
 if(school){if(valid(x,z)){px=x;pz=z};return}
 let top=true
 const before=onBridge(px,pz),after=onBridge(x,z)
 if(after){
  if(before)top=topDeck
  else{
   let [d,u]=axial(px,pz)
   if(d>.05&&d<length-.05)top=false
  }
 }else if(before&&topDeck){
  let [d,u]=axial(x,z)
  if(d>.02&&d<length-.02)return
 }
 if(!valid(x,z,.274,top))return
 if(Math.abs(worldHeight(x,z,top)-worldHeight(px,pz,topDeck))>.32)return
 px=x;pz=z;topDeck=top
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
 hgt=ground(px,pz,topDeck);zoom=5.05;phase=0;amount=0;stop();cameraDistance=zoom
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
 facing=-rot;hgt=ground(px,pz,topDeck);cameraDistance=zoom;phase=0;amount=0;stop()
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
 if(aerial){prevPitch=pitch;pitch=tilt;range=school?148:167}
 else{tilt=pitch;pitch=prevPitch}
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
 const steps=Math.max(1,Math.ceil(sp*dt/.09))
 for(let i=0;i<steps;i++){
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
 const y=ground(px,pz,topDeck)+.009
 hgt+=(y-hgt)*(1-Math.exp(-dt*19))
 position(player,px,y,pz,facing,phase,amount,running)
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
  if(at(qx,qz,.115,ey)||(!school&&((qz< -5.36&&qz> -52&&qx>-60&&qx<75)||(qz< -2.58&&qz> -5.36&&ey>3.21&&Math.abs(qx+1)>6.2&&qx<75&&qx>-60)||(!topDeck&&underDeck(qx,qz)&&ey>crown(axial(qx,qz)[0])-1.17)))){
   reach=Math.max(0,l-.19);break
  }
 }
 cameraDistance=Math.min(reach,cameraDistance+(zoom-cameraDistance)*(1-Math.exp(-dt*10)))
 let d=first||cameraDistance<1.31?0:cameraDistance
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
  if(e.code.startsWith('Arrow'))e.preventDefault()
  keys.add(e.code)
  if(e.repeat)return
  switch(e.code){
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
  rot+=(e.clientX-mouse.x)*t;pitch=clamp(pitch-(e.clientY-mouse.y)*t,aerial?-1.53:-.89,aerial?-.38:1.37)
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
 $('run').onclick=()=>{$('run').classList.toggle('active',walkRun=!walkRun)}
}
let res=1
function resize(){
 const a=innerWidth/innerHeight
 camera.aspect=a;camera.fov=clamp(58+Math.max(0,1.22-a)*27,55,85);camera.updateProjectionMatrix()
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.6,Math.sqrt(2360000/(innerWidth*innerHeight)))*res)
 renderer.setSize(innerWidth,innerHeight,false)
}
const preFrame=()=>new Promise(r=>requestAnimationFrame(r))
async function run(){
 renderer=new T.WebGLRenderer({canvas:main,antialias:true,stencil:true,powerPreference:'high-performance',alpha:false})
 const {shadowMap}=renderer
 shadowMap.enabled=true;shadowMap.type=T.PCFSoftShadowMap;shadowMap.autoUpdate=false
 resize();addEventListener('resize',resize)
 optimizeWeb();await prepare()
 const sun=new T.DirectionalLight(0xffedd3,3.06)
 sun.target.position.set(1,0,69)
 sun.position.copy(sunDir).multiplyScalar(175).add(sun.target.position)
 const shadow=sun.shadow;shadow.mapSize.setScalar(Math.min(matchMedia('(pointer:coarse)').matches?2048:4096,renderer.capabilities.maxTextureSize))
 Object.assign(shadow.camera,{near:30,far:530,left:-143,right:143,top:134,bottom:-134})
 shadow.camera.updateProjectionMatrix();shadow.normalBias=.043;shadow.bias=-.00014
 sun.castShadow=true;scene.add(sun,sun.target,new T.HemisphereLight(0xddeaff,0xcac5c4,1.45))
 const rim=new T.DirectionalLight(0xd9edff,.46);rim.position.set(30,45,-90);scene.add(rim)
 scene.fog=new T.FogExp2(0xd5e6f2,.00268)
 $('status').textContent='正在布置站房与街道…'
 await preFrame()
 const startOfWorld=scene.children.length
 buildTown(['station','square'])
 $('status').textContent='正在连接曲江桥与滨江步道…'
 await preFrame()
 buildTown(['qujiang']);river()
 $('status').textContent='正在补齐站台和两岸街区…'
 await preFrame()
 buildTown(['town','railway']);hills();flush()
 $('status').textContent='正在生成日照和玻璃倒影…'
 await preFrame()
 const glassMeshes=scene.children.filter(o=>o.material===glass||o.material===darkglass)
 for(let o of glassMeshes)o.visible=false
 const cc=new T.CubeCamera(.7,1200,env);cc.position.set(-1,3.75,1.48)
 shadowMap.needsUpdate=true;cc.update(renderer,scene)
 for(let o of glassMeshes)o.visible=true
 setupSites(startOfWorld,sun,renderer)
 player=human(0);crowd();home();inputs();updateCrowd()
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
  tick+=dt;update(dt);culling(px,pz,aerial);light(px,pz);updateCrowd();wave.value=time;water.visible=!school&&(aerial||pz>29&&pz<635)
  if(tick>.07){setLabel();tick=0}
  renderer.render(scene,camera)
 }
 renderer.render(scene,camera)
 $('boot').hidden=true;main.focus()
 requestAnimationFrame(frame)
 if(location.hash==='#test')window.demo={collisionSet,moveTo,setAerial,near:(x,z)=>destination(x,z,valid),home,transfer,setSite,get:()=>({school,aerial,px,pz,rot,pitch,first,time,fps:ac/elapsed,progress:amount,render:renderer.info.render,topDeck,valid:valid(px,pz,.274,topDeck),height:ground(px,pz,topDeck),cam:camera.position.toArray()}),valid,scene,renderer,set:(x,z,a,p=.04)=>{topDeck=true;px=x;pz=z;rot=a;pitch=p;facing=-rot;hgt=ground(x,z);cameraDistance=zoom;update(0);setLabel()},camera,update}
}
run().catch(e=>{console.error(e);$('status').textContent='无法启动场景，请用启用硬件加速的 Chrome 或 Edge 浏览器打开。 '+e.message})
