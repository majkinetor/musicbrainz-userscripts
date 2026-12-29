# step 11: the lifted hem of the vest and the tag, on the graphics card. vest(t) / tag(t) -> her picture in the window VW / TW (before she floats)
import numpy as np,cupy as cp,hands as HD
from scipy import ndimage as ndi
from scipy.sparse import coo_matrix; from scipy.sparse.linalg import splu
from scipy.interpolate import PchipInterpolator
from PIL import Image,ImageDraw
from cupyx.scipy import ndimage as cnd
G=HD.G; her=np.load('her.npy',mmap_mode='r')
def win(b): w=HD.Win(b); a=her[b[1]:b[3],b[0]:b[2]].astype(np.float32); return w,HD.Lay(w,a),w.rz(G(a))
VW,VL,V0=win((480,1640,1060,2110)); TW,TL,TG0=win((2400,2020,2800,2320))
# --- vest: how far every point goes when the hem is lifted all the way (hem and lower edge given, smooth in between)
HEM=[(547,1877,0,0),(580,1867,-1,-8),(613,1857,-3,-19),(670,1847,-6,-27),(700,1873,-8,-28),(723,1927,-10,-27),(753,1980,-13,-27),(777,2005,-15,-27),(813,2000,-14,-24),(853,1977,-9,-15),(900,1910,-3,-5)]
LOW=[(553,1930,0,0),(613,1953,0,0),(680,1993,-2,-4),(720,2012,-5,-10),(747,2023,-9,-17),(793,2029,-12,-21),(853,2007,-8,-13),(905,1945,-3,-5)]
def field(step=4):
    x0,y0,x1,y1=VW.b; h,w=(y1-y0)//step+1,(x1-x0)//step+1; fx=np.full((h,w,3),np.nan); fx[0]=fx[-1]=0; fx[:,0]=fx[:,-1]=0; fx[(2062-y0)//step:]=0; fx[(1880-y0)//step:(1945-y0)//step,:(552-x0)//step]=0
    for L in(HEM,LOW):
        L=np.array(L,float); d=np.r_[0,np.cumsum(np.hypot(*np.diff(L[:,:2],axis=0).T))]; u=np.linspace(0,d[-1],1200); p=PchipInterpolator(d,np.c_[L,d/d[-1]])(u); fx[((p[:,1]-y0)/step).round().astype(int),((p[:,0]-x0)/step).round().astype(int)]=np.c_[p[:,2:4],p[:,4]]
    fr=np.isnan(fx[...,0]); idx=-np.ones((h,w),int); idx[fr]=np.arange(fr.sum()); y,x=np.where(fr); R,C=[],[]; rhs=np.zeros((len(y),3))
    for dy,dx in((0,1),(0,-1),(1,0),(-1,0)): j=idx[y+dy,x+dx]; q=j>=0; R.append(np.where(q)[0]); C.append(j[q]); rhs[~q]+=fx[y[~q]+dy,x[~q]+dx]
    n=len(y); R=np.concatenate(R); C=np.concatenate(C); fx[y,x]=splu(coo_matrix((np.r_[np.full(n,4.),-np.ones(len(R))],(np.r_[np.arange(n),R],np.r_[np.arange(n),C])),(n,n)).tocsc()).solve(rhs)
    return [G(ndi.gaussian_filter(np.asarray(Image.fromarray(fx[...,k].astype(np.float32)).resize((x1-x0,y1-y0),Image.BICUBIC,box=(0,0,(x1-x0)/step,(y1-y0)/step))),4)) for k in range(3)]
FXX,FXY,FU=field()
_h,_w=FXX.shape; _y,_x=np.mgrid[:_h,:_w]; EDG=G(HD.ss(np.minimum(np.minimum(_y,_h-1-_y),np.minimum(_x,_w-1-_x)).astype(float),12.,60.)); FXX*=EDG; FXY*=EDG   # nothing moves at the border of the window
# she sinks from second 2 to 6 of every 8: the hem stays behind, curls up, falls back and settles
_k=np.array([(0,0),(2.1,0),(3.7,1.),(4.1,1.),(5.5,-.13),(6.3,.05),(7.0,0)]); lift=lambda t:PchipInterpolator(np.r_[_k[:,0]-8,_k[:,0],_k[:,0]+8],np.tile(_k[:,1],3))(t%8)
def vest(t):
    a,b=float(lift(t)),float(lift(t-.35)); w=VW          # the corner follows a little later than the arch
    def D(x,y): o=cp.stack([y-w.b[1],x-w.b[0]]); f=lambda m:cnd.map_coordinates(m,o,order=1,mode='nearest'); k=HD.ss(f(FU),.2,.6); k=a*(1-k)+b*k; return f(FXX)*k,f(FXY)*k
    return w.rz(VL.warp(D))
# --- tag: held at the seam, sways towards the tip
CH=HD.Fin(TW,[(2500,2163),(2555,2188),(2605,2194),(2664,2194),(2713,2175)]); SW=4.6
def tag(t):
    s=lambda d:np.sin(2*np.pi*(t-d)/8)*.75+np.sin(2*np.pi*(t-d)/4+.8)*.38
    q=CH.q; u=CH.u; ph=np.radians(SW)*np.array([s(.2+.9*v) for v in u])*HD.ss(u,.02,.95)*1.; return TW.rz(TL.warp(bend(CH,ph)))
def bend(g,ph):
    d=np.gradient(g.q,axis=0); c,s=np.cos(ph),np.sin(ph); m=np.cumsum(np.c_[d[:,0]*c-d[:,1]*s,d[:,0]*s+d[:,1]*c]-d,axis=0); m-=m[0]; m,q,p=G(m),G(g.q),G(ph); w=g.w
    def F(x,y):
        f=cp.clip(cnd.map_coordinates(g.f,cp.stack([y-w.b[1],x-w.b[0]]),order=1,mode='nearest'),0,g.n-1.001); i=f.astype(cp.int32); r=f-i; L=lambda a:a[i]*(1-r)+a[i+1]*r; a=L(p); rx,ry=x-L(q[:,0]),y-L(q[:,1]); c,s=cp.cos(a),cp.sin(a); e=HD.ss(x,2492.,2520.); return (L(m[:,0])+rx*c-ry*s-rx)*e,(L(m[:,1])+rx*s+ry*c-ry)*e   # the seam and the jacket stay
    return F
if __name__=='__main__':
    v=lambda p:(p[...,:3]+cp.asarray([.8,.8,.78])*(1-p[...,3:])).get(); s=lambda I,n,k:Image.fromarray((np.clip(np.hstack(I),0,1)*255).astype(np.uint8)).resize((lambda q:(int(q[1]*k),int(q[0]*k)))(np.hstack(I).shape),3).save(n)
    R=np.r_[0:6]; print('border',max(float(max(cp.abs(d[:6]).max(),cp.abs(d[-6:]).max(),cp.abs(d[:,:6]).max(),cp.abs(d[:,-6:]).max())) for d in (vest(i/10)-V0 for i in range(80))),'tag left/top/bottom/right',max(float(max(cp.abs(d[:6]).max(),cp.abs(d[-6:]).max(),cp.abs(d[:,:6]).max(),cp.abs(d[:,-6:]).max())) for d in (tag(i/10)-TG0 for i in range(80)))); print('rest',float(cp.abs(vest(1.)-V0).max())); s([v(vest(t)) for t in(1.,3.,3.9,5.5)],'cv.png',1.6); s([v(tag(t)) for t in(0,2,4,6)],'ct.png',2.2); T=[tag(i/10)[...,3] for i in range(80)]; print('tag top row moves',[int(cp.argmax(a[:,-60]>.5)) for a in T[::8]])
