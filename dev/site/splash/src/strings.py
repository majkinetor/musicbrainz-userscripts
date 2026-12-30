# step 9: the four strings. Each is bent along its centre line (strc.npz); light moves, the grain stays on the wall. delta(t,var) -> change of the output window WIN
import os,json,numpy as np
from PIL import Image,ImageDraw
from scipy import ndimage as ndi
from scipy.spatial import cKDTree
from scipy.interpolate import PchipInterpolator
s=1776*1.02/3555; sx,sy=int(round(3555*s))/3555,int(round(2358*s))/2358; B=(1700,0,3555,1500)      # everything here is in the string frame, see canvas.py
from canvas import sox as ox,soy as oy,OW,OH
T=16.; TAU=2*np.pi
OFF=set(filter(None,os.environ.get('OFF','').split(',')))      # strings left out: the wide video leaves s4 out, long_string.py draws it whole there
ss=lambda x,a,b:(lambda u:u*u*(3-2*u))(np.clip((x-a)/(b-a),0,1)); g1=lambda a,q:ndi.gaussian_filter1d(a,q,axis=0,mode='nearest')
def even(c):                                # smooth line, even 3 px steps
    c=np.r_[c[:1],g1(c,4)[1:-1],c[-1:]]; a=np.r_[0,np.cumsum(np.hypot(*np.diff(c,axis=0).T))]; q=np.linspace(0,a[-1],int(a[-1]/3)); return np.c_[np.interp(q,a,c[:,0]),np.interp(q,a,c[:,1])]
C0={k:even(v) for k,v in np.load('strc.npz').items()}; R0,R1=52.,78.                   # light is taken up to R0, fading out at R1
over=lambda a,b:a+b*(1-a[...,3:])
def prep():
    f=json.load(open('layers_s.json'))[24]; a=np.asarray(Image.open(f).convert('RGBA').crop(B)).astype(np.float32)/255; S=np.dstack([a[...,:3]*a[...,3:],a[...,3]]); H,W=S.shape[:2]
    m=np.ones((H,W),bool)
    for c in C0.values(): i=np.round(c-[B[0],B[1]]).astype(int); i=i[(i[:,0]>=0)&(i[:,0]<W)&(i[:,1]>=0)&(i[:,1]<H)]; m[i[:,1],i[:,0]]=False
    d=ndi.distance_transform_edt(m); grain=(d>5)&(a[...,3]>0)&(a[...,2]>.72*a[...,0])&(ndi.gaussian_filter(S[...,0]-S[...,2],1.5)<.05); k=(~grain).astype(np.float32); w=ndi.gaussian_filter(k,1.6); fl=np.stack([ndi.gaussian_filter(S[...,c]*k,1.6)/np.maximum(w,.02) for c in range(4)],-1)
    L=np.where(grain[...,None],fl,S)*(1-ss(d,R0,R1))[...,None].astype(np.float32); G=S*(grain|(d>R1-10))[...,None]; und=np.load('und.npy').astype(np.float32)
    if OFF:                                  # their grain goes with them
        q=np.stack(np.mgrid[0:H,0:W][::-1],-1)[a[...,3]>0]+[B[0],B[1]]; n=np.concatenate([np.full(len(c),k in OFF) for k,c in C0.items()]); e,i=cKDTree(np.concatenate(list(C0.values()))).query(q); g=G[a[...,3]>0]; g[n[i]&(e<160)]=0; G[a[...,3]>0]=g
    U=over(G,np.dstack([und,np.ones((H,W),np.float32)]))[...,:3]
    P=sum(np.asarray(Image.open(json.load(open('layers_s.json'))[i]).convert('RGBA').crop(B))[...,3]>0 for i in(25,26))>0
    z=(P|(S[...,3]>0)).astype(np.float32); z=np.clip(ndi.gaussian_filter(ndi.maximum_filter(z,9),2)*1.02,0,1)*ss(np.arange(W)+B[0],1866,1896)[None]; bg=np.load('bgs.npy',mmap_mode='r')[B[1]:B[3],B[0]:B[2]].astype(np.float32); U=bg+(U-bg)*z[...,None]     # changed only by the strings and the paper
    np.save('str_light.npy',L.astype(np.float32)); np.save('str_under.npy',U.astype(np.float32)); return L,U
if not os.path.exists('str_light.npy'): prep()
L=np.load('str_light.npy'); U=np.load('str_under.npy')
PAD=60; LF=np.stack([ndi.spline_filter(np.pad(ndi.gaussian_filter(L[...,c],.8),PAD,mode='edge'),3,output=np.float32) for c in range(4)])
# window in the video
wx0=int(np.ceil(B[0]*s-ox))+20; WIN=np.s_[0:int(B[3]*s-oy)-6,wx0:OW]; wh,ww=WIN[0].stop,OW-wx0
def rz(a): return np.stack([np.asarray(Image.fromarray(a[...,c]).resize((ww,wh),Image.LANCZOS,box=((wx0+ox)/sx-B[0],oy/sy,(wx0+ox+ww)/sx-B[0],(oy+wh)/sy))) for c in range(a.shape[-1])],-1)
UO=rz(U); BO=rz(np.load('bgs.npy',mmap_mode='r')[B[1]:B[3],B[0]:B[2]].astype(np.float32))
_h=np.load('hers.npy',mmap_mode='r')[B[1]:B[3],B[0]:B[2]].astype(np.float32); FREE=(1-np.clip(ndi.gaussian_filter(ndi.maximum_filter(rz(_h[...,None])[...,0]*(1.),21),3)*1.2,0,1))[...,None]
class Str: pass
def tang(c,q=7): g=g1(np.gradient(c,axis=0),q); return g/np.hypot(*g.T)[:,None]
ST={}
for k,c in C0.items():
    if k in OFF: continue
    o=Str(); o.c=c; o.n=len(c); o.st=np.hypot(*np.diff(c,axis=0).T).mean(); o.a=np.arange(o.n)*o.st; o.u=np.linspace(0,1,o.n); o.t=tang(c); g=g1(np.gradient(c,axis=0),2); o.th=np.unwrap(np.arctan2(g[:,1],g[:,0])); o.kap=np.gradient(g1(o.th,10)); o.env=ss(o.a,15,300); ST[k]=o
PH=dict(s1=0.,s2=1.7,s3=3.6,s4=5.1)
def per(*k): k=np.array(k,float); return PchipInterpolator(np.r_[k[:,0]-T,k[:,0],k[:,0]+T],np.tile(k[:,1],3))
# nearest string: curious first, then backs away when the robot flies in and takes its pictures
REACH=per((.5,0),(2.0,.3),(2.75,.3),(4.55,-.78),(5.3,-.86),(7.1,-.62),(8.6,-.70),(9.8,-.82),(12.4,-.12),(13.6,0)); RV=np.array([-165.,14.])
def bend(k,t,var):
    o=ST[k]; p=PH[k]; w=TAU/T; short=dict(s1=1.,s2=1.5,s3=.95,s4=1.2)[k]
    if var=='a':   ph=np.radians(short*(2.6*np.sin(2*w*t+p-1.2*o.u)+1.2*np.sin(w*t+2.1*p)))*o.env+np.radians(short*7)*o.u**2*np.sin(2*w*t+p-2.4*o.u-.9)            # sways as a whole, the end comes later
    elif var=='b': ph=np.radians(9.5)*o.env*(.55+.45*o.u)*np.sin(TAU*o.a/640.-3*w*t+p)+np.radians(1.2*short)*o.env*np.sin(w*t+p)                                         # a wave runs along it into the ship
    else:          e=.17*(1.25 if k=='s2' else 1)*ss(o.u,.25,.95); ph=np.cumsum(o.kap*e*np.sin(2*w*t+p-1.0*o.u))+np.radians(1.6*short)*o.env*np.sin(w*t+2*p)                  # the ends curl in and open again
    r=float(REACH(t%T)) if k=='s1' else 0.
    if r<0: ph=ph+np.cumsum(o.kap*.10*(-r)*ss(o.u,.55,.95))
    a=np.arctan2(o.t[:,1],o.t[:,0]); d0=np.gradient(o.c,axis=0); q=ph; cs,sn=np.cos(q),np.sin(q); d=np.c_[d0[:,0]*cs-d0[:,1]*sn,d0[:,0]*sn+d0[:,1]*cs]-d0; D=np.cumsum(d,axis=0); D-=D[0]
    if k=='s4': D-=o.u[:,None]*D[-1]; D[:,0]*=1.6; D*=np.sin(np.pi*o.u)[:,None]**.5 if var!='b' else 1.
    if k=='s1': D+=(r*ss(o.u,.18,.92))[:,None]*RV
    return o.c+D
def light(t,var):
    out=np.zeros((wh,ww,4),np.float32)
    for k,o in ST.items():
        c=bend(k,t,var); tc=tang(c); co=np.c_[c[:,0]*sx-ox-wx0,c[:,1]*sy-oy]; m=np.ones((wh,ww),np.uint8); j=np.round(co).astype(int); j=j[(j[:,0]>=0)&(j[:,0]<ww)&(j[:,1]>=0)&(j[:,1]<wh)]; m[j[:,1],j[:,0]]=0; y,x=np.nonzero(ndi.distance_transform_edt(m)<R1*s+1.5); P=np.c_[(x+ox+wx0+.5)/sx-.5,(y+oy+.5)/sy-.5]; dd,i=cKDTree(c).query(P,distance_upper_bound=R1+4); g=np.isfinite(dd); y,x,P,i=y[g],x[g],P[g],i[g]
        f=i.astype(float); idx=np.arange(o.n); at=lambda A,f:np.c_[np.interp(f,idx,A[:,0]),np.interp(f,idx,A[:,1])]; sp=np.gradient(c,axis=0); sp=np.hypot(*sp.T)
        for _ in range(6): v=P-at(c,f); tt=at(tc,f); al=(v*tt).sum(1); f=np.clip(f+np.clip(.6*al/np.interp(f,idx,sp),-2,2),0,o.n-1)
        v=P-at(c,f); tt=at(tc,f); al=(v*tt).sum(1); h=-v[:,0]*tt[:,1]+v[:,1]*tt[:,0]; t0=at(o.t,f); q=at(o.c,f)+t0*al[:,None]+np.c_[-t0[:,1],t0[:,0]]*h[:,None]
        z=np.stack([ndi.map_coordinates(LF[n],[q[:,1]-B[1]+PAD,q[:,0]-B[0]+PAD],order=3,prefilter=False,mode='nearest') for n in range(4)],-1).clip(0,1)
        z*=(1-ss(np.where((f<=0)|(f>=o.n-1),np.hypot(h,al),np.abs(h)),R0,R1))[:,None]
        if var=='b':                           # light runs along with the wave
            u=o.a/ o.a[-1]; b=np.zeros(o.n)
            for n in(-1,0,1,2): b+=np.exp(-((o.a-(((t+PH[k]*1.3)/T*2)%1+n)*max(o.a[-1]+700,1)+350)/150.)**2)
            z*=(1+.55*np.interp(f,idx,b))[:,None]; z=z.clip(0,1)
        l=np.zeros_like(out); l[y,x]=z; out=over(l,out)
    return out
FIX=(UO-BO)*FREE
def put(b,t,var): l=light(t,var)*FREE; return np.clip((b+FIX)*(1-l[...,3:])+l[...,:3],0,1)          # b: that window of the finished frame, 0..1
if __name__=='__main__':
    import sys,time; from concurrent.futures import ThreadPoolExecutor as E
    FL=rz(np.asarray(Image.open('lays/flat.png').convert('RGB').crop(B)).astype(np.float32)/255)
    if sys.argv[1]=='x':                       # at rest it must look like the painting
        b=globals()['bend']; globals()['bend']=lambda k,t,v:ST[k].c; d=np.abs(put(BO,0,'a')-FL); np.save('st_d.npy',d); print('rest: mean',d.mean(),'max',d.max(),'px>.05',int((d.max(-1)>.05).sum())); Image.fromarray((np.clip(np.vstack([FL,put(BO,0,'a')]),0,1)*255).astype(np.uint8)).save('st_x.png'); sys.exit()
    ts=[float(v) for v in sys.argv[2].split(',')]; t0=time.time()
    with E(6) as e: I=list(e.map(lambda q:put(BO,*q),[(t,v) for v in sys.argv[1] for t in ts]))
    n=len(ts); o=Image.fromarray((np.vstack([np.hstack(I[k:k+n]) for k in range(0,len(I),n)])*255).astype(np.uint8)); z=min(1,1950/o.width); o.resize((int(o.width*z),int(o.height*z)),3).save('st.png'); print(time.time()-t0,o.size)
