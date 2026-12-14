const {chromium}=require('playwright-core'),{pathToFileURL}=require('node:url'),fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('assert/strict')
fs.mkdirSync('temp',{recursive:true})
const local=path.resolve(process.env.SG_OFFLINE||'offline/韶关漫步 V2.html')
const webRoot=path.resolve(process.env.SG_WEB_ROOT||'dist')
function test(main,{mobile=false,file=local,web=false,visible=false,width=1280,height=800,profile=false,campus=false}={}){
 return (async()=>{
  const b=await chromium.launch({channel:'chrome',headless:!visible,args:['--enable-unsafe-swiftshader','--disable-background-timer-throttling','--disable-renderer-backgrounding']})
  let server
  try{
   let served=[],files=[],errors=[],start=Date.now()
   if(web){
    server=http.createServer((req,res)=>{
     let s=decodeURIComponent(req.url.split('?')[0]),f=path.resolve(webRoot,s.replace(/^\/demo\//,'')||'index.html')
     if(!s.startsWith('/demo/')||!f.startsWith(webRoot+path.sep)||!fs.existsSync(f)){res.writeHead(s==='/favicon.ico'?204:404);res.end();return}
     let buf=fs.readFileSync(f)
     served.push([s,buf.byteLength])
     res.writeHead(200,{'Content-Type':({'.js':'text/javascript','.html':'text/html; charset=utf-8','.jpg':'image/jpeg','.webp':'image/webp'})[path.extname(f)]||'application/octet-stream','Content-Length':buf.length})
     res.end(buf)
    })
    await new Promise(done=>server.listen(0,'127.0.0.1',done))
   }
   const page=await b.newPage(mobile?{isMobile:true,hasTouch:true,deviceScaleFactor:2,viewport:{width:390,height:844}}:{viewport:{width,height}})
   page.on('pageerror',e=>{errors.push(e.stack);console.error(e.stack)})
   page.on('console',m=>{if(m.type()==='error'){errors.push(m.text());console.log('Console',m.text().slice(0,240))}})
   page.on('request',req=>{if(/^https?:/.test(req.url())&&!req.url().startsWith('http://127.0.0.1:'))files.push(req.url())})
   await page.goto((web?'http://127.0.0.1:'+server.address().port+'/demo/':pathToFileURL(path.resolve(file)).href)+(campus?'?site=school':'')+'#test')
   await page.waitForFunction(()=>window.demo||document.querySelector('#status')?.innerText?.includes('无法启动'),null,{timeout:120000})
   if(!await page.evaluate(()=>!!window.demo))throw Error(await page.locator('#status').innerText())
   const ms=Date.now()-start
   const pause=async(n=3)=>page.evaluate(async n=>{for(let i=0;i<n;i++)await new Promise(f=>requestAnimationFrame(f))},n)
   async function shot(name){
    await pause(4);await page.screenshot({path:'temp/'+name+'.jpg',quality:95,timeout:60000})
   }
   await main({page,errors,served,ms,shot,pause,assert,state:()=>page.evaluate(()=>demo.get())})
   assert.deepEqual(files,[]);assert.deepEqual(errors,[])
  }finally{await b.close();if(server)server.close()}
 })()
}
function execute(fn,opts){test(fn,opts).catch(e=>{console.error(e);process.exitCode=1})}
module.exports={execute,test,local}
