from PIL import Image
from pathlib import Path
import json
p=Path(__file__).resolve().parent.parent;d={mode:json.loads((p/'assets/frames'/(mode+'.json')).read_text()) for mode in ['desktop','mobile']};atlas=p/'assets/atlas';atlas.mkdir(exist_ok=True);sharp=set();output={};
for mode,chapters in d.items():
 tw,th=(1080,540) if mode=='desktop' else (640,800);m={};seen={}
 for chapter,ls in chapters.items():
  entries=[]
  for start in range(0,len(ls),8):
   chunk=ls[start:start+8];key=tuple(x[0] for x in chunk)
   if key not in seen:
    name=f'{mode}-{chapter}-{start//8}';sheet=Image.new('RGBA',(tw*4,th*((len(chunk)+3)//4))) if not (atlas/(name+'.webp')).exists() else None
    for j,(fn,sx,sy) in enumerate(chunk):
     if sheet is not None:
      im=Image.open(p/'assets/frames'/(fn+'.webp')).convert('RGBA').resize((tw,th),Image.Resampling.LANCZOS);sheet.paste(im,((j%4)*tw,(j//4)*th))
    if sheet is not None:sheet.save(atlas/(name+'.webp'),quality=86,method=2)
    seen[key]=name
   name=seen[key]
   for j,(fn,sx,sy) in enumerate(chunk):entries.append([fn,sx,sy,name,(j%4)*tw,(j//4)*th,tw,th]);
  sharp.add(ls[0][0]);sharp.add(ls[-1][0]);m[chapter]=entries
 output[mode]=m
(p/'frames.js').write_text('const FRAMES='+json.dumps(output,separators=(',',':'))+';');(p/'sharp.json').write_text(json.dumps(sorted(sharp)));print('sharp',len(sharp))
