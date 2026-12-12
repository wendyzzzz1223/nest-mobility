from pathlib import Path
import re,json,concurrent.futures,subprocess,hashlib
root=Path(__file__).parent
(root/'src/screens').mkdir(parents=True,exist_ok=True)
assets={};classes=set()
for p in (root/'design').glob('*.txt'):
 s=p.read_text(); start=s.find('const assetPathPrefix'); end=s.find('SUPER CRITICAL:')
 if start<0:continue
 s=s[start:end if end>=0 else len(s)]
 # Keep through final exported function only.
 s=s[:s.rfind('}')+1]
 pre=re.search(r'const assetPathPrefix = "([^"]+)";',s).group(1)
 for var,file in re.findall(r'const (\w+) = `\$\{assetPathPrefix\}/([^`]+)`;',s):
  url=pre+'/'+file;name=hashlib.sha1(url.encode()).hexdigest()[:10]+'_'+file
  assets[url]=name;s=s.replace('`${assetPathPrefix}/'+file+'`',json.dumps('./assets/'+name))
 s=re.sub(r'const assetPathPrefix[^\n]+\n','',s)
 for cl in re.findall(r'className="([^"]*)"',s):classes.update(cl.split())
 for cl in re.findall(r'\|\| "([^"]*)"',s):classes.update(cl.split())
 (root/'src/screens'/f'{p.stem}.tsx').write_text('import React from "react";\n'+s)
(root/'asset-manifest.json').write_text(json.dumps(assets,indent=2))
def download(pair):
 url,name=pair;p=root/'dist/assets'/name
 if p.exists() and p.stat().st_size:return name
 r=subprocess.run(['curl','-f','-sS','-L','--retry','2','--max-time','60','-o',str(p),url],capture_output=True)
 if r.returncode:raise RuntimeError(name+': '+r.stderr.decode()[:100])
 return name
with concurrent.futures.ThreadPoolExecutor(max_workers=10) as pool:
 errors=[]
 for future in concurrent.futures.as_completed([pool.submit(download,x) for x in assets.items()]):
  try:future.result()
  except Exception as e:errors.append(str(e))
(root/'asset-errors.json').write_text(json.dumps(errors))
(root/'classes.json').write_text(json.dumps(sorted(classes)))
print('Downloaded',len(assets),'assets. Errors:',errors)
