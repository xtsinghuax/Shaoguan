"""Optional import. Run in project root, with OSM XML extracts supplied under temp/ or ../geo."""
import json,math,pathlib,xml.etree.ElementTree as E
P=pathlib.Path
def read(paths,base,name,origin,cx,cz,bounds):
 data=json.loads(P(base).read_text('utf-8'))['ways']
 collect={}
 for raw in paths:
  root=E.parse(raw)
  n={el.get('id'):(float(el.get('lon')),float(el.get('lat'))) for el in root.findall('node')}
  for el in root.findall('way'):
   k=el.get('id')
   if k in data or k in collect:continue
   t={i.get('k'):i.get('v') for i in el.findall('tag') if i.get('k') in ['building','building:levels','highway','amenity','leisure','name','landuse','shop','tourism','roof:shape','natural']}
   if 'building' not in t and 'highway' not in t and 'leisure' not in t:continue
   p=[]
   for nd in el.findall('nd'):
    a,b=n[nd.get('ref')];u=(a-origin[0])*101100;v=(origin[1]-b)*110770
    p.append([round(u*cx[0]+v*cx[1],2),round(u*cz[0]+v*cz[1],2)])
   if not any(bounds[0]<x<bounds[2] and bounds[1]<z<bounds[3] for x,z in p):continue
   collect[k]={'t':t,'p':p}
 print(name,len(collect),sum('building' in r['t'] for r in collect.values()))
 for i,r in collect.items():
  if r['t'].get('name') and (r['t'].get('building') or r['t'].get('leisure')):print(i,r['t']['name'],r['p'][0])
 P(name).write_text(json.dumps({'about':'© OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright','ways':collect},ensure_ascii=False,separators=(',',':')),'utf-8')
c=math.cos(math.radians(12.4));s=math.sin(math.radians(12.4))
read(['../schoolgeo/map.xml','temp/front.xml'],'schoolgeo/layout.json','schoolgeo/context.json',[113.584536,24.8134656],[-s,-c],[c,-s],[-181,-452,645,226])
geo=json.loads(P('geo/layout.json').read_text('utf8'))
read(['../geo/map.xml','temp/west.xml'],'geo/layout.json','geo/context.json',geo['origin'],geo['xAxisES'],geo['zAxisES'],[-600,390,335,815])
