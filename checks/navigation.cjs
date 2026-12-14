const {execute}=require('./testkit.cjs'),fs=require('fs')
execute(async({page,pause,assert})=>{
 let stats=[]
 for(let school of [false,true]){
  if(school){
   await page.keyboard.press('b')
   await page.waitForFunction(()=>demo.get().school)
  }
  const statsForArea=await page.evaluate(school=>{
   const minX=school?-46:-320,minZ=school?-360:-60,width=school?1130:1160,height=school?812:1430
   const cell=(x,z)=>Math.round((z-minZ)*2)*width+Math.round((x-minX)*2)
   const px=i=>minX+(i%width)*.5,pz=i=>minZ+Math.floor(i/width)*.5
   const count=school?demo.groups[1].pins.length:demo.groups[0].pins.length+demo.groups[2].pins.length,pins=[]
   for(let i=0;i<count;i++){
    demo.home(i)
    let {px,pz,valid}=demo.get()
    pins.push({i,x:px,z:pz,valid})
   }
   demo.home(0)
   const q=new Int32Array(width*height),prev=new Int32Array(q.length),moves=[1,-1,width,-width]
   let base=cell(pins[0].x,pins[0].z),used=1
   q[0]=base;prev[base]=1
   let t0=performance.now()
   for(let i=0;i<used;i++){
    for(let step of moves){
     let k=q[i]+step
     if(prev[k]!==0)continue
     const x=px(k),z=pz(k)

     if(!demo.valid(x,z,.414)){prev[k]=-1;continue}
     prev[k]=q[i];q[used++]=k
    }
   }
   const seconds=(performance.now()-t0)/1000
   const reports=[]
   for(let pin of pins){
    let c=cell(pin.x,pin.z)
    if(prev[c]<=0){
     let opts=[]
     for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
      let test=c+i+width*j
      if(prev[test]>0)opts.push([test,i*i+j*j])
     }
     const next=opts.sort((u,v)=>u[1]-v[1])[0]
     if(!next){reports.push({i:pin.i,fail:'no path',pin});continue}
     c=next[0]
    }
    const reverse=[]
    for(let j=c;j!==base;j=prev[j])reverse.push(j)
    reverse.push(base)
    demo.home(0)
    let dy=0,dist=0,fail=null,stepCount=0
    let last=demo.get()
    function walk(x,z){
     const a=last.px,b=last.pz,n=Math.ceil(Math.hypot(x-a,z-b)/.077)
     for(let k=1;k<=n;k++){
      let u=a+(x-a)*k/n,v=b+(z-b)*k/n
      demo.moveTo(u,v)
      let r=demo.get()
      stepCount++;dy=Math.max(dy,Math.abs(r.height-last.height));dist+=Math.hypot(r.px-last.px,r.pz-last.pz)
      if(!r.valid||Math.hypot(u-r.px,v-r.pz)>.081||dy>.33){
       fail={target:[u,v],at:[r.px,r.pz],valid:r.valid,height:r.height}
       return
      }
      last=r
     }
    }
    for(let k of reverse.reverse()){walk(px(k),pz(k));if(fail)break}
    if(!fail)walk(pin.x,pin.z)
    reports.push({i:pin.i,dist:+dist.toFixed(1),maxRise:+dy.toFixed(3),stepCount,fail})
   }
   return {school,used,seconds,reports}
  },school)
  stats.push(statsForArea)
  console.log(JSON.stringify(statsForArea))
 }
 fs.writeFileSync('temp/navigation.json',JSON.stringify(stats,null,2))
 assert(!stats.some(z=>z.reports.some(r=>r.fail)))
},{web:true})
