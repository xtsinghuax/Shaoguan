// Local coordinates in metres. Classroom doors stay closed. Only the open galleries,
// their transverse links and two identical exterior stair stacks can carry the player.
export const study={
 base:2.009,F:3.81,storeys:5,centres:[-32.53,-12.02],
 start:128.58,end:137.10,flight:3.54,n:12,half:1.38,
 left:125.87,right:139.855,south:127.82,north:137.75,
 outside:[-35.695,-8.855],pass:135.24
}
const {base,F,centres,start,end,flight,n,half,left,right,south,north,outside,pass}=study
const clamp=x=>Math.max(0,Math.min(n,x))
const climb=(x,snap)=>[x-start,x-(end-flight)].reduce((y,q)=>{
 const k=q*n/flight
 return y+clamp(snap?Math.ceil(k-1e-7):k)*F/(2*n)
},0)
const dist=z=>Math.min(Math.abs(z-centres[0]),Math.abs(z-centres[1]))
export const nearStudy=(x,z)=>x>=left&&x<=right&&z>=outside[0]&&z<=outside[1]
// Use the *last support*, never the height of the airborne player, to choose the next
// flight. Multiple storeys, the first tread and the clear passage can share an XZ.
export function studyHeight(x,z,from,r=.274){
 if(!nearStudy(x,z))return null
 if(x<left+.22+r||x>right-.22-r)return NaN
 const map=from==null
 if(map)from=base
 const d=dist(z),floor=Math.round((from-base)/F)
 if(d<half+.075+r&&x>start-r-.07&&x<end+r+.07){
  if(x>pass+r&&from<base+.34)return base
  if(d>half-r-.079||map&&x>start)return NaN
  const t=climb(x,true)
  const j=Math.round((from-base-t)/F)
  if(j>=0&&j<4)return base+F*j+t
  if(floor===4&&x<=start-r)return base+4*F
  return NaN
 }
 if(floor===0)return base
 if(floor<0||floor>4||z<outside[0]+.09+r||z>outside[1]-.09-r)return NaN
 // There is no slab above the open central quadrangle.
 if(z>centres[0]&&z<centres[1]&&x>south-.093-r&&x<north+.093+r)return NaN
 return base+floor*F
}
// Underside of the first flight at the high end of the underpass.
export function clearance(x,z,y){
 if(y<=base+.32&&nearStudy(x,z)&&x>pass&&x<end+.25&&dist(z)<half+.35)
  return Math.max(0,climb(x-.25,false)-.37-1.82)
 return 1.25
}
export function studyCamera(x,z,y,r){
 if(!nearStudy(x,z))return false
 const d=dist(z)
 if(d<half+.11+r&&x>=start-.095&&x<=end+.095){
  const u=y-base-climb(x,false),j=Math.round(u/F)
  if(j>=0&&j<4&&Math.abs(u-j*F)<.34+r)return true
  if(Math.abs(d-half)<r+.09&&Math.floor((u+.35)/F)>=0&&Math.floor((u+.35)/F)<4&&(u+.35)%F<1.54)return true
 }
 const q=(y-base)/F,j=Math.round(q)
 const overDeck=x<south||x>north||z<centres[0]-half||z>centres[1]+half
 if(overDeck&&j>0&&j<=5&&Math.abs((q-j)*F)<.31+r)return true
 if(d>=half&&z>centres[0]&&z<centres[1]&&Math.min(Math.abs(x-south),Math.abs(x-north))<r+.09&&q>0.9&&(q%1)*F<1.25)return true
 return false
}
export function studyLabel(x,z,y){
 if(!nearStudy(x,z))return ''
 const d=dist(z),n=Math.round((y-base)/F)
 if(d<half&&x>start&&x<end&&!(x>pass&&y<base+.31)){
  const a=Math.max(1,1+Math.round((y-base-climb(x,true))/F))
  return '实益楼 · '+a+' 至 '+(a+1)+' 楼'
 }
 return '实益楼 · '+(n+1)+' 楼'+(n?'外廊':'天井')
}
