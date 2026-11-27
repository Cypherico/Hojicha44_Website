import numpy as np, base64,json,math
from numba import njit,prange
D=json.load(open('/tmp/cy-v2-batches.json'))
V=[np.frombuffer(base64.b64decode(x[4]),'<i2').reshape(-1,6) for x in D]
F=[np.frombuffer(base64.b64decode(x[5]),'<u4').reshape(-1,3) for x in D]
@njit(inline='always')
def box(o,d,lo,hi,m):
    a=0.;b=m
    for k in range(3):
        if abs(d[k])<1e-8:
            if o[k]<lo[k] or o[k]>hi[k]:return False
        else:
            u=(lo[k]-o[k])/d[k];v=(hi[k]-o[k])/d[k];a=max(a,min(u,v));b=min(b,max(u,v))
            if b<a:return False
    return True
@njit(inline='always')
def intersect(o,d,t,m):
    a,e,f=t;px=d[1]*f[2]-d[2]*f[1];py=d[2]*f[0]-d[0]*f[2];pz=d[0]*f[1]-d[1]*f[0];det=e[0]*px+e[1]*py+e[2]*pz
    if abs(det)<1e-8:return m
    inv=1/det;x=o[0]-a[0];y=o[1]-a[1];z=o[2]-a[2];u=(x*px+y*py+z*pz)*inv
    if u<0 or u>1:return m
    qx=y*e[2]-z*e[1];qy=z*e[0]-x*e[2];qz=x*e[1]-y*e[0];v=(d[0]*qx+d[1]*qy+d[2]*qz)*inv
    if v<0 or u+v>1:return m
    dist=(f[0]*qx+f[1]*qy+f[2]*qz)*inv
    return dist if .035<dist<m else m
@njit
def trace(o,d,lo,hi,ch,tri,m):
    st=np.empty(64,np.int32);st[0]=0;sp=1
    while sp:
        sp-=1;j=st[sp]
        if not box(o,d,lo[j],hi[j],m):continue
        l,r=ch[j]
        if l<0:
            for k in range(-l-1,r):m=intersect(o,d,tri[k],m)
        else:st[sp]=l;st[sp+1]=r;sp+=2
    return m
@njit(parallel=True,no_rewrites=True)
def bake(v,lo,hi,ch,tri):
    out=np.empty((len(v),2),np.uint8);light=np.array([-.44,-.385,.811])
    for i in prange(len(v)):
        n=v[i,3:].copy();n/=max(1e-8,np.sqrt((n*n).sum()));o=v[i,:3]+n*.08;ref=np.zeros(3);ref[2 if abs(n[2])<.9 else 0]=1.;t=np.cross(n,ref);t/=max(1e-8,np.sqrt((t*t).sum()));b=np.cross(n,t);acc=0.
        for j in range(20):
            u=(j+.5)/20;phi=j*2.39996323;d=t*(math.sqrt(u)*math.cos(phi))+b*(math.sqrt(u)*math.sin(phi))+n*math.sqrt(1-u);dist=trace(o,d,lo,hi,ch,tri,16.);acc+=1-math.exp(-dist/5.)
        direct=0.;total=0.
        for j in range(8):
            phi=j*2.39996323;u=math.sqrt((j+.5)/8)*.5;d=light+np.array([u*math.cos(phi),u*math.sin(phi),0.]);d/=np.sqrt((d*d).sum());nd=max(0.,(n*d).sum());total+=nd
            if nd>0:direct+=nd*(1-math.exp(-trace(o,d,lo,hi,ch,tri,60.)/10.))
        out[i,0]=round(255*min(1.,.35+.65*acc/20/.9592));out[i,1]=round(255*(.32+.68*direct/total)) if total>1e-5 else 255
    return out
result=[None]*len(D)
for half in (0,1):
    ids=[i for i,x in enumerate(D) if x[0]==half];vv=[np.concatenate([V[i][:,:3]/80,V[i][:,3:]/32767],axis=1) for i in ids];tris=np.concatenate([v[F[i],:3] for i,v in zip(ids,vv)]).astype(np.float32);mn=tris.min(1);mx=tris.max(1);cent=(mn+mx)*.5;ls=[];hs=[];ch=[];order=[]
    def build(idx):
        node=len(ls);ls.append(mn[idx].min(0));hs.append(mx[idx].max(0));ch.append(None)
        if len(idx)<=12:
            start=len(order);order.extend(idx);ch[node]=[-start-1,len(order)]
        else:
            axis=np.argmax(np.ptp(cent[idx],axis=0));mid=len(idx)//2;idx=idx[np.argpartition(cent[idx,axis],mid)];l=build(idx[:mid]);r=build(idx[mid:]);ch[node]=[l,r]
        return node
    build(np.arange(len(tris)));tris=tris[order];tris[:,1:]-=tris[:,:1];print('baking',half,len(tris),flush=True);o=bake(np.concatenate(vv),np.array(ls),np.array(hs),np.array(ch,dtype=np.int32),tris);start=0
    for i,v in zip(ids,vv):result[i]=base64.b64encode(o[start:start+len(v)].tobytes()).decode();start+=len(v)
    print('done',half,flush=True)
open('lighting.js','w').write('const BAKED_LIGHT='+json.dumps(result,separators=(',',':'))+';\n')
