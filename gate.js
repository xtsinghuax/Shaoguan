import {T,PI,canvas,texture,lit,basic,plain,darkglass,white,box,cyl,sphere,rod,plane,block,ao,emit,sign,put} from './base.js'

import {letters} from './facadeParts.js'
// Front is +Z. Width 21.9 m, depth 5.54 m, highest mast 11.55 m.
// The small-scale stone pattern and metalwork are drawn procedurally.
function marble(){
 const c=canvas(768),img=c.createImageData(768,768)
 let seed=1964
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const n=Array.from({length:4096},rand)
 const noise=(x,y)=>{
  const a=Math.floor(x), b=Math.floor(y),u=x-a,v=y-b
  let k=((b&63)<<6)+(a&63),l=((b&63)<<6)+((a+1)&63)
  return (1-v)*(n[k]*(1-u)+n[l]*u)+v*(n[(k+64)&4095]*(1-u)+n[(l+64)&4095]*u)
 }
 for(let y=0,i=0;y<768;y++)for(let x=0;x<768;x++){
  const m=noise(x*.021,y*.012), f=noise(x*.19,y*.17),a=noise((x-y*.45)*.09+m*3+f*.46,y*.023)
  const v=229+m*14+(rand()-.5)*11+f*5-a*9-Math.max(0,.24-a)*62
  img.data[i++]=v+3;img.data[i++]=v+1;img.data[i++]=v;img.data[i++]=255
 }
 c.putImageData(img,0,0)
 for(let i=0;i<6;i++)for(let j=0;j<6;j++){
  const x=i*128,y=j*128
  const dr=c.createLinearGradient(x,y,x+90,y+8)
  dr.addColorStop(0,'rgba(55,55,36,'+rand()*.064+')');dr.addColorStop(1,'rgba(108,96,88,.01)')
  c.fillStyle=dr;c.fillRect(x,y,128,128)
  c.strokeStyle='#94918f';c.lineWidth=.92;c.strokeRect(x,y,128,128)
 }
 return lit(texture(c))
}
// Warm gilding with a shallow raised edge. Strokes use the local calligraphic typeface.
function inscription(){
 const c=canvas(2048,384),text='广东北江中学'
 const mat=basic(texture(c,false),{alphaTest:.3})
 let grad=c.createLinearGradient(0,42,0,350)
 for(let [p,rgb] of [[0,'#9d621f'],[.18,'#e3b453'],[.3,'#ffea9b'],[.56,'#bd832e'],[.68,'#f5cf73'],[1,'#ae7526']])grad.addColorStop(p,rgb)
 function title(s,x,y,size){
  c.font='500 '+size+'px KaiTi, STKaiti, "Kaiti SC", "Microsoft YaHei", serif'
  c.textAlign='center';c.textBaseline='middle';c.lineJoin='round'
  c.lineWidth=size*.015;c.strokeStyle='#67411a'
  c.shadowColor='rgba(40,28,11,.8)';c.shadowBlur=9;c.shadowOffsetX=7;c.shadowOffsetY=11
  c.fillStyle='#523418';c.fillText(s,x+5,y+6);c.shadowColor='transparent'
  c.strokeText(s,x+2,y+5)
  c.fillStyle='#79521c';c.fillText(s,x+4,y+5)
  c.fillStyle='#ffeeb6';c.fillText(s,x-2,y-3)
  c.fillStyle=grad;c.fillText(s,x,y)
 }
 for(let i=0;i<6;i++)title(text[i],178+i*318,209,291)
 for(let i=0;i<4;i++)title('叶选平题'[i],1978,116+i*63,64)
 return mat
}
// Opposing figures, birds and waves of an open book, designed for the bronze reliefs.
function relief(right){
 const c=canvas(1024,576);c.scale(4,4)
 const patina=(light,dark)=>{
  let g=c.createLinearGradient(4,0,81,136)
  g.addColorStop(0,light);g.addColorStop(.55,dark);g.addColorStop(1,'#392e2c');return g
 }
 const bronze=patina('#766355','#3c3435'),brass=patina('#90775b','#554439')
 function make(path,color=bronze,thick=1){
  let p=new Path2D(path);c.save()
  c.shadowColor='rgba(14,7,6,.85)';c.shadowBlur=4;c.shadowOffsetX=4;c.shadowOffsetY=7
  c.strokeStyle='#2c2423';c.lineWidth=thick;c.fillStyle=color;c.fill(p);c.stroke(p)
  c.shadowColor='transparent';c.strokeStyle='#a59277';c.lineWidth=.6;c.translate(-.45,-.6);c.stroke(p);c.restore()
 }
 if (right) { c.translate(256,0); c.scale(-1,1) }
 if (right) {
  make('M19 80 L27 35 L74 11 L112 31 L118 82 L67 103 Z')
  make('M21 53 L75 23 L114 40 L111 47 L75 32 L25 61 Z',brass)
  make('M38 85 L43 57 L70 43 L100 53 L101 86 L72 98 Z')
 } else {
  make('M45 91 C13 69 16 43 40 32 Q33 56 53 53 C44 38 51 23 67 23 C62 17 73 11 81 12 Q68 23 84 31 Q107 13 120 20 Q98 46 105 77 L72 94Z')
  make('M12 98 Q18 66 49 76 L94 88 L129 71 L156 77 L115 110 Z',brass)
 }
 make('M65 96 Q66 70 56 48 Q67 59 75 54 Q79 44 81 38 Q77 35 77 28 Q84 15 96 20 L104 17 L101 25 L104 32 L108 36 L103 39 Q104 46 96 46 L95 51 Q108 56 126 52 L159 48 Q178 37 195 23 L204 19 L211 17 L206 23 L218 21 L205 30 L199 29 L173 57 Q151 66 121 69 L100 98 Z')
 make('M84 61 C101 49 108 41 119 36 Q114 55 102 75 L89 94 L58 96 L65 73 Q54 78 37 73 Q62 68 84 61',brass)
 if(!right){
  make('M99 95 L119 66 Q122 61 139 57 Q145 53 141 49 Q136 44 136 39 C140 28 149 26 157 31 L160 38 L164 42 L158 44 L157 49 L151 51 L162 54 Q173 58 184 45 L208 22 L219 19 L226 13 L224 18 L236 15 Q230 24 217 26 L195 51 Q180 68 160 69 L143 66 L131 87 Z',brass)
 }else{
  make('M89 99 Q84 77 92 63 Q107 61 119 57 Q121 52 115 45 Q111 35 125 31 Q134 33 137 42 L142 45 L138 47 L137 52 L132 52 L133 55 L155 56 L186 36 L194 30 L200 23 L200 30 L211 29 L198 36 L173 61 L143 68 L134 93 Z',brass)
 }
 function bird(x,y,q){
  c.save();c.translate(x,y);c.scale(q,q)
  make('M0 6 L11 8 L6 0 Q17 2 19 7 Q25 4 29 0 L27 10 L30 12 Q25 16 19 14 L8 19 L12 13Z',brass)
  c.restore()
 }
 bird(118,15,.78);bird(163,12,.8)
 make('M13 96 C31 98 64 94 94 86 C127 77 152 77 177 87 Q198 96 211 100 L199 108 Q150 84 102 100 Q56 116 13 111 Z')
 make('M13 112 C46 118 92 92 134 95 C172 96 184 103 202 114 L196 121 Q164 99 110 112 C76 123 27 125 13 121Z',brass)
 make('M12 123 Q33 132 85 117 C121 105 154 107 180 126 L172 131 Q147 114 112 122 C67 135 31 138 12 129 Z')
 return basic(texture(c,false),{alphaTest:.32})
}

export function gate(){
 const mineral=marble(),black=0x38383b,silver=0xadb0b1, depth=2.77
 function stone(points,z0,z1,c=white){
  const sh=new T.Shape(points.map(([x,y])=>new T.Vector2(x,y)))
  const g=new T.ExtrudeGeometry(sh,{depth:z1-z0,bevelEnabled:false,steps:1})
  const {position:P,normal:N,uv:U}=g.attributes
  for(let i=0;i<P.count;i++){
   const side=Math.abs(N.getZ(i))<.01
   U.setXY(i,(Math.abs(N.getX(i))>.6?P.getZ(i)+z0:P.getX(i))/5.04,(side&&Math.abs(N.getY(i))>.5?P.getZ(i)+z0:P.getY(i))/5.04)
  }
  emit(g,new T.Matrix4().makeTranslation(0,0,z0),mineral,c)
 }
 stone([[-10.95,4.83],[-7.18,4.83],[-4.48,6.37],[4.48,6.37],[7.18,4.83],[10.95,4.83],[10.95,8.04],[-10.95,8.04]],-depth,depth)
 box(0,8.067,0,21.9,.063,5.56,0x96908a)
 plane(0,7.205,2.795,8.88,1.657,white,inscription())
 letters(0,7.17,-2.807,9.09,1.48,'全　实　严　勤','#a02325',PI)
 for(let s of [-1,1])letters(7.74*s,7.08,-2.811,4.72,.545,'公　诚　廉　毅','#9a2625',PI)
 for(let k of [-1,1]){
  plane(8.15*k,6.386,2.805,5.26,2.993,white,relief(k>0))
  for(let z of [-1.34,1.34]){
   for(let x of [-2.8,0,2.8]){
    if(k<0)continue
    cyl(x,6.365,z,.475,.016,0x6d6760,.475,28)
    cyl(x,6.354,z,.440,.012,0xfaf9ee,.44,28,basicLight)
   }
  }
  block(k*7.565,0,6.77,5.54,6.12)
  ao(k*7.55,0,9.2,7.8,.015)
  // Two short side passages with the shuttered service rooms behind them.
  const wall=(a,b,y,Y,z,Z,tone=white)=>stone([[a*k,y],[b*k,y],[b*k,Y],[a*k,Y]],z,Z,tone)
  wall(7.16,10.95,0,3.64,-2.585,2.585)
  wall(7.16,7.57,0,3.64,-depth,depth)
  wall(10.52,10.95,0,3.64,-depth,depth)
  wall(4.18,4.78,0,3.22,-depth,depth)
  stone([[4.18*k,2.95],[7.19*k,2.95],[7.19*k,3.64],[4.18*k,5.63]],-depth,depth)
  for(let x of [7.45,10.58]){
   for(let z of [-2.14,2.14]){
    box(k*x,4.29,z,.41,1.35,.47,0x4b4b4c)
   }
  }
  for(let x of [4.47,9.05])box(k*x,.255,0,x<6?.608:3.82,.51,5.558,0x403f3d)
  for(let s of [1,-1]){
   wall(7.52,10.53,0,1.03,2.65*s-.1,2.65*s+.1)
   wall(7.52,10.53,2.96,3.64,2.65*s-.1,2.65*s+.1)
   box(k*9.04,1.97,s*2.622,2.97,2.0,.062,0x20292e,darkglass)
   for(let i=0;i<10;i++)box(k*9.04,1.035+i*.208,2.72*s,2.97,.027,.031,silver)
   for(let i=0;i<4;i++)box(k*(7.605+i*.94),2,2.69*s,.029,1.96,.031,silver)
   box(k*9.050,1.03,2.743*s,3.04,.069,.18,0xacaaa3)
  }
  for(let z of [-2.56,2.56]){
   // The folding metal doors have centre-peaked double chevrons.
   for(let i=0;i<=14;i++)box(k*(4.809+i*.166),1.477,z,.034,2.9,.033,0x929899)
   for(let h of [.24,2.68])box(k*5.96,h,z,2.36,.052,.064,silver)
   for(let h of [.49,.69,1.16,1.36])for(let j of [-1,1])
    rod(k*5.96,h+.705,z+.028,k*(5.96+j*1.155),h,z+.028,.044,silver,.044,6)
  }
  for(let z of [-1.85,0,1.85])box(k*4.208,5.965,z,.175,.835,.23,0x4e4c4b)
  box(k*4.196,4.91,0,.084,.132,5.47,0x706b63)
  box(k*4.204,2.99,0,.085,.18,5.47,0x696661)
  box(k*4.173,1.97,0,.041,1.475,4.19,0x313d40,darkglass)
  for(let z of [-2.10,-.7,.7,2.1])box(k*4.14,1.97,z,.057,1.55,.05,silver)
  for(let y of [1.19,2.721])box(k*4.134,y,0,.108,.065,4.28,silver)
  sign(k*4.443,2.46,2.785,.412,.266,k<0?'66':'北 中','#235078','#eef7fa')
  if(k<0)sign(k*4.443,1.885,2.786,.419,.587,'广东北江中学','#154f91','#ffffff','GUANGDONG BEIJIANG')
  sign(k*5.97,3.285,2.797,1.23,.3,k>0?'全  实  严  勤':'公  诚  廉  毅','#332e2b','#c89048')
 }
 // Near the right jamb the accordion gate is parked in its folded position.
 for(let i=0;i<14;i++){
  const x=2.59+i*.12
  box(x,.88,1.81,.056,1.585,.154,0x9c9d99)
  box(x,1.685,1.81,.071,.045,.153,0xa68b55)
  box(x,.337,1.895,.044,.305,.019,0xd88c33)
  box(x,.077,1.81,.063,.154,.068,black)
  if(i<12)for(let j of [0,1])rod(x,.265+j*.52,1.904,x+.233,.789-j*.52,1.904,.015,0x797a7b,.014,6)
 }
 box(2.502,.898,1.81,.145,1.638,.36,black)
 block(3.365,1.81,1.89,.36,1.706)
 // Stationary cloth with folds. The centre streamer hangs lower than the others.
 const hues=[0xebca52,0x42a5b7,0xe65083,0xcc1c25,0xee719d,0x60ba86,0xf3b04f]
 const fabric=lit(null,{side:T.DoubleSide})
 for(let i=0;i<7;i++){
  const x=(i-3)*2.45,h=i===3?11.55:10.39
  cyl(x,(8.08+h)/2,.03,.032,h-8.08,silver,.02,9);sphere(x,h,.03,.046,0xc7bb90)
  const g=new T.PlaneGeometry(1,1,12,5), p=g.attributes.position
  for(let j=0;j<p.count;j++){
   let u=p.getX(j)+.5,v=.5-p.getY(j)
   const phi=u*10+v*2+i*.65,s=i===3?1.42:1
   p.setXYZ(j,x-u*.88*s-.034,h-.11-v*1.48*s-u*(.46+.05*Math.sin(phi)+v*.065)*s,.03+u*(.21*Math.sin(phi)+.095)*s)
  }
  g.computeVertexNormals()
  emit(g,new T.Matrix4(),fabric,hues[i])
 }
 for(let x of [-4.36,0,4.36]){
  rod(x,8.096,2.3,x,8.83,3.59,.022,black)
  box(x,8.78,3.59,.249,.203,.093,black)
 }
}
const basicLight=basic()


