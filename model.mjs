import {chromium} from 'playwright-core'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import fs from 'node:fs'
import * as esbuild from 'esbuild'
import validator from 'gltf-validator'
const args=process.argv.slice(2)
const common=['model.js','model.mjs','base.js','package-lock.json','sky.jpg','road.jpg','concrete.jpg','townModel.js']
const city=['quarter.js','city.js','footprints.js','spatial.js','geo/layout.json','geo/context.json']
const street=['park.js','streets.js','vehicles.js','geo/layout.json','spatial.js']
const campus=['studyDeck.js','school.js','schoolData.js','terrain.js','campusLevels.js','campusDetails.js','schoolgeo/layout.json','schoolgeo/context.json','footprints.js']
const inputs={
 station:['station.js','lettering.js','stationDistrict.js'],
 square:[...city,...street,'stationDistrict.js'],
 qujiang:[...street,'qujiang.js','geo/haunch.json','geo/context.json'],
 town:[...city,...street,'urban.js','qujiang.js'],
 railway:['rail.js',...city],
 grounds:[...campus,...street,'campusRoads.js','campusGrounds.js','facadeParts.js','palms.js','avenue.js'],
 academy:[...campus,'architecture.js','mediaFront.js','park.js','gate.js','facadeParts.js','campusEdge.js','campusGrounds.js'],
 living:[...campus,'residences.js','facadeParts.js','shuyuan.js','dining.js','campusGrounds.js','park.js',...city],
 sports:[...campus,'sport.js','exerciseZone.js','dining.js','campusGrounds.js','palms.js','park.js'],
 eastgate:[...campus,'eastCampus.js','park.js'],
 gardens:[...campus,'campusGrounds.js','campusEdge.js','facadeParts.js','park.js']
}
let wanted=args.filter(s=>!s.startsWith('--'))
if(!wanted.length)wanted=Object.keys(inputs)
if(wanted.some(k=>!Object.hasOwn(inputs,k)))throw Error('Choose sections from '+Object.keys(inputs))
fs.mkdirSync('temp/raw',{recursive:true});fs.mkdirSync('models',{recursive:true})
const html='temp/model.html'
let text=(await esbuild.build({entryPoints:['model.js'],bundle:true,loader:{'.jpg':'dataurl'},target:'es2022',minify:true,write:false})).outputFiles[0].text
fs.writeFileSync(html,'<!DOCTYPE html><meta charset="utf-8"><script>'+text.replaceAll('</script','<\\/script')+'</script>')
const filename='models/manifest.json'
const manifest=fs.existsSync(filename)?JSON.parse(fs.readFileSync(filename,'utf8')):{}
const browser=await chromium.launch({channel:'chrome',headless:true})
const size=f=>fs.statSync(f).size
const mopt=(input,output)=>{
 const argv=['meshopt',input,output,'--level','medium','--quantize-position','16','--quantize-texcoord','16','--quantize-normal','12','--quantization-volume','mesh']
 let result=process.platform==='win32'?execFileSync('cmd.exe',['/d','/c','gltf-transform.cmd',...argv],{encoding:'utf8',windowsHide:true}):execFileSync('gltf-transform',argv,{encoding:'utf8'})
 console.log(result.trim().slice(-180))
}
try{
 for(const part of wanted){
  const hash=createHash('sha256')
  for(const path of [...common,...inputs[part]])hash.update(fs.readFileSync(path))
  const revision=hash.digest('hex'),raw='temp/raw/'+part+'.glb',out='models/'+part+'.glb'
  if(!args.includes('--force')&&manifest[part]?.revision===revision&&fs.existsSync(out)&&(!args.includes('--raw')||fs.existsSync(raw))){console.log(part,'unchanged');continue}
  let page=await browser.newPage()
  page.on('pageerror',e=>console.error(e.stack))
  let downloading=page.waitForEvent('download',{timeout:180000}).catch(()=>null)
  await page.goto(pathToFileURL(resolve(html)).href+'#'+part)
  await page.waitForFunction(()=>window.summary||window.problem,null,{timeout:180000})
  const data=await page.evaluate(()=>window.summary||window.problem)
  if(typeof data==='string')throw Error(data)
  let file=await downloading
  if(!file)throw Error('No output for '+part)
  await file.saveAs(raw)
  await page.close()
  const val=await validator.validateBytes(new Uint8Array(fs.readFileSync(raw)),{maxIssues:24,writeTimestamp:false})
  let issues=val.issues
  if(issues.numErrors||issues.numWarnings)console.log(part,issues.numErrors,'errors',issues.numWarnings,'warnings',issues.messages.slice(0,3))
  if(issues.numErrors)throw Error('Invalid GLB in '+part)
  console.log(part,data.triangles,data.size,'size',size(raw))
  mopt(raw,out)
  let verify=await browser.newPage()
  await verify.route('https://local.invalid/**',route=>route.fulfill({status:200,path:resolve(out),contentType:'model/gltf-binary',headers:{'access-control-allow-origin':'*'}}))
  await verify.goto(pathToFileURL(resolve(html)).href+'#verify')
  let decoded=await verify.evaluate(()=>window.inspectBuffer('https://local.invalid/part.glb'))
  await verify.close()
  if(Math.abs(decoded.triangles-data.triangles)>data.triangles*.02||decoded.size.some((v,j)=>Math.abs(data.size[j]-v)>.5))throw Error('Invalid compressed '+part)
  if(size(out)>=100*1024*1024)throw Error('Asset too large')
  manifest[part]={revision,...data,rawBytes:size(raw),bytes:size(out),compressedTriangles:decoded.triangles,errors:issues.numErrors,warnings:issues.numWarnings,sha256:createHash('sha256').update(fs.readFileSync(out)).digest('hex')}
  fs.writeFileSync(filename,JSON.stringify(manifest,null,2))
 }
}finally{await browser.close()}
