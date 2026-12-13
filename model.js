// Browser-side authoring exporter. Keep high-precision positions and independent semantic layers.
import {T,scene,prepare,flush,glass,darkglass,plates,granite,cement,plain,asphalt,aoMat,lift,slab,space} from './base.js'
import {campusParts} from './school.js'
import {townParts} from './townModel.js'
import {GLTFExporter} from 'three/examples/jsm/exporters/GLTFExporter.js'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/examples/jsm/libs/meshopt_decoder.module.js'
const part=location.hash.slice(1)
const school=Object.hasOwn(campusParts,part)
async function load(data){
 const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
 let obj=(await loader.parseAsync(data,'')).scene
 const bounds=new T.Box3().setFromObject(obj,true)
 const size=bounds.getSize(new T.Vector3())
 let meshes=0,triangles=0
 obj.traverse(o=>{if(o.isMesh){meshes++;triangles+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3}})
 if(!Number.isFinite(size.x+size.y+size.z)||size.x<5||size.z<5||triangles<300)throw Error('Empty or corrupt model')
 return {size:size.toArray().map(v=>+v.toFixed(3)),meshes,triangles,groups:obj.children.map(c=>c.name)}
}
async function exportGLB(){
 await prepare()
 scene.name='韶关漫步 V2 · '+part
 scene.userData={description:'参照公开地图、实景影像与地形数据推算的外景，含简化构件和示意立面。未作测绘认证。',attribution:'© OpenStreetMap contributors, https://www.openstreetmap.org/copyright. Elevation sources and derivation in REFERENCES.md. Textures by Poly Haven, CC0 and procedural materials.',units:'m',originWGS84:school?[113.584536,24.8134656]:[113.5990847,24.7972591],zBearing:school?77.6:298.56}
 function finish(name){
  const g=new T.Group();g.name=name;flush(g)
  if(g.children.length)scene.add(g)
 }
 const generate=school?campusParts[part]:townParts[part]
 if(!generate)throw Error('Unknown model '+part)
 generate(finish)
 if(part==='qujiang'){
  space();lift()
  slab(0,352,1410,565,-8.82,0x427c79,plain)
  finish('浈江水面静态替代')
 }
 finish('其他外观')
 const materials=new Map(),labels=new Map([[glass,'幕墙玻璃'],[darkglass,'深色玻璃'],[plates,'外墙面板'],[cement,'石材'],[granite,'地砖'],[asphalt,'路面'],[plain,'结构与装饰']])
 scene.traverse(o=>{
  if(!o.isMesh)return
  let m=o.material
  if(Array.isArray(m))return
  if(m===aoMat){o.visible=false;return}
  if(!materials.has(m)){
   const copy=m.isMeshBasicMaterial||m.isMeshStandardMaterial?m:new T.MeshStandardMaterial({map:m.map||null,vertexColors:m.vertexColors,color:m.color,roughness:m===glass?.16:m===darkglass?.24:.83,metalness:m===glass?.38:m===darkglass?.16:0,side:m.side,transparent:m.transparent,opacity:m.opacity,alphaTest:m.alphaTest,depthWrite:m.depthWrite})
   copy.name=labels.get(m)||(m.map?'贴图':'细部')+'-'+part+'-'+materials.size
   materials.set(m,copy)
  }
  o.material=materials.get(m)
  if(!o.name)o.name=o.material.name+'_'+o.id
 })
 const data=await new GLTFExporter().parseAsync(scene,{binary:true,onlyVisible:true,maxTextureSize:3072})
 const summary=await load(data)
 const link=document.createElement('a');link.href=URL.createObjectURL(new Blob([data],{type:'model/gltf-binary'}));link.download=part+'.glb';link.click()
 window.summary=summary
}
if(part==='verify'){
 window.inspectBuffer=url=>fetch(url).then(r=>r.arrayBuffer()).then(load)
}else exportGLB().catch(e=>window.problem=e.stack||String(e))
