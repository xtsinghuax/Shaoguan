import {T,scene,box,slab,plane,plain,sign,glass,darkglass,rod,cyl,sphere,block,disk,ao,rand,choose,tint,unlit,white,plates,cement,granite,PI} from './base.js'
import {stationLetters} from './lettering.js'
export function station(finish=()=>{}){
 const X=-1.06,W=51.2,L=X-W/2,R=X+W/2
 const shell=0xfffdfa,trim=0xe8e3d9,frame=0xb2b1a9,steel=0x545e5f,silver=0xbec2bf,ink=0x26252a
 const navy='#143665',cream='#ffeecc'
 // Main hall behind the recessed facade. West apron and the three shallow steps.
 box(7.225,5.64,-28.05,134.9,11.58,43.85,0xe1ddd2,plates)
 box(X,7.91,-25.8,W-.7,15.65,40.18,0xe8e5dc,plates)
 block(7.22,-27.80,134.9,44.55,16.8)
 for(let i=0;i<3;i++){
  box(7.25,.125*i+.06,-.73-.19*i,134.9,.125,11.06-.38*i,0xe0d9cd,cement)
  box(7.25,.125*i+.117,4.8-i*.38,134.9,.025,.06,0x978f87)
  box(7.25,.375+.11*i+.055,-4.45-i*.16,134.9,.11,3.80-.32*i,0xbb8f75,cement)
  box(7.25,.47+i*.11,-2.55-i*.32,134.9,.034,.07,0x875f4d)
 }
 slab(7.25,.73,134.8,6.53,.381,0xf6eee3,granite,0,8)
 for(let i=-32;i<=40;i++){
  if(Math.abs(i)>9&&Math.abs(i)%9===1)continue
  const x=X+i*1.84
  cyl(x,.427,3.32,.377,.09,0xada89f,.35,24)
  cyl(x,.51,3.32,.34,.095,0xc3bcb1,.256,20)
  sphere(x,.805,3.32,.32,0xd3ccc0,cement)
  ao(x,3.32,1.65,1.13,.39);disk(x,3.32,.31,1.04)
 }
 finish('站房体量与站前台阶')
 // Stone-clad portal and recessed glass wall, 5 bays with 6 panes in each row.
 for(let x of [L+.63,R-.63]){
  box(x,8.19,-4.95,1.27,15.08,3.94,shell,plates)
  block(x,-4.95,1.27,3.94,15.8)
  for(let i=0;i<13;i++)box(x,.8+i*1.15,-2.96,1.28,.022,.015,0x988f85)
 }
 box(X,15.45,-4.95,W,1.26,3.96,shell,plates)
 for(let i=0;i<3;i++){
  box(X,16.21+i*.433,-4.48,W-.75,.106,2.93,0xfaf7ef)
  box(X,16.28+i*.433,-4.59,W-.93,.26,1.85,0x8c887e)
 }
 for(let a=0;a<2;a++)for(let i=0;i<3;i++)box(a?R-.63:L+.63,16.16+i*.433,-24.4,.63,.09,36.7,shell)
 const dx=(W-2.52)/5
 box(X,9.87,-5.735,W-2.41,10.12,.2,0x172d38)
 for(let i=0;i<=5;i++){
  let x=L+1.26+dx*i
  if(i>0&&i<5)box(x,10.1,-5.36,.49,9.55,.56,trim)
  if(i===5)break
  for(let j=0;j<6;j++){
   let px=x+dx/6*(j+.5)
   // Pane-specific variations, glass reflects the surroundings captured on load.
   for(let r=0;r<8;r++){
    let color=tint([0x192a2c,0x284344,0x43626a,0x58727a,0x6b8a8e,0x7a989e,0x8b9b9c,0x7a8d96][r],.72+.42*rand())
    plane(px,6.19+1.048*r,-5.58,dx/6-.033,1.03,color,glass)
   }
   box(px+dx/12,9.86,-5.54,.034,8.41,.055,0x1c2c34)
  }
  for(let r=0;r<=8;r++){
   let yy=5.66+1.048*r
   box(x+dx/2,yy,-5.25,dx-.25,.165,.55,0xf7f2e6)
   box(x+dx/2,yy-.092,-5.18,dx-.25,.029,.38,0xbbb5a8)
  }
 }
 for(let i=0;i<8;i++)box(X,14.11+i*.093,-5.42,W-2.68,.035,.17,0x999184)
 finish('中央幕墙与顶部檐线')
 // Wing cladding, horizontal sunshades and recessed shopfronts.
 for(const side of [-1,1]){
  let left=side<0?-60.13:R,right=side<0?L:74.78,x=(left+right)/2,w=right-left
  box(x,8.58,-6.26,w,5.75,1.1,shell,plates)
  box(x,11.46,-6.33,w+.17,.17,1.33,shell)
  box(x,6.35,-5.66,w,.36,.16,0xdcd9cf)
  let bw=w*.78
  box(x,8.9,-5.46,bw+.36,3.82,.34,0xa49d93)
  sign(x,8.9,-5.272,bw,3.51,side<0?'  文 明 韶 关    美 好 家 园  ':'  善 美 韶 关    欢 迎 您  ',side<0?'#c44939':'#c82236','#ffebbb')
  for(let j=-2;j<=2;j++){
   rod(x+j*bw/5,11.2,-5.72,x+j*bw/5,11.21,-4.32,.05,steel)
   box(x+j*bw/5,11.13,-4.36,.53,.18,.31,steel)
  }
  const a=side<0?-60.13:X+6.4,b=side<0?X-6.4:74.78
  let mx=(a+b)/2,mw=b-a
  box(mx,4.75,-5.82,mw,1.88,.32,0x443f39)
  for(let k=0;k<12;k++)box(mx,4.10+.133*k,-5.27,mw,.046,.34,0xdcd4c6)
  for(let k=a+.7;k<b;k+=1.41)box(k,4.87,-5.31,.041,1.69,.11,0xc1b8a8)
  box(mx,3.62,-4.32,mw,.62,3.25,shell,plates)
  for(let j=0;j<3;j++)box(mx,3.38+j*.245,-2.64,mw,.082,.21,trim)
  const n=Math.round(mw/3.09),d=mw/n
  for(let j=0;j<n;j++){
   let x0=a+d*j,mid=x0+d/2
   box(x0,1.99,-4.73,.48,2.72,1.34,0xeeeae1,plates);block(x0,-4.73,.5,1.34,3.7)
   box(mid,1.94,-5.77,d,2.76,.29,0x1c2628)
   for(let m=-1;m<=1;m++){
    let p=mid+m*d/3
    plane(p,1.995,-5.54,d/3-.04,2.48,choose([0x202932,0x39474a,0x1a2529,0x363630]),darkglass)
    box(p+d/6,1.98,-5.49,.049,2.54,.083,frame)
    box(p,1.71,-5.46,d/3-.076,.065,.046,0xe2c35f)
    box(p,.839,-5.48,d/3,.14,.056,silver)
   }
   if(j%2===0){
    box(x0,2.45,-4.039,.41,.57,.054,0x253967)
    for(let k=0;k<4;k++)box(x0,2.59-k*.071,-4.007,.315,.022,.02,0xd3d4d6)
   }
   if((mid<-29||mid>27)&&j%3===0){
    sign(mid,3.08,-4.71,d*.97,.5,choose(['便 民 服 务','铁 路 服 务','便 利 店','韶 关 特 产']),choose(['#8b3033','#1a486d','#8d3021']))
   }
   if(mid<-14&&mid>-25&&j%2){
    for(let k=-1;k<2;k++){
     const p=mid+k*.72
     box(p,1.54,-4.71,.675,1.72,.87,0xd6d7cf)
     box(p,1.82,-4.255,.5,.41,.05,0x223241)
     box(p,1.83,-4.218,.41,.258,.027,0x7fb0da)
     box(p,1.36,-4.21,.33,.12,.12,0x32373b)
     box(p,2.28,-4.215,.62,.19,.089,0x2b5081)
     block(p,-4.71,.675,.9,2.4)
    }
   }
  }
  for(let j=0;j<2;j++){
   const q=X+side*(15.6+j*22.7)
   box(q,4.81,-4.80,4.98,1.15,.189,steel)
   for(let o of [-1.8,1.8])box(q+o,4.36,-4.8,.054,1.31,.08,steel)
   sign(q,4.81,-4.68,4.85,1.04,side<0?'←   售 票 厅':j?'出 站 口   →':'出 站 口   →',side<0?navy:'#16786f',cream,side<0?'Ticket Hall':'Exit')
  }
 }
 finish('两翼与售票出站区')
 // Over-door glazing, door hardware, passenger information and red lanterns.
 box(X,3.2,-5.69,13.6,5.26,.19,0x192323)
 for(let i=-6;i<=6;i++){
  let p=X+i*1.01
  plane(p,4.6,-5.51,.98,2.09,0x24383d,darkglass)
  box(p,4.64,-5.49,1.01,.031,.066,steel)
  plane(p,1.96,-5.5,.94,2.51,0x192327,darkglass)
  box(p-.48,1.98,-5.44,.061,2.53,.129,silver)
  box(p,.858,-5.45,1,.15,.1,steel)
  box(p,1.74,-5.402,.985,.06,.04,0xe7c855)
  box(p+(i%2?.37:-.37),1.72,-5.343,.042,.66,.065,silver)
  if(Math.abs(i)===2||i===5){
   box(p,2.01,-5.32,.87,2.62,.23,0xb8b8ac)
   box(p,2.13,-5.17,.75,1.27,.107,0xdddcd7)
   sign(p,2.62,-5.11,.68,.19,'旅 客 须 知',navy)
   for(let k=0;k<13;k++)box(p,2.41-.061*k,-5.101,.598-(k%4)*.052,.015,.01,0x43545e)
   block(p,-5.38,.89,.64,3)
  }
 }
 box(X,3.54,-5.198,13.45,.65,.47,0xd8c6ab)
 sign(X,3.51,-4.94,11.4,.615,'人 民 铁 路 为 人 民     温 馨 服 务 伴 您 行','#b52322','#ffda70')
 box(X,4.85,-4.75,4.88,1.15,.17,0x303442)
 sign(X,4.85,-4.65,4.82,1.08,'候 车 室','#102746',cream,'Waiting Room')
 for(let side of [-1,1]){
  let p=X+side*2.1
  cyl(p,6.01,-3.4,.016,.54,steel)
  sphere(p,5.68,-3.4,.471,0xd62a1c,plain,.334,.471)
  for(let i of [-1,1])cyl(p,5.68+i*.32,-3.4,.152,.075,0xe9a138)
  cyl(p,5.13,-3.4,.045,.35,0xe0962a)
 }
 finish('候车室门厅')
 // Canopy spans the mapped 20.60 m projection.
 box(X,6.878,-2.64,20.61,.25,5.48,0xe3e1d4)
 for(let i=0;i<3;i++)box(X,6.76+.196*i,-2.69,20.78,.115,5.81,trim)
 for(let i=-2.5;i<=2.5;i++){
  const p=X+i*3.82
  box(p,6.492,-2.7,.37,.51,5.46,0xf1eddf)
  if(i!==2.5)for(let z of [-1.32,-3.99]){
   cyl(p+1.91,6.446,z,.14,.142,steel)
   cyl(p+1.91,6.366,z,.118,.025,0xfffcdf,.118,14,unlit)
  }
 }
 for(let j=0;j<26;j++)box(X,6.625,-j*.21,20.28,.16,.058,0xc4bfac)
 for(let i=0;i<2;i++)box(X,6.36,-.51-i*3.82,19.62,.34,.43,0xe6e1d1)
 for(let n of [-1,1])for(let m of [5.64,9.45])for(let z of [-.58,-4.21]){
  let p=X+n*m
  box(p,3.73,z,.93,5.94,.97,trim)
  box(p,3.006,z,.956,5.26,.99,ink,darkglass)
  block(p,z,.97,1.01,6.3)
  for(let i=0;i<7;i++)box(p,.51+.755*i,z,.966,.012,1.006,0x424449)
  box(p,5.21,z+.51,.37,.21,.164,frame)
  box(p,5.21,z+.602,.288,.15,.022,0x222227)
  if(z> -1){
   sign(p,2.21,z+.51,.766,.385,m>8?'温 馨 提 示':'请 提 前 备 好 证 件','#20588c','#fff')
   sign(p,1.97,z+.51,.766,.126,'韶 关 东 站','#f7f7f1','#1a4775')
   ao(p,z,2.9,2.4,.397)
  }
 }
 finish('雨棚与柱列')
 // Raised metal lettering. Support rods sit behind the red faces.
 for(let i=0;i<4;i++){
  const p=X+(i-1.5)*4.75
  for(let j of [-.723,.723]){
   box(p+j,18.21,-4.27,.055,2.95,.056,0x3a3739)
   rod(p+j,19.53,-4.25,p+j,15.94,-7.84,.037,steel)
  }
  for(let y of [17.79,19.45])box(p,y,-4.25,1.54,.047,.057,ink)
 }
 finish('站名支架')
 const name=stationLetters();name.name='韶关东站 · 红色站名';name.position.set(X,17.68,-4.16);name.traverse(o=>{if(o.isMesh)o.castShadow=true});scene.add(name)
}
