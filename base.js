import * as T from 'three'
import geo from './geo/layout.json'
import roadUrl from './road.jpg'
import concreteUrl from './concrete.jpg'
import skyUrl from './sky.jpg'
export {T}
export const PI=Math.PI, tau=PI*2, V=T.Vector3, scene=new T.Scene(), texLoader=new T.TextureLoader()
let seed=596871
export function seedModel(id){seed=id>>>0}
export const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
export const choose=a=>a[Math.floor(rand()*a.length)]
export const way=id=>geo.ways[id].p
export const vec=(x,y,z)=>new V(x,y,z)
export const col=c=>new T.Color(c)
export const tint=(c,k=1)=>col(c).multiplyScalar(k)
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x))
export const white=0xffffff
export function canvas(w,h=w){
 const ca=document.createElement('canvas');ca.width=w;ca.height=h;return ca.getContext('2d',{willReadFrequently:true})
}
export function texture(c,loop=true){
 let t=new T.CanvasTexture(c.canvas);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8
 if(loop)t.wrapS=t.wrapT=T.RepeatWrapping
 return t
}
export const lit=(map=null,o={})=>new T.MeshLambertMaterial({map,vertexColors:true,...o})
export const basic=(map=null,o={})=>new T.MeshBasicMaterial({map,vertexColors:true,...o})
export const plain=lit(), unlit=basic()
export const asphalt=lit(), cement=lit(), plates=lit(), granite=lit(),circlePave=lit()
export const env=new T.WebGLCubeRenderTarget(matchMedia('(pointer:coarse)').matches?256:512,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter})
export const glass=new T.MeshPhongMaterial({vertexColors:true,combine:T.MixOperation,envMap:env.texture,reflectivity:.52,specular:0x65727c,shininess:80})
export const darkglass=glass.clone();darkglass.reflectivity=.072
glass.onBeforeCompile=s=>{
 const ref=T.ShaderChunk.envmap_fragment.replace('vec4 envColor = textureCube','reflectVec.y *= 1.12; vec4 envColor = textureCube').replace('envColor.xyz, specularStrength','envColor.xyz * vec3(.38,.70,.88), specularStrength')
 s.fragmentShader=s.fragmentShader.replace('#include <envmap_fragment>',ref)
}
export let sky
let runtime=false
export const screenScale=()=>runtime?matchMedia('(pointer:coarse)').matches?.5:.75:1
let C,labels=new Map(),signMat,sx,sy,lineH,labelHeight
export function newAtlas(campus=false){
 labelHeight=campus?768:3072
 const s=screenScale()
 C=canvas(3072*s,labelHeight*s);C.scale(s,s);labels.clear();signMat=basic(texture(C,false),{side:T.DoubleSide,alphaTest:.3})
 sx=1;sy=1;lineH=0
}
export function print(s,bg,fg,aspect,sub='',bold=600){
 const k=[s,bg,fg,aspect,sub,bold].join('|')
 if(labels.has(k))return labels.get(k)
 if(!C)newAtlas()
 let h=Math.max(40,Math.min(96,Math.round(640/aspect))),w=Math.min(900,Math.ceil(h*aspect))
 if(sx+w+4>3072){sx=1;sy+=lineH+6;lineH=0}
 if(sy+h>=labelHeight)newAtlas(labelHeight<3072)
 C.fillStyle=bg;C.fillRect(sx-1,sy-1,w+2,h+2)
 C.fillStyle=fg;C.textAlign='center';C.textBaseline='middle'
 C.font=bold+' '+(h*(sub?.52:.68))+'px "Microsoft YaHei",sans-serif'
 C.fillText(s,sx+w*.5,sy+h*(sub?.39:.54),w*.93)
 if(sub){C.font='500 '+h*.19+'px Arial,sans-serif';C.fillText(sub,sx+w*.5,sy+h*.8,w*.89)}
 const rect=[w/3072,h/labelHeight,sx/3072,1-(sy+h)/labelHeight];labels.set(k,rect);sx+=w+5;lineH=Math.max(lineH,h)
 signMat.map.needsUpdate=true;return rect
}
export function sign(x,y,z,w,h,s,bg='#12457a',fg='#fff6dc',sub='',ry=0){
 const uv=print(s,bg,fg,w/h,sub)
 put(plate,x,y,z,w,h,1,white,signMat,ry,0,0,uv)
}
function noise(c,shade){
 const a=c.getImageData(0,0,c.canvas.width,c.canvas.height)
 for(let i=0;i<a.data.length;i+=4){
  let n=(rand()+rand()-1)*shade
  for(let j=0;j<3;j++)a.data[i+j]+=n
 }
 c.putImageData(a,0,0)
}
export async function prepare(){
 const [skyMap,roadMap,concreteMap]=await Promise.all([skyUrl,roadUrl,concreteUrl].map(url=>texLoader.loadAsync(url.startsWith('data:')?url:new URL(url.slice(url.indexOf('assets/')),new URL(window.SG_ASSET_BASE||'./',document.baseURI)).href)))
 sky=skyMap;sky.colorSpace=T.SRGBColorSpace;sky.mapping=T.EquirectangularReflectionMapping
 scene.background=sky;scene.backgroundRotation.y=PI
 function tonal(t,base,contrast){
  let c=canvas(1024);c.drawImage(t.image,0,0,1024,1024)
  let a=c.getImageData(0,0,1024,1024),d=a.data
  for(let i=0;i<d.length;i+=4){const q=base+((d[i]+d[i+1]+d[i+2])/3-(t===roadMap?127:110))*contrast;d[i]=q+2;d[i+1]=q;d[i+2]=q-1}
  c.putImageData(a,0,0);return c
 }
 asphalt.map=texture(tonal(roadMap,118,1.1));cement.map=texture(tonal(concreteMap,215,.75))
 const g=tonal(concreteMap,190,.57)
 for(let i=0;i<16;i++)for(let j=0;j<8;j++){
  const x=64*i,y=128*j
  g.fillStyle='rgba(65,58,50,'+rand()*.15+')';g.fillRect(x,y,64,128)
  g.strokeStyle='#74706a';g.lineWidth=1.2;g.strokeRect(x,y,64,128)
  g.strokeStyle='#dbd8cf';g.lineWidth=1;g.strokeRect(x+1,y+1,62,126)
 }
 noise(g,33);granite.map=texture(g)
 const p=tonal(concreteMap,225,.48)
 for(let i=0;i<8;i++)for(let j=0;j<8;j++){
  let x=128*i,y=128*j
  const grad=p.createLinearGradient(x,y,x+128,y)
  grad.addColorStop(0,'rgba(102,78,65,'+(rand()*.15+.08)+')');grad.addColorStop(.32,'rgba(172,147,117,.03)');grad.addColorStop(1,'rgba(215,210,192,.06)')
  p.fillStyle=grad;p.fillRect(x,y,128,128);p.lineWidth=1.8;p.strokeStyle='#817d73';p.strokeRect(x,y,128,128)
 }
 plates.map=texture(p)
 const a=tonal(concreteMap,175,.8);a.lineWidth=1.7;a.strokeStyle='#645f58'
 for(let r=15;r<740;r+=20){
  a.beginPath();a.arc(512,512,r,0,tau);a.stroke()
  let n=Math.round(tau*r/31)
  for(let k=0;k<n;k++){let b=k*tau/n;a.beginPath();a.moveTo(512+r*Math.cos(b),512+r*Math.sin(b));a.lineTo(512+(r+20)*Math.cos(b),512+(r+20)*Math.sin(b));a.stroke()}
 }
 noise(a,34);circlePave.map=texture(a)
}
export const obstacles=[]
let trans=null,level=0,surface=0,lod=0
export function layer(id=0){surface=id} // 0 general, 1 bridge, 2 bank beneath the span
export function near(m=0){lod=m}
export function lift(next=0){level=next}
export const elevation=(x,z)=>typeof level==='function'?level(x,z):level
export function space(x,z,a){
 trans=x==null?null:{x,z,a,c:Math.cos(a),s:Math.sin(a),m:new T.Matrix4().makeRotationY(a).setPosition(x,0,z)}
}
export function block(x,z,w,d,height=10,ry=0,round=false){
 if(trans){let X=x*trans.c+z*trans.s+trans.x;z=z*trans.c-x*trans.s+trans.z;x=X;ry+=trans.a}
 const cs=Math.cos(ry),sn=Math.sin(ry)
 obstacles.push({surface,x,z,w:w/2,d:d/2,cs,sn,height:height+elevation(x,z),round})
}
export function disk(x,z,r,h=2){block(x,z,2*r,2*r,h,0,true)}
const cube=new T.BoxGeometry(),plate=new T.PlaneGeometry(),ball=new T.SphereGeometry(1,16,10),tubes={},spheres={}
export function optimizeWeb(){runtime=true}
const instances=new Map(), instanceMaterial=new T.MeshLambertMaterial()
const batches=new Map(), tmp=new T.Object3D(),m3=new T.Matrix3(),pt=new V(),norm=new V(),colour=new T.Color()
export function emit(g,m,mt,c=white,uv,shadow=true,recv=true){
 if(trans)m=new T.Matrix4().multiplyMatrices(trans.m,m)
 const x=m.elements[12],z=m.elements[14]
 // Opaque road and building surfaces can share larger tiles than foliage and detail.
 const large=runtime&&!lod&&!mt.alphaTest&&!mt.transparent&&!mt.isMeshStandardMaterial&&mt!==plain
 const region=(x>-470&&x<535&&z>-370&&z<760)?(Math.floor((x+25)/(large?112:55))+','+Math.floor(z/(large?122:68))):'far'
 // Combine solid trim and window surrounds by tile. The GLB authoring path keeps conventional meshes.
 if(runtime&&g===cube&&mt===plain&&typeof level==='number'&&!uv){
  let e=m.elements
  const w=Math.sqrt(e[0]**2+e[1]**2+e[2]**2),h=Math.sqrt(e[4]**2+e[5]**2+e[6]**2),d=Math.sqrt(e[8]**2+e[9]**2+e[10]**2)
  const small=Math.max(w,h,d)<1.36||Math.max(w*h,w*d,h*d)<.588
  let distance=lod||(small?156:0),tile=Math.floor(x/91)+','+Math.floor(z/93)
  let k=tile+'|'+distance+'|'+shadow
  let batch=instances.get(k)
  if(!batch)instances.set(k,batch={pos:[],colour:[],shadow,distance})
  const i=batch.pos.length
  for(let j=0;j<16;j++)batch.pos.push(e[j])
  batch.pos[i+13]+=level
  colour.set(c);batch.colour.push(colour.r,colour.g,colour.b)
  return
 }
 let id=mt.id+'|'+region+'|'+lod+'|'+shadow+recv
 let a=batches.get(id)
 if(!a)batches.set(id,a={p:[],n:[],u:[],c:[],i:[],mt,shadow,recv,lod})
 let {position:P,normal:N,uv:U,color:K}=g.attributes
 const start=a.p.length/3
 m3.getNormalMatrix(m);colour.set(c)
 const indexed=g.index
 for(let i=0;i<P.count;i++){
  pt.fromBufferAttribute(P,i).applyMatrix4(m);a.p.push(pt.x,pt.y+elevation(pt.x,pt.z),pt.z)
  norm.fromBufferAttribute(N,i).applyMatrix3(m3).normalize();a.n.push(norm.x,norm.y,norm.z)
  if(mt.map||mt.alphaMap){
   let u=U?U.getX(i):0,v=U?U.getY(i):0
   if(uv===true){
    let ax=Math.abs(norm.x),ay=Math.abs(norm.y),az=Math.abs(norm.z)
    const r=mt===plates?7.6:mt===cement?5.8:mt.userData.tile?3.7:8
    u=(ax>az&&ax>ay?pt.z:pt.x)/r;v=(ay>ax&&ay>az?-pt.z:pt.y)/r
   }else if(uv){u=u*uv[0]+(uv[2]||0);v=v*uv[1]+(uv[3]||0)}
   a.u.push(u,v)
  }
  if(K)a.c.push(K.getX(i)*colour.r,K.getY(i)*colour.g,K.getZ(i)*colour.b)
  else a.c.push(colour.r,colour.g,colour.b)
 }
 if(indexed)for(let i=0;i<indexed.count;i++)a.i.push(start+indexed.getX(i))
 else if(runtime&&g.userData.farSkip){
  // Maintain a single vertex buffer. Append the tiny wheel rims at the end of the draw range.
  let k=0,extra=a.detail??=[]
  for(let [lo,hi] of g.userData.farSkip){
   for(;k<lo;k++)a.i.push(start+k)
   for(;k<hi;k++)extra.push(start+k)
  }
  for(;k<P.count;k++)a.i.push(start+k)
 }else for(let i=0;i<P.count;i++)a.i.push(start+i)
}
export function flush(group=scene){
 for(let {pos,colour,shadow,distance} of instances.values()){
  const obj=new T.InstancedMesh(cube,instanceMaterial,pos.length/16)
  obj.instanceMatrix.array.set(pos)
  obj.instanceColor=new T.InstancedBufferAttribute(new Float32Array(colour),3)
  obj.castShadow=shadow;obj.receiveShadow=true;obj.matrixAutoUpdate=false
  obj.userData.maxDistance=distance;obj.computeBoundingSphere()
  group.add(obj)
 }
 instances.clear()
 for(const b of batches.values()){
  const g=new T.BufferGeometry()
  for(const [k,v,s] of [['position',b.p,3],['normal',b.n,3],['color',b.c,3],['uv',b.u,2]])if(v.length){
   if(runtime&&k==='normal'){
    const data=new Int8Array(v.length)
    for(let j=0;j<v.length;j++)data[j]=Math.round(v[j]*127)
    g.setAttribute(k,new T.BufferAttribute(data,3,true))
   }
   else if(runtime&&k==='color'){
    const data=new Uint8Array(v.length)
    for(let j=0;j<v.length;j++)data[j]=Math.round(clamp(v[j])*255)
    g.setAttribute(k,new T.BufferAttribute(data,3,true))
   }
   else g.setAttribute(k,new T.Float32BufferAttribute(v,s))
  }
  if(b.detail){
   g.userData.farCount=b.i.length
   for(let v of b.detail)b.i.push(v)
  }
  g.setIndex(b.i)
  const obj=new T.Mesh(g,b.mt);obj.castShadow=b.shadow&&!b.mt.isMeshBasicMaterial;obj.receiveShadow=b.recv
  obj.userData.maxDistance=b.lod
  if(b.lod||b.shadow){g.computeBoundingSphere();obj.userData.origShadow=obj.castShadow}
  obj.matrixAutoUpdate=false;group.add(obj)
 }
 batches.clear()
}
export function put(g,x,y,z,w,h,d,c,mt=plain,ry=0,rx=0,rz=0,uv,shadow=true,recv=true){
 tmp.position.set(x,y,z);tmp.scale.set(w,h,d)
 if(ry instanceof T.Quaternion)tmp.quaternion.copy(ry)
 else tmp.rotation.set(rx,ry,rz,'YXZ')
 tmp.updateMatrix()
 emit(g,tmp.matrix,mt,c,uv,shadow,recv)
}
export function box(x,y,z,w,h,d,c,mt=plain,ry=0,shadow=true){
 put(cube,x,y,z,w,h,d,c,mt,ry,0,0,mt===plates||mt===cement||!!mt.userData.tile,shadow)
}
export function plane(x,y,z,w,h,c,mt=plain,ry=0,uv,rx=0,shadow=false){
 put(plate,x,y,z,w,h,1,c,mt,ry,rx,0,uv,shadow)
}
export function slab(x,z,w,d,y,c,mt=plain,ry=0,s=1){plane(x,y,z,w,d,c,mt,ry,[w/s,d/s],-PI/2)}
export function sphere(x,y,z,r,c,mt=plain,ry=r,rz=r,k=16){
 let g=k===16?ball:(spheres[k]??=new T.SphereGeometry(1,k,Math.max(4,k>>1)))
 put(g,x,y,z,r,ry,rz,c,mt)
}
export function cyl(x,y,z,r,h,c,rt=r,k=12,mt=plain,rot=0){
 const q=Math.round(rt/r*50)/50
 const g=tubes[q+'-'+k]??=new T.CylinderGeometry(q,1,1,k)
 put(g,x,y,z,r,h,r,c,mt,rot)
}
const up=vec(0,1,0),quat=new T.Quaternion(),dir=new V()
export function rod(x,y,z,X,Y,Z,r,c,rt=r,k=7,mt=plain){
 dir.set(X-x,Y-y,Z-z);const h=dir.length();quat.setFromUnitVectors(up,dir.normalize())
 cyl((x+X)/2,(y+Y)/2,(z+Z)/2,r,h,c,rt,k,mt,quat)
}
export function strip(x,z,X,Z,w,y,c,mt=plain,s=1){
 const l=Math.hypot(X-x,Z-z),a=Math.atan2(z-Z,X-x)
 slab((x+X)/2,(z+Z)/2,l,w,y,c,mt,a,s)
}
export function poly(points,y,c,mt=plain,s=6){
 const [x,z]=points[0]
 let sh=new T.Shape(points.map(([a,b])=>new T.Vector2(a-x,z-b))),g=new T.ShapeGeometry(sh)
 let u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,(u.getX(i)+x)/s,(u.getY(i)-z)/s)
 put(g,x,y,z,1,1,1,c,mt,0,-PI/2,0,null,false)
}
export function fadeTexture(){
 const g=canvas(128);const a=g.createRadialGradient(64,64,2,64,64,64)
 a.addColorStop(0,'rgba(21,17,24,.9)');a.addColorStop(.4,'rgba(25,19,22,.66)');a.addColorStop(1,'rgba(27,21,21,0)')
 g.fillStyle=a;g.fillRect(0,0,128,128);return texture(g,false)
}
export const fade=fadeTexture(),aoMat=basic(fade,{transparent:true,depthWrite:false,opacity:.62,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1})
export function ao(x,z,w,d,y=.066,a=0){put(plate,x,y,z,w,d,1,white,aoMat,a,-PI/2,0,null,false,false)}
export function ground(x,z){
 if(level)return 0
 if(x>-60.2&&x<74.8&&z<4.8){
  let h=.125*clamp(Math.ceil((4.8-z)/.38),0,3)
  if(z<-2.55)h+=.11*clamp(Math.ceil((-2.55-z)/.32),0,3)
  return h
 }
 if(z>14.8&&z<110&&x>-28-.016*z&&x<27-.015*z)return .052
 return 0
}
