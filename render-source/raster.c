#include <stdint.h>
#define sqrtf __builtin_sqrtf
#define fabsf __builtin_fabsf
#define floorf __builtin_floorf
#define ceilf __builtin_ceilf
#define MAX(a,b) ((a)>(b)?(a):(b))
#define MIN(a,b) ((a)<(b)?(a):(b))
static inline float clamp(float x,float a,float b){return MIN(b,MAX(a,x));}
static inline float smooth(float x){x=clamp(x,0,1);return x*x*(3-2*x);}
static inline float p4(float x){x*=x;return x*x;}
static inline float p8(float x){return p4(x*x);}
static inline float p16(float x){return p8(x*x);}
static float *depth;static uint32_t *pixels;static int W,H;static float ca,sa,se,ce,sc,cx,cy,cz,focus,halfshift;static float *q;
__attribute__((export_name("begin"))) void begin(uint32_t *p,float *d,float *scratch,int w,int h,float a,float b,float s,float c,float scale,float x,float y,float z,float fo,float hs){pixels=p;depth=d;q=scratch;W=w;H=h;ca=a;sa=b;se=s;ce=c;sc=scale;cx=x;cy=y;cz=z;focus=fo;halfshift=hs;for(int i=0;i<w*h;i++){p[i]=0;d[i]=-1e9f;}}
__attribute__((export_name("draw"))) void draw(const int16_t *v,const uint32_t *f,int nv,int nf,float tx,float ty,float tz,float r,float g,float b,float metal,float alpha,int cut,int shell){
 if(alpha<.003f)return;float hx=-.44f+sa*ce,hy=-.385f-ca*ce,hz=.811f+se,hm=1/sqrtf(hx*hx+hy*hy+hz*hz);hx*=hm;hy*=hm;hz*=hm;float crop=smooth((focus-.42f)/.58f);int trans=alpha<.999f||(cut&&crop>.001f);float world=1.f/80,normal=1.f/32767;float minX=1e9f,maxX=-1e9f,minY=1e9f,maxY=-1e9f;
 for(int i=0;i<nv;i++){const int16_t *p=v+i*6;float wx=p[0]*world+tx,wy=p[1]*world+ty,xx=wx-cx,yy=wy-cy,zz=p[2]*world+tz-cz,nx=p[3]*normal,ny=p[4]*normal,nz=p[5]*normal;float k=MAX(0,-.44f*nx-.385f*ny+.811f*nz),fill=MAX(0,.52f*nx+.60f*ny+.60f*nz),rim=MAX(0,.8f*nx-.12f*ny+.42f*nz);float hi=MAX(0,hx*nx+hy*ny+hz*nz),fr=p4(1-clamp(nx*sa*ce-ny*ca*ce+nz*se,0,1));float studio=1.f+.095f*clamp((wy+25.f)/85.f,-1,1)-.055f*clamp((wx-145.f)/160.f,-1,1);float l=(.36f+.57f*k+.14f*fill+.12f*rim)*studio;float spec=(.060f+.28f*metal)*(metal>.3f?p16(hi):p8(hi))+.028f*fr;float *o=q+8*i;o[0]=W*.5f+(ca*xx+sa*yy)*sc;o[1]=H*.5f-(-sa*se*xx+ca*se*yy+ce*zz)*sc;o[2]=sa*ce*xx-ca*ce*yy+se*zz;o[3]=l;o[4]=spec;o[5]=wx;o[6]=wy;minX=MIN(minX,o[0]);maxX=MAX(maxX,o[0]);minY=MIN(minY,o[1]);maxY=MAX(maxY,o[1]);}
 if(maxX<0||maxY<0||minX>=W||minY>=H)return;
 for(int i=0;i<nf;i+=3){const float *a=q+8*f[i],*bb=q+8*f[i+1],*c=q+8*f[i+2];float ax=a[0],ay=a[1],bx=bb[0],by=bb[1],cx=c[0],cy=c[1];float den=(by-cy)*(ax-cx)+(cx-bx)*(ay-cy);if(den>=-.015f)continue; // corrected winding; front-facing surfaces only
 int x0=MAX(0,(int)floorf(MIN(ax,MIN(bx,cx)))),x1=MIN(W-1,(int)ceilf(MAX(ax,MAX(bx,cx)))),y0=MAX(0,(int)floorf(MIN(ay,MIN(by,cy)))),y1=MIN(H-1,(int)ceilf(MAX(ay,MAX(by,cy))));if(x0>x1||y0>y1)continue;float inv=1/den,da=(by-cy)*inv,db=(cy-ay)*inv;float dya=(cx-bx)*inv,dyb=(ax-cx)*inv;float wa0=da*(x0+.5f-cx)+dya*(y0+.5f-cy),wb0=db*(x0+.5f-cx)+dyb*(y0+.5f-cy);float dz1=a[2]-c[2],dz2=bb[2]-c[2],dl1=a[3]-c[3],dl2=bb[3]-c[3],ds1=a[4]-c[4],ds2=bb[4]-c[4];
 for(int y=y0;y<=y1;y++,wa0+=dya,wb0+=dyb){float lo=0,hi=x1-x0,eps=.00015f;float vals[3]={wa0,wb0,1-wa0-wb0},ds[3]={da,db,-da-db};for(int k=0;k<3;k++){if(ds[k]>1e-8f)lo=MAX(lo,(-eps-vals[k])/ds[k]);else if(ds[k]<-1e-8f)hi=MIN(hi,(-eps-vals[k])/ds[k]);else if(vals[k]<-eps){lo=1;hi=0;break;}}int xl=MAX(x0,x0+(int)ceilf(lo)),xr=MIN(x1,x0+(int)floorf(hi));if(xl>xr)continue;float wa=wa0+da*(xl-x0),wb=wb0+db*(xl-x0);int j=y*W+xl;for(int x=xl;x<=xr;x++,j++,wa+=da,wb+=db){if(wa<-.00015f||wb<-.00015f||wa+wb>1.00015f)continue;float z=c[2]+wa*dz1+wb*dz2;if(z<=depth[j]+.0005f)continue;float op=alpha;if(cut&&crop>.001f){float wx=c[5]+wa*(a[5]-c[5])+wb*(bb[5]-c[5]),wy=c[6]+wa*(a[6]-c[6])+wb*(bb[6]-c[6]);float mask=smooth((wx-(248+halfshift))/9)*smooth((wy+8)/3)*smooth((31-wy)/9);op*=1-crop*(1-mask);if(op<.003f)continue;}float l=c[3]+wa*dl1+wb*dl2,sp=c[4]+wa*ds1+wb*ds2;float rr=clamp(r*l+255*sp,0,255),gg=clamp(g*l+255*sp,0,255),bl=clamp(b*l+255*sp,0,255);if(!trans||op>.999f){depth[j]=z;pixels[j]=(uint32_t)rr|((uint32_t)gg<<8)|((uint32_t)bl<<16)|0xff000000u;}else{uint32_t old=pixels[j];float oa=(old>>24)/255.f,aout=op+oa*(1-op),fac=oa*(1-op);if(aout<.001f)continue;pixels[j]=(uint32_t)((rr*op+(old&255)*fac)/aout)|((uint32_t)((gg*op+((old>>8)&255)*fac)/aout)<<8)|((uint32_t)((bl*op+((old>>16)&255)*fac)/aout)<<16)|((uint32_t)(aout*255)<<24);if(!shell)depth[j]=z;}}}
 }
}

__attribute__((export_name("aa"))) void aa(uint32_t *p,uint32_t *copy,int w,int h){int count=w*h;for(int i=0;i<count;i++)copy[i]=p[i];for(int y=1;y<h-1;y++)for(int x=1;x<w-1;x++){int i=y*w+x;uint32_t c=copy[i],n[4]={copy[i-1],copy[i+1],copy[i-w],copy[i+w]};unsigned a=c>>24;if(a==255){int t=0;for(int k=0;k<4;k++)t+=(n[k]>>24)==0;if(t)p[i]=(c&0xffffffu)|((255u-27u*t)<<24);}else if(a==0){unsigned r=0,g=0,b=0,kc=0;for(int k=0;k<4;k++)if((n[k]>>24)==255){r+=n[k]&255;g+=(n[k]>>8)&255;b+=(n[k]>>16)&255;kc++;}if(kc)p[i]=(r/kc)|((g/kc)<<8)|((b/kc)<<16)|((kc*27u)<<24);}}}
