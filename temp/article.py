import re,requests
from pathlib import Path
for k,u in [('s','https://www.sohu.com/a/529705023_692809'),('q','https://www.china-qiao.com/ql20/sgql/sgql002.htm')]:
 try:
  f=Path('temp/bridge'+k+'.htm')
  if not f.exists():
   res=requests.get(u,timeout=10);print(k,res.status_code,len(res.content))
   if not res.ok:continue
   f.write_bytes(res.content)
  a=f.read_bytes().decode('utf8' if k=='s' else 'gb18030',errors='ignore')
  if k=='s':
   x=a.index('曲江桥', a.index('<article'));print(a[x-640:x+960])
  else: print(re.findall(r'<img[^>]*?src=[^ >]+',a,re.I)[:8]);print(re.sub(r'\s+',' ',re.sub(r'<[^>]*>','',a))[-1250:])
 except Exception as e:print(str(e))
