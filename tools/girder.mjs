// This is the optional parametric CAD rebuild. The checked-in cross section permits builds without Sculta.
import fs from 'node:fs'
import {execFileSync} from 'node:child_process'
fs.mkdirSync('temp',{recursive:true})
const out=process.platform==='win32'?execFileSync('cmd.exe',['/d','/c','sculta.cmd eval --strict --scene --out temp/haunch.obj geo/qujiang.sculta'],{encoding:'utf8',windowsHide:true}):execFileSync('sculta',['eval','--strict','--scene','--out','temp/haunch.obj','geo/qujiang.sculta'],{encoding:'utf8'})
console.log(out.slice(0,350))
const xyz=fs.readFileSync('temp/haunch.obj','utf8').split(/\r?\n/).filter(s=>s.startsWith('v ')).map(s=>s.split(' ').slice(1).map(Number))
const cross=xyz.filter(v=>v[1]>0).map(([x,y,z])=>[x,z])
if(cross.length<9||cross.some(v=>!v.every(Number.isFinite)))throw Error('Corrupt girder')
fs.writeFileSync('geo/haunch.json',JSON.stringify(cross))
