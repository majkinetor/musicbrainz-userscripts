# step 10: hands, on the graphics card. left(i,Hs) / right(t,v) -> her picture (premultiplied, video size) in the window of that hand
import numpy as np,cupy as cp
from PIL import Image
from scipy import ndimage as ndi
from scipy.interpolate import PchipInterpolator
from cupyx.scipy import ndimage as cnd
W0,H0=3555,2358; nw,nh=1812,1202; sx,sy=nw/W0,nh/H0; T=16.; G=lambda a:cp.asarray(np.ascontiguousarray(a),cp.float32)
ss=lambda x,a,b:(lambda u:u*u*(3-2*u))((cp if isinstance(x,cp.ndarray) else np).clip((x-a)/(b-a),0,1)); Z=np.load('hcut.npz'); ZF=np.load('hfill.npz'); soft=lambda m:np.clip(ndi.gaussian_filter(m.astype(np.float32),.8)*1.6-.3,0,1)
key=lambda *k:(lambda a:PchipInterpolator(np.r_[a[:,0]-T,a[:,0],a[:,0]+T],np.tile(a[:,1],3)))(np.array(k,float))
class Win:                                     # window: full-size box -> video pixels
    def __init__(g,b):
        g.b=b; g.x0,g.y0=int(np.ceil(b[0]*sx)),int(np.ceil(b[1]*sy)); g.w,g.h=int(b[2]*sx)-g.x0,int(b[3]*sy)-g.y0
        f=lambda n,m,o0,k,b0:G(np.asarray(Image.fromarray(np.eye(n,dtype=np.float32)).resize((n,m),Image.LANCZOS,box=(0,o0/k-b0,n,(o0+m)/k-b0))))
        g.Ry=f(b[3]-b[1],g.h,g.y0,sy,b[1]); g.Rx=f(b[2]-b[0],g.w,g.x0,sx,b[0]); y,x=cp.mgrid[0:b[3]-b[1],0:b[2]-b[0]].astype('f4'); g.X,g.Y=x+b[0],y+b[1]
    def rz(g,a): return cp.einsum('oi,ijc,pj->opc',g.Ry,a,g.Rx,optimize=True)
class Lay:                                     # one part; pre: ready for smooth sampling
    def __init__(g,w,a): g.w=w; g.c=[cnd.spline_filter(G(a[...,k]),3,output=cp.float32) for k in range(4)]
    def warp(g,D,n=9):                         # D(x,y) -> how far that point of the part has moved
        w=g.w; qx,qy=w.X,w.Y
        for _ in range(n): dx,dy=D(qx,qy); qx,qy=w.X-dx,w.Y-dy
        dx,dy=D(qx,qy); ok=1-ss(cp.hypot(qx+dx-w.X,qy+dy-w.Y),1.,2.5); g.q=(qx,qy); c=cp.stack([qy-w.b[1],qx-w.b[0]]); return cp.clip(cp.stack([cnd.map_coordinates(k,c,order=3,prefilter=False,mode='constant') for k in g.c],-1),0,1)*ok[...,None]
def _raw(g,q): c=cp.stack([q[1]-g.w.b[1],q[0]-g.w.b[0]]); return cp.stack([cnd.map_coordinates(k,c,order=3,prefilter=False,mode='constant') for k in g.c],-1)
Lay.raw=_raw
over=lambda a,b:a+b*(1-a[...,3:])
class Fin:                                     # a finger: bends along its middle line, more towards the tip
    def __init__(g,w,P):
        P=np.array(P,float); d=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))]; g.n=n=80; u=np.linspace(0,d[-1],n); q=np.stack([PchipInterpolator(d,P[:,i])(u) for i in(0,1)],1); q=np.stack([ndi.gaussian_filter1d(q[:,i],3,mode='nearest') for i in(0,1)],1); g.q=q; g.u=u/d[-1]
        X,Y=w.X.get(),w.Y.get(); D=(X[...,None]-q[:,0])**2+(Y[...,None]-q[:,1])**2; f=ndi.gaussian_filter(D.argmin(-1).astype(np.float32),4); g.f=G(f); g.w=w; g.d=np.sqrt(D.min(-1))
    def D(g,ang,short=0.,at=.0,sh=(0,0),J=None):      # ang: turn at the tip (rad), short: how much shorter it gets, at: where the bend starts; J: joints (place, part of the bend, half length) - straight in between
        ph=ang*(ss(g.u,at,.92) if J is None else sum(w*ss(g.u,p-r,p+r) for p,w,r in J)); d=np.gradient(g.q,axis=0); c,s=np.cos(ph),np.sin(ph); k=1-short*ss(g.u,at,.6); e=np.c_[d[:,0]*c-d[:,1]*s,d[:,0]*s+d[:,1]*c]*k[:,None]-d; m=np.cumsum(e,axis=0); m-=m[0]; m,q,p=G(m),G(g.q),G(ph); w=g.w
        def F(x,y):
            f=cp.clip(cnd.map_coordinates(g.f,cp.stack([y-w.b[1],x-w.b[0]]),order=1,mode='nearest'),0,g.n-1.001); i=f.astype(cp.int32); r=f-i; L=lambda a:a[i]*(1-r)+a[i+1]*r
            a=L(p); rx,ry=x-L(q[:,0]),y-L(q[:,1]); c,s=cp.cos(a),cp.sin(a); return L(m[:,0])+rx*c-ry*s-rx,L(m[:,1])+rx*s+ry*c-ry
        return F
# ---------- raised hand
LW=Win((60,200,800,1130)); X,Y=LW.X.get(),LW.Y.get(); ph,hd=ZF['P'],Z['L_h']; cut=soft(Y>413+(X-443)*.13+(X>560)*(-2000)*0)*1.; up=1-soft((Y>412+(X-443)*.13)&(X<560)|(Y>560)|(X<440))
BAND=G(ph*up[...,None]); CUP=Lay(LW,ph*(1-up)[...,None]); UL=LW.rz(G(ZF['L'])); UM=LW.rz(G(Z['L_um'])[...,None])
FL=dict(index=Fin(LW,[(372,612),(405,558),(440,525),(500,511)]),middle=Fin(LW,[(392,628),(432,600),(470,612),(525,660)]),ring=Fin(LW,[(405,660),(445,668),(472,712),(474,785)]))
_w=np.stack([np.exp(-(FL[k].d/16)**2)+1e-6/(1+FL[k].d) for k in FL]); _w/=_w.sum(0)+np.exp(-(27/16)**2); FW=[G(ndi.gaussian_filter(a,4)) for a in _w]; HAND=Lay(LW,hd)
CUPC=np.array([500.,590.]); DIR=np.array([.50,-.866]); UPW=lambda x,y:(lambda u:u*u*(3-2*u))(cp.clip(((1085-y)*.95+(x-290)*.33)/250,0,1))
SLIDE,TURN,CURL=16.,2.2,1.; T0=9.6
c_curl=key((0,0),(T0,0),(T0+1.05,1.),(T0+3.8,.92),(T0+5.3,0)); c_up=key((0,0),(T0+.85,0),(T0+1.95,1.),(T0+2.3,1.),(T0+2.85,.62),(T0+3.4,.86),(T0+5.35,0)); c_turn=key((0,0),(T0+.9,0),(T0+1.8,.9),(T0+2.7,-.75),(T0+3.5,.35),(T0+5.0,0))
def _left0(): return over(HAND.warp(lambda x,y:(x*0,y*0),1),over(CUP.warp(lambda x,y:(x*0,y*0),1),BAND))
def left(t,Hs):
    t%=T; c,u,r=float(c_curl(t)),float(c_up(t)),np.radians(TURN*float(c_turn(t))); m=DIR*SLIDE*u; C,S=np.cos(r),np.sin(r)
    def rig(x,y): a,b=x-CUPC[0],y-CUPC[1]; return a*C-b*S-a+m[0],a*S+b*C-b+m[1]
    B=[FL[k].D(np.radians(a)*c*CURL,.05*c,at) for k,a,at in(('index',15,.1),('middle',15,.1),('ring',13,.1))]; w=LW
    def hand(x,y):
        o=cp.stack([y-w.b[1],x-w.b[0]]); k=UPW(x,y); ax=ay=0
        for f,W in zip(B,FW): q=cnd.map_coordinates(W,o,order=1,mode='nearest'); dx,dy=f(x,y); ax=ax+q*dx; ay=ay+q*dy
        bx,by=rig(x+ax,y+ay); return ax+k*bx,ay+k*by
    a=HAND.warp(hand); e=EH.raw(HAND.q); b=CUP.warp(rig); e=(e+EC.raw(CUP.q))*(1-ss(max(c,u),0,.35)); fg=over(a,over(b,BAND)); return cp.clip(over(LW.rz(fg),Hs*(1-UM)+UL*UM)+LW.rz(e)+EB,0,1)
_her=np.load('her.npy',mmap_mode='r')[LW.b[1]:LW.b[3],LW.b[0]:LW.b[2]].astype(np.float32); _um=G(Z['L_um'])[...,None]; _e=(G(_her)-over(_left0(),G(_her)*(1-_um)+G(ZF['L'])*_um)).get()
_nh=soft(ndi.distance_transform_edt(hd[...,3]<.5)<=4)[...,None]; EH=Lay(LW,_e*_nh); EC=Lay(LW,_e*(1-_nh)*(1-up)[...,None]); EB=LW.rz(G(_e*(1-_nh)*up[...,None]))
# ---------- lowered hand
RW=Win((1270,1590,1700,2130)); lab,src,gl=Z['R_lab'],Z['R_src'],Z['R_lab']>0; ln=Z['R_ln']>.25; near=lambda m,n:ndi.distance_transform_edt(~m)<=n
NM=dict(thumb=1,index=2,middle=3,ring=4,pinky=5); LN=dict(thumb=[(1342,1872),(1356,1935),(1364,2005)],index=[(1375,1850),(1425,1955),(1492,2058)],middle=[(1430,1850),(1490,1950),(1564,2042)],ring=[(1480,1835),(1540,1930),(1589,2002)],pinky=[(1525,1790),(1565,1870),(1609,1942)])
FR={k:Fin(RW,v) for k,v in LN.items()}; HL=Lay(RW,Z['R_h'])
_i=ndi.distance_transform_edt(~gl,return_distances=False,return_indices=True); _l=lab[_i[0],_i[1]]; WR={k:ndi.gaussian_filter((_l==n).astype(np.float32),11) for k,n in NM.items()}; WG={k:G(v) for k,v in WR.items()}
UR=RW.rz(G(ZF['R'])); URM=RW.rz(G(Z['R_um'])[...,None]); HR0=RW.rz(G(src))
ORD=('thumb','pinky','ring','middle','index'); AN=dict(thumb=-6,index=11,middle=11,ring=11,pinky=11); SH=dict(thumb=.02,index=.06,middle=.06,ring=.06,pinky=.06); JT=dict(index=[(.14,.72,.10),(.52,.20,.07),(.77,.08,.06)],middle=[(.14,.72,.10),(.52,.20,.07),(.77,.08,.06)],ring=[(.13,.72,.10),(.50,.20,.07),(.76,.08,.06)],pinky=[(.15,.72,.11),(.52,.20,.08),(.77,.08,.07)],thumb=[(.2,.8,.12),(.6,.2,.1)])   # stiff fingers: they turn at the knuckle, a little at the two joints
DROOP=1.3; DARK=.16
per8=lambda t:float(PchipInterpolator([-3,0,1.2,2.75,3.15,5.3,8,9],[0,0,0,1,1,0,0,0])(t%8))
def tap(t,d): return float(PchipInterpolator([-1,0,.62,.78,1.75,20],[0,0,1,1,0,0])(np.clip((t-5.2-d)%T,0,19)))
def act(t,v):
    if v=='1': return {k:float(per8(t-4.1-d)) for k,d in dict(pinky=0,ring=.05,middle=.1,index=.15,thumb=.1).items()}
    return {k:tap(t,d) for k,d in dict(pinky=0,ring=.30,middle=.60,index=.90,thumb=1.15).items()}
def right(t,v):
    a=act(t,v); dr=float(per8(t-4.1)) if v=='1' else 0
    r=np.radians(DROOP*dr); 
    def wr(x,y): k=(lambda u:u*u*(3-2*u))(cp.clip((y-1755)/110,0,1)); a_,b_=x-1410,y-1740; c,s=np.cos(r),np.sin(r); return k*(a_*c-b_*s-a_),k*(a_*s+b_*c-b_)
    B={k:FR[k].D(np.radians(AN[k])*a[k],SH[k]*a[k],.0,J=JT.get(k)) for k in ORD if a[k]>1e-5}; w=RW
    def D(x,y):
        o=cp.stack([y-w.b[1],x-w.b[0]]); ax=ay=x*0
        for k,f in B.items(): q=cnd.map_coordinates(WG[k],o,order=1,mode='nearest'); dx,dy=f(x,y); ax=ax+q*dx; ay=ay+q*dy
        ex,ey=wr(x+ax,y+ay); return ax+ex,ay+ey
    st=HL.warp(D); e=ER.raw(HL.q)*(1-ss(max(a.values()),0,.35)); o=cp.stack([HL.q[1]-w.b[1],HL.q[0]-w.b[0]]); sh=st[...,0]*0+1
    for k in set(B)&set(TIP): sh=sh-DARK*a[k]*cnd.map_coordinates(TIP[k],o,order=1,mode='nearest')   # the tips turn away from the light
    st=cp.concatenate([st[...,:3]*sh[...,None],st[...,3:]],-1); return cp.clip(over(RW.rz(st),HR0*(1-URM)+UR*URM)+RW.rz(e),0,1)
TIP={k:G(ndi.gaussian_filter(WR[k]*ss(FR[k].f.get()/80,.25,1.),2)) for k in ORD if k!='thumb'}
_um=G(Z['R_um'])[...,None]; ER=Lay(RW,(G(src)-over(HL.warp(lambda x,y:(x*0,y*0),1),G(src)*(1-_um)+G(ZF['R'])*_um)).get()*soft(near(gl,5))[...,None])
if __name__=='__main__':
    import sys,time
    H=LW.rz(G(Z['L_u']*0)); her=np.load('her.npy',mmap_mode='r'); b=LW.b; H=LW.rz(G(her[b[1]:b[3],b[0]:b[2]].astype(np.float32))); v=lambda p:(p[...,:3]+cp.asarray([.8,.8,.78])*(1-p[...,3:])).get(); t0=time.time()
    s=lambda I,n:Image.fromarray((np.clip(np.hstack(I),0,1)*255).astype(np.uint8)).resize((lambda q:(int(q[1]*n[1]),int(q[0]*n[1])))(np.hstack(I).shape),3).save(n[0])
    L=[left(t,H) for t in(0,T0+1.05,T0+1.95,T0+2.8)]; print('rest differs',float(cp.abs(L[0]-H).max()),int((cp.abs(L[0]-H).max(-1)>.05).sum())); s([v(H)]+[v(x) for x in L],('hl.png',1.0)); s([v(x)[130:330,90:290] for x in L[:3]],('hl2.png',3.1)); s([v(x)[60:260,90:290] for x in L[1:4]],('hl3.png',3.1))
    R=[right(t,k) for k,t in(('1',6.2),('1',7.1),('2',6.0),('2',6.3),('2',6.7))]; print('rest differs',float(cp.abs(right(3,'1')-HR0).max())); s([v(HR0)]+[v(x) for x in R],('hr.png',1.45)); s([v(x)[60:] for x in R[:4]],('hr2.png',2.2)); print(time.time()-t0)
