import numpy as np,base64
from scipy.ndimage import gaussian_filter
rng=np.random.default_rng(44);a=rng.normal(size=(256,256));b=rng.normal(size=(256,256));c=rng.normal(size=(256,256))
def norm(x):return x/max(x.std(),1e-6)
n=.36*norm(gaussian_filter(a,.65,mode='wrap'))+.37*norm(gaussian_filter(b,2.3,mode='wrap'))+.27*norm(gaussian_filter(c,6.5,mode='wrap'));w=norm(gaussian_filter(c,14,mode='wrap'));out=np.stack([np.clip(128+n*33,0,255),np.clip(128+w*35,0,255)],axis=-1).astype(np.uint8)
open('material-map.js','w').write('const MATERIAL_MAP="'+base64.b64encode(out.tobytes()).decode()+'";\n')
