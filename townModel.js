import {seedModel,space,lift,near,layer,flush} from './base.js'
import {station} from './station.js'
import {stationRoof,stationStreet} from './stationDistrict.js'
import {park} from './park.js'
import {streets,water,wave} from './streets.js'
export {river} from './streets.js'
export const riverState=()=>({water,wave})
import {shores,bridge,roadsAcross} from './qujiang.js'
import {city} from './city.js'
import {neighbourhood,streetscape} from './urban.js'
import {rail} from './rail.js'

// Separate seeds keep re-exported blocks stable when an unrelated model changes.
export const townParts={
 station(finish){
  seedModel(18301)
  station(finish);stationRoof();finish?.('站房金属屋面与屋顶机组')
 },
 square(finish){
  seedModel(18302)
  park();finish?.('站前广场及服务亭')
  streets();finish?.('公交站场、停车场及街道')
  city();finish?.('广场两侧楼宇与商铺')
  stationStreet();finish?.('站南路、北通道与候车设施')
 },
 qujiang(finish){
  seedModel(18303)
  bridge();finish?.('曲江桥与东端旋梯')
  shores();finish?.('沿江驳岸、护栏与步道')
  roadsAcross();finish?.('解放路及沿江道路')
 },
 town(finish){
  seedModel(18304)
  neighbourhood();finish?.('两岸街区、广场与塔楼')
  streetscape();finish?.('客运东站、外围街道和公园')
 },
 railway(finish){
  seedModel(18305)
  rail();finish?.('站台、铁路和天桥')
 }
}
export function buildTown(names){
 for(const name of names)townParts[name]()
 space();lift();near();layer();flush()
}
