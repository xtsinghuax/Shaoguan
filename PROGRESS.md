# 韶关漫步 V2 进度

工作目录 work/v2 独立 Git 分支 reconstruction-v2，无远程推送。原始压缩包、输出与上一版 work/previous 保留。开发使用上层现有 node_modules。用户要求外景优先、不部署。

- 起点已存档。门口依据校界与进校路相交关系转约 20.4°，教学区已有坡度、双段台阶、湖、球场以及分栋建模初稿，传送与穿门测试通过。地形还要依据全景复核。
- 已核对仓库主页 SHA 与 ../../outputs/韶关漫步.html 相同。已观察 720 云校门、林荫道、实验楼、高三楼、未来湖、运动场、鸟瞰等视角，核对结果与来源见 REFERENCES.md。照片和全景仅观察，禁止进入发布包。
- 第一阶段完成，spatial.js 和 qujiang.js 按实地路网建立两岸、引道、曲江桥及上下分层碰撞。node tools/girder.mjs 可从 Sculta 截面重新生成曲梁。node build.mjs 后 node checks/bridge.cjs 测两侧人行道四趟各约 413 米及两条桥下横穿，均通过。下一步补齐城市、站后铁路，重做校园外观和分区地图，验证和打包。
- 当前原始可运行备份在 ../../outputs/韶关漫步.html。V2 的中间产物仅放 temp/、dist/、offline/。

- 第二阶段已加入两岸建筑与站后铁路。footprints.js 由 OSM 闭合多边形建立碰撞和地图索引，quarter.js 提供可复用程序窗、卷闸和沿街开间。urban.js 对临江地标另建裙楼和塔楼，rail.js 含三处站台、跨线天桥和列车外形。horizon.js 采用本地高程数据提取的分层山线。上述版本过桥测试再次通过，含 Git 缓存目录约 10 MB。下一步做北中外观和地形。

- 第三阶段完成北中外景。校门朝向由校门内外四个街道测点拟合，terrain.js 统一四组楼梯、平台、边坡与脚下高度，architecture.js 重塑实验楼、勤进楼、综合楼及电教楼，residences.js 加入宿舍、食堂、湖后住宅。campusGrounds.js 含志锐广场、校道、坡面与树池。移除教学楼室内入口，保留旧版原件。
- node build.mjs 后运行 node checks/route.cjs 验证六段校园路线双向行走与十二个落点，node checks/look.cjs school 和 node checks/look.cjs 检查 24 个视角。实验楼前台阶的绿篱阻挡问题已修复。下一步完善地图、加载与分级剔除，并更换旧版导出入口。

- 第四阶段已切换到 atlas.js 三页地图、G 键鸟瞰及 27 个地点。Web 版分包懒加载校园，离线版内嵌。区域静态合批、实例化窗框、紧凑法线和顶点色、远枝剔除与受限频率水面反射已实装。站台屋面、广场展板、站南路店面、绿化和惠民北路断头已补。移除 V2 中废弃的教室和旧版测试入口。
- node checks/navigation.cjs 对地图半米网格寻路后，按实际移动碰撞逐步走通全部 27 点。node checks/ui.cjs 和 node checks/ui.cjs mobile 观察到首次载入不请求校园模块，地图跳转、鸟瞰均可用。下一步完善回归测试、分区模型导出、对比图和交付说明。

- 第五阶段完成分区与工程导出。node model.mjs --raw 生成 10 个原始 GLB，经 glTF 校验均无错误及警告，Meshopt 压缩后重新解码，合计 3,171,368 个三角形，数量与原始模型一致。可用 node model.mjs academy --raw 只改教学区模型。已在 Blender 5.3.1 运行 blender.exe --background --factory-startup --python-exit-code 1 --python tools/blender.py 并重开检查，两个工程均无外部贴图缺失。模型生成物不进入 Git。
- 下一步验证实际画布点击、两种设备控制和走路，产出对比图和性能数据。

- 第六阶段根据用户补充的桌面 1/cam 8 张照片与 8 段视频重做北中。tools/references.ps1 在本地抽取稀疏画面，原片、人物和衍生贴图不进入发布包。campusLevels.js 统一实益楼、书院、宿舍、馆侧和敬廉楼周边分层高度，shuyuan.js、dining.js、exerciseZone.js、avenue.js 负责各自外观。architecture.js 改为六层办公楼及开放楼梯。书院四合院位置与体育馆旁宿舍对应关系系根据图形和行进方向拟合。
- node checks/route.cjs 20 段双向测试 40/40，node checks/navigation.cjs 33 个点均可达。实益楼连廊中柱和馆侧台阶边缘碰撞已修正。下一步补边界、坡道与花木，实测地图点击和性能，再增量导出受影响的北中分区。

- 第七阶段按八项现场反馈重做实益楼同向双跑楼梯、电教楼双曲阶及平层台球室外立面、勤进楼后草坪、旧图书馆边锻炼场、智睿广场缓坡、低球场、敬廉楼东移和湖边校道树列。地面、模型、地图与行走共用 campusLevels.js，原始测绘底图保持不变。
- node checks/levels.cjs 主路实测约 1.47°，双侧弧梯 12 条采样路线通过。node checks/route.cjs 校园双向通行 58/58，36 个地图落点均可达。下一步按新补充的综合楼俯拍和球场照片校核东校门轴线与花坛横穿通道，再刷新模型包和验收数据。

- 第八阶段参考新增 16 张照片、卫星图和 OSM 路网，eastCampus.js 增设东门、牌楼、临街双阶、分段长阶、停车棚和转折侧阶，sport.js 分开绿色三片场地、蓝场和小跑道，mediaFront.js 新设花径与双段直阶。实益楼天井、智睿广场花池已更新。新增东门、圆形树池、球场花径三个传送点，累计 39 点。
- node build.mjs 后 node checks/route.cjs 80/80，node checks/feet.cjs 路线及 6948 个可行走网格点无超过 19.5 厘米的偏差。node checks/travel.cjs 桌面、移动模拟各通过 39 点及 9 处障碍纠偏。node checks/photoposes.cjs 输出 6 个模型参照视角。下一步完成植被、沿街视线与模型更新、交付测试。

- 第九阶段对准电教楼穹顶，拉平高三楼红砖平台，分出敬廉楼缓坡和高三楼大坡。校医室墙与转角、蓝场折角台阶和高一楼相接的连廊已做第一轮调整。大田径场整体下调，八排看台顶与小场同高，大场低约 2.70 米，属推算。
- node checks/datum.cjs 检查 3570 个红砖平台点、4224 个大场点、128 个看台顶点及三条通道。47 点实测导航，51 条路线正反通过，Chrome 桌面及触控模拟对站点和离线版均已跑通。Blender 新增 8 个校对相机，11 份 GLB 均通过校验。下一步依据新增反馈撤掉高一连廊的错误楼梯，开放高二楼两侧外梯及增加跳跃。
