"""Rebuild the small angular skyline profiles from a local N24E113.hgt.gz tile.
Only needed to change the terrain extent. Mapzen Terrain Tiles / elevation sources, see REFERENCES.md.
"""
import gzip, numpy as np, pathlib, json, sys, math
path=pathlib.Path(sys.argv[1] if len(sys.argv)>1 else '../dem.gz')
heights=np.frombuffer(gzip.open(path,'rb').read(),dtype='>i2').reshape((3601,3601))
def sample(lon,lat):
    x=np.rint((lon-113)*3600).astype(int)
    y=np.rint((25-lat)*3600).astype(int)
    return heights[y,x].astype(float)
def outline(lon,lat,ex,ey,ref,name):
    lines=[]
    for lower,upper,step in [(470,1200,24),(1200,2950,37),(2950,6400,53)]:
        d=np.arange(lower,upper,step)[:,None]
        a=np.arange(512)[None,:]*2*np.pi/512
        x=np.sin(a)*d
        z=np.cos(a)*d
        h=sample(lon+(ex*x-ey*z)/101100,lat-(ey*x+ex*z)/110770)
        profile=np.max(((h-ref)/d),axis=0)
        outline=profile*.4+(np.roll(profile,1)+np.roll(profile,-1))*.21+(np.roll(profile,2)+np.roll(profile,-2))*.09
        lines.append(np.rint(outline*2000).astype(int).tolist())
        print(name,lower,np.round(np.percentile(outline*1000,[1,25,50,95,99]),1))
    return lines
r=math.radians(12.4)
data={'town':outline(113.5990847,24.7972591,-.478013954,.87835224,65,'town'),
      'school':outline(113.584536,24.8134656,-math.sin(r),-math.cos(r),68,'school')}
pathlib.Path('geo/ridges.json').write_text(json.dumps(data,separators=(',',':')),encoding='utf8')
