const $=id=>document.getElementById(id),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;let renderRequest=()=>{},viewerLive=false;
const state={az:-.4,el:.72,space:36,explode:0,zoom:1.14,spin:false,focus:0,stack:0,finish:'cream',materials:{},light:[1,1,1]};
const rgbCache=new Map(),rgb=h=>{if(!rgbCache.has(h))rgbCache.set(h,[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255));return rgbCache.get(h)},mix=(a,b,t)=>a+(b-a)*t,clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),smooth=x=>{x=clamp(x);return x*x*(3-2*x)},blend=(a,b,t)=>a.map((x,i)=>mix(x,b[i],t)),hex=a=>'#'+a.map(x=>Math.round(clamp(x)*255).toString(16).padStart(2,'0')).join('');
const finishes={cream:['#969a94','#e9dfcb','#c1cad0'],dark:['#343c3e','#646b67','#c1ab7c'],sage:['#70846d','#d1ddc2','#a7b39a'],tea:['#9a7660','#e9d8bc','#bd9d72']};
const scenes=[
{kind:'hero',eyebrow:'open source design',title:'Hojicha44',sub:'sound-focused gasket mount',env:0,az:-.40,el:.56,space:34,zoom:1.16,explode:0,finish:'cream',light:[1.02,1.01,.98],top:38,bottom:12},
{kind:'statement',eyebrow:'',title:'',sub:'',env:0,az:-.40,el:.56,space:34,zoom:1.16,explode:0,finish:'cream',light:[1.02,1.01,.98],top:38,bottom:12},
{kind:'sound',eyebrow:'Acoustics',title:'Gasket mount.',sub:'Poron pads cradle the plate tabs between the case halves, helping isolate the assembly from the enclosure.',env:8,az:.11,el:.31,space:24,zoom:1.04,focus:1,explode:0,finish:'cream',light:[1,1.01,1],top:31,bottom:8},
{kind:'wireless',eyebrow:'',title:'Connectivity',sub:'Bluetooth or USB-C to the host',env:7,az:-.13,el:.93,space:108,zoom:.82,explode:0,finish:'cream',light:[1.02,1.01,.99],top:24,bottom:4},
{kind:'wired',eyebrow:'',title:'Connectivity',sub:'Bluetooth or USB-C to the host',env:7,az:-.18,el:.91,space:23,zoom:.89,explode:0,finish:'cream',light:[1.02,1.01,.99],top:24,bottom:4},
{kind:'layer',eyebrow:'Layer 0 · Base',title:'QWERTY',sub:'',env:1,az:0,el:1.565,space:28,zoom:1.04,explode:0,finish:'cream',layer:0,light:[1,1.01,1],top:26,bottom:9},
{kind:'layer',eyebrow:'Layer 1 · Hold L1',title:'Numbers & symbols',sub:'',env:1,az:0,el:1.565,space:28,zoom:1.04,explode:0,finish:'cream',layer:1,light:[1,1.01,1],top:26,bottom:9},
{kind:'layer',eyebrow:'Layer 2 · Hold L2',title:'Navigation',sub:'',env:1,az:0,el:1.565,space:28,zoom:1.04,explode:0,finish:'cream',layer:2,light:[1,1.01,1],top:26,bottom:9},
{kind:'layer',eyebrow:'Layer 3 · Hold L1 + L2',title:'Adjust',sub:'',env:1,az:0,el:1.565,space:28,zoom:1.04,explode:0,finish:'cream',layer:3,light:[1,1.01,1],top:26,bottom:9},
{kind:'assembly',eyebrow:'',title:'Internals',sub:'',env:2,az:0,el:.31,space:22,zoom:.94,explode:100,finish:'cream',light:[.96,1.02,1.02],top:24,bottom:6},
{kind:'finish',eyebrow:'Planned colours',title:'Graphite.',sub:'',env:3,az:.30,el:.62,space:26,zoom:1.26,explode:0,finish:'dark',light:[1.03,1.07,1.11],dark:true,top:25,bottom:8},
{kind:'finish',eyebrow:'Planned colours',title:'Sage.',sub:'',env:4,az:-.36,el:.81,space:42,zoom:1.24,explode:0,finish:'sage',light:[1.02,1.05,.95],top:25,bottom:8},
{kind:'finish',eyebrow:'Planned colours',title:'Hojicha.',sub:'',env:5,az:-.24,el:.71,space:34,zoom:1.17,explode:0,finish:'tea',light:[1.12,1,.87],top:25,bottom:8},
{kind:'open',eyebrow:'Open source',title:'Make it yours.',sub:'One shared specification for the layout, plate, case, and ZMK keymap. Modify the parameters, rebuild the parts, and share your improvements!',env:2,az:.18,el:1.17,space:38,zoom:1.13,explode:0,finish:'cream',light:[1,1.02,1],top:34,bottom:14},
{kind:'end',eyebrow:'Hojicha44',title:'Coming soon.',sub:'',env:6,az:-.28,el:.75,space:30,zoom:1.00,explode:0,finish:'cream',light:[.94,.98,.92],dark:true,top:32,bottom:37}
];
// The original views are now stops within three chapters.
const chapters=[
 [0], [1], [2],
 [3,'Connection',['Wireless','Wired']],
 [5,'Firmware layer',['Base','Symbols','Navigation','Adjust']],
 [9],
 [10,'Finish',['Graphite','Sage','Hojicha']],
 [13], [14]
].map(([first,label,options])=>({first,label,options,value:first,target:first}));

function sceneAt(index){
 const first=scenes[Math.floor(index)],last=scenes[Math.ceil(index)],t=index%1;
 const result={first,last,t};
 for(const key of ['az','el','space','explode','zoom','top','bottom','focus']){
  result[key]=mix(first[key]||0,last[key]||0,t);
 }
 result.light=blend(first.light,last.light,t);
 return result;
}
const sceneAmount=(scene,test)=>(test(scene.first)?1-scene.t:0)+(test(scene.last)?scene.t:0);
const isKind=kind=>scene=>scene.kind===kind;
const isConnection=scene=>scene.kind==='wired'||scene.kind==='wireless';
layers.push({code:'L3 · Adjust',l:['·','Boot','Reset','BT clr',...Array(18).fill('·')],r:Array(22).fill('·')});
const legendRoot=$('legends'),legendObjects=MODEL.objects.filter(o=>o[2]==='cap');
const layerTriggers=['L1','L2'].map((label,half)=>layers[0][half?'r':'l'].indexOf(label));
let layerNow=-1;
const legendCanvas=document.createElement('canvas');legendCanvas.style.cssText='opacity:1;mask-image:none;-webkit-mask-image:none';legendRoot.append(legendCanvas);const legendCtx=legendCanvas.getContext('2d'),inkCache=new Map();
const crown=[[6.397, 6.099, 6.047, 6.098, 6.388], [6.9, 6.591, 6.521, 6.594, 6.91], [7.581, 7.321, 7.293, 7.322, 7.58]];
function crownZ(x,y){const u=clamp((x+5)/2.5,0,4),v=clamp((y+2)/2,0,2),i=Math.min(3,Math.floor(u)),j=Math.min(1,Math.floor(v));return mix(mix(crown[j][i],crown[j][i+1],u-i),mix(crown[j+1][i],crown[j+1][i+1],u-i),v-j)}
const displayLabel=x=>({'Bksp':'⌫','Enter':'enter','Space':'space','Esc':'esc','Tab':'tab','Del':'del','Shift':'⇧','Ctrl':'ctrl','Alt':'alt','GUI':'gui','Caps':'caps','Left':'←','Right':'→','Up':'↑','Down':'↓','PgUp':'pg↑','PgDn':'pg↓'}[x]||x);
function setLayer(i){layerNow=i}
// Draw each complete glyph run directly at the final backing-store resolution.
// A local tangent plane follows the keycap crown and rotation without raster strip seams.
function legendMetrics(raw){const label=displayLabel(raw),mobile=innerWidth<701,cacheKey=label+'|'+mobile;if(inkCache.has(cacheKey))return inkCache.get(cacheKey);const ctx=legendCtx;const family='"Helvetica Neue", Arial, sans-serif';let size=100;ctx.font=`400 ${size}px ${family}`;let m=ctx.measureText(label);const maxWidth=mobile?9.5:8.4,idealSize=mobile?4.6:3.85,scale=Math.min(idealSize/100,maxWidth/Math.max(1,m.actualBoundingBoxLeft+m.actualBoundingBoxRight));const result={label,font:`400 ${size}px ${family}`,scale,x:(m.actualBoundingBoxLeft-m.actualBoundingBoxRight)/2,y:(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2};inkCache.set(cacheKey,result);return result}
function printLegends(s,w,h,pr){
 if(layerNow<0||Number(legendRoot.style.opacity)<.001)return;
 const d=Math.min(3,Math.max(2,devicePixelRatio||1)),W=Math.round(w*d),H=Math.round(h*d);
 if(legendCanvas.width!==W||legendCanvas.height!==H){legendCanvas.width=W;legendCanvas.height=H}
 const ctx=legendCtx;
 ctx.setTransform(d,0,0,d,0,0);
 ctx.clearRect(0,0,w,h);
 ctx.textAlign='left';
 ctx.textBaseline='alphabetic';
 for(const [,half,,x,y,z,angle,offset,key] of legendObjects){
  const held=key===layerTriggers[half]&&(layerNow===3||layerNow===half+1);
  const raw=held?'L'+(half+1):layers[layerNow][half===0?'l':'r'][key];
  if(!raw||raw.trim()==='·')continue;
  const ink=legendMetrics(raw.trim()),c=Math.cos(angle),sn=Math.sin(angle);
  const point=(u,v)=>pr.point(x+c*u-sn*v,y+sn*u+c*v,z+crownZ(u,v)+.025,half,offset);
  const v=-.55,O=point(0,v),A=point(1,v),B=point(0,v-1);
  const [ax,ay]=[(A[0]-O[0])*d,(A[1]-O[1])*d];
  const [bx,by]=[(B[0]-O[0])*d,(B[1]-O[1])*d];
  const k=ink.scale;
  ctx.setTransform(ax*k,ay*k,bx*k,by*k,O[0]*d,O[1]*d);
  ctx.fillStyle=held?'#382718':'#344137';
  ctx.globalAlpha=held?1:.94;
  ctx.font=ink.font;
  ctx.fillText(ink.label,ink.x,ink.y);
 }
 ctx.globalAlpha=1;
 ctx.setTransform(d,0,0,d,0,0);
}
function halfOffset(s,half){const stack=s.stack||0,desk=s.desk||0,wireless=s.wireless||0;return [mix((half===0?-1:1)*s.space*.5,half===0?92.05:-92.05,stack),mix(desk*(half===0?-3-4*wireless:6+4*wireless),half===0?70:-70,stack)]}
function layoutHalfPose(s,half){const [x,y]=halfOffset(s,half),pivot=half===0?73:247.5,angle=(s.desk||0)*(half===0?-.09:.13)+(s.wireless||0)*(half===0?-.13:.12),c=Math.cos(angle),sn=Math.sin(angle);return {x,y,pivot,c,sn}}
function poseXY(s,half,x,y){const p=halfPose(s,half);return [p.pivot+(x-p.pivot)*p.c-y*p.sn+p.x,(x-p.pivot)*p.sn+y*p.c+p.y]}
function layoutCamera(s,w,h){const fullW=w;w=s.viewFrame?.width||fullW;const ex=s.explode/100,focus=s.solo?1:(s.focus||0),extra=(s.extraTop||0),top=(s.frameTop||0)*h,bottom=(s.frameBottom||0)*h,effectiveH=Math.max(1,h-top-bottom-extra),aspect=w/effectiveH,span=s.assemblyDetail?194:(436+s.space*.62+ex*40)/s.zoom,sy=Math.max(span/aspect,s.assemblyDetail?232:175+ex*155);const mobile=innerWidth<701,closeY=Math.max(mobile?91:78,(mobile?178:238)/aspect)*(1+.36*(s.wing||0));const baseY=mix(sy,Math.max(184/aspect,288),s.stack||0),yy=baseY*Math.pow(closeY/baseY,focus),xx=yy*aspect,pan=1-Math.pow(1-focus,1.35);const center=[s.assemblyDetail?251.8+s.space*.5:mix(159.75,251.8+s.space*.5-11.5*(s.wing||0),pan),mix(1,-3.4,pan),mix(5+ex*45,.1,focus)];if(top+bottom+extra>0){const a=s.az,e=s.el,d=(top-bottom+extra)*.5*xx/w;center[0]-=Math.sin(a)*Math.sin(e)*d;center[1]+=Math.cos(a)*Math.sin(e)*d;center[2]+=Math.cos(e)*d}const shift=((fullW-w)*.5-(s.viewFrame?.left||0))*xx/w;if(shift){center[0]+=Math.cos(s.az)*shift;center[1]+=Math.sin(s.az)*shift}return {sx:xx*fullW/w,sy:yy*h/effectiveH,center}}
const deskCorners=[[-195,-132],[487,-132],[487,125],[-195,125]];
function deskCamera(s,w,h){
 const ca=Math.cos(s.az),sa=Math.sin(s.az),se=Math.sin(s.el),ce=Math.cos(s.el);
 const right=[ca,sa,0],up=[-sa*se,ca*se,ce];
 const projected=deskCorners.flatMap(([x,y])=>[-7,-9].map(z=>[ca*x+sa*y,up[0]*x+up[1]*y+ce*z]));
 const xs=projected.map(p=>p[0]),ys=projected.map(p=>p[1]);
 const left=Math.min(...xs),rightEdge=Math.max(...xs),bottom=Math.min(...ys),top=Math.max(...ys);
 const scale=Math.min(w*.86/(rightEdge-left),h*.60/(top-bottom));
 // Fit the complete mat inside the space between the heading and the selector.
 const x=(left+rightEdge)*.5-w*.025/scale;
 const y=(bottom+top)*.5+h*.055/scale;
 return {sx:w/scale,sy:h/scale,center:right.map((v,i)=>v*x+up[i]*y)};
}
// Resolve the actual held composition before interpolating it. Responsive insets,
// stack layout and desk framing are constraints at the endpoints, not waypoints.
let endpointViewport='',endpointCache=[];
function sceneEndpoint(index,w,h){
 const key=w+'|'+h+'|'+(innerWidth<701);if(endpointViewport!==key){endpointViewport=key;endpointCache=[]}
 if(endpointCache[index])return endpointCache[index];
 const scene=scenes[index],mobile=innerWidth<701,desk=+isConnection(scene),wireless=+(scene.kind==='wireless'),layer=+(scene.kind==='layer'),annot=+(scene.kind==='sound'||scene.kind==='assembly'),open=+(scene.kind==='open');
 // Reserve room for the dock in short viewports, where the desk reaches the bottom edge.
 const dockInset=(desk?5:layer||scene.kind==='finish'?10:0)*smooth((480-h)/100);
 const openInset=mobile?open*(23+4*smooth((680-h)/110)):0;
 const compactAssembly=mobile&&scene.kind==='assembly';
 const frameTop=scene.top+(mobile?3-desk*4:0),frameBottom=scene.bottom+(mobile?3+desk*8:0)+openInset+dockInset+(compactAssembly?17:0);
 // The desktop camera uses the actual first grid column as its viewport.
 let viewFrame;
 if(open&&!mobile){
  const bounds=$('open-model-frame').getBoundingClientRect();
  viewFrame={width:bounds.width,left:bounds.left-stage.getBoundingClientRect().left};
 }
 if(scene.kind==='assembly'){
  const labelRoom=mobile?w*.12:Math.min(w*.20,150);
  viewFrame={width:w-labelRoom,left:labelRoom*.14};
 }
 const editorial=innerWidth>=1040&&h>=560;
 if(editorial){
  // Text and model occupy opposite columns. Endpoints still use the
  // same view-space interpolation as the original scroll choreography.
  if(layer)viewFrame={left:w*.055,width:w*.61};
  if(scene.kind==='finish')viewFrame={left:w*.32,width:w*.61};
 }
 const editorialLayer=editorial&&layer,editorialFinish=editorial&&scene.kind==='finish';
 const pose={...scene,focus:scene.focus||0,stack:mobile?layer:0,desk,wireless,wing:0,solo:0,extraTop:frameTop*desk*h/100,viewFrame,assemblyDetail:compactAssembly,frameTop:(editorialLayer?16:editorialFinish?12:frameTop)*(1-desk)/100,frameBottom:(editorialLayer||editorialFinish?16:frameBottom)/100,zoom:scene.zoom*(mobile?mix(mix(.91,1,layer),.84,annot)*mix(1,1.18,desk):1)};
 const c=desk?deskCamera(pose,w,h):layoutCamera(pose,w,h),scale=w/c.sx;
 const halves=[layoutHalfPose(pose,0),layoutHalfPose(pose,1)];
 if(compactAssembly)halves[0].x-=105;
 return endpointCache[index]={c,scale,halves,az:scene.az,el:scene.el};
}
// The sound chapter follows the right half; all other chapters follow the shared
// board midpoint. Interpolate projected position, scale and depth in view space.
function directAnchor(endpoint,solo){const p=endpoint.halves[1];return solo?[p.pivot+p.x,p.y,5]:[159.75,1,5]}
function cameraCoordinates(endpoint,anchor){const {c,scale,az,el}=endpoint,ca=Math.cos(az),sa=Math.sin(az),se=Math.sin(el),ce=Math.cos(el),dx=anchor[0]-c.center[0],dy=anchor[1]-c.center[1],dz=anchor[2]-c.center[2];return [(ca*dx+sa*dy)*scale,-(-sa*se*dx+ca*se*dy+ce*dz)*scale,sa*ce*dx-ca*ce*dy+se*dz]}
function interpolateCamera(A,B,t,az,el,w,h,solo=false){
 if(t<=0)return A.c;
 if(t>=1)return B.c;
 const anchorA=directAnchor(A,solo),anchorB=directAnchor(B,solo),anchor=blend(anchorA,anchorB,t);
 const a=cameraCoordinates(A,anchorA),b=cameraCoordinates(B,anchorB),scale=mix(A.scale,B.scale,t);
 const [x,y,z]=blend(a,b,t),ca=Math.cos(az),sa=Math.sin(az),se=Math.sin(el),ce=Math.cos(el),dx=x/scale,dy=-y/scale;
 return {sx:w/scale,sy:h/scale,center:[anchor[0]-ca*dx+sa*se*dy-sa*ce*z,anchor[1]-sa*dx-ca*se*dy+ca*ce*z,anchor[2]-ce*dy-se*z]};
}
function interpolateHalf(A,B,t){
 if(t<=0)return A;
 if(t>=1)return B;
 const angle=mix(Math.atan2(A.sn,A.c),Math.atan2(B.sn,B.c),t);
 return {x:mix(A.x,B.x,t),y:mix(A.y,B.y,t),pivot:A.pivot,c:Math.cos(angle),sn:Math.sin(angle)};
}
function endpointAt(index,w,h){
 const A=sceneEndpoint(Math.floor(index),w,h),t=index%1;
 if(!t)return A;
 const B=sceneEndpoint(Math.ceil(index),w,h),az=mix(A.az,B.az,t),el=mix(A.el,B.el,t);
 const c=interpolateCamera(A,B,t,az,el,w,h);
 return {c,scale:w/c.sx,az,el,halves:A.halves.map((half,i)=>interpolateHalf(half,B.halves[i],t))};
}
let directCameraMemo=null;
function directPose(s,w,h){
 const t=s.directT,key=[s.directSegment,s.directA,s.directB,t,w,h,innerWidth<701].join('|');
 if(directCameraMemo?.key===key)return directCameraMemo;
 const A=endpointAt(s.directA,w,h),B=endpointAt(s.directB,w,h);
 const camera=interpolateCamera(A,B,t,s.az,s.el,w,h,s.directSegment===2);
 const halves=A.halves.map((half,i)=>interpolateHalf(half,B.halves[i],t));
 return directCameraMemo={key,camera,halves};
}
function camera(s,w,h){
 return s.directSegment==null?layoutCamera(s,w,h):directPose(s,w,h).camera;
}
function halfPose(s,half){
 return s.directSegment==null?layoutHalfPose(s,half):directPose(s,s.directW,s.directH).halves[half];
}
// Exaggerated spacing in the explanatory cutaway only; manufacturing geometry is unchanged.
function acousticLift(mat,off,focus){const a=smooth((focus-.55)/.45);return a*(mat==='gasket'?(off===58?.025:-.025):0)}
function projection(s,w,h){const a=s.az,e=s.el,sa=Math.sin(a),ca=Math.cos(a),se=Math.sin(e),ce=Math.cos(e),ex=s.explode/100,{sx,center}=camera(s,w,h),sc=w/sx,poses=[halfPose(s,0),halfPose(s,1)];return {sc,point:(x,y,z,half,offset=0)=>{const p=poses[half],px=p.pivot+(x-p.pivot)*p.c-y*p.sn+p.x,py=(x-p.pivot)*p.sn+y*p.c+p.y,xx=px-center[0],yy=py-center[1],zz=z+offset*ex-center[2];return [w/2+(ca*xx+sa*yy)*sc,h/2-(-sa*se*xx+ca*se*yy+ce*zz)*sc]}}}
const svg=$('callouts'),ns='http://www.w3.org/2000/svg';let calloutKind='',calloutMode='',calloutNodes=new Map();
function calloutNode(label,tag,cls=''){const k=label+'|'+tag;let node=calloutNodes.get(k);if(!node){node=document.createElementNS(ns,tag);if(cls)node.setAttribute('class',cls);svg.append(node);calloutNodes.set(k,node)}return node}
const calloutSets={assembly:[['Keycaps',319.5,25.5,9,140],['Magnetic cover',338,-3,5,100],['Switches',319.5,25.5,3,75],['Plate',337,-3,2,47],['PCB',332,-3,0,0],['Optional foam',330,-3,-3.3,-27],['Bottom case',338,-3,-3,-52]],sound:[['Upper Poron',224.616,59.803,3.15,0],['Suspended plate',328.8333,14.8667,2.2,0],['Lower Poron',203.178,-59.676,-.275,0],['Case pocket',337.35,-8.75,-1.55,0],['Optional foam',208.375,-53.6125,-3.3,0]]};
function projectCallouts(s,w,h,pr){const rows=calloutSets[calloutKind];if(!rows||Number(svg.style.opacity)<.001)return;const mode=calloutKind+'|'+(innerWidth<701);if(mode!==calloutMode){svg.replaceChildren();calloutNodes.clear();calloutMode=mode}svg.setAttribute('viewBox',`0 0 ${w} ${h}`);const mobile=innerWidth<701,sound=calloutKind==='sound',small=mobile?11:14,labelWidth=mobile?90:138;let items=rows.map(([label,x,y,z,offset],i)=>{if(sound){const spec=[['gasket',58],['plate',47],['gasket',30],['case',-52],['foam',-27]][i];z+=acousticLift(...spec,s.focus)}const [ax,ay]=pr.point(x,y,z,1,offset);return {label,index:i,ax,ay,ly:ay}}).sort((a,b)=>a.ay-b.ay);function line(it,tx,ly,side){const {ax,ay,label}=it;const mid=side===1?Math.max(ax+9,tx-13):Math.min(ax-9,tx+13);const path=calloutNode(label,'path');path.setAttribute('d',`M${ax} ${ay} L${mid} ${ly} L${tx} ${ly}`);const dot=calloutNode(label,'circle');dot.setAttribute('cx',ax);dot.setAttribute('cy',ay);dot.setAttribute('r',mobile?1.5:2.2);const text=calloutNode(label,'text');text.setAttribute('x',tx+side*7);text.setAttribute('y',ly+small*.32);text.setAttribute('text-anchor',side===1?'start':'end');if(text.textContent!==label)text.textContent=label}
if(sound){
// Sound anchors are measured from the right-half meshes, not approximate screen positions.
// Each callout uses a different visible region; label positions follow projected geometry.
const names=['Upper Poron','Suspended plate','Lower Poron','Case pocket','Optional foam'];
for(const it of items){const k=names.indexOf(it.label),scale=clamp(w/1440,.52,1.35),m=mobile;
const shifts=m?[[-24,-44],[17,-40],[-20,43],[3,51],[31,57]]:[[-55,-65],[65,-120],[-65,55],[65,105],[85,75]];
const [dx,dy]=shifts[k];const side=dx<0?-1:1;
const tx=m?clamp(it.ax+dx,13,w-13):clamp(it.ax+dx*scale,side===-1?128:16,side===1?w-125:w-16);
const ly=clamp(it.ay+dy*(m?1:scale),h*.30,h*.84);
if(!m){line(it,tx,ly,side);continue}
const path=calloutNode(it.label,'path');path.setAttribute('d',`M${it.ax} ${it.ay} L${tx} ${ly}`);
const c=calloutNode(it.label,'circle','number-dot');c.setAttribute('cx',tx);c.setAttribute('cy',ly);c.setAttribute('r',8);
const t=calloutNode(it.label,'text','number-text');t.setAttribute('x',tx);t.setAttribute('y',ly+3.5);t.setAttribute('text-anchor','middle');if(t.textContent!==String(k+1))t.textContent=k+1;
}return}
const gap=mobile?20:small+6;
const top=mobile?h*.22:small,bottom=mobile?h*.76:h-small;
for(let i=0;i<items.length;i++)items[i].ly=Math.max(items[i].ay,i?items[i-1].ly+gap:top);
const overflow=Math.max(0,items.at(-1).ly-bottom);
if(overflow)items.forEach(item=>item.ly-=overflow);
if(mobile){
 const rail=Math.min(w-13,Math.max(...items.map(item=>item.ax))+14);
 for(const {label,index,ax,ay,ly} of items){
  const path=calloutNode(label,'path');
  path.setAttribute('d',`M${ax} ${ay} L${rail-9} ${ly}`);
  const dot=calloutNode(label,'circle','number-dot');
  dot.setAttribute('cx',rail);dot.setAttribute('cy',ly);dot.setAttribute('r',8);
  const number=calloutNode(label,'text','number-text');
  number.setAttribute('x',rail);number.setAttribute('y',ly+3.5);
  number.setAttribute('text-anchor','middle');number.textContent=index+1;
 }
 return;
}
const rail=Math.min(w-labelWidth-12,Math.max(...items.map(item=>item.ax))+35);
for(const item of items)line(item,rail,item.ly,1);
}
const desk=$('desk-props'),cable=$('desk-cable');
const deskAssets=['mat-fabric.webp','desk-surface.webp','shadow-0.png','shadow-1.png'].map(name=>{const im=new Image();im.src='assets/'+name;im.decode?.().catch(()=>{});return im});
const setStyle=(el,k,v)=>{v=String(v);if(el.style[k]!==v)el.style[k]=v};
const setAttr=(el,k,v)=>{v=String(v);if(el.getAttribute(k)!==v)el.setAttribute(k,v)};
function drawDesk(s,w,h,pr){if((s.desk||0)<.002){if(desk.style.display!=='none')desk.style.display='none';if(cable.style.display!=='none')cable.style.display='none';return}setStyle(desk,'display','block');setStyle(desk,'visibility','visible');setAttr(desk,'viewBox',`0 0 ${w} ${h}`);setStyle(desk,'opacity',s.desk);
 const {center}=camera(s,w,h),ca=Math.cos(s.az),sa=Math.sin(s.az),se=Math.sin(s.el),ce=Math.cos(s.el);const world=(x,y,z=-7)=>{const xx=x-center[0],yy=y-center[1],zz=z-center[2];return [w/2+(ca*xx+sa*yy)*pr.sc,h/2-(-sa*se*xx+ca*se*yy+ce*zz)*pr.sc]},pt=p=>p.map(v=>v.toFixed(1)).join(','),poly=(pts)=>pts.map(pt).join(' ');
 const set=(id,pts)=>setAttr($(id),'points',poly(pts));
 set('mat-top',deskCorners.map(([x,y])=>world(x,y,-7)));set('mat-edge',[world(-195,-132,-7),world(487,-132,-7),world(487,-132,-9),world(-195,-132,-9)]);set('mat-binding',[world(-192,-129,-6.95),world(484,-129,-6.95),world(484,122,-6.95),world(-192,122,-6.95)]);
 const mo=world(-195,-132,-6.98),mx=world(-194,-132,-6.98),my=world(-195,-131,-6.98);$('mat-fabric').setAttribute('transform',`matrix(${mx[0]-mo[0]} ${mx[1]-mo[1]} ${my[0]-mo[0]} ${my[1]-mo[1]} ${mo[0]} ${mo[1]})`);
 for(let half=0;half<2;half++)projectGroundShadow(s,w,h,pr,half,'desk-shadow-',-6.99);
 const origin=[120,-91+12*smooth((480-h)/100)],angle=.14,dx=Math.cos(angle),dy=Math.sin(angle),r=2.1;const pencil=(along,k,rad=r)=>{const a=k*Math.PI/3+.12,u=rad*Math.cos(a);return world(origin[0]+dx*along-dy*u,origin[1]+dy*along+dx*u,-7+r+rad*Math.sin(a))};const facets=[];for(let k=0;k<6;k++){const j=(k+1)%6,score=Math.sin((k+.5)*Math.PI/3+.12);facets.push({score,body:[pencil(0,k),pencil(111,k),pencil(111,j),pencil(0,j)],wood:[pencil(111,k),pencil(123,k,.58),pencil(123,j,.58),pencil(111,j)],tip:[pencil(123,k,.58),pencil(126,k,0),pencil(126,j,0),pencil(123,j,.58)]})}facets.sort((a,b)=>a.score-b.score);facets.forEach((v,i)=>{set('pencil-body-'+i,v.body);set('pencil-wood-'+i,v.wood);set('pencil-tip-'+i,v.tip);setAttr($('pencil-body-'+i),'fill',v.score>.45?'#c99a5f':v.score>-.1?'#b28248':'#987040');setAttr($('pencil-wood-'+i),'fill',v.score>.45?'#d7b991':'#b9946d')});$('pencil-shadow').setAttribute('d',`M${pt(world(...origin,-6.9))} L${pt(world(origin[0]+124,origin[1]+18,-6.9))}`);$('pencil-shadow').setAttribute('stroke-width',Math.max(1.5,pr.sc*3));
 setStyle(cable,'display','none');setStyle(cable,'opacity',0); // Cable geometry is rendered in the depth-tested model pass.

}
function projectGroundShadow(s,w,h,pr,half,prefix,z){const x=half===0?-50:119,y=-91;const o=pr.point(x,y,z,half),a=pr.point(x+1,y,z,half),b=pr.point(x,y+1,z,half);$(prefix+half).setAttribute('transform',`matrix(${a[0]-o[0]} ${a[1]-o[1]} ${b[0]-o[0]} ${b[1]-o[1]} ${o[0]} ${o[1]})`)}
let overlayProjectionKey='',overlayLegendKey='',overlayCalloutKey='';
function projectLegends(s,w,h){if(!w||!h)return;const cam=camera(s,w,h),L=halfPose(s,0),R=halfPose(s,1),key=[w,h,devicePixelRatio||1,cam.sx,...cam.center,s.az,s.el,s.explode,s.desk,s.focus,s.stack,s.solo,s.wing,L.x,L.y,L.c,L.sn,R.x,R.y,R.c,R.sn].join('|');const legendVisible=Number(legendRoot.style.opacity)>.001,calloutVisible=Number(svg.style.opacity)>.001;const lk=legendVisible?key+'|'+layerNow:'hidden',ck=calloutVisible?key+'|'+calloutKind:'hidden';if(key===overlayProjectionKey&&lk===overlayLegendKey&&ck===overlayCalloutKey)return;const pr=projection(s,w,h);if(key!==overlayProjectionKey){const sh=$('studio-shadows');sh.setAttribute('viewBox',`0 0 ${w} ${h}`);const sha=(1-s.desk)*(1-s.focus)*(1-s.explode/100)*(1-s.stack)*.8*(s.solo?0:1)*(1-.66*(s.wing||0));sh.style.opacity=sha;if(sha>.001)for(let half=0;half<2;half++)projectGroundShadow(s,w,h,pr,half,'studio-shadow-',-6.7);drawDesk(s,w,h,pr);overlayProjectionKey=key}if(lk!==overlayLegendKey){printLegends(s,w,h,pr);overlayLegendKey=lk}if(ck!==overlayCalloutKey){projectCallouts(s,w,h,pr);overlayCalloutKey=ck}}
let visible=-1,scheduled=false;const stage=$('stage'),envs=[...document.querySelectorAll('.env')],topbar=document.querySelector('.topbar');
function showCopy(i){if(visible===i)return;visible=i;const s=scenes[i];$('headline').className='headline '+s.kind;stage.classList.toggle('end',s.kind==='end');for(const [id,k] of [['eyebrow','eyebrow'],['title','title'],['subtitle','sub']]){if($(id).textContent!==s[k])$(id).textContent=s[k];$(id).style.display=s[k]?'':'none'}if(s.layer!==undefined)setLayer(s.layer);calloutKind=s.kind;if(!viewerLive){$('fallback').src='assets/'+(s.explode?'exploded-bright.webp':s.layer!==undefined?'top-bright.webp':s.finish==='dark'?'hero-dark.webp':'hero-bright.webp')}}
// Scroll travel in viewport units: deliberate plateaus, followed by a C2-continuous transition.
const holds=[.21,.65,.54,.44,.38,.54,.42,.54,.45],moves=[1,1.50,1.24,.90,1.08,1.12,.94,1.06];
const travelScale=1.24*3.5; // 3.5 times the V2.22 native scroll distance
const spans=holds.map((v,i)=>v+(moves[i]||0)),total=spans.reduce((a,b)=>a+b,0);let cum=0;const stops=spans.map((v,i)=>{const x=cum;cum+=v;return x});
[...$('track').children].forEach((el,i)=>el.style.height=`${(spans[i]+(i===spans.length-1?1:0))*100*travelScale-(i===spans.length-1?(travelScale-1)*100:0)}svh`);
window.cyphericoScrollStops=stops.map((v,i)=>(v+holds[i]*.5)/total);
const ease=x=>{x=clamp(x);return x*x*x*(x*(6*x-15)+10)};
const sliderDock=$('variant-control'),slider=$('variant-slider'),sliderLabels=$('variant-labels');
let sliderChapter=-1;
function selectVariant(chapter,value){
 chapter.target=chapter.first+value;
 chapter.from=chapter.value;
 chapter.started=performance.now();
 if(reduced)chapter.value=chapter.target;
}
slider.addEventListener('input',()=>{
 const chapter=chapters[sliderChapter],value=Number(slider.value);
 slider.setAttribute('aria-valuetext',chapter.options[value]);
 selectVariant(chapter,value);
 schedule();
});
function advanceVariants(now){
 let active=false;
 for(const chapter of chapters){
  if(chapter.value===chapter.target)continue;
  const duration=640+Math.abs(chapter.target-chapter.from)*140;
  const t=clamp((now-chapter.started)/duration);
  chapter.value=t===1?chapter.target:mix(chapter.from,chapter.target,ease(t));
  active ||= t<1;
 }
 return active;
}
function showSlider(n,t){
 const index=t<.5?n:n+1,chapter=chapters[index];
 const weight=t<.5?1-t:t;
 const alpha=chapter.options?smooth((weight-.60)/.36):0;
 if(alpha>.001&&sliderChapter!==index){
  sliderChapter=index;
  slider.max=chapter.options.length-1;
  slider.value=chapter.target-chapter.first;
  slider.setAttribute('aria-label',chapter.label);
  slider.setAttribute('aria-valuetext',chapter.options[Number(slider.value)]);
  sliderDock.style.setProperty('--segments',chapter.options.length);
  sliderDock.dataset.stops=chapter.options.length;
  sliderLabels.replaceChildren(...chapter.options.map(label=>{
   const element=document.createElement('span');
   element.textContent=label;
   return element;
  }));
 }
 if(alpha>.001){
  const position=chapter.value-chapter.first;
  sliderDock.style.setProperty('--selection',position);
  [...sliderLabels.children].forEach((label,i)=>label.style.setProperty('--selected',1-clamp(Math.abs(position-i))));
 }
 setStyle(sliderDock,'opacity',alpha);
 setStyle(sliderDock,'visibility',alpha>.001?'visible':'hidden');
 sliderDock.style.transform=reduced?'translateX(-50%)':`translate(-50%,${(1-alpha)*9}px)`;
 sliderDock.inert=alpha<.85;
}
// Physical travel, with a short acceleration ramp and a longer deceleration ramp.
function introTravel(x){x=clamp(x);const a=.09,b=.32,n=1-(a+b)*.5;
 if(x<a)return (x*.5-a*Math.sin(Math.PI*x/a)/(2*Math.PI))/n;
 if(x>1-b){const r=1-x;return 1-(r*.5-b*Math.sin(Math.PI*r/b)/(2*Math.PI))/n;}
 return (x-a*.5)/n;
}
let presentationY=scrollY, presentationVelocity=0, lastMotionTime=0;
function scrollMoment(){const max=Math.max(1,$('track').offsetHeight-stage.offsetHeight),p=clamp(presentationY/max)*total;let n=0;while(n<stops.length-1&&p>=stops[n+1])n++;if(n===chapters.length-1)return [n-1,1,1];const raw=clamp((p-stops[n]-holds[n])/moves[n]);return [n,ease(raw),raw]}
// Local refraction follows projected CAD silhouette, without framebuffer readback.
const glassVertices=[[161.887,-56.3,-6.35],[161.887,-55.3,-6.35],[161.95,-57.3,-6.35],[161.963,-54.3,-6.35],[162.1,-58.288,-6.35],[162.325,-59.263,-6.35],[162.625,-60.212,-6.35],[162.812,-43.337,-6.35],[162.912,-42.337,-6.35],[163.0,-61.138,-6.35],[163.088,-41.35,-6.35],[163.438,-62.038,-6.35],[163.963,-62.9,-6.35],[164.537,-63.712,-6.35],[165.188,-64.475,-6.35],[165.887,-65.188,-6.35],[166.637,-65.838,-6.35],[167.45,-66.438,-6.35],[168.3,-66.963,-6.35],[169.188,-67.425,-6.35],[170.1,-67.812,-6.35],[171.05,-68.125,-6.35],[172.025,-68.362,-6.35],[173.012,-68.537,-6.35],[174.0,-68.662,-6.35],[179.863,51.725,-6.35],[180.075,52.7,-6.35],[180.375,53.65,-6.35],[180.738,54.575,-6.35],[181.188,55.475,-6.35],[181.688,56.337,-6.35],[182.262,57.163,-6.35],[182.9,57.925,-6.35],[183.6,58.638,-6.35],[184.35,59.3,-6.35],[185.15,59.913,-6.35],[186.0,60.438,-6.35],[186.875,60.9,-6.35],[187.8,61.3,-6.35],[188.75,61.625,-6.35],[189.713,61.875,-6.35],[190.875,-70.737,-6.35],[191.875,-70.812,-6.35],[192.875,-70.812,-6.35],[193.875,-70.737,-6.35],[194.863,-70.588,-6.35],[195.838,-70.35,-6.35],[205.738,65.763,-6.35],[205.738,65.763,1.25],[206.725,65.987,-6.35],[206.725,65.987,1.25],[207.4,66.088,1.25],[207.5,66.1,1.262],[207.6,66.112,1.288],[207.713,66.125,-6.35],[207.8,66.138,1.363],[207.975,66.15,1.462],[208.363,66.175,1.9],[208.713,66.188,-6.35],[252.463,68.188,-6.35],[253.463,68.2,-6.35],[271.462,68.2,-6.35],[272.462,68.188,-6.35],[273.462,68.112,-6.35],[274.45,67.95,-6.35],[275.425,67.725,-6.35],[276.375,67.425,-6.35],[331.913,-34.35,-6.35],[332.863,47.112,-6.35],[332.875,-34.087,-6.35],[333.788,46.75,-6.35],[333.812,-33.75,-6.35],[334.7,46.337,-6.35],[334.725,-33.337,-6.35],[335.575,45.85,-6.35],[335.6,-32.85,-6.35],[336.413,45.3,-6.35],[336.425,-32.288,-6.35],[337.2,44.688,-6.35],[337.212,-31.675,-6.35],[337.938,44.013,-6.35],[337.95,-31.0,-6.35],[338.613,43.275,-6.35],[338.637,-30.262,-6.35],[339.238,42.5,-6.35],[339.25,-29.475,-6.35],[339.8,41.675,-6.35],[339.812,-28.65,-6.35],[340.288,40.8,-6.35],[340.3,-27.775,-6.35],[340.712,39.888,-6.35],[340.725,-26.875,-6.35],[341.062,-25.938,-6.35],[341.062,38.95,-6.35],[341.337,-24.975,-6.35],[341.337,37.987,-6.35],[341.538,-23.988,-6.35],[341.538,37.013,-6.35],[341.65,-23.0,-6.35],[341.65,36.025,-6.35],[341.7,-22.0,-6.35],[341.7,35.025,-6.35],[161.887,-56.3,5.2],[161.887,-55.3,5.2],[161.95,-57.3,5.2],[161.975,-54.1,5.2],[162.1,-58.288,5.2],[162.262,-50.388,6.0],[162.325,-59.263,5.2],[162.625,-60.212,5.2],[162.812,-48.462,6.4],[162.812,-43.337,6.0],[162.912,-42.337,6.0],[163.0,-61.138,5.2],[163.088,-41.35,6.0],[163.213,-43.362,6.4],[163.312,-42.375,6.4],[163.438,-62.038,5.2],[163.475,-41.413,6.4],[163.963,-62.9,5.2],[164.537,-63.712,5.2],[165.188,-64.475,5.2],[165.887,-65.188,5.2],[166.637,-65.838,5.2],[167.45,-66.438,5.2],[168.3,-66.963,5.2],[169.188,-67.425,5.2],[170.1,-67.812,5.2],[171.05,-68.125,5.2],[172.025,-68.362,5.2],[173.012,-68.537,5.2],[174.0,-68.662,5.2],[179.863,51.725,6.0],[180.075,52.7,6.0],[180.25,51.638,6.4],[180.375,53.65,6.0],[180.463,52.575,6.4],[180.738,53.5,6.4],[180.738,54.575,6.0],[181.1,54.4,6.4],[181.188,55.475,6.0],[181.525,55.275,6.4],[181.688,56.337,6.0],[182.012,56.112,6.4],[182.262,57.163,6.0],[182.575,56.9,6.4],[182.9,57.925,6.0],[183.188,57.65,6.4],[183.6,58.638,6.0],[183.863,58.337,6.4],[184.35,59.3,6.0],[184.588,58.987,6.4],[185.15,59.913,6.0],[185.363,59.562,6.4],[186.0,60.438,6.0],[186.188,60.087,6.4],[186.875,60.9,6.0],[187.037,60.538,6.4],[187.8,61.3,6.0],[187.925,60.913,6.4],[188.75,61.625,6.0],[188.85,61.237,6.4],[189.713,61.875,6.0],[189.787,61.475,6.4],[190.875,-70.737,5.2],[191.875,-70.812,5.2],[192.875,-70.812,5.2],[193.875,-70.737,5.2],[194.863,-70.588,5.2],[195.838,-70.35,5.2],[208.5,66.175,5.7],[208.775,66.2,6.0],[209.15,65.8,6.4],[252.463,68.188,6.0],[252.488,67.787,6.4],[253.463,67.8,6.4],[253.463,68.2,6.0],[271.462,67.8,6.4],[271.462,68.2,6.0],[272.462,67.787,6.4],[272.462,68.188,6.0],[273.438,67.713,6.4],[273.462,68.112,6.0],[274.387,67.562,6.4],[274.45,67.95,6.0],[275.337,67.338,6.4],[275.425,67.725,6.0],[276.262,67.037,6.4],[276.375,67.425,6.0],[331.8,-33.975,6.4],[331.913,-34.35,6.0],[332.725,46.725,6.4],[332.738,-33.712,6.4],[332.863,47.112,6.0],[332.875,-34.087,6.0],[333.65,-33.388,6.4],[333.65,46.375,6.4],[333.788,46.75,6.0],[333.812,-33.75,6.0],[334.525,-32.987,6.4],[334.538,45.975,6.4],[334.7,46.337,6.0],[334.725,-33.337,6.0],[335.375,-32.513,6.4],[335.375,45.5,6.4],[335.575,45.85,6.0],[335.6,-32.85,6.0],[336.175,-31.975,6.4],[336.188,44.975,6.4],[336.413,45.3,6.0],[336.425,-32.288,6.0],[336.95,-31.387,6.4],[336.95,44.375,6.4],[337.2,44.688,6.0],[337.212,-31.675,6.0],[337.663,-30.725,6.4],[337.663,43.725,6.4],[337.938,44.013,6.0],[337.95,-31.0,6.0],[338.312,-30.025,6.4],[338.325,43.013,6.4],[338.613,43.275,6.0],[338.637,-30.262,6.0],[338.913,-29.25,6.4],[338.925,42.25,6.4],[339.238,42.5,6.0],[339.25,-29.475,6.0],[339.462,-28.462,6.4],[339.475,41.45,6.4],[339.8,41.675,6.0],[339.812,-28.65,6.0],[339.938,-27.613,6.4],[339.95,40.6,6.4],[340.288,40.8,6.0],[340.3,-27.775,6.0],[340.35,-26.738,6.4],[340.35,39.725,6.4],[340.675,-25.825,6.4],[340.688,38.812,6.4],[340.712,39.888,6.0],[340.725,-26.875,6.0],[340.95,-24.9,6.4],[340.95,37.875,6.4],[341.062,-25.938,6.0],[341.062,38.95,6.0],[341.137,-23.95,6.4],[341.137,36.938,6.4],[341.25,-22.975,6.4],[341.25,35.975,6.4],[341.3,-22.0,6.4],[341.3,35.0,6.4],[341.337,-24.975,6.0],[341.337,37.987,6.0],[341.538,-23.988,6.0],[341.538,37.013,6.0],[341.65,-23.0,6.0],[341.65,36.025,6.0],[341.7,-22.0,6.0],[341.7,35.025,6.0],[323.062,30.137,11.075],[323.6,30.312,11.037],[322.438,30.413,11.1],[323.175,30.625,11.0],[324.075,29.812,10.988],[324.863,29.7,10.875],[324.425,30.288,10.887],[266.6,50.812,11.037],[265.438,50.913,11.1],[266.175,51.125,11.0],[265.312,51.25,11.037],[260.725,51.05,11.125],[264.012,51.163,11.113],[264.488,51.413,11.037],[263.038,51.175,11.125],[262.188,51.075,11.137],[262.35,51.425,11.062],[261.775,51.2,11.125],[239.65,47.825,11.062],[241.725,48.05,11.125],[220.65,41.825,11.062],[323.062,-7.862,11.075],[323.6,-7.688,11.037],[324.812,-8.588,10.863],[324.075,-8.188,10.988],[324.863,-8.3,10.875],[177.975,-49.075,10.787],[177.775,-49.288,10.713],[177.863,-48.325,10.912],[178.312,-47.9,10.988],[208.863,-8.0,16.5],[208.787,-6.9,16.5],[208.537,-5.825,16.5],[208.137,-4.8,16.5],[207.575,-3.837,16.5],[206.887,-2.975,16.5],[206.075,-2.225,16.5],[205.162,-1.6,16.5],[204.175,-1.113,16.5],[203.113,-0.787,16.5],[202.025,-0.625,16.5],[200.912,-0.625,16.5],[199.825,-0.787,16.5],[198.762,-1.113,16.5],[197.762,-1.6,16.5],[196.85,-2.225,16.5],[196.037,-2.975,16.5],[195.35,-3.837,16.5],[194.8,-4.8,16.5],[194.4,-5.825,16.5],[194.15,-6.9,16.5],[194.062,-8.0,16.5],[194.15,-9.113,16.5],[194.4,-10.188,16.5],[194.8,-11.213,16.5],[195.35,-12.175,16.5],[196.037,-13.037,16.5],[196.85,-13.787,16.5],[197.762,-14.412,16.5],[198.762,-14.9,16.5],[199.825,-15.225,16.5],[200.912,-15.387,16.5],[202.025,-15.387,16.5],[203.113,-15.225,16.5],[204.175,-14.9,16.5],[205.162,-14.412,16.5],[206.075,-13.787,16.5],[206.887,-13.037,16.5],[207.575,-12.175,16.5],[208.137,-11.213,16.5],[208.537,-10.188,16.5],[208.787,-9.113,16.5]];
function glassHull(points){points.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);const chain=p=>{let h=[];for(const v of p){while(h.length>1&&cross(h[h.length-2],h[h.length-1],v)<=0)h.pop();h.push(v)}h.pop();return h};return chain(points).concat(chain(points.reverse()))}
const glass=$('flightGlass'),glassText=$('flightGlassText'),glassOrig=$('designStatement'),glassMist=$('flightMistText');
glassText.querySelector('h2').innerHTML=glassOrig.querySelector('h2').innerHTML;
glassMist.querySelector('h2').innerHTML=glassOrig.querySelector('h2').innerHTML;
function flightCenterY(s,w,h){const pr=projection(s,w,h),a=s.flightRoll*Math.PI/180,c=Math.cos(a),sn=Math.sin(a);let lo=Infinity,hi=-Infinity;for(const v of glassVertices){const p=pr.point(...v,1,0),y=h/2+(p[0]-w/2)*sn+(p[1]-h/2)*c;lo=Math.min(lo,y);hi=Math.max(hi,y)}return (lo+hi)/2}
// Offset the projected convex CAD hull by a constant screen-space distance.
// Rounded joins on the stroked paths keep the optical edge from looking polygonal.
function offsetHull(hull, radius){
 const area=hull.reduce((a,p,i)=>{const q=hull[(i+1)%hull.length];return a+p[0]*q[1]-q[0]*p[1]},0),sign=area>0?1:-1;
 const norm=(p,q)=>{const dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy)||1;return [sign*dy/l,-sign*dx/l]};
 return hull.map((p,i)=>{const a=norm(hull[(i+hull.length-1)%hull.length],p),b=norm(p,hull[(i+1)%hull.length]),d=Math.max(.25,1+a[0]*b[0]+a[1]*b[1]);return [p[0]+radius*(a[0]+b[0])/d,p[1]+radius*(a[1]+b[1])/d]});
}
// Entrance optics: a small raster-composited optical patch, not three live SVG masks.
// Cache the stationary headline, softened versions, and the optical silhouette.
// No model frames are pre-rendered. The same 3D canvas remains in front.
const optic=document.createElement('canvas');optic.id='flightOptics';optic.setAttribute('aria-hidden','true');optic.style.cssText='position:absolute;left:0;top:0;z-index:0;pointer-events:none;visibility:hidden;opacity:0;will-change:transform,opacity;contain:strict';stage.insertBefore(optic,$('modelWrap'));
const oc=optic.getContext('2d',{alpha:true}),optPaper=document.createElement('canvas'),optSource=document.createElement('canvas'),optBlur=document.createElement('canvas'),optFine=document.createElement('canvas');
const optTmp=document.createElement('canvas'),optMaskOuter=document.createElement('canvas'),optMaskInner=document.createElement('canvas'),optRim=document.createElement('canvas');
let opticSourceKey='',opticPoseKey='',opticBounds=null,optD=1,opticShown=false;
function paintStatement(w,h){
 const d=Math.min(2,Math.max(1,devicePixelRatio||1),Math.max(1,Math.sqrt(2400000/(w*h)))),key=[w,h,d].join('|');if(key===opticSourceKey)return;
 opticSourceKey=key;opticPoseKey='';optD=d;
 for(const c of [optPaper,optSource,optBlur,optFine]){c.width=Math.round(w*d);c.height=Math.round(h*d)}
 const c=optSource.getContext('2d');c.setTransform(d,0,0,d,0,0);
 // Match the final paper CSS, then keep text separate so the moving wash is sampled accurately.
 const bg=optPaper.getContext('2d');bg.setTransform(d,0,0,d,0,0);bg.save();bg.translate(w*.39,h*.29);bg.scale(w*.61*Math.SQRT2,h*.71*Math.SQRT2);const g=bg.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'#f7f4eb');g.addColorStop(.52,'#e5e3d8');g.addColorStop(1,'#aeb3a6');bg.fillStyle=g;bg.fillRect(-2,-2,4,4);bg.restore();
 // Use the browser's actual wrapped line positions; no hard-coded phone line breaks.
 const base=stage.getBoundingClientRect(),origin=glassOrig.getBoundingClientRect();
 for(const el of glassOrig.querySelectorAll('h2 span')){
  const style=getComputedStyle(el),node=el.firstChild;if(!node||node.nodeType!==3)continue;
  c.font=`${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;c.fillStyle=style.color;c.textBaseline='alphabetic';c.textAlign='left';if('letterSpacing' in c)c.letterSpacing=style.letterSpacing;
  const range=document.createRange(),lines=[];for(let i=0;i<node.length;i++){range.setStart(node,i);range.setEnd(node,i+1);const r=range.getBoundingClientRect();let line=lines.find(l=>Math.abs(l.top-r.top)<1);if(!line){line={top:r.top,left:r.left,text:''};lines.push(line)}line.text+=node.data[i];line.left=Math.min(line.left,r.left)}
  const m=c.measureText('Hg'),ascent=m.fontBoundingBoxAscent||parseFloat(style.fontSize)*.9;
  c.globalAlpha=1;for(const l of lines)c.fillText(l.text,l.left-base.left,l.top-origin.top+ascent);
 }
 for(const [can,blur] of [[optBlur,4.7],[optFine,.65]]){const x=can.getContext('2d');x.filter=`blur(${blur*d}px)`;x.drawImage(optSource,0,0);x.filter='none'}
}
function cacheOpticPose(s,w,h){
 const key=[w,h,s.az,s.el,s.space,s.zoom,s.focus,s.solo,s.wing,s.flightRoll,s.frameTop,s.frameBottom,s.extraTop,optD].join('|');if(key===opticPoseKey)return;
 const pr=projection(s,w,h),theta=s.flightRoll*Math.PI/180,co=Math.cos(theta),si=Math.sin(theta),rot=p=>[w/2+(p[0]-w/2)*co-(p[1]-h/2)*si,h/2+(p[0]-w/2)*si+(p[1]-h/2)*co];
 const hull=glassHull(glassVertices.map(v=>rot(pr.point(...v,1,0))));if(hull.length<3)return;
 const mobile=w<701,band=mobile?13:24,outer=mobile?26:43,pad=outer+12,d=optD,x0=Math.floor(Math.min(...hull.map(p=>p[0]))-pad),y0=Math.floor(Math.min(...hull.map(p=>p[1]))-pad),x1=Math.ceil(Math.max(...hull.map(p=>p[0]))+pad),y1=Math.ceil(Math.max(...hull.map(p=>p[1]))+pad),bw=x1-x0,bh=y1-y0;
 // Bucket allocation avoids resizing five backing stores for subpixel pose changes.
 const W=Math.ceil(bw*d/64)*64,H=Math.ceil(bh*d/64)*64;for(const can of [optic,optTmp,optMaskOuter,optMaskInner,optRim]){if(can.width!==W)can.width=W;if(can.height!==H)can.height=H}optic.style.width=W/d+'px';optic.style.height=H/d+'px';
 const path=new Path2D();hull.forEach((p,i)=>i?path.lineTo(p[0]-x0,p[1]-y0):path.moveTo(p[0]-x0,p[1]-y0));path.closePath();
 // Smooth finite feather from cached layered strokes; no live SVG Gaussian filters.
 function mask(can,r,feather){const c=can.getContext('2d');c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,W/d,H/d);c.lineJoin='round';c.strokeStyle='#fff';for(let j=10;j>=1;j--){const t=j/10;c.globalAlpha=.065+.12*(1-t);c.lineWidth=2*(r+feather*t);c.stroke(path)}c.globalAlpha=1;c.lineWidth=2*Math.max(1,r-feather*.34);c.stroke(path);c.fillStyle='#fff';c.fill(path)}
 mask(optMaskOuter,outer-5,11);mask(optMaskInner,band-3,5);
 const c=optRim.getContext('2d');c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,W/d,H/d);c.lineJoin='round';
 for(let j=10;j>=1;j--){c.strokeStyle=`rgba(255,253,241,${.023+.018*(1-j/10)})`;c.lineWidth=2*(outer-4+j*.8);c.stroke(path)}
 const grad=c.createLinearGradient(0,0,bw,bh);grad.addColorStop(0,'rgba(255,253,243,.48)');grad.addColorStop(.29,'rgba(247,247,237,.11)');grad.addColorStop(.57,'rgba(177,190,176,.17)');grad.addColorStop(1,'rgba(121,139,131,.30)');c.strokeStyle=grad;c.lineWidth=band*2;c.stroke(path);
 const rim=new Path2D();offsetHull(hull,band*.86).forEach((p,i)=>i?rim.lineTo(p[0]-x0,p[1]-y0):rim.moveTo(p[0]-x0,p[1]-y0));rim.closePath();const light=c.createLinearGradient(0,0,bw,bh);light.addColorStop(0,'rgba(255,254,250,.92)');light.addColorStop(.42,'rgba(248,249,237,.54)');light.addColorStop(.72,'rgba(181,196,184,.42)');light.addColorStop(1,'rgba(255,249,232,.83)');c.strokeStyle=light;c.lineWidth=mobile?1.05:1.45;c.stroke(rim);
 opticBounds={x0,y0,bw,bh,cx:(x0+x1)/2,cy:(y0+y1)/2};opticPoseKey=key;
}
function setFlightGlass(s,w,h,strength,y,alpha){
 if(strength<.015||alpha<.015){if(opticShown){optic.style.visibility='hidden';optic.style.opacity='0';opticShown=false}return}
 paintStatement(w,h);cacheOpticPose(s,w,h);if(!opticBounds)return;
 const {x0,y0,bw,bh,cx,cy}=opticBounds,d=optD,top=y0+y;optic.style.transform=`translate3d(${x0}px,${top}px,0)`;optic.style.opacity=String(clamp(strength*1.3)*alpha);if(!opticShown){opticShown=true;optic.style.visibility='visible'}
 if(top>h||top+bh<0)return;
 const W=optic.width,H=optic.height,tc=optTmp.getContext('2d');oc.setTransform(1,0,0,1,0,0);oc.clearRect(0,0,W,H);
 function patch(src,mask,mag,skew){tc.setTransform(1,0,0,1,0,0);tc.globalCompositeOperation='source-over';tc.clearRect(0,0,W,H);tc.setTransform(d*mag,0,d*skew,d*mag,d*(cx-x0-mag*cx-skew*(cy+y)),d*(cy+y-top-mag*(cy+y)));tc.drawImage(optPaper,0,0,w,h);if(washProgress>0){const top=h*(1-1.34*washProgress),g=tc.createLinearGradient(0,top,0,top+h*.34);g.addColorStop(0,'rgba(215,209,197,0)');g.addColorStop(.25,'rgba(215,209,197,.16)');g.addColorStop(.65,'rgba(215,209,197,.73)');g.addColorStop(1,'#d7d1c5');tc.fillStyle=g;tc.fillRect(0,Math.max(0,top),w,Math.max(0,h-Math.max(0,top)))}tc.globalAlpha=1-.17*recessionProgress;tc.drawImage(src,0,-Math.min(32,h*.035)*recessionProgress,w,h);tc.globalAlpha=1;tc.setTransform(1,0,0,1,0,0);tc.globalCompositeOperation='destination-in';tc.drawImage(mask,0,0);tc.globalCompositeOperation='source-over';oc.drawImage(optTmp,0,0)}
 // Both source images are cached. Only two small masked blits and one rim blit move.
 patch(optBlur,optMaskOuter,1+.023*strength,0);patch(optFine,optMaskInner,1+.115*strength,-.036*strength);oc.drawImage(optRim,0,0);
}

let previousStoryFrame='',fixedFlight=null;
const flightWrap=$('modelWrap'),arrivalWash=$('arrivalWash');let washProgress=0;
// Translate a static full-width feathered colour field; no moving radial bloom.
function arrivalCue(n,raw,w,h){
 const active=n===1&&!reduced;
 // Use un-clamped chapter time, including the statement hold. The colour field
 // starts before the model moves and follows its own cosine ramp to full coverage.
 const p=clamp(presentationY/Math.max(1,$('track').offsetHeight-stage.offsetHeight))*total;
 const phase=(p-stops[1]-holds[1])/moves[1];
 const u=clamp((phase+.30)/1.04);
 washProgress=active?.5-.5*Math.cos(Math.PI*u):0;
 setStyle(arrivalWash,'opacity',active&&washProgress>0?1:0);
 if(active)setStyle(arrivalWash,'transform',`translate3d(0,${(1-washProgress)*100}%,0)`);
}

// Let the colour lead; the text retreats just before the model enters, and
// reaches its final position shortly before the model's ascent ends at .81.
let recessionProgress=0;
function statementRecession(raw,h,alpha=1){
 const p=reduced?0:ease((raw-.08)/.68),el=$('designStatement');
 recessionProgress=p;
 setStyle(el,'transform',`translate3d(0,${-Math.min(32,h*.035)*p}px,0)`);
 setStyle(el,'opacity',alpha*(1-.17*p));
}
function flightComposite(raw,w,h,baseY){
 statementRecession(raw,h);
 const modelY=baseY+h*(1-ease(raw/.81)),strength=ease((raw-.15)/.27)*(1-ease((raw-.72)/.25));
 flightWrap.style.transform=`translate3d(0%,${modelY}px,0) rotate(${state.flightRoll}deg)`;
 // No live drop-shadow filter during ascent: rim is baked into the optical layer.
 setFlightGlass(state,w,h,strength,modelY,1);
 renderRequest('hold');
}

function update(){scheduled=false;const viewportW=stage.clientWidth,viewportH=stage.clientHeight;let [n,t,raw]=scrollMoment();if(reduced){t=t<.5?0:1;raw=t}arrivalCue(n,raw,viewportW,viewportH);const aIndex=chapters[n].value,bIndex=chapters[n+1].value;
const storyFrame=[n,raw,aIndex,bIndex,innerWidth,innerHeight,devicePixelRatio||1,viewerLive].join('|');if(storyFrame===previousStoryFrame)return;previousStoryFrame=storyFrame;const introOut=n===0,introIn=n===1;
const fixedKey=[innerWidth,innerHeight,devicePixelRatio||1,viewerLive].join('|');
const fixedNow=introIn&&!reduced&&raw<=.55;
if(fixedNow&&fixedFlight&&fixedFlight.key===fixedKey){flightComposite(raw,fixedFlight.w,fixedFlight.h,fixedFlight.baseY);return}
fixedFlight=null;flightWrap.classList.toggle('intro-flight',introIn&&!reduced&&raw<.99);if(introIn&&!reduced)t=ease((raw-.59)/.41);const a=sceneAt(aIndex),b=sceneAt(bIndex),i=Math.round(introOut&&raw<1?aIndex:t<.5?aIndex:bIndex),s=scenes[i];
showCopy(i);
showSlider(n,t);
const copyView=t<.5?a:b;
const copyProgress=isConnection(copyView.first)?0:copyView.t;
const copyFade=smooth(Math.abs(2*copyProgress-1));
const fade=reduced?1:1-.91*Math.sin(Math.PI*t)**4;
for(const k of ['az','el','space','explode','zoom'])state[k]=mix(a[k],b[k],t);
state.focus=mix(a.focus,b.focus,t);
state.xray=a.first.kind==='sound'?(reduced?1-t:1-ease(raw/.78)):b.first.kind==='sound'?(introIn?smooth((raw-.72)/.28):smooth((t-.17)/.78)):0;
const mobile=innerWidth<701;
const amount=kind=>mix(sceneAmount(a,isKind(kind)),sceneAmount(b,isKind(kind)),t);
const isAnnot=scene=>scene.kind==='sound'||scene.kind==='assembly',annot=mix(sceneAmount(a,isAnnot),sceneAmount(b,isAnnot),t);
const soundToDesk=a.first.kind==='sound'&&isConnection(b.first);
const wired=sceneAmount(a,isKind('wired')),nextWired=sceneAmount(b,isKind('wired'));
state.cacheAcoustic=false;
state.desk=amount('wired')+amount('wireless');
state.wireless=amount('wireless');
state.unwind=state.desk>0?state.wireless/state.desk:1;
state.wireAlpha=smooth((t-.84)/.16)*nextWired+(1-smooth(t/.72))*wired;
state.stack=mobile?amount('layer'):0;
if(mobile){const layerAmount=amount('layer');state.zoom*=mix(mix(.91,1,layerAmount),.84,annot)*mix(1,1.18,state.desk);}
// Flight is a reversible, local accent in the introductory transition only.
// Rotate real geometry, then ease back into the established acoustic camera.
state.wing=introIn&&!reduced?1-ease((raw-.55)/.42):0;
state.solo=introIn?1:0;
if(introIn&&!reduced){const entry=1-ease((raw-.60)/.40);state.az=mix(state.az,-1.12,entry);state.el=mix(state.el,.36,entry);}
state.flightRoll=state.wing*(mobile?37:48);
state.light=blend(a.light,b.light,t);
state.finish=s.finish;
state.materials={};
function finishColor(view,j){return blend(rgb(finishes[view.first.finish][j]),rgb(finishes[view.last.finish][j]),view.t)}
for(const [j,k] of ['case','cap','knob'].entries()){
 state.materials[k]=[blend(finishColor(a,j),finishColor(b,j),t),j===2?1:0,j===2?.31:j===0?.49:.37,j===0?1:j===1?2:0];
}
state.materials.foam=[rgb('#49443f'),0,.96,3];
state.materials.gasket=[blend(rgb('#75543a'),rgb('#bd8048'),amount('sound')*.95),0,.95,0];
// Composite each backdrop in its existing stacking order with its share of the view.
let covered=0;
for(let k=0;k<envs.length;k++){
 const weight=mix(sceneAmount(a,scene=>scene.env===k),sceneAmount(b,scene=>scene.env===k),t);
 covered+=weight;
 setStyle(envs[k],'opacity',introIn&&!reduced?(k===0?1:0):weight>0?weight/covered:0);
}
state.held=layerTriggers.map((_,half)=>{
 const held=scene=>scene.layer===3||scene.layer===half+1;
 return mix(sceneAmount(a,held),sceneAmount(b,held),t);
});
const dark=mix(sceneAmount(a,scene=>scene.dark),sceneAmount(b,scene=>scene.dark),t);
stage.style.setProperty('--ink',hex(blend(rgb('#272c26'),rgb('#f0f1e8'),dark)));
stage.style.setProperty('--dock-paper',hex(blend(rgb('#e4e2d7'),rgb('#343f3a'),dark)));
stage.style.setProperty('--muted',hex(blend(rgb('#555d50'),rgb('#c4d0c4'),dark)));
legendRoot.style.opacity=viewerLive?amount('layer')*copyFade*smooth((state.el-1.12)/.40):0;
svg.style.opacity=viewerLive?Math.pow(annot,2)*fade*(soundToDesk&&!reduced?1-smooth(raw/.72):1):0;$('shadow').style.opacity=.14*(1-state.explode/100)*(1-state.focus)*(1-state.stack)*(1-state.desk);const end=amount('end'),hero=amount('hero');// Intro: translate the hero and incoming typography by the actual document travel.
// The next composition enters from below, above the typography in stacking order.
const statementEl=$('designStatement'),headline=$('headline'),H=viewportH;
const statementAlpha=introOut?1:introIn?1-smooth((raw-.65)/.21):0;
const introProgress=introOut?(reduced?raw:introTravel(raw)):0;
const statementY=introOut?(1-introProgress)*H:0;
let modelY=introOut?-introProgress*H:introIn?(1-ease(raw/.81))*H:0;
$('modelWrap').style.opacity=1-end*.07;
statementEl.style.transform=`translate3d(0,${statementY}px,0)`;
statementEl.style.opacity=statementAlpha;if(introIn&&!reduced){statementRecession(raw,H,statementAlpha);}else recessionProgress=0;
// Narrow, silhouette-derived optical rim. The typography is never distorted globally.
const flightStrength=introIn&&!reduced?ease((raw-.15)/.27)*(1-ease((raw-.72)/.25)):0;
const flightCanvas=$('model');
flightCanvas.classList.remove('flight-lit');
statementEl.style.visibility=statementAlpha>.001&&(!introOut||raw>.001)?'visible':'hidden';statementEl.setAttribute('aria-hidden',statementAlpha<.5||(introOut&&raw<.65)?'true':'false');
const copyY=copyProgress<.5?-7*(1-copyFade):7*(1-copyFade);
headline.style.transform=`translate3d(0,${introOut?-introProgress*H:copyY}px,0)`;
headline.style.opacity=introOut?1:introIn?smooth((raw-.80)/.20):fade*copyFade;
if(introIn)svg.style.opacity=viewerLive?smooth((raw-.88)/.12):0;
const open=amount('open');state.directSegment=n>=2?n:null;state.directT=t;state.directA=aIndex;state.directB=bIndex;state.directW=viewportW;state.directH=viewportH;const frameTop=mix(a.top,b.top,t)+(mobile?3-state.desk*4:0),frameBottom=mix(a.bottom,b.bottom,t)+(mobile?3+open*23+state.desk*8:0);const wrap=$('modelWrap');state.frameTop=mix(frameTop*(1-state.desk)/100,.14,state.wing);state.frameBottom=mix(frameBottom/100,.14,state.wing);state.extraTop=frameTop*state.desk*viewportH/100;wrap.style.top='0%';wrap.style.bottom='0%';wrap.style.left='0%';wrap.style.right='0%';if(introIn&&!reduced){const w=viewportW,h=viewportH;const destination={...state,az:b.az,el:b.el,space:b.space,focus:1,solo:1,wing:0,flightRoll:0,frameTop:(b.top+(mobile?3:0))/100,frameBottom:(b.bottom+(mobile?3:0))/100,extraTop:0};const endY=flightCenterY(destination,w,h),baseY=endY-flightCenterY(state,w,h);modelY=baseY+h*(1-ease(raw/.81));if(fixedNow)fixedFlight={key:fixedKey,w,h,baseY};}
wrap.style.transform=`translate3d(0,${modelY}px,0) rotate(${state.flightRoll}deg)`;stage.classList.toggle('sound-scene',s.kind==='sound');
const assemblyLegend=$('assembly-legend'),assemblyAlpha=mobile&&viewerLive?Math.pow(amount('assembly'),3)*fade:0;
setStyle(assemblyLegend,'opacity',assemblyAlpha);
assemblyLegend.setAttribute('aria-hidden',assemblyAlpha<.5?'true':'false');$('soundlegend').style.opacity=mobile&&viewerLive?(introIn?smooth((raw-.88)/.12):Math.pow(amount('sound'),3)*fade):0;wrap.style.setProperty('--edge-fade',state.focus>.5?'clamp(22px,4vw,46px)':'clamp(14px,2.1vw,34px)');topbar.style.opacity=introOut?1:hero+end;topbar.style.visibility=(introOut?raw<1:hero+end>.02)?'visible':'hidden';topbar.style.transform=`translate3d(0,${introOut?-introProgress*H:0}px,0)`;const source=$('sourceflow'),signup=$('signup');// The contribution flow has its own monotonic envelope, not the heading swap fade.
const sourceAlpha=a.first.kind==='open'?1-smooth(raw/.68):b.first.kind==='open'?smooth((raw-.42)/.58):0;setStyle(source,'opacity',sourceAlpha);setStyle(source,'visibility',sourceAlpha>.001?'visible':'hidden');source.inert=sourceAlpha<.9;source.setAttribute('aria-hidden',sourceAlpha<.9?'true':'false');signup.style.opacity=end*fade;signup.style.visibility=end>.05?'visible':'hidden';signup.inert=end<.9;signup.setAttribute('aria-hidden',end<.9?'true':'false');if(open>.8&&typeof loadCommits==='function')loadCommits();const credits=$('credits');credits.style.opacity=end*fade;credits.style.visibility=end>.8?'visible':'hidden';if(fixedNow&&raw<=.15){paintStatement(viewportW,viewportH);cacheOpticPose(state,viewportW,viewportH);}setFlightGlass(state,viewportW,viewportH,flightStrength,modelY,statementAlpha);renderRequest(true);}
// Time-based critically damped presentation spring. Native scroll remains authoritative;
// no intercepted wheel or touch events, no artificial double momentum on trackpads.
// Exact integration avoids frame-rate-dependent oscillation, even in the CPU renderer.
function motionFrame(now){
 const target=scrollY,dt=lastMotionTime?clamp((now-lastMotionTime)/1000,0,.16):1/60;lastMotionTime=now;
 const max=Math.max(0,$('track').offsetHeight-stage.offsetHeight),gap=target-presentationY;
 if(reduced){presentationY=target;presentationVelocity=0;}
 else{
  // Exact critically damped spring: heavier, longer glide, with continuous velocity on reversal.
  const x=-gap,omega=5.1,v=presentationVelocity,k=v+omega*x,e=Math.exp(-omega*dt);
  const speedLimit=stage.clientHeight*5;
  const next=target+(x+k*dt)*e;
  const step=clamp(next-presentationY,-speedLimit*dt,speedLimit*dt);
  const bounded=clamp(presentationY+step,0,max);
  presentationVelocity=bounded===presentationY+step?clamp((v-omega*k*dt)*e,-speedLimit,speedLimit):0;
  presentationY=bounded;
  if(Math.abs(target-presentationY)<Math.min(.35,Math.max(0,speedLimit*dt-Math.abs(step)))&&Math.abs(presentationVelocity)<3){presentationY=target;presentationVelocity=0;}
 }
 const variantsMoving=advanceVariants(now);
 update();
 if(!reduced&&(variantsMoving||presentationY!==target||presentationVelocity!==0||scrollY!==target))schedule();else lastMotionTime=0;
}
function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(motionFrame)}}
window.addEventListener('scroll',schedule,{passive:true});
window.addEventListener('resize',()=>{presentationY=scrollY;presentationVelocity=0;lastMotionTime=0;schedule()});
window.addEventListener('pageshow',()=>{
 window.scrollTo({top:0,behavior:'instant'});
 presentationY=0;presentationVelocity=0;lastMotionTime=0;
 schedule();
});
document.addEventListener('visibilitychange',()=>{if(!document.hidden){presentationY=scrollY;presentationVelocity=0;lastMotionTime=0;schedule()}});
update();schedule();

// Only nudge visitors who stay on the opening frame for ten seconds.
const scrollCue=$('scrollcue');
let scrollCueTimer;
function postponeScrollCue(){
 clearTimeout(scrollCueTimer);
 scrollCue.classList.remove('is-visible');
 if(document.hidden||scrollY>2||!stage.classList.contains('presented'))return;
 scrollCueTimer=setTimeout(()=>{
  if(!document.hidden&&scrollY<=2)scrollCue.classList.add('is-visible');
 },10000);
}
const cuePresentation=new MutationObserver(()=>{
 if(!stage.classList.contains('presented'))return;
 cuePresentation.disconnect();
 postponeScrollCue();
});
cuePresentation.observe(stage,{attributes:true,attributeFilter:['class']});
window.addEventListener('scroll',postponeScrollCue,{passive:true});
window.addEventListener('pageshow',postponeScrollCue);
document.addEventListener('visibilitychange',postponeScrollCue);

// Magnetic settling: native scrolling remains in control throughout the gesture.
// Only after input/momentum becomes quiet, pull toward a nearby composition.
(()=>{if(reduced)return;let timer=0,raf=0,armed=false,touch=false,lastInput=0,settling=false,origin=0,gestureDelta=0;const scrollMax=()=>Math.max(1,$('track').offsetHeight-stage.offsetHeight);
function cancel(){clearTimeout(timer);if(raf)cancelAnimationFrame(raf);raf=0;settling=false}
function anchors(){const max=scrollMax();return [0,...window.cyphericoScrollStops.slice(1,-1).map(x=>x*max),max]}
function settle(){if(!armed||touch||settling||document.hidden)return;const y=scrollY;const target=anchors().reduce((a,b)=>Math.abs(a-y)<=Math.abs(b-y)?a:b);const delta=target-y,dist=Math.abs(delta),travel=Math.abs(gestureDelta)>Math.abs(y-origin)?gestureDelta:y-origin;if(Math.abs(travel)>85&&Math.sign(delta)!==Math.sign(travel)){armed=false;return}if(dist<7||dist>Math.min(innerHeight*.78,690)){armed=false;return}armed=false;settling=true;const start=performance.now(),duration=clamp(440+dist*.48,460,760);function step(now){const t=clamp((now-start)/duration),e=ease(t);const next=Math.round(y+delta*e);if(next!==scrollY)window.scrollTo({top:next,behavior:"instant"});if(t<1)raf=requestAnimationFrame(step);else{raf=0;settling=false}}raf=requestAnimationFrame(step)}
function wait(){clearTimeout(timer);if(armed&&!touch&&!settling)timer=setTimeout(settle,245)}
function input(delta=0){const now=performance.now();if(!armed||now-lastInput>300){origin=scrollY;gestureDelta=0}gestureDelta+=delta;cancel();armed=true;lastInput=now;wait()}
window.addEventListener('wheel',e=>{if(!e.ctrlKey)input(e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1))},{passive:true});sliderDock.addEventListener('pointerdown',()=>{cancel();armed=false});window.addEventListener('touchstart',e=>{cancel();if(sliderDock.contains(e.target)){armed=false;return}origin=scrollY;gestureDelta=0;armed=true;touch=true},{passive:true});window.addEventListener('touchend',()=>{touch=false;wait()},{passive:true});window.addEventListener('touchcancel',()=>{touch=false;armed=false;cancel()},{passive:true});window.addEventListener('keydown',e=>{if(e.target.closest('input,textarea,button,a')||e.altKey||e.metaKey||e.ctrlKey)return;if(['ArrowUp','ArrowDown','PageUp','PageDown',' ','Home','End'].includes(e.key)){if(e.key==='Home'||e.key==='End'){armed=false;cancel()}else input((e.key==='ArrowUp'||e.key==='PageUp'||(e.key===' '&&e.shiftKey))?-100:100)} });window.addEventListener('scroll',()=>{if(!settling)wait()},{passive:true});window.addEventListener('resize',()=>{armed=false;cancel()});document.addEventListener('visibilitychange',()=>{armed=false;cancel()});})();

window.cyphericoMotion=()=>({position:presentationY,target:scrollY,velocity:presentationVelocity});
