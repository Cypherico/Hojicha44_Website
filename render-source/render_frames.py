import os
os.environ['LP_NUM_THREADS']='3'
import vtk,numpy as np,json,base64,pathlib,math,time,sys
from vtk.util.numpy_support import numpy_to_vtk as nv,numpy_to_vtkIdTypeArray as ni,vtk_to_numpy as vn
from PIL import Image
from collections import defaultdict
src=pathlib.Path(__file__).resolve().parent;p=src.parent;m=json.loads((src/'modeldata.js').read_text()[12:-1]);scenes=json.loads((src/'scenes.json').read_text());mode=sys.argv[1];mobile=mode=='mobile';W,H=(960,1200) if mobile else (1800,900);out=p/'assets'/'frames';out.mkdir(exist_ok=True)
groups=defaultdict(list);decoded={}
for k,(v,f,sz) in m['meshes'].items():
 a=np.frombuffer(base64.b64decode(v),'<i2').reshape(-1,6).astype(np.float32);v=a[:,:3]/80;n=a[:,3:]/32767;fs=np.frombuffer(base64.b64decode(f),'<u2' if sz==2 else '<u4').reshape(-1,3).copy();tr=v[fs];flip=(np.cross(tr[:,1]-tr[:,0],tr[:,2]-tr[:,0])*n[fs].mean(axis=1)).sum(axis=1)<0;fs[flip]=fs[flip][:,[0,2,1]];decoded[k]=(v,n,fs)
for k,half,mat,x,y,z,ang,offset,*_ in m['objects']:
 pts,norm,f=decoded[k];c,s=math.cos(ang),math.sin(ang);R=np.array([[c,-s,0],[s,c,0],[0,0,1]],np.float32);groups[(half,mat,offset)].append((pts@R.T+np.array([x,y,z],np.float32),norm@R.T,f))
ren=vtk.vtkRenderer();ren.SetBackground(0,0,0);ren.SetBackgroundAlpha(0);ren.AutomaticLightCreationOff();win=vtk.vtkRenderWindow();win.SetOffScreenRendering(1);win.SetAlphaBitPlanes(1);win.SetMultiSamples(4);win.SetSize(W,H);win.AddRenderer(ren);cam=ren.GetActiveCamera();cam.ParallelProjectionOn();cam.SetClippingRange(1,1400)
for xyz,intensity in [((-400,-450,750),.92),((420,350,500),.35),((650,-50,280),.25)]:
 light=vtk.vtkLight();light.SetLightTypeToSceneLight();light.SetPosition(*xyz);light.SetFocalPoint(145,0,0);light.SetIntensity(intensity);ren.AddLight(light)
actors={}
for group,ls in groups.items():
 v=np.concatenate([a for a,b,c in ls]);norm=np.concatenate([b for a,b,c in ls]);n=0;faces=[]
 for a,b,c in ls:faces.append(c.astype(np.int64)+n);n+=len(a)
 f=np.concatenate(faces);poly=vtk.vtkPolyData();pts=vtk.vtkPoints();pts.SetData(nv(v,deep=True));poly.SetPoints(pts);cells=vtk.vtkCellArray();cells.SetData(ni(np.arange(0,len(f)*3+1,3,dtype=np.int64),deep=True),ni(f.ravel(),deep=True));poly.SetPolys(cells);ns=nv(norm,deep=True);ns.SetName('Normals');poly.GetPointData().SetNormals(ns);mapper=vtk.vtkPolyDataMapper();mapper.SetInputData(poly);a=vtk.vtkActor();a.SetMapper(mapper);prop=a.GetProperty();prop.SetInterpolationToPhong();prop.SetAmbient(.38);prop.SetDiffuse(.65);ren.AddActor(a);actors[group]=a
finishes={'cream':['#a3a69c','#e9e4d4','#b4b7ae'],'dark':['#363e3b','#555c56','#b6aa87'],'sage':['#70846d','#d1ddc2','#a7b39a'],'tea':['#9a7660','#e9d8bc','#bd9d72']};defs={'nano_mask':'#171b1c','nano_traces':'#393128','ceramic':'#655b48','power_frame':'#353738','power_lever':'#7b342d','plate':'#464c46','substrate':'#29493b','mask':'#244235','component':'#252b26','gold':'#ae9252','silk':'#c2c5a8','metal':'#969e98','switch':'#d6d2bf','stem':'#ba724e','foam':'#4c4a45','gasket':'#3c443a'}
def rgb(h):return np.array([int(h[i:i+2],16)/255 for i in [1,3,5]])
def mix(a,b,t):return a+(b-a)*t
def smooth(t):t=min(1,max(0,t));return t*t*(3-2*t)
manifest={};start=time.monotonic();N=int(sys.argv[2]);filt=vtk.vtkWindowToImageFilter();filt.SetInput(win);filt.SetInputBufferTypeToRGBA();filt.ReadFrontBufferOff();filt.ShouldRerenderOff()
def render(i,t,name):
 a,b=scenes[i:i+2];s={k:mix(a[k],b[k],t) for k in ['az','el','space','explode','zoom']};focus=mix(a.get('focus',0),b.get('focus',0),t);ex=s['explode']/100;amt=lambda k:(1-t if a['kind']==k else 0)+(t if b['kind']==k else 0);stack=amt('layer') if mobile else 0;annot=amt('sound')+amt('assembly');zoom=s['zoom']
 if mobile:zoom*=mix(mix(.91,1,stack),.84,annot)
 aspect=W/H;span=(475+s['space']*.62+ex*37)/zoom;sy=max(span/aspect,175+ex*155);sy=mix(mix(sy,max(184/aspect,288),stack),max(30,(67 if mobile else 95)/aspect),focus);sy*=1.18;sx=sy*aspect;center=np.array([mix(145.75,307.5+s['space']*.5+(0 if mobile else 3.1),focus),mix(1,-3.4+(0 if mobile else 9.5),focus),mix(5+ex*45,2.4,focus)]);az,el=s['az'],s['el'];sa,ca,se,ce=math.sin(az),math.cos(az),math.sin(el),math.cos(el);eye=np.array([sa*ce,-ca*ce,se]);up=np.array([-sa*se,ca*se,ce]);cam.SetFocalPoint(*center);cam.SetPosition(*(center+eye*650));cam.SetViewUp(*up);cam.SetParallelScale(sy/2)
 mats={k:mix(rgb(finishes[a['finish']][j]),rgb(finishes[b['finish']][j]),t) for j,k in enumerate(['case','cap','knob'])};mats['gasket']=mix(rgb(defs['gasket']),rgb('#b47c4c'),amt('sound')*.95);tint=mix(np.array(a['light']),np.array(b['light']),t)
 for (half,mat,offset),actor in actors.items():
  sign=-1 if half==0 else 1;actor.SetPosition(mix(sign*s['space']*.5,-sign*84.5,stack),mix(0,-sign*70,stack),offset*ex);prop=actor.GetProperty();color=np.clip(mats.get(mat,rgb(defs.get(mat,'#777d70')))*tint,0,1);opacity=1-smooth((focus-.03)/.76) if half==0 else 1
  if mat=='case':opacity*=1-.88*smooth(focus);color=mix(color,np.array([.69,.76,.74]),smooth(focus)*.38)
  if half==1 and mat in ['cap','knob','switch','stem','nano_mask','nano_traces','ceramic','power_frame','power_lever']:opacity*=1-smooth((focus-.18)/.7)
  prop.SetColor(*color);prop.SetOpacity(max(0,opacity));prop.SetSpecular(.44 if mat in ['knob','gold','metal'] else .11);prop.SetSpecularPower(55 if mat in ['knob','gold','metal'] else 25);actor.SetVisibility(opacity>.003)
 win.Render();filt.Modified();filt.Update();arr=vn(filt.GetOutput().GetPointData().GetScalars()).reshape(H,W,4)[::-1].copy();alpha=arr[:,:,3].astype(np.float32);good=(alpha>0)&(alpha<255);arr[good,:3]=np.clip(arr[good,:3].astype(np.float32)*255/alpha[good,None],0,255).astype(np.uint8);Image.fromarray(arr).save(out/(name+'.webp'),quality=88,method=1);return [name,sx,sy]
for i in range(11):
 if i in [2,3,4]:manifest[str(i)]=manifest['2'] if i>2 else [render(i,0,f'{mode}-layer')];continue
 frames=[]
 for j in range(N+1):
  frames.append(render(i,j/N,f'{mode}-{i}-{j}'))
  if j==0:print(mode,i,'first',round(time.monotonic()-start,1),flush=True)
 manifest[str(i)]=frames
 (out/(mode+'.json')).write_text(json.dumps(manifest,separators=(',',':')))
print('done',mode,time.monotonic()-start,flush=True)
