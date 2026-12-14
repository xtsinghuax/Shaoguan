"""Build editable metre-scale scenes from the high-precision local GLBs. Run in Blender."""
import bpy
import hashlib
import json
import sys
from pathlib import Path
from mathutils import Vector

root = Path(__file__).resolve().parents[1]
dest = root / "blender"
dest.mkdir(exist_ok=True)
raw = root / "temp" / "raw"
manifest = json.loads((root / "models" / "manifest.json").read_text("utf8"))
params = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
groups = {
    "town": ("韶关东站与曲江桥", [
        ("station", "韶关东站"), ("square", "站前广场与周边设施"),
        ("qujiang", "曲江桥、浈江及两岸"), ("town", "两岸街区与地标"),
        ("railway", "铁路与站台"),
    ], [
        ("东站与两岸", (245,295,492), (-37,0,170), 30),
        ("站前广场", (-4,3.4,75), (1,7,0), 30),
        ("站台与天桥", (120,62,-161), (-8,2,-91), 29),
        ("曲江桥侧", (103,55,345), (-95,0,307), 25),
        ("解放路方向", (-131,8,494), (-132,3,584), 33),
    ], [113.5990847,24.7972591], 298.56),
    "school": ("广东北江中学", [
        ("grounds", "地形、校道与主要景观"), ("academy", "校门与教学区"),
        ("living", "生活区及周边街坊"), ("sports", "体育场和场馆"),
        ("gardens", "绿化与附属设施"), ("eastgate", "东校门、广场、校道与车棚"),
    ], [
        ("北中全景", (358,311,214), (223,3,-154), 25),
        ("正门", (-8.8,2.1,23.5), (0,4,0), 30),
        ("未来湖", (48,6,-75), (56,7,-133), 25),
        ("教学区", (91,69,-144), (187,8,-84), 25),
        ("田径场", (293,66,-247), (402,8,-195), 28),
        ("实益楼叠梯", (132.88,4.25,-55.4), (132.84,9.3,-32.9), 23),
        ("电教楼花坛与弧梯", (120.56,4.8,-130.67), (158.93,10,-150.34), 26),
        ("台球室外", (140.56,4.1,-140.86), (156,5.3,-148.9), 21),
        ("勤进楼后草坪", (284,11.8,-103), (245,10.6,-103), 27),
        ("旧图书馆旁体锻区", (247,14.8,-166.5), (240,12.6,-188.7), 22),
        ("敬廉楼与篮球场", (116,15.5,-219), (73,10,-261), 31),
        ("未来湖畔林荫道", (75,3.25,-73.6), (109,3.8,-94.1), 25),
        ("综合楼望东门", (234.8,36.84,-44.8), (289.5,1.58,-16.26), 23),
        ("东校门", (311.05,10.54,-57.47), (310.36,7.6,-26.28), 28),
        ("树池与小跑道", (238.36,35.35,-69.87), (343,7,-79), 28),
        ("花坛至篮球场", (128.01,3.34,-137.178), (130.9,4.36,-163.03), 19),
        ("实益楼露天天井", (132.83,10.7,-13.94), (132.83,7.43,-32.51), 19),
        ("电教楼天文台", (133.7,41.8,-143.1), (160.2,22.1,-151), 23.07),
        ("实验楼边的红砖平台", (201.46,10.66,-68.36), (204.8,8.1,-111.4), 21.16),
        ("大、小田径场高差", (314.46,22.64,-124.03), (373.67,9.16,-160.88), 27.84),
        ("从小场看台顶望大场", (358.68,12.36,-140.31), (382.48,8.55,-186.51), 23.59),
        ("敬廉楼方向的林荫校道", (101.4,4.12,-170.8), (96.026,4.87,-198.41), 18.36),
        ("十字路口至高三楼", (123.04,2.216,-102.682), (146.16,3.799,-114.57), 18.72),
        ("高一楼与高二附楼连廊", (118.82,14.91,-23.73), (101.51,11.34,-34.09), 16.68),
        ("校医室路口", (127.89,5.849,-242.32), (115.96,6.32,-259.94), 18.36),
        ("北江书院", (305.66,13.04,-231), (302.31,22.4,-289), 33),
    ], [113.584536,24.8134656], 77.6)
}

def loc(v):
    return Vector((v[0], -v[2], v[1]))

def face(obj, target):
    obj.rotation_euler = (loc(target) - obj.location).to_track_quat("-Z", "Y").to_euler()

def collection(scene, name):
    obj = bpy.data.collections.new(name)
    scene.collection.children.link(obj)
    return obj

def deduplicate():
    seen = {}
    for img in list(bpy.data.images):
        if img.source != "FILE" or not img.size[0]:
            continue
        if not img.packed_file:
            img.pack()
        key = (hashlib.sha256(img.packed_file.data).digest(), img.colorspace_settings.name, img.alpha_mode)
        if key in seen:
            img.user_remap(seen[key])
            bpy.data.images.remove(img)
        else:
            seen[key] = img
    return len(seen)

def build(key):
    title, parts, views, origin, bearing = groups[key]
    out = dest / (title + ".blend")
    record = dest / (key + ".json")
    version = hashlib.sha256(Path(__file__).read_bytes()+''.join(manifest[n]["sha256"] for n,_ in parts).encode()).hexdigest()
    if out.exists() and record.exists() and "--force" not in params:
        prev = json.loads(record.read_text('utf8'))
        if prev.get("version") == version and prev["bytes"] == out.stat().st_size:
            print("UNCHANGED", key, flush=True)
            return
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.context.preferences.filepaths.save_version = 0
    scene = bpy.context.scene
    scene.name = title
    scene.unit_settings.system = 'METRIC'
    scene.unit_settings.length_unit = 'METERS'
    scene["原点 WGS84 经度、纬度"] = origin
    scene["南向轴 (-Y) 方位角，度"] = bearing
    scene["说明"] = "外景比例模型，局部估算。© OpenStreetMap contributors · ODbL / Poly Haven · CC0。来源见 REFERENCES.md。"
    scene.render.resolution_x, scene.render.resolution_y = 1920, 1080
    scene.render.resolution_percentage = 100
    scene.render.engine = 'BLENDER_EEVEE'
    scene.world = bpy.data.worlds.new("日光")
    scene.world.color = (.55,.69,.84)
    for i, (part,title_part) in enumerate(parts,1):
        src = raw / (part + ".glb")
        if not src.exists():
            raise FileNotFoundError("Run node model.mjs --raw to create " + str(src))
        bucket = collection(scene, "%02d  %s" % (i, title_part))
        old = {o.as_pointer() for o in bpy.data.objects}
        print("IMPORT", part, flush=True)
        bpy.context.view_layer.active_layer_collection = bpy.context.view_layer.layer_collection
        bpy.ops.import_scene.gltf(filepath=str(src), merge_vertices=False)
        fresh = [o for o in bpy.data.objects if o.as_pointer() not in old]
        assert any(o.type=="MESH" for o in fresh), part
        for obj in fresh:
            for col in list(obj.users_collection):
                col.objects.unlink(obj)
            bucket.objects.link(obj)
            if obj.type == "EMPTY":
                obj.empty_display_size = .3
        bucket["分区"] = part
        bucket["本地源"] = "node model.mjs " + part + " --raw"
    bpy.ops.object.select_all(action='DESELECT')
    bpy.context.view_layer.objects.active = None
    bpy.ops.file.pack_all()
    unique = deduplicate()
    cameras = collection(scene,"00  参考视角与日光")
    sun = bpy.data.lights.new("午后", 'SUN')
    sun.energy, sun.angle, sun.color = 3.15, .085, (1.,.925,.82)
    sunlight = bpy.data.objects.new("午后", sun)
    cameras.objects.link(sunlight)
    sunlight.location = loc((-190,375,206))
    face(sunlight,(0,0,0))
    for i,(name,eye,target,lens) in enumerate(views):
        camera = bpy.data.cameras.new(name)
        camera.clip_start, camera.clip_end, camera.lens = .11, 4000., lens
        obj = bpy.data.objects.new(name, camera)
        cameras.objects.link(obj)
        obj.location = loc(eye)
        face(obj,target)
        if not i:
            scene.camera = obj
    for scr in bpy.data.screens:
        for area in scr.areas:
            if area.type != 'VIEW_3D':
                continue
            sp = area.spaces.active
            sp.clip_end = 5000.
            sp.clip_start = .1
            sp.overlay.show_overlays = False
            sp.shading.type = 'SOLID'
            sp.shading.color_type = 'VERTEX'
            sp.shading.show_cavity = True
            sp.shading.cavity_type = 'WORLD'
            region = sp.region_3d
            region.view_location = loc(views[0][2])
            region.view_distance = (loc(views[0][1]) - loc(views[0][2])).length
            region.view_rotation = scene.camera.rotation_euler.to_quaternion()
            region.view_perspective = 'CAMERA'
    expected = sum(manifest[n]['triangles'] for n,_ in parts)
    bpy.ops.wm.save_as_mainfile(filepath=str(out), compress=True)
    bpy.ops.wm.open_mainfile(filepath=str(out))
    objects = list(bpy.context.scene.objects)
    meshes = [o.data for o in objects if o.type=='MESH']
    triangles = sum(len(m.loop_triangles) for m in meshes)
    missing = [img.name for img in bpy.data.images if img.source == 'FILE' and img.users and not img.packed_file]
    assert not missing, missing
    assert len(meshes)>0 and abs(triangles-expected) <= expected*.001, (triangles,expected)
    assert all(any(c.get("分区")==n for c in bpy.data.collections) for n,_ in parts)
    data = dict(file=out.name, version=version, bytes=out.stat().st_size, triangles=triangles,
                meshes=len(meshes), packedImages=unique, missing=missing, views=[v[0] for v in views],
                parts=[p[0] for p in parts], originWGS84=origin, negativeYBearing=bearing,
                reopened=True, blender=bpy.app.version_string)
    record.write_text(json.dumps(data,ensure_ascii=False,indent=2),"utf8")
    print("OK", key, data, flush=True)
    assert out.stat().st_size < 100*1024*1024

requested = [k for k in params if not k.startswith("--")] or list(groups)
for k in requested:
    build(k)
