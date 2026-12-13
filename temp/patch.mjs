import fs from 'node:fs'
let f,s;function start(name){f=name;s=fs.readFileSync(name,'utf8').replaceAll('\r','')}function sub(a,b){if(!s.includes(a))throw Error('Missing '+a);s=s.replaceAll(a,b)}function cut(a,b,t=''){let i=s.indexOf(a),j=b?s.indexOf(b,i):s.length;if(i<0||j<0)throw Error('Bad range '+a+' ... '+b);s=s.slice(0,i)+t+s.slice(j)}function done(){fs.writeFileSync(f,s)}
start('base.js')
sub('let seed=596871','let seed=596871\nexport function seedModel(id){seed=id>>>0}')
done()
start('play.js')
cut("import {station}","import {insideTown",`import {buildTown} from './townModel.js'
import {river,wave,water} from './streets.js'
`)
cut("import {city}","import {hills}")
sub(" station();stationRoof();park();streets();city();stationStreet();flush()"," buildTown(['station','square'])")
sub(" shores();roadsAcross();bridge();river();flush()"," buildTown(['qujiang']);river()")
sub(" neighbourhood();streetscape();rail();hills();flush()"," buildTown(['town','railway']);hills();flush()")
done()
start('school.js')
sub('import {T,lift','import {T,seedModel,lift')
cut("export function campusModel(",null,`export const campusParts={
 grounds(finish){
  seedModel(7421);walkway(!!finish);lift();finish?.('校园道路、台阶和前场')
  lift(.55);futureLake();flank();lift();finish?.('未来湖与沿湖步道')
 },
 academy(finish){
  seedModel(7422)
  lift();space(0,0,-gateAngle);gate();space();finish?.('广东北江中学校门')
  halls(finish);lift()
 },
 living(finish){
  seedModel(7423);residences(finish);lift()
 },
 sports(finish){
  seedModel(7424)
  lift(10.6);sport();lift();finish?.('体育馆与运动场')
 },
 gardens(finish){
  seedModel(7425)
  lift(land);landscape(!!finish);outerGardens();lift();finish?.('校园绿化')
 }
}
export async function campusModel(pause){
 for(let [key,title] of [['grounds','铺设校道与台阶'],['academy','搭建校门与教学楼'],['living','布置未来湖畔与宿舍'],['sports','绘制运动场'],['gardens','种植沿路林荫']]){
  if(pause)await pause(title)
  campusParts[key]();flush()
 }
 hills(true);flush()
}
`)
done()
start('districts.js');sub("newAtlas();campusModel();worlds.push(assemble(start))","newAtlas();await campusModel(async title=>{$('status').textContent=title+'…';await next()});worlds.push(assemble(start))")
done()
