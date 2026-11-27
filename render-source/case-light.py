"""Area-light visibility maps for the cover, baked from actual above-cover geometry."""
import json,base64,numpy as np
from scipy.spatial import ConvexHull,cKDTree
from PIL import Image,ImageDraw,ImageFilter
D=json.load(open('/tmp/cy-v2-batches.json'));O=json.load(open('/tmp/cy-v2-objects.json'));W,H=384,320;data=[]
for h in (0,1):
 x0=-30+169*h;y0=-78;groups=[]
 for mat in ('cap','knob','nano_mask','metal','power_frame'):
  batches=[d for d in D if d[0]==h and d[1]==mat and (mat!='metal' or d[2]==5)]
  if not batches:continue
  v=np.concatenate([np.frombuffer(base64.b64decode(d[4]),'<i2').reshape(-1,6)[:,:3]/80 for d in batches]);v=v[v[:,2]>=6.38]
  if not len(v):continue
  if mat=='cap':
   centers=np.array([[o[3]+169*h,o[4]] for o in O if o[1]==h and o[2]=='cap'])
   # MODEL right cap origins are already global if the mean lies on the right half.
   if h and np.mean(centers[:,0])>315:centers[:,0]-=169
   labels=cKDTree(centers).query(v[:,:2])[1]
   for k in range(len(centers)):
    if np.sum(labels==k)>3:groups.append(v[labels==k])
  else:groups.append(v)
 acc=np.zeros((H,W),np.float32)
 for i in range(24):
  phi=i*2.39996323;r=.46*np.sqrt((i+.5)/24);d=np.array([-.44+r*np.cos(phi),-.385+r*np.sin(phi),.811]);im=Image.new('L',(W,H));dr=ImageDraw.Draw(im)
  for v in groups:
   xy=v[:,:2]-(v[:,2:3]-6.4)*d[:2]/d[2];xy=np.unique(xy.round(4),axis=0)
   if len(xy)<3:continue
   try:xy=xy[ConvexHull(xy).vertices]
   except Exception:continue
   dr.polygon([((x-x0)*W/184,(y-y0)*H/156) for x,y in xy],fill=255)
  acc+=np.asarray(im,dtype=np.float32)/255/24
 im=Image.fromarray(np.uint8(np.clip(acc*255,0,255))).filter(ImageFilter.GaussianBlur(1.7));data.append(base64.b64encode(np.asarray(im).tobytes()).decode());im.save(f'/tmp/case-shadow-{h}.png')
open('case-light.js','w').write('const CASE_LIGHT='+json.dumps(data,separators=(',',':'))+';\n')
