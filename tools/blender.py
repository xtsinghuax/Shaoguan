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
        ("gardens", "绿化与附属设施"),
    ], [
        ("北中全景", (358,311,214), (223,3,-154), 25),
        ("正门", (-8.8,2.1,23.5), (0,4,0), 30),
        ("未来湖", (48,6,-75), (56,7,-133), 25),
        ("教学区", (91,69,-144), (187,8,-84), 25),
        ("田径场", (293,66,-247), (402,8,-195), 28),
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
