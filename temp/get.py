import urllib.request,pathlib
for name,bounds in [('front','113.5840,24.8122,113.5865,24.8190'),('west','113.5902,24.8020,113.5980,24.8047')]:
 f=pathlib.Path('temp/'+name+'.xml')
 if not f.exists():
  try:
   res=urllib.request.urlopen(urllib.request.Request('https://api.openstreetmap.org/api/0.6/map?bbox='+bounds,headers={'User-Agent':'ShaoguanWalk/2.0 (local 3D reconstruction)'}),timeout=15)
   f.write_bytes(res.read());print(name,f.stat().st_size)
  except Exception as e: print(name,e)
