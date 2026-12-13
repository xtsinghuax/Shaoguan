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
