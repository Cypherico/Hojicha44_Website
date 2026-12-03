"""Generate non-photographic, physically-inspired material maps and CAD silhouette shadows."""
from PIL import Image,ImageDraw,ImageFilter
import numpy as np,json,base64
from scipy.ndimage import gaussian_filter
from pathlib import Path
rng=np.random.default_rng(8844);W,H=1536,640
# Non-repeating, low-contrast woven desk textile. Large diffuse color variation,
# a fine weave, and tiny fibre irregularities, all in one filtered texture.
y,x=np.mgrid[0:H,0:W];n=rng.normal(0,1,(H,W));macro=gaussian_filter(n,30);macro/=max(macro.std(),1e-6);mid=gaussian_filter(n,3);mid/=max(mid.std(),1e-6)
weave=np.sin(x*np.pi/2)*np.sin(y*np.pi/2)*1.5+np.sin((x+y)*np.pi/4)*.8
shade=2.1*macro+.8*mid+1.1*n+weave+4*(.6-x/W)-3*y/H
base=np.array([124,135,125.]);rgb=np.clip(base[None,None,:]+shade[...,None],0,255).astype('uint8');Image.fromarray(rgb).save('assets/mat-fabric.webp',quality=94)
# Neutral desk surface: diffuse paper/paint microtexture, no hard photographic seams.
W,H=1280,900;n=rng.normal(0,1,(H,W));large=gaussian_filter(n,65);large/=max(large.std(),1e-6);fine=gaussian_filter(n,1.0);fine/=max(fine.std(),1e-6);y,x=np.mgrid[0:H,0:W];sh=2.4*large+1.2*fine+1.1*n;rgb=np.clip(np.array([191,184,171])[None,None,:]+sh[...,None],0,255).astype('uint8');Image.fromarray(rgb).save('assets/desk-surface.webp',quality=90)
D=json.load(open('/tmp/cy-v2-batches.json'))
for h in (0,1):
 d=next(z for z in D if z[0]==h and z[1]=='case' and z[2]==-52);v=np.frombuffer(base64.b64decode(d[4]),'<i2').reshape(-1,6)[:,:3]/80;f=np.frombuffer(base64.b64decode(d[5]),'<u4').reshape(-1,3);x0=(-50 if h==0 else 119);y0=-91;ww=226;hh=189;sc=4
 mask=Image.new('L',(ww*sc,hh*sc));draw=ImageDraw.Draw(mask)
 for t in v[f]:draw.polygon([((p[0]-x0)*sc,(p[1]-y0)*sc) for p in t],fill=255)
 # soft penumbra from a broad key light, plus tight contact shadow at the case perimeter
 contact=np.asarray(mask.filter(ImageFilter.GaussianBlur(1.05*sc)),dtype=float)/255
 broad=Image.new('L',mask.size);broad.paste(mask,(round(5*sc),round(6*sc)));diffuse=np.asarray(broad.filter(ImageFilter.GaussianBlur(5.8*sc)),dtype=float)/255
 ambient=np.asarray(mask.filter(ImageFilter.GaussianBlur(16*sc)),dtype=float)/255
 alpha=1-(1-.69*contact)*(1-.18*diffuse)*(1-.045*ambient)
 rgba=np.zeros((*alpha.shape,4),dtype=np.uint8);rgba[:,:,:3]=[23,27,24];rgba[:,:,3]=(alpha*255).astype(np.uint8);Image.fromarray(rgba).resize((ww*3,hh*3),Image.Resampling.LANCZOS).save(f'assets/shadow-{h}.png',optimize=True)
