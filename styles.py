import json,re
from pathlib import Path
c=json.loads(Path('classes.json').read_text())
base={'absolute':'position:absolute','relative':'position:relative','block':'display:block','contents':'display:contents','flex':'display:flex','flex-col':'flex-direction:column','flex-wrap':'flex-wrap:wrap','flex-none':'flex:none','shrink-0':'flex-shrink:0','content-stretch':'align-content:stretch','content-start':'align-content:flex-start','items-center':'align-items:center','items-start':'align-items:flex-start','items-end':'align-items:flex-end','items-baseline':'align-items:baseline','justify-center':'justify-content:center','justify-between':'justify-content:space-between','justify-end':'justify-content:flex-end','self-stretch':'align-self:stretch','overflow-hidden':'overflow:hidden','overflow-clip':'overflow:clip','text-ellipsis':'text-overflow:ellipsis','pointer-events-none':'pointer-events:none','max-w-none':'max-width:none','whitespace-nowrap':'white-space:nowrap','whitespace-pre':'white-space:pre','not-italic':'font-style:normal','text-center':'text-align:center','text-left':'text-align:left','text-white':'color:white','text-black':'color:black','bg-white':'background-color:white','object-cover':'object-fit:cover','border-solid':'border-style:solid','border':'border-width:1px','border-2':'border-width:2px','border-3':'border-width:3px','border-4':'border-width:4px','cursor-pointer':'cursor:pointer','bg-clip-text':'background-clip:text;-webkit-background-clip:text','bg-gradient-to-r':'background-image:linear-gradient(to right,var(--from),var(--to))','bg-gradient-to-b':'background-image:linear-gradient(to bottom,var(--from),var(--to))','-translate-x-1/2':'--tx:-50%;transform:translate(var(--tx,0),var(--ty,0)) rotate(var(--rot,0deg)) scaleY(var(--sy,1))','-translate-y-1/2':'--ty:-50%;transform:translate(var(--tx,0),var(--ty,0)) rotate(var(--rot,0deg)) scaleY(var(--sy,1))','-scale-y-100':'--sy:-1;transform:translate(var(--tx,0),var(--ty,0)) rotate(var(--rot,0deg)) scaleY(var(--sy,1))','[word-break:break-word]':'overflow-wrap:break-word'}
for k,v in {'black':900,'extrabold':800,'bold':700,'semibold':600,'medium':500,'normal':400}.items():base['font-'+k]='font-weight:'+str(v)
def val(s):
 s=s.replace('_',' ').replace('\\/','/')
 s=re.sub(r'var\(--[^,]+,([^)]*)\)',r'\1',s)
 s=re.sub(r'(?<=[0-9%])([+-])(?=[0-9.])',r' \1 ',s)
 return s
props={'w':'width','h':'height','min-w':'min-width','min-h':'min-height','top':'top','left':'left','right':'right','bottom':'bottom','gap':'gap','p':'padding','pt':'padding-top','pb':'padding-bottom','pl':'padding-left','pr':'padding-right','mb':'margin-bottom','rounded':'border-radius','rounded-tr':'border-top-right-radius','rounded-tl':'border-top-left-radius','leading':'line-height','tracking':'letter-spacing','flex':'flex'}
def rule(k):
 if k in base:return base[k]
 if k.startswith('font-['):return 'font-family:Inter,Arial,sans-serif'
 m=re.match(r'(.+?)-\[(.+)\]$',k)
 if m:
  p,v=m.groups();v=val(v)
  if p=='text':return ('color:'+v.removeprefix('color:')) if v.startswith(('#','rgb','color:')) else 'font-size:'+v
  if p=='bg':return 'background-color:'+v
  if p=='border':return ('border-color:' if v.startswith(('#','rgb')) else 'border-width:')+v
  if p in ['from','to','via']:return '--'+p+':'+v
  if p=='shadow':return 'box-shadow:'+v
  if p=='drop-shadow':return 'filter:drop-shadow('+v+')'
  if p=='size':return 'width:'+v+';height:'+v
  if p=='inset':return 'inset:'+v
  if p=='px':return 'padding-left:'+v+';padding-right:'+v
  if p=='py':return 'padding-top:'+v+';padding-bottom:'+v
  if p=='rotate':return '--rot:'+v+';transform:translate(var(--tx,0),var(--ty,0)) rotate(var(--rot,0deg)) scaleY(var(--sy,1))'
  if p in props:return props[p]+':'+v
 m=re.match(r'(w|h|size|min-w|min-h|left|top|inset|mb)-(full|px|0|1/2)$',k)
 if m:
  p,v=m.groups();v={'full':'100%','px':'1px','0':'0','1/2':'50%'}[v]
  if p=='size':return 'width:'+v+';height:'+v
  return props.get(p,p)+':'+v
 if k.startswith('rotate-'):return '--rot:'+k[7:]+'deg;transform:rotate(var(--rot))'
 if k=='via-1/2':return ''
 return None
out=['*{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb} p,h1,h2,h3{margin:0} img,svg{display:block;vertical-align:middle} img{max-width:100%;height:auto}']
unknown=[]
for k in c:
 v=rule(k)
 if v is None:unknown.append(k);continue
 esc=''.join(x if x.isalnum() or x in '_-' else '\\'+x for x in k)
 out.append('.'+esc+'{'+v+'}')
Path('dist/design.css').write_text('\n'.join(out))
print('Unmapped:',unknown)
