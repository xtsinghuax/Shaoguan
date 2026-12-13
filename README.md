# 韶关漫步 · 韶关东站与广东北江中学

## 游览

双击交付的「韶关漫步.html」，用开启 WebGL 2 和硬件加速的 Chrome 或 Edge 打开。程序已包含渲染库、模型生成代码、天空和路面贴图，无需联网或安装。只有主动点击资料链接才需要访问网页。建议使用装有中文字体的电脑。

- WASD 或方向键移动，按住 Shift 跑步。鼠标按住拖动环视，滚轮调整跟随距离。Q、E 也可以转向。
- B 在东站和北中之间切换。V 切换视角，F 全屏，H 隐藏界面，I 帮助。
- M 打开地图。选好区域，直接点击地图，或用 1 至 6 选择图上编号地点。触屏可用左下摇杆与界面按钮。
- R 回到当前区域起点。脱困时可以直接按 R，或在地图上点「回到起点」。在校内选择「勤进楼长廊」或「教室」将自动进入第一人称。面向黑板时，走廊在左手边。
- 地图上的自由点击会检查碰撞和与本区起点的连通性。程序采用约半米的网格筛选落点，再按人物半径校验。点中建筑、桌椅或水面可能把人送到邻近空地。窄通道内可改用第一人称或使用预设点。

## 版本边界

这是两个独立的局部场景。韶关东站覆盖站前室外街区与浈江近岸，广东北江中学采用武江区惠民北路 66 号本部。两地间的市区道路没有建模，请按 B 切换。站房内部、曲江桥桥面和对岸街区不开放。校园可进入勤进楼的示意一层走廊与三间教室，其他楼栋为外观。课桌、分科板书、店铺、宣传文字、车牌和公交线路仅用于表现生活场景。车辆静止。路人不参与人物碰撞。

### 平面、立面和未知量

| 内容 | 建模依据 | 可校正范围 |
| --- | --- | --- |
| 东站平面 | [站房轮廓](https://www.openstreetmap.org/way/300656010)、[步行广场](https://www.openstreetmap.org/way/1475305426)、[公交场](https://www.openstreetmap.org/way/677219916)、[南广场](https://www.openstreetmap.org/way/1429441096) | 站房主轮廓宽约 135 米、门廊凸出部分沿街宽约 20.6 米。简化了背立面和两翼转折。 |
| 东站外观 | [刘小顺拍摄的站房正面](https://www.sohu.com/a/570550166_393023)、[南方+ 2022 年报道](https://pc.nfapp.southcn.com/90/6377326.html)、[韶关新闻网 2024 年资料](https://static.nfnews.com/content/202410/01/c10135862.html?enterColumnId=4285) | 五组玻璃幕墙、横向遮阳条、站名支架、深色立柱与石球按照片分别建模。中央大框宽 51.2 米，最高字顶距局部地面 19.72 米，为场景参数，未获得实测校核。 |
| 周边街区 | [东站周边航拍](https://k.sina.cn/article_6416473840_17e739ef0001002oee.html)、[刘冰的早期站区全景](https://commons.wikimedia.org/wiki/File:Zhenjiang,_Shaoguan,_Guangdong,_China_-_panoramio.jpg)、[韶关市政府广场改造信息](https://www.sg.gov.cn/xw/xwzx/bdxw/content/post_2899300.html) | 使用改造前照片，未重现 2026 年施工状态。河岸、道路、桥、商铺和远景做了简化，贴图、绿化、灯杆和山形并非逐一对应。 |
| 北中本部 | [市教育局公开校区示意图](https://jy.sg.gov.cn/zsks/zkdt/content/post_2702383.html)、[校区地图](https://www.openstreetmap.org/way/1037585299)、[校门照片](https://k.sina.com.cn/article_1322772673_4ed7e8c1001006qfj.html)、[校园环境](https://sg.wenming.cn/jrdd/201712/t20171204_4907457.html) | 参考未来湖、教学区、球场的相对方位与大小。校门、楼高、走廊尺度、植被和运动场配色参考图像，地势按平地处理。 |
| 校内陈设 | [南方+ 课室与走廊实拍](https://pc.nfnews.com/90/3462864.html)、[校训资料](https://www.sg.gov.cn/zw/zdlyxxgk/bfbmczyjsgk/gdbjzx/swgk/jbqk/dwgk/content/post_1770383.html) | 参考蓝色地面、窗帘、白色墙体、独立桌椅、风扇和吸顶式空调。三间教室均采用 9.6 × 7.6 米、净高 3.75 米的估算净尺寸。楼层安排、房间位置、门窗间距和陈设是游览用的示意布局。 |

无激光点云、控制点或竣工图。模型没有经独立测量确认的误差范围，不用于工程量算或现实导航。两地实景资料来自不同年份，照片只作观察比对，未随项目分发。

## 模型与坐标

GLB 文件为静态场景，坐标单位为米，Y 轴向上。网页中的实时玻璃倒影、人物控制和碰撞逻辑在 GLB 中不运行。部分 GLB 查看器可能需要开启场景灯光和双面材质才能得到合适的显示效果。

- 东站导出站房及其门前台阶。原点取门廊边缘附近，参考经度 113.5990847、纬度 24.7972591。+Z 朝广场，方位角约 298.56°。站名、屋檐、入口、两翼可按组合查看。
- 北中导出校区、校门、教学区、三间教室、未来湖与体育区，裁去部分背景和远景。原点取校门附近，参考经度 113.5845360、纬度 24.8134656。+Z 朝校外，方位角约 77.6°。教室在「勤进楼走廊与教室」组，靠近局部 X 240、Z −104。

## 修改与复现

源码放在 work 子目录。在此目录执行 npm ci 后，使用 node build.mjs 重建独立网页，结果写入同级的 outputs 文件夹。需要 Node.js 和 npm。模型导出和测试还需本机 Chrome。按以下顺序即可复现。

```text
npm ci
node build.mjs
node model.mjs
node model.mjs --campus
node verify.cjs
node testMaps.cjs
```

站房尺寸和标识位于 station.js、lettering.js，街区位于 streets.js、city.js、park.js。校门、校园、教室和体育区分别位于 gate.js、school.js、lessons.js 与 classroom.js、sport.js。校区和站区分开取局部坐标。点位和碰撞调整请查看 schoolData.js、map.js、districts.js 与 play.js。代码内的数值小数位用于保持几何连续。

## 数据与许可

- geo/layout.json 与 schoolgeo/layout.json 为 OpenStreetMap 坐标变换与裁切结果，© OpenStreetMap contributors，按 [Open Database License 1.0](https://opendatacommons.org/licenses/odbl/1-0/) 提供。详见 [OpenStreetMap 版权与署名](https://www.openstreetmap.org/copyright)。
- three.js 采用 MIT 授权，许可证附于 THREE-LICENSE.txt 和网页。模型以代码生成。
- 天空和基础材质来自 Poly Haven 的 CC0 素材 [Kloofendal 48d Partly Cloudy Pure Sky](https://polyhaven.com/a/kloofendal_48d_partly_cloudy_puresky)、[Asphalt Floor](https://polyhaven.com/a/asphalt_floor) 和 [Concrete Wall 004](https://polyhaven.com/a/concrete_wall_004)。天空用于渲染气氛。
