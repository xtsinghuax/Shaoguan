// Orthographic map controls and artwork share the same metre coordinates as the collision geometry.
import {academyHill as A,courts as C,library as L,mediaFrame as M,arcAt,eastGate as G,roundV,foreStairs,eastFlights,wingFlights,flowerFlights,flowerV} from './campusLevels.js'
import {PI,canvas} from './base.js'
import {campus,outline,lake,zone,gateAngle,schoolStarts} from './schoolData.js'
import {town,eastEdge,westEdge,blocks,riverside,project,length} from './spatial.js'
export const starts=[
 ['站前广场',-2.05,46.3,0,.055],
 ['候车室门前',-1.86,8.2,0,.085],
 ['公交站场',-39.85,58.8,-1.51,-.07],
 ['南广场',31.46,32.6,-.85,.017],
 ['站南路',80.61,64.3,.25,.026],
 ['浈江沿岸',18.67,183.95,-2.48,-.034]
]
const extra=[
 ['客运东站',-212.9,157.65,.1,.153],
 ['北通道',-88.61,64.14,-1.84,.146],
 ['站台鸟瞰',76.12,-25.84,3.411,-.79,'aerial']
]
export const siteStarts=[[...starts,...riverside,...extra],schoolStarts]
export const groups=[
 {tab:'east',pins:[0,1,2,3,4,5,12,13,14],view:[1.74,551,285]},
 {tab:'school',pins:schoolStarts.map((_,i)=>i),view:[1.724,91,660]},
 {tab:'banks',pins:[6,7,8,9,10,11],view:[1.32,569,-83]}
]
export const where=(school,z)=>school?1:z>=159?2:0
const levels=[['#f4f1e9','#dbe5d4','#bfd2b3'],['#e8ecde','#cedfbe','#b3cba5']]
const blue='#89c7d1',ink='#1c443e',ochre='#efad4a',light='#fffefa'
const plans=[]
const route=(g,pts,tone,w=0)=>{
 g.beginPath()
 for(let [x,z] of pts)g.lineTo(x,z)
 if(w){g.lineWidth=w;g.strokeStyle=tone;g.stroke()}
 else{g.closePath();g.fillStyle=tone;g.fill()}
}
function makePlan(school){
 const x0=school?-157:-546,z0=school?-469:-192,width=school?812:994,height=school?630:954,res=school?2.5:2.1
 let g=canvas(Math.ceil(width*res),Math.ceil(height*res))
 g.scale(res,res);g.translate(-x0,-z0)
 g.lineJoin=g.lineCap='round'
 let path=(p,c,w=0)=>route(g,p,c,w)
 let rect=(x,z,w,d,c)=>{g.fillStyle=c;g.fillRect(x,z,w,d)}
 let list=school?campus:town
 rect(x0,z0,width,height,levels[+school][0])
 if(school){
  path(zone,levels[1][1])
  for(let [x,z,w,d] of [[-10,-41,88,48],[85,-66,64,63],[146,-137,104,131],[116,-321,99,87],[255,-183,32,65]])rect(x,z,w,d,'#e9e4d5')
  path(outline(1471531287),'#f8edda')
  path(outline(1471531294),'#dedccc')
  path([A.at(-23,39),A.at(23,39),A.at(24,-42),A.at(-24,-42)],'#9fbc8b')
  path([A.at(0,54),A.at(0,18)],'#e4e1d8',13)
  path([A.at(0,38),A.at(0,20)],'#719055',2)
  for(let side of [-1,1])path([A.at(0,18),A.at(side*14.45,18),A.at(side*14.45,6)],'#ece4cf',4.5)
  path([[275,-119],[260,-60],[289,-75],[311,-123],[296,-154]],'#aac69c')
  path([[273,-234],[286,-289],[335,-283],[318,-238]],'#a7bf97')
 }else{
  path([...eastEdge,...westEdge.slice().reverse()],blue)
  for(let edge of [eastEdge,westEdge])path(edge,'#eaf3e7',3.54)
  path(town[300635920].p,'#bfd3ae')
  path(town[1475305426].p,'#f1dfbc')
  path(town[677219916].p,'#dfdfd5')
  path(town[1429441096].p,'#e7dfcd')
  path(town[1088044063].p,'#e5dbca')
  for(let s of [-1,1])for(let z of [26,38,54,78,92])rect(-1+s*22.35-.018*z-2.65,z-4.48,5.3,8.96,'#8eae7c')
 }
 for(const o of Object.values(list)){
  let t=o.t
  if(!school&&t.railway==='rail')path(o.p,'#cbc8ba',1.14)
  if(t.leisure==='garden')path(o.p,'#99b785')
 }
 for(const [id,o] of Object.entries(list)){
  let k=o.t.highway
  if(!k||o.t.bridge||o.t.tunnel)continue
  let w=({trunk:10.43,primary:10.48,secondary:9.56,tertiary:9.3,residential:6,unclassified:5.4,steps:4.8,path:1.9,footway:2,service:school?6.82:4.61})[k]
  if(w)path(o.p,k==='steps'?'#b99976':light,w)
 }
 if(school){
  path([G.at(-31.47,12.4),G.at(37.7,12.4),G.at(37.7,26.32),G.at(-31.47,26.32)],'#ebcba4')
  path([G.at(0,11),G.at(0,-7)],light,24)
  path([G.at(0,-7),G.at(0,-51)],'#e9e4d8',15)
  path([G.at(0,-52),G.at(0,-119)],light,11.4)
  path([G.at(-10,0),G.at(10,0)],'#64746e',3)
  for(let [v,r,n] of eastFlights)path([G.at(-7,v-r*n/2),G.at(7,v-r*n/2)],'#b99e79',4.41)
  for(let u of foreStairs)path([G.at(u,26.32),G.at(u,31.16)],'#c29872',7.5)
  for(let a of wingFlights)path([a.at(0,0),a.at(a.d,0)],'#e8d8bc',3.9)
  for(let v of [12,16.6,22.9,28.8])path([G.at(-83,v),G.at(-37,v)],'#bbb8ad',v===22.9?5.1:2.5)
  for(let [r,c] of [[9.9,'#a4a7a3'],[8.7,light],[7.2,'#b2b6b4'],[6.2,light],[3,'#678547']]){
   g.beginPath();g.arc(...G.at(0,roundV),r,0,2*Math.PI);g.fillStyle=c;g.fill()
  }
  path([M.at(-6,flowerV),M.at(-43,flowerV)],'#ece5d7',7.7)
  for(let [u,d,n] of flowerFlights)path([M.at(-u,flowerV),M.at(-u-n*d,flowerV)],'#b89a79',8.7)
  path(outline(1471531274),'#839e95',3.81)
  rect(199.4,-142.5,26.8,76.94,'#c9967f')
  path([[102.6,-167.6],[90.6,-214.4],[80.2,-254.2]],light,7.35)
  path([[119,-99.8],[217.3,-150.4]],'#dfbf94',8.1)
  rect(289,-143,13,41,'#74a4bf')
  g.beginPath();g.roundRect(328,-133.7,40.5,77,20.2);g.fillStyle='#d68478';g.fill()
  path(lake,'#bd7864',5.5);path(lake,blue)
  rect(254,-128,29,49,'#9ebe78')
  path([[251,-103.25],[284,-103.25]],light,3)
  path([[253.33,-103.25],[256.45,-103.25]],'#b99976',3.5)
  for(let s of [-1,1]){
   for(let v of [18,31])path([M.at(s*5.45,v-4.33),M.at(s*13,v-4.33),M.at(s*13,v+4.33),M.at(s*5.45,v+4.33)],'#85a460')
   path(Array.from({length:21},(_,i)=>M.at(...arcAt(s,i/20))),'#b6956e',3.03)
  }
  path([L.at(-8.3,-1),L.at(-8.3,29)],'#e3c795',6.45)
  path([L.at(-18.64,-7),L.at(-18.64,30)],light,6.9)
  path([C.at(46.88,68.7),C.at(58.36,68.7)],'#b38f6b',4.58)
  for(let o of Object.values(campus))if(o.t.sport){path(o.p,'#c6755f',1.15);path(o.p,o.t.sport==='basketball'||o.t.sport==='volleyball'?o.p[0][0]>330&&o.p[0][0]<370?'#72a48b':'#70a6bb':'#89b899')}
  g.save();g.translate(407,-195);g.rotate(.417)
  g.beginPath();g.roundRect(-88,-43,176,86,43);g.strokeStyle='#bf775f';g.lineWidth=9;g.stroke()
  g.strokeStyle=light;g.strokeRect(-53,-33,106,66);g.lineWidth=.7;g.strokeRect(-53,-33,106,66);g.restore()
 }else{
  path([[-312,170],[-157,165],[-72,134],[-49,129],[-30,130],[263,194]],light,19)
  path([[-31,130],[236,187]],light,29)
  path([[-54,160],[-48,132]],light,31)
  path(town[1475614992].p,'#aac298')
  path([project(0),project(length)],'#8ba19a',33.3)
  path([project(0),project(length)],light,30.7)
  path([project(0),project(length)],'#dbceaf',2.2)
  for(let id of [376327431,376327433,376327435])path(town[id].p,'#aab9ac')
  for(let id of [1550082585,1475615033,1475615032,1475615031,1475615030,1475615029])path(town[id].p,'#829a8c')
 }
 for(let o of Object.values(list)){
  let {building:k}=o.t
  if(!k||k==='roof'||k==='bridge')continue
  let col=school?(k==='school'?'#63867b':k==='dormitory'?'#899b89':k==='grandstand'?'#69858b':'#adb5a3'):(o.t.name?'#96aa9f':'#c5c9bd')
  path(o.p,'#fff9',1.36);path(o.p,col)
 }
 if(school){
  g.save();g.rotate(gateAngle);rect(-11,-2.77,22,5.54,'#365b53');g.restore()
  path([[157,-145],[162,-168],[190,-181],[197,-158],[177,-138]],'#658678')
  path([[164,-153],[173,-165],[185,-164],[178,-151]],'#c2d8b0')
  for(let [x,z] of [[-24,-32],[-16,-70],[-20,-112]])rect(x-5,z-14,11,28,'#aab8a7')
 }else path(town[300656010].p,'#4b756b')
 return {image:g.canvas,x0,z0,width,height}
}
const labels=[
 [['韶关东站',4,-24,29],['浈江大道北',33,146,21,.211],['曲江桥',-80,246,23,-1.39],['公交站场',-52,88,21],['南广场',49,75,22],['站前广场',-2,77,22],['客运东站',-213,124,22],['浈 江',99,245,26],['站南路',85,111,18,-1.54],['站台',-47,-103,20],['安全北路',-143,136,18,-.31]],
 [['未来湖',48,-112,26],['惠民北路',116,25],['体育馆',218,-233],['篮球场',111,-211],['电教楼',177,-155],['实益楼',153,-27],['办公楼',57,-18],['全德楼',86,-49,18,-1.54],['综合楼',203,-29],['勤进楼',239,-108,20,-1.54],['田径场',410,-211,26],['校门',1,-10,17],['实验楼',180,-61],['敬廉楼',58,-294],['北江书院',301,-317,21],['宿舍区',155,-317],['校医室',166,-223,16],['旧图书馆',267,-183,16,1.175],['草坪',270,-119,15],['智睿广场',119,-62,17],['小跑道',348,-93,17],['东校门',310,-24,19],['车棚',252,-6,15]],
 [['浈　 江',15,324,33],['曲 江 桥',-102,359,24,-1.389],['浈江大道北',68,155,22,.214],['解放路',-177,625,21,-1.28],['华美达',-220,484,20],['雍华广场',-45,496,20],['环园路',29,448,19,.137],['滨江步道',-252,414,18],['体育馆',98,593,22],['站前广场',-1,91,22],['站南路',84,99,18],['中山公园',181,649,20]]
]
const offsets=[
 {0:[0,4],1:[0,-1],2:[3,0],8:[27,-3]},
 {2:[-8,-4],3:[21,6],6:[-8,3],7:[10,8],9:[0,0],10:[29,-3],11:[8,0],12:[0,6],13:[0,-7],14:[-8,-10],15:[-10,11],16:[8,0],17:[-4,-8],18:[9,-5],19:[8,-10],20:[21,-4],21:[10,5],22:[-8,-9],23:[-27,-11],24:[-1,9],25:[6,6],26:[21,-5],27:[-4,2],28:[-19,24],29:[-10,-8],30:[11,2],31:[2,-1],32:[-6,-1],33:[-2,12]},
 {3:[-8,-14],4:[13,-15]}
]
export function pin(mode,i){
 const [scale,dx,dz]=groups[mode].view
 const [name,x,z]=siteStarts[+(mode===1)][groups[mode].pins[i]]
 const [u,v]=offsets[mode][i]||[0,0]
 return {name,x,z,cx:x*scale+dx+u,cy:z*scale+dz+v}
}
export function chartHit(e,mode){
 const el=e.currentTarget,r=el.getBoundingClientRect(),k=Math.min(r.width/el.width,r.height/el.height)
 let u=(e.clientX-r.left-r.width/2)/k+el.width/2,v=(e.clientY-r.top-r.height/2)/k+el.height/2
 if(u<0||v<0||u>el.width||v>el.height)return null
 const {view:[s,dx,dz],pins}=groups[mode]
 let closest=27,n=-1
 for(let i=0;i<pins.length;i++){
  const {cx,cy}=pin(mode,i),d=Math.hypot(u-cx,v-cy)
  if(d<closest){n=pins[i];closest=d}
 }
 return [(u-dx)/s,(v-dz)/s,n]
}
export function drawMap(x,z,ang,large,mode,marker=true){
 const g=document.getElementById(large?'chart':'mini').getContext('2d'),w=g.canvas.width,h=g.canvas.height
 const school=mode===1
 const {image,x0,z0,width,height}=plans[+school]??=makePlan(school)
 const mini=mode===2?1.56:2.19
 const [s,dx,dz]=large?groups[mode].view:[mini,w/2-x*mini,h/2-z*mini]
 g.fillStyle='#eaeae0';g.fillRect(0,0,w,h)
 g.drawImage(image,dx+x0*s,dz+z0*s,width*s,height*s)
 const dot=(u,v,r,color)=>{g.fillStyle=color;g.beginPath();g.arc(u,v,r,0,2*PI);g.fill()}
 function title(str,u,v,size=20,a=0,color=ink,halo=true){
  g.save();g.translate(u,v);g.rotate(a);g.textAlign='center';g.textBaseline='middle'
  g.font='600 '+size+'px "Microsoft YaHei",sans-serif';g.lineJoin='round'
  if(halo){g.strokeStyle='#f7f5eddf';g.lineWidth=5;g.strokeText(str,0,0)}
  g.fillStyle=color;g.fillText(str,0,0);g.restore()
 }
 for(let [label,q,r,font=20,a=0] of labels[mode]){
  let u=dx+q*s,v=dz+r*s
  if(u<-65||u>w+65||v<-36||v>h+36||!large&&Math.hypot(u-w/2,v-h/2)<38)continue
  title(label,u,v,large?font:16,a,label.includes('湖')||label.startsWith('浈 ')?'#205a67':ink)
 }
 if(large)for(let i=0;i<groups[mode].pins.length;i++){
  const {cx,cy,x,z}=pin(mode,i)
  route(g,[[dx+x*s,dz+z*s],[cx,cy]],ink,3)
  dot(cx,cy+2,23.7,'#173b3a38');dot(cx,cy,22.5,'#fffdf4');dot(cx,cy,19.8,ink)
  title(String(i+1),cx,cy+1,22,0,light,false)
 }
 if(marker){
  g.save();g.translate(x*s+dx,z*s+dz);g.rotate(ang)
  if(!large){
   let f=g.createRadialGradient(0,0,0,0,0,109);f.addColorStop(0,'#ed7927aa');f.addColorStop(1,'#ed792700')
   route(g,[[0,0],[-96,-99],[96,-99]],f)
  }else{g.translate(0,-29);g.scale(.72,.72)}
  route(g,[[0,-27],[20,19],[0,11],[-20,19]],'#f27724');g.lineWidth=5;g.lineJoin='round';g.strokeStyle=light;g.stroke();g.restore()
 }
 const a=school?1.787:-2.069
 const u=large?w-46:w/2+Math.sin(a)*143,v=large?46:h/2-Math.cos(a)*143
 dot(u,v,large?25:22,ink);title('N',u,v+1,22,0,light,false)
 g.save();g.translate(u,v);g.rotate(a);route(g,[[-6,-19],[0,-32],[6,-19]],'#f27724');g.restore()
 if(large){
  const width=mode===2?100:50
  g.fillStyle='#f9faf3ec';g.fillRect(14,h-55,width*s+36,42)
  route(g,[[29,h-32],[29,h-25],[29+width*s,h-25],[29+width*s,h-32]],ink,3)
  title(width+' 米',29+width*s/2,h-41,16,0,ink,false)
 }
}
