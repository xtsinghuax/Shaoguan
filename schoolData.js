import layout from './schoolgeo/layout.json'
import context from './schoolgeo/context.json'
import {footprints,inside} from './footprints.js'
export const campus={...layout.ways,...context.ways}
export const outline=i=>campus[i].p
export const contains=(p,x,z)=>inside(x,z,p)
const drive=outline(1431409321),road=outline(1431389418)
// Fit a line through the surveyed gate centre, using the two short road segments on each side.
const ends=[...drive.slice(1,3),...road.slice(1,3)],xx=ends.reduce((a,[x])=>a+x*x,0),zz=ends.reduce((a,[x,z])=>a+z*z,0),xz=ends.reduce((a,[x,z])=>a+x*z,0)
export const gateAngle=.5*Math.atan2(-2*xz,zz-xx)
export const schoolStarts=[
 ['学校正门',-5.73,15.53,gateAngle,.113],
 ['未来湖',47.47,-75.86,.138,.047],
 ['志锐广场',118.18,-86.63,2.954,.113],
 ['实验楼',152.26,-98.64,2.342,.261],
 ['勤进楼',205.6,-103.74,1.57,.147],
 ['田径场',396,-176,.39,.025],
 ['林荫校道',91.6,-86.3,1.131,.048],
 ['电教楼',133.68,-139.3,1.137,.261],
 ['生活区',159.2,-287.81,1.02,.126],
 ['办公楼',20.6,-31.5,2.003,.273],
 ['实益楼',127.1,-55.13,2.58,.19],
 ['体育馆',208.77,-186.98,.21,.141]
]
export function schoolLabel(x,z){
 if(z>=-5&&Math.abs(x)<19)return '惠民北路 · 校门'
 if(z>=11)return '惠民北路'
 if(x>=312&&z< -125)return '田径场'
 if(x>=315&&z< -60)return '篮球场'
 if(x<100&&z< -259)return '食堂周边'
 if(x<246&&z< -259)return '宿舍区'
 if(x>255&&x<331&&z< -222)return '山坡校道'
 if(x>174&&x<256&&z< -187)return '体育馆'
 if(x>140&&x<175&&z< -191&&z> -245)return '校医院'
 if(x>82&&x<161&&z< -181)return z< -228?'排球场':'篮球场'
 if(x>203&&z< -60&&z> -149)return '勤进楼'
 if(x>145&&z> -52)return '综合楼'
 if(x>144&&z> -118)return '实验楼'
 if(x>136&&x<205&&z> -185)return '电教楼'
 if(x>98&&x<144&&z> -95&&z< -37)return '志锐广场'
 if(x>80&&z> -68)return x>133?'实益楼':x>104?'高二楼附楼':'全德楼'
 if(x<114&&z< -55&&z> -161)return '未来湖'
 if(x>37&&x<76&&z> -47)return '办公楼'
 if(x<34&&z> -41)return '校门广场'
 return '校园林荫道'
}
export const zone=outline(1037585299)
export const lake=outline(1287310645)
export const dwellings=[1471851267,1471851268,1471851269,1471851270]
export const dorms=[1471533656,1471533657,1471533658,1471533659,1471533660,1471533661,1471851257,1471851258]
export const primary=[1287310644,1287310647,1287310648,1287310649,1471531271,1471531272,1471531273,1287310651,962945622,1471533654,1471531290,1471531295,1287310653,...dwellings,...dorms]
export const buildings=footprints(campus,q=>q.x> -171&&q.x<604&&q.z> -435&&q.z<160)
export const noGo=[lake,...primary.map(outline)]
export function allowed(x,z){
 if(x< -42||x>512||z< -352||z>39)return false
 if(z< -10&&(z<-328||x<5||x>344)&&(x>510||!contains(zone,x,z)))return false
 if(z> -10&&x< -22||z>10&&x>406||z< -301&&x>377||x>320&&z< -277&&z> -318&&x<367&&z< -306)return false
 if(x<104.6&&x>-1&&z< -64&&z> -149&&inside(x,z,lake))return false
 return !buildings.has(x,z)
}
