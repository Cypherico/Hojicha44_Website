(()=>{'use strict';
let canvas=$('model');
const stage=$('stage');
let pending=false,drawRAF=0,firstDraw=true,previousLayer=-9,previousCallout='',previousLegends=false,previousAnnotations=false,previous='',backend=null,nextCpuDraw=0;
const stats={renderer:'loading',triangles:BATCHES.reduce((n,b)=>n+b[6]/3,0),drawCalls:0,frames:0,lastMs:0};window.cyphericoRenderStats=stats;
const defaults={trace_top:['#47795b',0,.60],trace_bottom:['#3c694e',0,.65],jack_body:['#30332f',0,.65],cable_rubber:['#383b36',0,.8],encoder_body:['#272a28',0,.65],nano_mask:['#171b1c',0,.55],nano_traces:['#393128',0,.7],ceramic:['#655b48',0,.6],power_frame:['#353738',0,.55],power_lever:['#7b342d',0,.63],plate:['#526273',.43,.38],substrate:['#29493b',0,.7],mask:['#28674f',0,.48],component:['#252b26',.1,.6],gold:['#ae9252',.65,.29],silk:['#c2c5a8',0,.75],metal:['#969e98',.8,.34],switch:['#d0c5a8',0,.56],stem:['#c05c3c',0,.48],foam:['#4c4a45',0,.96],gasket:['#3c443a',0,.95]};const mats=Object.fromEntries(Object.entries(defaults).map(([k,v])=>[k,[rgb(v[0]),v[1],v[2],0]]));
const decode=s=>Uint8Array.fromBase64?Uint8Array.fromBase64(s):Uint8Array.from(atob(s),c=>c.charCodeAt(0));const caseLight=CASE_LIGHT.map(decode);const groups=BATCHES.map(([half,mat,offset,kind,v,f,count,nv],index)=>({half,mat,offset,kind,v:decode(v),f:decode(f),count,nv,ao:decode(BAKED_LIGHT[index])})).flatMap(group=>group.mat==='cap'?splitLayerCap(group):[group]);
// Caps in each half are packed consecutively with identical mesh topology.
function splitLayerCap(group){
 const caps=legendObjects.filter(cap=>cap[1]===group.half);
 const slot=caps.findIndex(cap=>cap[8]===layerTriggers[group.half]);
 const verticesPerCap=group.nv/caps.length,indicesPerCap=group.count/caps.length;
 if(slot<0||!Number.isInteger(verticesPerCap)||!Number.isInteger(indicesPerCap))return [group];
 const faces=new Uint32Array(group.f.buffer,group.f.byteOffset,group.count);
 // Keep the original batch if a future export changes its layout.
 if(faces.some((vertex,i)=>Math.floor(vertex/verticesPerCap)!==Math.floor(i/indicesPerCap)))return [group];
 const slice=(from,to,trigger=false)=>{
  const v0=from*verticesPerCap,v1=to*verticesPerCap;
  const indices=faces.slice(from*indicesPerCap,to*indicesPerCap);
  for(let i=0;i<indices.length;i++)indices[i]-=v0;
  return {...group,v:group.v.slice(v0*12,v1*12),f:new Uint8Array(indices.buffer),ao:group.ao.slice(v0*2,v1*2),nv:v1-v0,count:indices.length,trigger};
 };
 const pieces=[];
 if(slot>0)pieces.push(slice(0,slot));
 pieces.push(slice(slot,slot+1,true));
 if(slot+1<caps.length)pieces.push(slice(slot+1,caps.length));
 return pieces;
}
// Low-poly flexible cables with integrated tapered connector boots. World-space vertices,
// exact port datums, and the same depth buffer as the product. No SVG underlay.
for(const [half,mat,offset,kind,v,f,count,nv] of PCB_TRACES)groups.push({half,mat,offset,kind,v:decode(v),f:decode(f),count,nv,ao:new Uint8Array(nv*2).fill(230)});
const cableRings=40,cableSides=12,cableMeshes=[];
for(let j=0;j<2;j++){const nv=cableRings*cableSides+2,ix=[];for(let i=0;i<cableRings-1;i++)for(let k=0;k<cableSides;k++){const a=i*cableSides+k,b=i*cableSides+(k+1)%cableSides,c=a+cableSides,d=b+cableSides;ix.push(a,b,c,b,d,c)}for(let k=0;k<cableSides;k++){ix.push(nv-2,(k+1)%cableSides,k);ix.push(nv-1,(cableRings-1)*cableSides+k,(cableRings-1)*cableSides+(k+1)%cableSides)}const g={half:0,mat:'cable_rubber',offset:0,kind:'cable',dynamic:true,v:new Uint8Array(nv*12),f:new Uint8Array(new Uint32Array(ix).buffer),count:ix.length,nv,ao:new Uint8Array(nv*2).fill(255)};cableMeshes.push(g);groups.push(g)}
function cableItems(s){const alpha=s.wireAlpha||0,u=s.unwind||0;if(alpha<.003||u>.995)return [];const xyz=(h,x,y,z)=>[...poseXY(s,h,x,y),z],vadd=(a,b,k=1)=>a.map((x,i)=>x+b[i]*k),sub=(a,b)=>a.map((x,i)=>x-b[i]),norm=a=>{let l=Math.hypot(...a)||1;return a.map(x=>x/l)},lerp3=(a,b,t)=>a.map((x,i)=>mix(x,b[i],t)),bez=(a,b,c,d,t)=>a.map((x,i)=>(1-t)**3*x+3*(1-t)**2*t*b[i]+3*(1-t)*t*t*c[i]+t**3*d[i]);
const L=xyz(0,134.55,-22,2.50),R=xyz(1,184.95,-22,2.50),ld=norm(sub(xyz(0,145,-22,2.50),L)),rd=norm(sub(xyz(1,174,-22,2.50),R)),U=xyz(0,118,49.95,5.3),ud=norm(sub(xyz(0,118,60,5.3),U));
const le=vadd(L,ld,11),re=vadd(R,rd,11),ue=vadd(U,ud,11),host=[-390,111,-4.5];
const trrs=t=>t<.20?lerp3(L,le,t/.20):t>.80?lerp3(re,R,(t-.80)/.20):bez(le,vadd(le,ld,8),vadd(re,rd,8),re,(t-.20)/.60);
const usb=t=>t<.08?lerp3(U,ue,t/.08):bez(ue,vadd(ue,ud,44),[14,116,-4.5],host,(t-.08)/.92);
const out=[];for(const [j,fn] of [trrs,usb].entries()){const g=cableMeshes[j],a=new Int16Array(g.v.buffer),r=smooth(u/.96),begin=j===0?r*.5:r,end=j===0?1-r*.5:1,fade=smooth(alpha)* (1-smooth((u-.77)/.225));if(end-begin<.002||fade<.002)continue;const write=(i,p,n)=>{for(let k=0;k<3;k++){a[i*6+k]=Math.round(p[k]*80);a[i*6+3+k]=Math.round(n[k]*32767)}};for(let i=0;i<cableRings;i++){const t=mix(begin,end,i/(cableRings-1)),p=fn(t),dir=norm(sub(fn(Math.min(1,t+.0005)),fn(Math.max(0,t-.0005)))),side=norm([-dir[1],dir[0],0]),up=norm([dir[1]*side[2]-dir[2]*side[1],dir[2]*side[0]-dir[0]*side[2],dir[0]*side[1]-dir[1]*side[0]]);const neck=j===0?Math.min(t,1-t):t;const boot=j===0?mix(3.05,1.0,smooth((neck-.115)/.075)):mix(3.25,1.15,smooth((neck-.044)/.032));const radius=boot*fade;for(let k=0;k<cableSides;k++){const th=2*Math.PI*k/cableSides,n=vadd(side.map(x=>x*Math.cos(th)),up,Math.sin(th));write(i*cableSides+k,vadd(p,n,radius),n)}if(i===0)write(g.nv-2,p,dir.map(x=>-x));if(i===cableRings-1)write(g.nv-1,p,dir)}out.push({g,x:0,y:0,z:0,pivot:0,c:1,sn:0,mat:mats.cable_rubber,bottom:false,cover:false})}return out}
function plan(s){const ex=s.explode/100,focus=s.focus||0,poses=[halfPose(s,0),halfPose(s,1)];const items=groups.filter(g=>!g.dynamic&&(!s.solo||g.half===1)).map(g=>{const bottom=g.mat==='case'&&g.offset===-52,cover=g.mat==='case'&&g.offset===100;const {x,y,pivot,c,sn}=poses[g.half];
 const base=s.materials[g.mat]||mats[g.mat]||mats.component,held=g.trigger?(s.held?.[g.half]||0):0;
 const mat=held?[blend(base[0],rgb('#d7aa6b'),held*.53),base[1],base[2]]:base;
 return {g,held,x,y,z:g.offset*ex+acousticLift(g.mat,g.offset,focus),pivot,c,sn,mat,bottom,cover}});return items.concat(cableItems(s))}
// Immutable model-space bounds; conservative frustum rejection for both backends.
for(const g of groups){if(g.dynamic)continue;const a=new Int16Array(g.v.buffer,g.v.byteOffset,g.nv*6),lo=[Infinity,Infinity,Infinity],hi=[-Infinity,-Infinity,-Infinity];for(let j=0;j<a.length;j+=6)for(let k=0;k<3;k++){const q=a[j+k]/80;if(q<lo[k])lo[k]=q;if(q>hi[k])hi[k]=q}g.bounds={center:lo.map((x,k)=>(x+hi[k])*.5),extent:lo.map((x,k)=>(hi[k]-x)*.5)}}
function visibleItems(f){const [rx,ry,rz]=f.right,[ux,uy,uz]=f.up;return f.items.filter(i=>{if(i.g.dynamic)return true;const {center:b,extent:e}=i.g.bounds,[bx,by,bz]=b,[ex,ey,ez]=e;const x=i.pivot+(bx-i.pivot)*i.c-by*i.sn+i.x-f.center[0],y=(bx-i.pivot)*i.sn+by*i.c+i.y-f.center[1],z=bz+i.z-f.center[2];const px=rx*x+ry*y+rz*z,py=ux*x+uy*y+uz*z;const dx=Math.abs(rx*i.c+ry*i.sn)*ex+Math.abs(-rx*i.sn+ry*i.c)*ey+Math.abs(rz)*ez,dy=Math.abs(ux*i.c+uy*i.sn)*ex+Math.abs(-ux*i.sn+uy*i.c)*ey+Math.abs(uz)*ez;return Math.abs(px)<=f.sx*.5+dx+2*f.sx/f.w&&Math.abs(py)<=f.sy*.5+dy+2*f.sy/f.h})}
// Keep switches, controller, encoder, PCB and gaskets installed. Remove only keycaps and dial to expose the mounting system.
function sectionItems(f){return f.items.filter(i=>i.g.half===1&&i.g.kind!=='cable'&&!i.bottom&&!i.cover&&!['cap','knob'].includes(i.g.mat))}
function shellItems(f){return f.items.filter(i=>i.g.half===1&&(i.bottom||i.cover))}
function reveal(focus){return smooth((focus-.10)/.82)}
function request(immediate=false){
 if(immediate==='hold')return; // The intro is moving a previously rendered canvas.
 if(immediate===true&&backend){
  if(pending)cancelAnimationFrame(drawRAF);
  draw();
  return;
 }
 if(!pending&&backend){pending=true;drawRAF=requestAnimationFrame(draw)}
}
renderRequest=request;
// Use the display backing size whenever the model is still.
function displayScale(w,h){
 return Math.min(Math.max((devicePixelRatio||1)*1.15,1.45),2.5,Math.sqrt(10000000/(w*h)));
}
function draw(){pending=false;const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;const s=state,cpu=stats.renderer==='WebAssembly CPU';const cam=camera(s,w,h),hasCable=(s.wireAlpha||0)>=.003&&(s.unwind||0)<=.995;const left=halfPose(s,0),right=halfPose(s,1);const key=[w,h,devicePixelRatio||1,cam.sx,...cam.center,left.x,left.y,left.c,left.sn,right.x,right.y,right.c,right.sn,s.az,s.el,s.space,s.explode,s.zoom,s.focus,s.xray||0,s.stack,s.wing||0,s.solo||0,s.desk||0,s.wireless||0,hasCable?(s.unwind||0):0,hasCable?(s.wireAlpha||0):0,s.extraTop||0,s.openCrop||0,s.frameTop||0,s.frameBottom||0,...s.light,...(s.held||[]),...['case','cap','knob'].flatMap(k=>s.materials[k]?.[0]||[])].map(x=>Math.round(x*10000)).join(',');const changed=key!==previous;
const start=performance.now();
if(changed&&cpu&&start<nextCpuDraw){request();return}
const legendsVisible=Number(legendRoot.style.opacity)>.001,annotationsVisible=Number(svg.style.opacity)>.001;if(changed||layerNow!==previousLayer||calloutKind!==previousCallout||legendsVisible!==previousLegends||annotationsVisible!==previousAnnotations){projectLegends(s,w,h);previousLayer=layerNow;previousCallout=calloutKind;previousLegends=legendsVisible;previousAnnotations=annotationsVisible}if(!changed)return;
previous=key;
const {sx,sy,center}=cam,a=s.az,e=s.el,ca=Math.cos(a),sa=Math.sin(a),se=Math.sin(e),ce=Math.cos(e),frame={w,h,sx,sy,center,ca,sa,se,ce,eye:[sa*ce,-ca*ce,se],right:[ca,sa,0],up:[-sa*se,ca*se,ce],focus:s.focus||0,xray:s.xray||0,cacheAcoustic:!!s.cacheAcoustic,solo:s.solo||0,unbake:Math.max(s.focus||0,smooth(s.explode/65)),halfShift:s.space*.5,light:s.light,items:plan(s)};frame.items=visibleItems(frame);if(frame.xray<.001&&s.explode<.001){const priority=i=>i.g.mat==='cap'||i.g.mat==='knob'?0:i.cover?1:2;frame.items.sort((a,b)=>priority(a)-priority(b))}try{backend(frame)}catch(err){console.error('Rendering failed:',err);if(stats.renderer==='WebGL2'){backend=null;previous='';cpu().catch(fail);return}fail(err);return}if(firstDraw){firstDraw=false;viewerLive=true;canvas.classList.add('ready');stage.classList.add('live');schedule();requestAnimationFrame(()=>stage.classList.add('presented'))}stats.frames++;stats.drawCalls=frame.items.length;stats.triangles=frame.items.reduce((n,i)=>n+i.g.count/3,0);stats.lastMs=performance.now()-start;
if(cpu)nextCpuDraw=start+Math.max(32,stats.lastMs*1.35);
stats.backingPixels=canvas.width*canvas.height;}
function ready(name,fn){backend=fn;stats.renderer=name;new ResizeObserver(request).observe(canvas);request();schedule()}
function gpu(){let gl;try{gl=canvas.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:true,powerPreference:'high-performance'})}catch{}if(!gl)return false;
const vertex=`#version 300 es
precision highp float;layout(location=0) in vec3 p;layout(location=1) in vec3 n;layout(location=2) in vec2 baked;uniform vec3 shift,right,up,eye,center;uniform vec2 scale,rotation;uniform float pivot;out vec3 N,P,Q;out vec2 visibility;void main(){visibility=baked;Q=p/80.;vec2 d=Q.xy-vec2(pivot,0.);P=vec3(vec2(rotation.x*d.x-rotation.y*d.y,rotation.y*d.x+rotation.x*d.y)+vec2(pivot,0.),Q.z)+shift;N=vec3(rotation.x*n.x-rotation.y*n.y,rotation.y*n.x+rotation.x*n.y,n.z)/32767.;vec3 v=P-center;gl_Position=vec4(dot(v,right)*scale.x,dot(v,up)*scale.y,-dot(v,eye)/550.,1.);}`;
const fragment=`#version 300 es
precision highp float;
in vec3 N,P,Q;in vec2 visibility;uniform vec3 color,eye,lightTint;uniform float metal,rough,cut,unbake,material,halfIndex,cover,held;uniform highp sampler2D caseLightMap,microMap;out vec4 outColor;
// Linear-light studio shading. Analytic, broad softboxes in reflection space;
// precomputed visibility removes the need for a live shadow-map pass.
vec3 srgb(vec3 c){return mix(c*12.92,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(vec3(.0031308),c));}
vec3 linear(vec3 c){return mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(vec3(.04045),c));}
float softbox(vec3 r,vec3 d,float spread,float softness){return smoothstep(spread-softness,spread+softness,dot(r,d));}
void main(){
vec3 n=normalize(N),v=normalize(eye);
// Textured surfaces use a mip-filtered triplanar finish. Exposed
// electronics and polished metal don't need the texture or bump samples.
vec2 tex=vec2(.5);
if(material>=1.&&material<=3.){
 vec3 weight=pow(abs(n),vec3(6.));
 weight/=max(dot(weight,vec3(1.)),.001);
 float scale=material==1.?.48:material==2.?1.5:1.;
 tex=texture(microMap,Q.yz*scale).rg*weight.x+texture(microMap,Q.xz*scale).rg*weight.y+texture(microMap,Q.xy*scale).rg*weight.z;
 float height=(tex.r-.5)*(material==1.?.018:material==2.?.006:.028);
 vec3 dx=dFdx(P),dy=dFdy(P),r1=cross(dy,n),r2=cross(n,dx);
 float det=dot(dx,r1);
 if(abs(det)>1e-8)n=normalize(abs(det)*n-sign(det)*(dFdx(height)*r1+dFdy(height)*r2));
}
float surfaceRough=clamp(rough+(tex.g-.5)*(material==1.?.17:.10),.12,.98);vec3 key=normalize(vec3(-.44,-.385,.811)),fill=normalize(vec3(.55,.60,.58)),rim=normalize(vec3(.8,-.12,.42));
vec2 vis=mix(visibility,vec2(1.),unbake*.88);float ao=mix(1.,vis.x,.92),direct=mix(1.,vis.y,.68);if(cover>.5){vec2 uv=(Q.xy-vec2(-30.+188.*halfIndex,-78.))/vec2(190.,156.);float shadow=texture(caseLightMap,clamp(uv,0.,1.)).r;direct*=1.-shadow*.70*smoothstep(5.8,6.38,Q.z)*(1.-unbake);}
vec3 albedo=linear(color);float nv=max(dot(n,v),0.);float k=max(dot(n,key),0.),f=max(dot(n,fill),0.),r=max(dot(n,rim),0.);
// The mipmapped finish already carries tonal grain at the correct scale.
albedo*=1.+(tex.g-.5)*(material==1.?.13:material==2.?.027:.045);
vec3 refl=reflect(-v,n);float sm=.12+surfaceRough*.35;
float primary=softbox(refl,key,.88-surfaceRough*.12,sm),secondary=softbox(refl,fill,.91-surfaceRough*.10,sm),strip=softbox(refl,rim,.96-surfaceRough*.08,sm*.75);
vec3 env=vec3(.105,.115,.12)+vec3(1.25,1.13,1.01)*primary+vec3(.48,.58,.68)*secondary+vec3(.72,.79,.83)*strip;
env*=.68+.32*smoothstep(-.6,.7,refl.z);if(material==4.){float brush=abs(sin(atan(Q.y+8.,Q.x-(halfIndex<.5?117.97:201.47))*6.));env+=vec3(.50)*pow(max(n.z,0.),8.)*(.72+.28*brush);}
vec3 F0=mix(vec3(.042),albedo,metal);float fres=pow(1.-nv,5.);vec3 F=F0+(1.-F0)*fres;
vec3 irradiance=vec3(.20,.21,.23)*ao+vec3(1.05,.99,.89)*k*direct+vec3(.16,.20,.24)*f*ao+vec3(.27,.33,.38)*r*ao;
irradiance+=held*vec3(.12,.065,.022)*(.45+.55*k)*ao;
if(material==2.){irradiance*=.70+.30*smoothstep(.12,.88,n.z);}
vec3 diffuse=albedo*(1.-metal)*(1.-F)*irradiance;vec3 reflection=env*F*mix(.70,1.,ao)*(1.-surfaceRough*.25);
// Preserve highlights with a neutral filmic shoulder rather than clipping individual channels.
// Area-broadened microfacet lobe, in addition to the reflected studio panels.
vec3 h=normalize(key+v);float nh=max(dot(n,h),0.),vh=max(dot(v,h),0.);float a2=pow(surfaceRough*surfaceRough+.10,2.);float denom=nh*nh*(a2-1.)+1.;float D=a2/(3.14159265*denom*denom);float kk=pow(surfaceRough+1.,2.)/8.;float G=(nv/(nv*(1.-kk)+kk))*(k/(k*(1.-kk)+kk));vec3 Fs=F0+(1.-F0)*pow(1.-vh,5.);vec3 specDirect=Fs*(D*G/max(4.*nv,.15))*direct*.48;
if(material==2.){float shoulder=smoothstep(.22,.55,n.z)*(1.-smoothstep(.62,.93,n.z));reflection+=vec3(.035,.033,.030)*shoulder*primary*ao;}
vec3 result=(diffuse+reflection+specDirect)*lightTint;float peak=max(result.r,max(result.g,result.b));result/=1.+max(0.,peak-.68)*.85;
outColor=vec4(clamp(srgb(result),0.,1.),1.);}`;
function shader(type,source){const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s}let pr;try{pr=gl.createProgram();gl.attachShader(pr,shader(gl.VERTEX_SHADER,vertex));gl.attachShader(pr,shader(gl.FRAGMENT_SHADER,fragment));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr));gl.useProgram(pr)}catch(e){console.warn(e);return false}const u=Object.fromEntries('shift right up eye center scale color lightTint metal rough cut rotation pivot unbake material halfIndex cover held caseLightMap microMap'.split(' ').map(k=>[k,gl.getUniformLocation(pr,k)]));for(const g of groups){g.vao=gl.createVertexArray();gl.bindVertexArray(g.vao);const v=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,v);g.vbo=v;gl.bufferData(gl.ARRAY_BUFFER,g.v,g.dynamic?gl.DYNAMIC_DRAW:gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.SHORT,false,12,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,3,gl.SHORT,false,12,6);const ao=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,ao);gl.bufferData(gl.ARRAY_BUFFER,g.ao,gl.STATIC_DRAW);gl.enableVertexAttribArray(2);gl.vertexAttribPointer(2,2,gl.UNSIGNED_BYTE,true,2,0);const f=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,f);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,g.f,gl.STATIC_DRAW)}gl.bindVertexArray(null);const caseTextures=caseLight.map(buf=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,384,320,0,gl.RED,gl.UNSIGNED_BYTE,buf);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return t});const microTex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,microTex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RG8,256,256,0,gl.RG,gl.UNSIGNED_BYTE,decode(MATERIAL_MAP));gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.REPEAT);gl.generateMipmap(gl.TEXTURE_2D);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LESS);gl.enable(gl.CULL_FACE);gl.cullFace(gl.BACK);gl.clearColor(0,0,0,0);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);stats.samples=gl.getParameter(gl.SAMPLES);canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();if(stats.renderer==='WebGL2'){backend=null;previous='';cpu().catch(fail)}},{once:true});// Opaque default framebuffer for all normal scenes; independent MSAA targets for the cutaway.
const quad=gl.createProgram();gl.attachShader(quad,shader(gl.VERTEX_SHADER,`#version 300 es
out vec2 uv;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);uv=p;gl_Position=vec4(p*2.-1.,0.,1.);}`));gl.attachShader(quad,shader(gl.FRAGMENT_SHADER,`#version 300 es
precision highp float;in vec2 uv;uniform sampler2D fullTex,sectionTex,shellTex;uniform float amount;out vec4 outColor;void main(){vec4 a=amount<1.?texture(fullTex,uv):vec4(0.),b=texture(sectionTex,uv),g=texture(shellTex,uv);float opacity=mix(.49,.15,b.a);vec3 tint=vec3(.55,.66,.64);g.rgb=mix(g.rgb,tint*g.a,.40);g*=opacity;vec4 x=g+b*(1.-g.a);outColor=mix(a,x,amount);}`));gl.linkProgram(quad);if(!gl.getProgramParameter(quad,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(quad));const uq={a:gl.getUniformLocation(quad,'fullTex'),b:gl.getUniformLocation(quad,'sectionTex'),g:gl.getUniformLocation(quad,'shellTex'),amount:gl.getUniformLocation(quad,'amount')};const qvao=gl.createVertexArray();let targets=null;
let acousticGPUKey="";function release(){acousticGPUKey="";if(!targets)return;for(const t of targets.views){gl.deleteTexture(t.tex);gl.deleteFramebuffer(t.fb)}gl.deleteFramebuffer(targets.ms);gl.deleteRenderbuffer(targets.color);gl.deleteRenderbuffer(targets.depth);targets=null}
function makeTargets(W,H){release();const views=[];for(let k=0;k<3;k++){const tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,W,H,0,gl.RGBA,gl.UNSIGNED_BYTE,null);const fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0);if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Incomplete colour framebuffer');views.push({tex,fb})}const ms=gl.createFramebuffer(),color=gl.createRenderbuffer(),depth=gl.createRenderbuffer(),samples=Array.from(gl.getInternalformatParameter(gl.RENDERBUFFER,gl.RGBA8,gl.SAMPLES)).filter(x=>x<=4&&Array.from(gl.getInternalformatParameter(gl.RENDERBUFFER,gl.DEPTH_COMPONENT24,gl.SAMPLES)).includes(x)).sort((a,b)=>b-a)[0]||0;gl.bindFramebuffer(gl.FRAMEBUFFER,ms);gl.bindRenderbuffer(gl.RENDERBUFFER,color);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,samples,gl.RGBA8,W,H);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.RENDERBUFFER,color);gl.bindRenderbuffer(gl.RENDERBUFFER,depth);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,samples,gl.DEPTH_COMPONENT24,W,H);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,depth);if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Incomplete depth framebuffer');targets={W,H,views,ms,color,depth};}
ready('WebGL2',f=>{const dpr=displayScale(f.w,f.h);const W=Math.round(f.w*dpr),H=Math.round(f.h*dpr);if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H}gl.viewport(0,0,W,H);gl.useProgram(pr);gl.uniform3fv(u.right,f.right);gl.uniform3fv(u.up,f.up);gl.uniform3fv(u.eye,f.eye);gl.uniform3fv(u.center,f.center);gl.uniform2f(u.scale,2/f.sx,2/f.sy);gl.uniform3fv(u.lightTint,f.light);gl.uniform1f(u.unbake,f.unbake);gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,microTex);gl.uniform1i(u.microMap,3);gl.uniform1i(u.caseLightMap,2);let boundHalf=-1;gl.disable(gl.BLEND);gl.enable(gl.DEPTH_TEST);gl.enable(gl.CULL_FACE);gl.depthMask(true);gl.depthFunc(gl.LESS);gl.colorMask(true,true,true,true);
const drawItem=(i,cut)=>{gl.uniform1f(u.held,i.held||0);gl.uniform3f(u.shift,i.x,i.y,i.z);gl.uniform2f(u.rotation,i.c,i.sn);gl.uniform1f(u.pivot,i.pivot);gl.uniform3fv(u.color,i.mat[0]);gl.uniform1f(u.metal,i.mat[1]);gl.uniform1f(u.rough,i.mat[2]);gl.uniform1f(u.material,i.g.mat==='case'?1:i.g.mat==='cap'?2:['foam','gasket','cable_rubber'].includes(i.g.mat)?3:i.g.mat==='knob'?4:0);gl.uniform1f(u.halfIndex,i.g.half);gl.uniform1f(u.cover,i.cover?1:0);if(boundHalf!==i.g.half){gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,caseTextures[i.g.half]);boundHalf=i.g.half}gl.uniform1f(u.cut,cut);gl.bindVertexArray(i.g.vao);if(i.g.dynamic){gl.bindBuffer(gl.ARRAY_BUFFER,i.g.vbo);gl.bufferSubData(gl.ARRAY_BUFFER,0,i.g.v)}gl.drawElements(gl.TRIANGLES,i.g.count,gl.UNSIGNED_INT,0)};
const amount=reveal(f.xray);if(!f.cacheAcoustic||amount===0)acousticGPUKey="";if(amount===0){gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);for(const i of f.items)drawItem(i,0);stats.passes=1;return}
if(!targets||targets.W!==W||targets.H!==H)makeTargets(W,H);const render=(index,items)=>{gl.bindFramebuffer(gl.FRAMEBUFFER,targets.ms);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);for(const i of items)drawItem(i,0);gl.bindFramebuffer(gl.READ_FRAMEBUFFER,targets.ms);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,targets.views[index].fb);gl.blitFramebuffer(0,0,W,H,0,0,W,H,gl.COLOR_BUFFER_BIT,gl.NEAREST)};const cacheKey=f.cacheAcoustic?W+'|'+H:'';const cached=cacheKey&&cacheKey===acousticGPUKey;
if(!cached){if(amount<1||cacheKey)render(0,f.items);render(1,sectionItems(f));render(2,shellItems(f));acousticGPUKey=cacheKey;}gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.disable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);gl.useProgram(quad);gl.bindVertexArray(qvao);for(let j=0;j<3;j++){gl.activeTexture(gl.TEXTURE0+j);gl.bindTexture(gl.TEXTURE_2D,targets.views[j].tex)}gl.uniform1i(uq.a,0);gl.uniform1i(uq.b,1);gl.uniform1i(uq.g,2);gl.uniform1f(uq.amount,amount);gl.drawArrays(gl.TRIANGLES,0,3);stats.passes=cached?0:(amount<1||cacheKey?3:2);});return true}
async function cpu(){// A native WebAssembly rasterizer, not JavaScript per-pixel loops. No motion blur or frame interpolation.
let c=canvas,ctx=c.getContext('2d',{alpha:true});if(!ctx){c=canvas.cloneNode(false);canvas.replaceWith(c);canvas=c;ctx=c.getContext('2d',{alpha:true})}const {instance}=await WebAssembly.instantiate(decode(RASTER_WASM),{});const ex=instance.exports,mem=ex.memory;let ptr=Number(ex.__heap_base.value);const alloc=n=>{const p=(ptr+15)&~15;ptr=p+n;return p};for(const g of groups){g.vp=alloc(g.v.length);g.fp=alloc(g.f.length);g.ap=alloc(g.ao.length)}const casePtr=caseLight.map(buf=>alloc(buf.length));const scratch=alloc(Math.max(...groups.map(g=>g.nv))*36),pix=ptr;
const grow=capacity=>{if(capacity>mem.buffer.byteLength)mem.grow(Math.ceil((capacity-mem.buffer.byteLength)/65536))};
grow(pix);
let bytes=new Uint8Array(mem.buffer);
for(const g of groups){bytes.set(g.v,g.vp);bytes.set(g.f,g.fp);bytes.set(g.ao,g.ap)}
caseLight.forEach((buf,i)=>bytes.set(buf,casePtr[i]));
let image=null,frameWidth=0,frameHeight=0,acousticCPUKey="";
ready('WebAssembly CPU',f=>{
 const amount=reveal(f.xray),acoustic=amount>0;
 const scale=Math.min(2.5,3200/f.w,2000/f.h,Math.sqrt(4000000/(f.w*f.h)),
   Math.max(1.5,devicePixelRatio||1));
 const W=Math.max(2,Math.round(f.w*scale)),H=Math.max(2,Math.round(f.h*scale));
 // Opaque views need only colour and depth. Reserve extra buffers when
 // the cutaway actually needs them, and preserve the mesh addresses.
 const size=W*H*4,depth=pix+size,ghostPix=depth+size,ghostDepth=ghostPix+size,
   shellPix=ghostDepth+size,fullPix=shellPix+size;
 grow(acoustic?fullPix+size:ghostPix);
 const reallocated=bytes.buffer!==mem.buffer;
 if(reallocated)bytes=new Uint8Array(mem.buffer);
 if(W!==frameWidth||H!==frameHeight||reallocated){
  if(W!==frameWidth||H!==frameHeight){frameWidth=W;frameHeight=H;c.width=W;c.height=H}
  image=new ImageData(new Uint8ClampedArray(mem.buffer,pix,size),W,H);
 }
 const render=(p,items)=>{ex.begin(p,depth,scratch,W,H,f.ca,f.sa,f.se,f.ce,W/f.sx,...f.center,0,0,ghostPix,ghostDepth);for(const i of items){if(i.g.dynamic)bytes.set(i.g.v,i.g.vp);const color=i.mat[0].map((v,k)=>v*f.light[k]*255);ex.draw(i.g.vp,i.g.fp,i.g.nv,i.g.count,i.x,i.y,i.z,...color,i.mat[1],1,0,0,i.c,i.sn,i.pivot,i.g.ap,f.unbake,i.mat[2],casePtr[i.g.half],i.g.half,i.cover?1:0,i.g.mat==='case'?1:i.g.mat==='cap'?2:i.g.mat==='knob'?4:0)}};if(!f.cacheAcoustic||amount===0)acousticCPUKey="";if(amount===0){render(pix,f.items);ex.aa(pix,depth,W,H);stats.passes=1}else{const cacheKey=f.cacheAcoustic?W+'|'+H:'';const cached=cacheKey&&acousticCPUKey===cacheKey;if(!cached){if(cacheKey)render(fullPix,f.items);else if(amount<1)render(pix,f.items);render(ghostPix,sectionItems(f));render(shellPix,shellItems(f));acousticCPUKey=cacheKey;}if(cacheKey&&amount<1)bytes.copyWithin(pix,fullPix,fullPix+W*H*4);ex.merge(pix,ghostPix,shellPix,W,H,amount);ex.aa(pix,depth,W,H);stats.passes=cached?0:(amount<1||cacheKey?3:2)}ctx.putImageData(image,0,0)});if(c!==canvas){c.classList.add('ready');new ResizeObserver(request).observe(c)}}
function fail(e){console.error(e);stats.renderer='unavailable';stage.classList.remove('live');stage.classList.add('unavailable','presented')}try{if(!gpu())cpu().catch(fail)}catch(e){console.warn('WebGL initialization failed',e);cpu().catch(fail)}})();
