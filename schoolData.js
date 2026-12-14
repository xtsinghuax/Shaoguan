import {academyHill as A,canteen as D,courts as C,exercise as E,diningShift,library as L,mediaFrame as M,eastGate as G,roundV,seniorRoad as H,lowStand as N,southRoad as J} from './campusLevels.js'
import {study} from './studyDeck.js'
import layout from './schoolgeo/layout.json'
import context from './schoolgeo/context.json'
import {footprints,inside} from './footprints.js'
export const campus={...layout.ways,...context.ways}
const dining=campus[1287310653]
campus[1287310653]={...dining,p:dining.p.map(([x,z])=>[x+diningShift[0],z+diningShift[1]])}
export const outline=i=>campus[i].p
export const contains=(p,x,z)=>inside(x,z,p)
const drive=outline(1431409321),road=outline(1431389418)
// Fit a line through the surveyed gate centre, using the two short road segments on each side.
const ends=[...drive.slice(1,3),...road.slice(1,3)],xx=ends.reduce((a,[x])=>a+x*x,0),zz=ends.reduce((a,[x,z])=>a+z*z,0),xz=ends.reduce((a,[x,z])=>a+x*z,0)
export const gateAngle=.5*Math.atan2(-2*xz,zz-xx)
export const schoolStarts=[
 ['学校正门',-5.73,15.53,gateAngle,.113],
 ['未来湖',47.47,-75.86,.138,.047],
 ['智睿广场',118.18,-86.63,2.954,.113],
 ['实验楼',152.26,-98.64,2.342,.261],
 ['勤进楼',205.6,-103.74,1.57,.147],
 ['田径场',396,-176,.39,.025],
 ['林荫校道',91.6,-86.3,1.131,.048],
 ['电教楼',...M.at(0,39.15),-M.a,.153],
 ['生活区',159.2,-287.81,1.02,.126],
 ['办公楼',20.6,-31.5,1.507,.306],
 ['实益楼',132.96,-52.41,3.142,.246],
 ['体育馆',208.77,-186.98,.21,.141],
 ['书院长阶',...A.at(-1.58,53.6),-.036,.221],
 ['北江书院',...A.at(1.96,13.41),-.2,.168],
 ['敬廉楼',...D.at(14.82,35.3),-.712,.133],
 ['篮排球场',...C.at(36.25,68.21),-1.042,.104],
 ['体育馆侧门',...E.at(-35.6,-10.1),-2.349,.083],
 ['体锻区',...L.at(-10.36,30.07),-.233,.033],
 ['楼后草坪',248.54,-103.25,1.571,.063],
 ['台球室外',...M.at(0,15.16),-M.a,.156],
 ['校医室台阶',...C.at(43.73,68.7),1.165,.194],
 ['东校门',...G.at(0,-41.91),Math.PI-G.a,-.092],
 ['圆形树池',...G.at(-5.58,roundV-7.93),2.525,.038],
 ['球场花径',...M.at(-2.53,33.51),.136,.045],
 ['综合楼俯瞰',289.5,-16.26,2.062,.054,[234.8,36.84,-44.8,47]],
 ['小跑道俯瞰',347,-81.06,1.391,.041,[240.96,35.25,-61.78,37]],
 ['十字路大坡',...H.at(6.57,-.406),1.096,.073],
 ['高三楼平台',201.92,-67.77,.129,.027],
 ['高一楼连廊',105.68,-35.19,3.02,.349],
 ['敬廉楼校道',...J.at(-.281,-4.96),-.211,.045],
 ['校医室路口',...C.at(45.64,40.33),-.545,.053],
 ['看台台阶',...N.at(0,9.91),.43,-.119],
 ['高二楼广场侧梯',126.986,study.centres[0],Math.PI/2,.174],
 ['高二楼临街侧梯',126.986,study.centres[1],Math.PI/2,.174]
]
export function schoolLabel(x,z){
 if(z>=-5&&Math.abs(x)<19)return '惠民北路 · 校门'
 if(x>267&&x<352&&z>=-69&&z<10)return z< -32?'东校门 · 花阶':'东校门广场'
 if(x>297&&x<323&&z< -69&&z> -89)return '东校门 · 圆形树池'
 if(x>221&&x<275&&z> -16&&z<7)return '综合楼旁 · 车棚'
 if(x>304&&x<318&&z< -89&&z> -156)return '东校道'
 if(M.u(x,z)<-12&&M.u(x,z)>-43&&Math.abs(M.v(x,z)-24.17)<6)return '电教楼 · 球场花径'
 if(z>=11)return '惠民北路'
 if(x>276&&x<332&&z<-228)return z< -273?'北江书院':'北江书院 · 长阶'
 if(x>243&&x<289&&z< -65&&z> -144)return '勤进楼 · 楼后草坪'
 if(Math.abs(M.u(x,z))<21&&M.v(x,z)>2&&M.v(x,z)<43)return M.v(x,z)<16?'电教楼 · 台球室外':'电教楼 · 花坛'
 if(L.u(x,z)>-33&&L.u(x,z)<.8&&L.v(x,z)>-9.8&&L.v(x,z)<34)return '旧图书馆旁 · 体锻区'
 if(C.u(x,z)>41.42&&C.u(x,z)<83&&C.v(x,z)>59&&C.v(x,z)<97)return '篮球场 · 校医室台阶'
 if(x>310&&x<415&&Math.abs(N.u(x,z))<49&&Math.abs(N.v(x,z))<11.81)return '大田径场 · 看台'
 if(x>97&&x<116&&z>-32&&z<-13)return '高一楼 · 高二附楼连廊'
 if(x>=199&&x<231&&z> -143&&z< -64)return '勤进楼 · 红砖平台'
 if(H.u(x,z)>0&&H.u(x,z)<106&&Math.abs(H.v(x,z))<5.3)return '十字路口 · 通往高三楼'
 if(C.u(x,z)>40&&C.u(x,z)<53&&C.v(x,z)>17&&C.v(x,z)<54)return '校医室路口 · 通往敬廉楼'
 if(Math.abs(J.u(x,z))<5.53&&J.v(x,z)<4.33&&J.v(x,z)>-84.2)return '校道 · 通往敬廉楼'
 if(x>=312&&z< -125)return '田径场'
 if(x>=315&&z< -60)return '篮球场'
 if(x<110&&z< -246)return '敬廉楼周边'
 if(x<246&&z< -259)return '宿舍区'
 if(x>255&&x<331&&z< -222)return '山坡校道'
 if(x>174&&x<256&&z< -187)return '体育馆'
 if(x>140&&x<175&&z< -191&&z> -245)return '校医室'
 if(x>82&&x<161&&z< -181)return z< -228?'排球场':'篮球场'
 if(x>203&&z< -60&&z> -149)return '勤进楼'
 if(x>145&&z> -52)return '综合楼'
 if(x>144&&z> -118)return '实验楼'
 if(x>136&&x<205&&z> -185)return '电教楼'
 if(x>98&&x<144&&z> -95&&z< -37)return '智睿广场'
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
export const buildings=footprints(campus,q=>q.id!==1471531295&&q.x> -171&&q.x<604&&q.z> -435&&q.z<160)
export const noGo=[lake,...primary.map(outline)]
export function allowed(x,z){
 if(x< -42||x>512||z< -352||z>39)return false
 if(z< -10&&(z<-328||x<5||x>344)&&(x>510||!contains(zone,x,z)))return false
 if(z> -10&&x< -22||z>10&&x>406||z< -301&&x>377||x>320&&z< -277&&z> -318&&x<367&&z< -306)return false
 if(x<104.6&&x>-1&&z< -64&&z> -149&&inside(x,z,lake))return false
 return !buildings.has(x,z)
}
