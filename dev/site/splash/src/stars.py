# step 2: stars drift down inside the light blue design like slow glittering snow. Loop T seconds.
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
from band import B
T=16.; V=15.; SEED=None      # loop length, speed (full size px per second)
band=np.load('band.npy'); D=ndi.distance_transform_edt(band).astype(np.float32); soft=np.clip((ndi.gaussian_filter(D,1)-1.5)/2,0,1)
rest=np.asarray(Image.open('rest.png').convert('RGB').crop(B)).astype(np.float32)/255
l=rest.mean(-1)*band; w=ndi.gaussian_filter(band.astype(np.float32),12); lum=ndi.gaussian_filter(l,12)/np.maximum(w,1e-3); shade=np.clip(lum/np.percentile(lum[band],92),.45,1)
a=np.asarray(Image.open('lay/13_Stars_on_design_Merged.png').convert('RGBA'))[...,3].astype(np.float32)/255
lb,_=ndi.label(ndi.gaussian_filter(a,.6)>.06,np.ones((3,3))); SP=[]
for i,o in enumerate(ndi.find_objects(lb),1):
    m=lb[o]==i
    if m.sum()<40: continue
    p=np.where(m,a[o],0); pk=np.percentile(p[p>0],85)
    if pk<.38: continue
    p=np.clip(p/pk,0,1); q=np.zeros((61,61),np.float32); h,w_=p.shape; q[30-h//2:30-h//2+h,30-w_//2:30-w_//2+w_]=p; SP.append((q,max(h,w_)/2))
P={k:v for k,v in np.load('paths.npz').items()}; INF={}
for k,q in P.items():
    t=np.gradient(q,axis=0); t=ndi.gaussian_filter1d(t,14,axis=0,mode='nearest'); t/=np.hypot(*t.T)[:,None]; n=np.c_[-t[:,1],t[:,0]]; av=[]
    for sg in(-1,1):
        r=np.arange(0,45); xy=q[:,None]+sg*n[:,None]*r[None,:,None]; d=ndi.map_coordinates(D,[xy[...,1],xy[...,0]],order=1); ok=np.cumprod(d>12,1).sum(1); av.append(ndi.gaussian_filter1d(ndi.minimum_filter1d(ok.astype(float),41),14))
    INF[k]=(q,t,n,av[0],av[1])
SPEC=[('left',0)]*2+[('low',0)]*2+[('tail',0)]*2+[('left',(150,260))]*3+[('low',(150,330))]*2+[('tail',(230,480))]*1+[('tail',(560,640))]*2
def one(seed,k,b):
    R=np.random.RandomState(seed); out=[]
    for _ in(0,):
        q,t,n,a0,a1=INF[k]; s=float(R.uniform(*b)) if b else 0.; dt=1/30; tr=[]; ph=R.uniform(0,6.28,4); u0=R.uniform(-.7,.7); per=R.uniform(8,13)
        lag=0. if b else R.uniform(0,T)
        while s<len(q)-1:
            i=int(s); age=len(tr)*dt; v=V*(.55+.45*max(t[i,1],0))*(1+.18*np.sin(age*2*np.pi/7+ph[0])); u=np.clip(u0+.45*np.sin(age*2*np.pi/per+ph[1]),-1,1)
            off=u*(a1[i] if u>0 else a0[i]); f=s-i; j=min(i+1,len(q)-1); p=q[i]*(1-f)+q[j]*f+(n[i]*(1-f)+n[j]*f)*off
            tr.append((p[0],p[1],s)); s+=v*dt
        tr=np.array(tr); L=len(tr); age=np.arange(L)*dt; fade=np.clip(age/2.2,0,1)*np.clip((len(q)-1-tr[:,2])/45,0,1); fade=fade*fade*(3-2*fade)
        tp=R.uniform(2.6,4.6); tw=np.exp(-(((age+ph[2])%tp-tp/2)/.24)**2); base=.62+.14*np.sin(age*2*np.pi/3.1+ph[3])
        rot=np.radians(22)*np.sin(age*2*np.pi/R.uniform(6,10)+ph[3]); c=R.randint(len(SP)); sc=R.uniform(.85,1.2)*min(1,14.5/SP[c][1])
        out.append(dict(tr=tr,fade=fade,tw=tw,base=base,rot=rot,c=c,sc=sc,lag=int(R.uniform(0,T)*30)))
    return out[0]
def at(S,f):
    N=int(T*30)
    for d in S:
        i=(f+d['lag'])%N
        while i<len(d['tr']): yield d,i; i+=N
FR=range(0,480,20)
def pts(d): return [np.array([(*d['tr'][i,:2],d['fade'][i]) for _,i in at([d],f)]).reshape(-1,3) for f in FR]
def cost(p,Q):
    c=0
    for a,q in zip(p,Q):
        if len(a)>1: q=np.vstack([q,a[1:]])
        if len(a) and len(q):
            e=np.hypot(a[:,None,0]-q[None,:,0],a[:,None,1]-q[None,:,1])+1e3*(e0(a,q)); c+=(np.clip(40-e,0,None)**2*np.minimum(a[:,None,2],q[None,:,2])).sum()
    return c
def e0(a,q): return (a[:,None,0]==q[None,:,0])
def build(n=70):
    from concurrent.futures import ProcessPoolExecutor
    with ProcessPoolExecutor(10) as ex:
        C=[list(ex.map(one,range(1000*i,1000*i+n),[k]*n,[b]*n,chunksize=5)) for i,(k,b) in enumerate(SPEC)]
    PT=[[pts(d) for d in c] for c in C]; ch=[0]*len(C); tot=0
    for rnd in range(3):
        for i in range(len(C)):
            o=[PT[m][ch[m]] for m in range(len(C)) if m!=i and (rnd or m<i)]; Q=[np.vstack([x[f] for x in o]+[np.zeros((0,3))]) for f in range(len(FR))]
            v=[cost(p,Q) for p in PT[i]]; ch[i]=int(np.argmin(v))
        print('round',rnd,'closeness',round(sum(cost(PT[i][ch[i]],[np.vstack([PT[m][ch[m]][f] for m in range(len(C)) if m!=i]) for f in range(len(FR))]) for i in range(len(C)))))
    return [c[k] for c,k in zip(C,ch)]
def draw(S,f):
    h,w=band.shape; A=np.zeros((h,w),np.float32); G=np.zeros((h,w),np.float32)
    for d,i in at(S,f):
        x,y=d['tr'][i,:2]; tw=d['tw'][i]; fa=d['fade'][i]; z=min(d['sc']*(1+.12*tw),(ndi.map_coordinates(D,[[y],[x]],order=1)[0]+1)/SP[d['c']][1])*(.7+.3*fa); z=max(z,.2); r=d['rot'][i]; x0,y0=int(x)-24,int(y)-24; c,q=np.cos(r)/z,np.sin(r)/z; M=np.array([[c,-q],[q,c]]); o=np.array([30,30])-M@np.array([y-y0,x-x0])
        k=ndi.affine_transform(SP[d['c']][0],M,o,(49,49),order=1); sh=shade[min(max(int(y),0),h-1),min(max(int(x),0),w-1)]; br=fa*sh*(d['base'][i]+(1.05-d['base'][i])*tw)
        yy,xx=np.mgrid[0:49,0:49]; gl=np.exp(-((yy-(y-y0))**2+(xx-(x-x0))**2)/(2*7.5**2))*.42*tw*fa*sh
        Y0,X0=max(y0,0),max(x0,0); b=np.s_[Y0:min(y0+49,h),X0:min(x0+49,w)]; bb=np.s_[Y0-y0:Y0-y0+b[0].stop-Y0,X0-x0:X0-x0+b[1].stop-X0]
        A[b]=np.maximum(A[b],k[bb]*br); G[b]=np.maximum(G[b],gl[bb])
    return np.clip(A,0,1),G
if __name__=='__main__':
    import pickle; S=build(); pickle.dump(S,open('stars.pkl','wb')); ims=[]
    for f in(0,120,240,360,479):
        A,G=draw(S,f); out=((A>.08)&~band).sum(); print(f,'stars',len(list(at(S,f))),'star px outside band',int(out)); A*=soft; G*=soft
        c=np.maximum(A,G)[...,None]; ims.append((np.clip(rest*(1-c)+np.array([.90,.97,1.])*c,0,1)*255).astype(np.uint8)[80:920,60:620])
    Image.fromarray(np.hstack(ims[:4])).save('st5.png')
