import {T,V,scene,PI,tau,choose,rand,plane,slab,box,block,disk,sign,ao,plain,white,cement,granite,asphalt,circlePave,emit,cyl,rod,way,poly,strip,vec} from './base.js'
import {Reflector} from 'three/examples/jsm/objects/Reflector.js'
import {tree,bin,pole,lamp,hedge,bench} from './park.js'
import {makeVehicle} from './vehicles.js'
const gray=0xe9e6db,steel=0x8d989b,yellow=0xf1c459
export function vehicle(x,z,a,type='car',n=Math.floor(rand()*8),y=.009){
 let o=makeVehicle(type,n);o.position.set(x,y,z);o.rotation.y=a;o.updateMatrix()
 emit(o.geometry,o.matrix,o.material)
 const big=type==='bus',w=big?2.5:1.82,d=big?10.51:4.72
 block(x,z,w,d,big?3.31:1.58,a)
 ao(x,z,w*1.84,d*1.54,y+.019,a);ao(x,z,w*1.4,d*1.17,y+.02,a)
}
function dash(x,z,X,Z,w=.13,c=gray,y=.02,step=6){
 const l=Math.hypot(X-x,Z-z),dx=(X-x)/l,dz=(Z-z)/l
 for(let u=0;u<l-step*.5;u+=step)strip(x+u*dx,z+u*dz,x+(u+step*.46)*dx,z+(u+step*.46)*dz,w,y,c)
}
function zebra(x,z,w,d,a=0){
 for(let i=-d/2;i<d/2;i+=.91)slab(x+Math.cos(a)*i,z-Math.sin(a)*i,.444,w,.025,gray,plain,a)
}
function busZone(){
 poly(way(677219916),.002,0xb6b5ad,asphalt,9)
 for(let i=0;i<6;i++){
  let p=way([1550082585,1475615033,1475615032,1475615031,1475615030,1475615029][i])
  let x=p.slice(0,4).reduce((a,v)=>a+v[0]/4,0),z=p.slice(0,4).reduce((a,v)=>a+v[1]/4,0)
  box(x,.087,z,12.27,.18,2.08,0xdcd7d0,cement)
  for(let s of [-1,1]){
   box(x,.183,z+s,12.37,.06,.15,yellow)
   box(x+5.99*s,.186,z,.13,.046,1.97,yellow)
   box(x+s*3.96,1.55,z,.199,2.87,.19,steel)
  }
  box(x,2.99,z,11.36,.185,1.65,0x397594)
  box(x,2.87,z,11.47,.076,1.72,gray)
  for(let j=0;j<4;j++)box(x-4.5+j*3,2.61,z,1.3,.22,.04,0x235174)
  sign(x+5.75,2.68,z,1.68,.48,['22 路','5 路','6 路','4 路','26 路','31 路'][i],'#195177','#fff','韶关东站',PI/2)
  block(x,z,12.27,2.13,2.99)
  strip(x-9.7,z+2.22,x+9.6,z+2.22,.12,.02,yellow)
  if(i!==1)vehicle(x+1.43,z+4.65,-PI/2,'bus',i)
  if(i%2===0)vehicle(-35,z+4.3,.02,'bus',i+1)
 }
 vehicle(-72.8,49,.03,'bus',2);vehicle(-42,32,-PI/2,'bus',7)
 for(let i=0;i<5;i++)tree(-78.23,36+i*15,.73)
 for(let x=-76;x<-49;x+=6)tree(x,20.78,.73)
 for(let i=0;i<3;i++)pole(-30.4,26+i*34,-1)
 box(-67.8,1.82,28,21.46,3.66,5.88,0xddd7c7,cement)
 block(-67.8,28,21.58,5.88,3.73)
 box(-67.8,3.64,28,21.77,.29,6.19,0x46637a)
 sign(-67.8,3.17,30.97,10,.78,'韶关东站公交站场','#0f6e8e')
 for(let i=0;i<8;i++)box(-76.6+2.5*i,1.65,28,1.9,1.49,6.01,0x354b55)
}
function carPark(){
 poly(way(1429441096),.001,0xc4c3bf,asphalt,9)
 for(let x of [30.14,40.71,46.03,54.52,65.3]){
  for(let i=0;i<23;i++){
   let z=39+i*2.74
   slab(x,z,5.09,.089,.017,gray)
   if(i!==22&&(i+Math.round(x))%3===0){
    vehicle(x,z+1.37,PI/2*(rand()>.34?1:-1)+rand()*.054,x===65.3?'taxi':'car')
   }
  }
  slab(x+(x===30.14||x===46.03||x===54.52?-1:1)*2.54,69.14,.082,60.4,.016,gray)
 }
 for(let i=0;i<3;i++)vehicle(35.5+i*10,26.5,PI/2,'taxi')
 for(let i=0;i<5;i++)tree(69.4,31+i*17,.89)
 for(let i=0;i<4;i++)lamp(26.4,30+i*24)
 for(let j=0;j<3;j++)dash(28+j*11,31,36+j*11,31,.09,yellow,.024,3)
 for(let i=0;i<2;i++){
  let x=32+i*28
  box(x,1.54,109.91,2.15,3.1,3,0xc3bfb0)
  box(x,1.85,109.91,2.21,1.23,3.06,0x39576a)
  box(x,3.14,109.91,2.56,.17,3.38,0x426e88)
  block(x,109.91,2.51,3.19,3.21)
  box(x+2.95,.83,108.2,3.98,.15,.09,0xe7ae47);block(x+2.95,108.2,4,.1,1)
 }
}
export function streets(){
 slab(-1,61.69,55.7,95.77,.05,0xfbf8ef,granite,-.019,8)
 for(let x of [-4.65,.43])for(let z of [25.53,30.61])slab(x,z,5.09,5.09,.055,0xeddcce,circlePave,-.019,5.09)
 for(let s of [-1,1]){
  strip(-1+s*16.49,14.6,-2.72+s*16.49,109,.56,.063,0xe2c688,granite,3.2)
  for(let i=0;i<5;i++)strip(-1.18+s*16.49+i*.082,14.6,-2.90+s*16.49+i*.082,109,.031,.069,0xd7ad5b)
  for(let i=0;i<53;i++){
   let z=18+i*1.72,x=-1.28+s*12.7-.019*z
   if(z>95||z<36)continue
   slab(x,z,.123,1.73,.067,0xb3a294,plain,-.019)
  }
 }
 slab(-.84,9.75,122,9.9,.006,0xf0eee7,asphalt,0,7)
 slab(76,10.08,33,10.61,.003,0xe6e2db,asphalt,0,7)
 strip(-57,9.51,-57,16.07,10,.002,0xdedbd3,asphalt,6)
 strip(-52,16,-230,15,8,.004,white,asphalt,8)
 slab(-1.05,9.46,107,.13,.024,0xe5e1d7)
 for(let i of [-51,-39,26,41,61])vehicle(i,i>0?9:11.75,PI/2,i===26||i===-39?'taxi':'car')
 strip(86.12,148,87.25,9,12,.006,0xddd9d3,asphalt,8)
 strip(87.2,10,156,-10,12,.005,0xe0dcd5,asphalt,8)
 strip(-83.5,15,-84.76,130,9,.006,0xe1ded7,asphalt,8)
 for(let i of [83,90,-84])dash(i,18,i-1.32,119)
 strip(87.25,17,86.28,142,.17,.017,yellow)
 for(let i=0;i<7;i++){
  pole(79.23,20.84+i*17);pole(-90,20+i*16)
  tree(94,25.71+i*16,.79);if(i!==2)vehicle(88.3,18.28+i*18,0,i%3?'car':'taxi')
 }
 for(let i=0;i<4;i++)vehicle(-86,26+i*24,PI,'car')
 busZone();carPark()
 // Paired carriageways curve westward to the bridge junction.
 strip(-30,130,246,190.17,28.6,.002,0xc6c4c4,asphalt,9)
 strip(-74,137,-168,165,18.7,.004,0xc6c4c4,asphalt,9);strip(-164,165,-314,170,18.75,.004,0xc6c4c4,asphalt,9)
 poly([[-85,124],[-50,115],[-27,115],[-25,144],[-43,165],[-68,163],[-80,150]],.006,0xb9b8b8,asphalt,8)
 for(let i of [-1,1]){
  for(let j of [0,1])dash(-25,130+i*(6+j*3.43),231,186+i*(6+j*3.43),.14,gray,.021,7)
  strip(-25,130+i*13.3,230,185.76+i*13.3,.17,.025,gray)
  dash(-90,138+i*4,-196,169.4+i*4,.12,gray,.021,7)
  for(let j=0;j<9;j++){
   const x=-22+j*16.71+rand()*6
   vehicle(x,135.88+.2186*x+i*(4.5+3.4*(j%3)),(i===1?PI/2:-PI/2)-.215,j%5===1?'taxi':'car')
  }
 }
 strip(-18,132.64,180,176,3,.025,0x52713e)
 for(let i=0;i<17;i++){
  let x=-16+i*9.1
  tree(x,136.57+.2186*x,.68)
 }
 for(let x=-25;x<136;x+=22){
  let z=136.6+.2186*x;pole(x,z-15.59);pole(x,z+15.4,-1)
 }
 zebra(-31,129,27,5.1,-.215);zebra(73,152,26,6.3,-.215);zebra(-53,157,27,5,1.38)
 zebra(85.9,131.51,11.9,5,PI/2)
 for(let [x,z,a] of [[-36,114,-.21],[-32,148,PI-.213],[78,138,1.57],[-72,154,0]]){
  cyl(x,2.64,z,.083,5.28,steel);disk(x,z,.1,5)
  box(x,4.72,z,.47,1.55,.34,0x252a2b,plain,a)
  for(let i=0;i<3;i++)sphereLight(x+.19*Math.sin(a),5.19-i*.47,z+.19*Math.cos(a),a,i===0?0xe13728:0x1c3832)
 }
 poly(way(1475614992),.01,0x86a44c)
 for(let i=0;i<12;i++){
  let x=-21+i*7.8
  tree(x,159.8+x*.14,.83+rand()*.44)
 }
 for(let i=0;i<6;i++)tree(-88-i*8,161+i*1.63,.96)
 for(let i=0;i<10;i++)tree(-97-i*7,136+i*2.2,.86)
 for(let i=0;i<6;i++){let x=-18+i*16;bench(x,178+x*.11,PI);bin(x+3,178+x*.11)}
}
function sphereLight(x,y,z,a,c){const t=new T.SphereGeometry(.166,9,6);emit(t,new T.Matrix4().makeTranslation(x,y,z),plain,c)}
export {east as bank} from './spatial.js'
export const wave={value:0}
export let water
export function river(){
 const shader={name:'ZhenJiang',uniforms:{...Reflector.ReflectorShader.uniforms,tm:wave},
 vertexShader:'uniform mat4 textureMatrix;varying vec4 vUv;varying vec3 p;void main(){vUv=textureMatrix*vec4(position,1.);p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}',
 fragmentShader:`varying vec4 vUv;varying vec3 p;uniform float tm;uniform sampler2D tDiffuse;
 float hash(vec2 p){return fract(sin(dot(p,vec2(12.4,63.7)))*7362.56);}
 float noise(vec2 p){vec2 b=floor(p),k=fract(p);k=k*k*(3.-2.*k);return mix(mix(hash(b),hash(b+vec2(1.,0.)),k.x),mix(hash(b+vec2(0.,1.)),hash(b+vec2(1.)),k.x),k.y);}
 void main(){vec2 q=p.xz*vec2(.72,5.);float n=noise(q+tm*.69)*.54+noise(2.*q-tm)*.26+noise(q*3.8)*.2;
 float h=abs(normalize(cameraPosition-p).y);
 vec2 uv=vUv.xy/vUv.w;float fade=1.-smoothstep(60.,270.,length(p-cameraPosition));
 uv+=vec2(noise(q*.7-tm*.33)-.5,n-.5)*vec2(.017,.029)*(.36+.64*fade);
 vec3 refl=texture2D(tDiffuse,clamp(uv,.002,.998)).rgb;
 vec3 c=mix(vec3(.046,.148,.121),refl*vec3(.77,.99,.87),.10+pow(1.-h,5.)*.60);
 c+=vec3(.6,.67,.61)*pow(max(0.,n-.49),1.4)*fade+.035*(n-.52);float farBank=smoothstep(190.,755.,length(p-cameraPosition));
 c=mix(c,vec3(.578,.731,.776),farBank*.89);gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`}
 water=new Reflector(new T.PlaneGeometry(1950,1090),{shader,textureWidth:matchMedia('(pointer:coarse)').matches?384:768,textureHeight:matchMedia('(pointer:coarse)').matches?224:432,multisample:0,clipBias:.0002})
 water.material.uniforms.tm=wave
 // The water still animates at display rate. Its reflected city needs fewer redraws at rest.
 const reflect=water.onBeforeRender,lastView=new T.Matrix4()
 const interval=matchMedia('(pointer:coarse)').matches?1/24:1/34
 let refreshed=-Infinity
 water.onBeforeRender=function(renderer,scene,camera,...other){
  const now=performance.now()/1000,elapsed=now-refreshed
  if(elapsed<interval||elapsed<.7&&lastView.equals(camera.matrixWorld)&&!renderer.shadowMap.needsUpdate)return
  lastView.copy(camera.matrixWorld);refreshed=now
  reflect.call(this,renderer,scene,camera,...other)
 }
 water.position.set(0,-8.82,388);water.rotation.x=-PI/2;water.visible=false;scene.add(water)
}
