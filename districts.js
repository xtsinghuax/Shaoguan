import {T,PI,scene,vec,obstacles,newAtlas,env,glass,darkglass} from './base.js'
import {studyHeight} from './studyDeck.js'
import {schoolStarts,schoolLabel} from './schoolData.js'
import {worldHeight,cityName} from './spatial.js'
import {walkHeight} from './terrain.js'
import {avenueX,mediaFrame as M,field as F,seniorRoad as H} from './campusLevels.js'
import {chartHit,drawMap,siteStarts,groups,where} from './atlas.js'
export {siteStarts}
const $=s=>document.getElementById(s)
export let school=false,loading=false
let sun,renderer,ambient,oldX=1,oldZ=69,current,preview=0,toastTimer
const worlds=[]
const coarse=matchMedia('(pointer:coarse)').matches
const next=()=>new Promise(ok=>requestAnimationFrame(ok))
function index(items){
 let grid=new Map()
 for(let a of items){
  let u=Math.abs(a.w*a.cs)+Math.abs(a.d*a.sn)+1,v=Math.abs(a.d*a.cs)+Math.abs(a.w*a.sn)+1
  for(let i=Math.floor((a.x-u)/6);i<=Math.floor((a.x+u)/6);i++)
  for(let j=Math.floor((a.z-v)/6);j<=Math.floor((a.z+v)/6);j++){
   let key=i*2048+j,list=grid.get(key);if(!list)grid.set(key,list=[]);list.push(a)
  }
 }
 return grid
}
function assemble(start){
 let root=new T.Group()
 root.add(...scene.children.slice(start));scene.add(root);root.visible=false
 const meshes=[]
 root.traverse(o=>{
  if(!o.isMesh||o.isReflector||o.isSkinnedMesh)return
  if(o.material?.name==='ZhenJiang')return
  const g=o.geometry
  if(!g.boundingSphere)g.computeBoundingSphere()
  const b=o.isInstancedMesh?o.boundingSphere:g.boundingSphere
  // Layer 1 remains visible from the street and to the sun, but is absent from the river reflection.
  if(o.userData.maxDistance||g.userData.farCount||o.material?.transparent||o.material?.isMeshBasicMaterial&&b.radius<129)o.layers.set(1)
  meshes.push({o,x:b.center.x,z:b.center.z,r:b.radius,max:o.userData.maxDistance||0,cast:o.castShadow})
 })
 return {root,grid:index(obstacles.splice(0)),meshes,viewX:Infinity,viewZ:Infinity,viewH:-1}
}
let buildCity,stopMoving
export function setupSites(s,r,makeCity,stop){
 sun=s;renderer=r;buildCity=makeCity;stopMoving=stop
 ambient=scene.children.find(o=>o.isHemisphereLight)
}
export function collisionSet(x,z){return current.grid.get(Math.floor(x/6)*2048+Math.floor(z/6))||[]}
export function culling(x,z,aerial=false){
 if(Math.abs(x-current.viewX)<7.2&&Math.abs(z-current.viewZ)<7.2&&current.viewH===aerial)return
 current.viewX=x;current.viewZ=z;current.viewH=aerial
 for(let item of current.meshes){
  const {o,r,cast,max}=item
  const dx=x-item.x,dz=z-item.z,d=dx*dx+dz*dz
  const limit=max?(coarse?.84:1)*max:school?(aerial?613:coarse?328:455):coarse?568:727
  o.visible=d<(r+limit)**2
  const g=o.geometry
  if(g.userData.farCount)g.setDrawRange(0,d>(r+(coarse?56:82))**2?g.userData.farCount:Infinity)
  if(cast)o.castShadow=d<(r+(coarse?135:172))**2
 }
}
export function light(x,z){
 if(Math.abs(x-oldX)>58||Math.abs(z-oldZ)>65){
  sun.target.position.set(x,0,z);sun.position.set(x-178.5,175,z+164.5)
  oldX=x;oldZ=z;renderer.shadowMap.needsUpdate=true
 }
}
function reflection(){
 const hide=[]
 scene.traverseVisible(o=>{
  if(o.isMesh&&(o.material===glass||o.material===darkglass||o.isReflector||o.isSkinnedMesh||o.material?.transparent))hide.push(o)
 })
 for(let o of hide)o.visible=false
 const cc=new T.CubeCamera(.7,1200,env);cc.layers.enable(1)
 if(school)cc.position.set(227,13.92,-104)
 else cc.position.set(-1,3.75,1.48)
 renderer.shadowMap.needsUpdate=true
 cc.update(renderer,scene)
 for(let o of hide)o.visible=true
 renderer.shadowMap.needsUpdate=true
}
export async function setSite(v,after=()=>{}){
 if(loading)return false
 if(current&&school===v){after();return true}
 stopMoving()
 const start=scene.children.length
 if(!worlds[+v]){
  loading=true
  const pause=async title=>{$('status').textContent=title+'…';await next()}
  $('boot').hidden=false
  await pause(v?'正在构建北江中学校园':'正在构建韶关东站')
  try{
   newAtlas(v)
   if(v){
    const {campusModel}=await import('./school.js')
    await next();await campusModel(pause)
   }else await buildCity(pause)
   worlds[+v]=assemble(start)
  }catch(e){
   loading=false
   if(!current)throw e
   for(let obj of scene.children.slice(start)){obj.removeFromParent();obj.geometry?.dispose()}
   obstacles.length=0
   console.error(e);$('boot').hidden=true;notify('区域资源加载失败，请重试');return false
  }
 }
 $('toast').hidden=true;school=v
 if(current)current.root.visible=false
 current=worlds[+v];current.root.visible=true
 oldX=-999;oldZ=-999
 ambient.intensity=v?1.55:1.45
 $('district').textContent=v?'广东北江中学':'韶关东站';$('other').textContent=v?'去东站':'去北中'
 after()
 current.viewH=-1
 if(oldX===-999)light(v?-4:0,v?10:45)
 reflection()
 loading=false;$('boot').hidden=true
 return true
}
export function ground(x,z,top=true){
 if(!school)return worldHeight(x,z,top)
 const p=studyHeight(x,z,null)
 return Number.isFinite(p)?p:walkHeight(x,z)+floorOffset(x,z)
}
function floorOffset(x,z){
 if(x>311&&z< -60||x>298&&z<-125&&Math.abs(F.u(x,z))<=90.2&&Math.abs(F.v(x,z))<=48.1)return .049
 if(x>=199.4&&x<=227.36&&z<-65.53&&z>=-142.61)return .023
 if(x>111&&x<223&&z<-95&&z>-157&&Math.abs(H.v(x,z))<3.88&&H.u(x,z)>-.67)return .023
 if(x>95&&x<181&&z<-101&&z>-176&&Math.abs(M.u(x,z))<19.3&&M.v(x,z)>2&&M.v(x,z)<39)return .029
 if(x>65&&x<145&&z< -98&&z> -257&&Math.abs(x-avenueX(-z))<4.29)return .023
 if(x>75&&x<175&&z<-178)return .034
 if(x<110&&z< -58&&z> -158)return .043
 return .018
}
export function exhibit(x,z,a,large=false){
 const mode=large?preview:where(school,z)
 if(!large){
  $('district').textContent=school?'广东北江中学':mode===2?'曲江桥与浈江':'韶关东站'
  $('area').textContent=school?schoolLabel(x,z):(z>400?'西岸 · ':z>159?'':'浈江区 · ')+cityName(x,z)
 }
 drawMap(x,z,a,large,mode,!large||(mode===1)===school)
}
export function notify(msg){
 clearTimeout(toastTimer);$('toast').textContent=msg;$('toast').hidden=false
 toastTimer=setTimeout(()=>$('toast').hidden=true,2300)
}
// Keep map clicks in the same connected area as the local starting point.
function reachable(valid){
 if(current.canReach)return current.canReach
 let width=school?1130:1150,height=school?806:1426,left=school?-46:-318,top=school?-358:-60
 const state=new Uint8Array(width*height),q=new Int32Array(state.length)
 const index=(x,z)=>Math.round((z-top)*2)*width+Math.round((x-left)*2)
 let used=1
 let origin=siteStarts[+school][0];q[0]=index(origin[1],origin[2]);state[q[0]]=1
 const steps=[-1,1,width,-width]
 for(let i=0;i<used;i++){
  for(let j=0;j<4;j++){
   let t=q[i]+steps[j]
   if(state[t]!==0)continue
   state[t]=2
   if(!valid((t%width)*.5+left,Math.floor(t/width)*.5+top))continue
   state[t]=1;q[used++]=t
  }
 }
 current.canReach=(x,z)=>state[index(x,z)]===1
 return current.canReach
}
export function destination(x,z,valid,r=.36){
 if(r<.3&&valid(x,z,r))return [x,z]
 const check=reachable(valid)
 if(valid(x,z,r)&&check(x,z))return [x,z]
 for(let l=.38;l<=152;l+=l<4?.25:l<16?.61:1.27){
  let n=Math.min(220,Math.ceil(l*13))
  for(let i=0;i<n;i++){
   let a=2*PI*i/n,X=x+Math.cos(a)*l,Z=z+Math.sin(a)*l
   if(check(X,Z)&&valid(X,Z,r)&&(valid(X-.32,Z)||valid(X,Z+.32)))return [X,Z]
  }
 }
 return null
}
export function setupMap(get,home,valid,transfer){
 const go=(mode,i)=>{
  const next=mode===1
  $('map').close()
  return setSite(next,()=>home(i))
 }
 function display(mode=where(school,get()[1])){
  preview=mode
  groups.forEach(({tab},i)=>{
   $(tab).classList.toggle('active',i===mode)
   $(tab).setAttribute('aria-pressed',String(i===mode))
  })
  exhibit(...get(),true)
  const list=siteStarts[+(mode===1)]
  $('jumps').replaceChildren()
  groups[mode].pins.forEach((index,i)=>{
   const b=document.createElement('button');b.innerHTML='<b>'+(i+1)+'</b>'+list[index][0]
   b.onclick=()=>go(mode,index)
   $('jumps').append(b)
  })
 }
 groups.forEach(({tab},i)=>$(tab).onclick=()=>display(i))
 $('change').onclick=()=>setSite(!school,()=>home())
 $('reset').onclick=()=>go(preview,groups[preview].pins[0])
 $('chart').onclick=e=>{
  const hit=chartHit(e,preview)
  if(!hit)return
  const [x,z,n]=hit
  if(n>=0){go(preview,n);return}
  const target=preview===1,change=school!==target
  $('map').close()
  setSite(target,()=>{
   const p=destination(x,z,valid)
   if(!p){home();notify('已返回本区起点');return}
   transfer(...p,change)
   if(Math.hypot(p[0]-x,p[1]-z)>.21)notify('已移到附近可通行的位置')
  })
 }
 return display
}
