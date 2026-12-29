# step 7: the big hologram. Five planes (top, front left, front right, back left, back right), each with its own flicker, distortion, lines and outline;
# the logos wait in line, the first one is on top and its name types itself. Loop 32 s = 960 frames. box(i) -> her layer (premultiplied) in the box B0
import sys,os,numpy as np
from functools import lru_cache
from PIL import Image,ImageDraw,ImageFont
from scipy import ndimage as ndi
import logos as G
X0,Y0,X1,Y1=B0=G.B0; W,H=X1-X0,Y1-Y0; FPS=30; T_=float(os.environ.get('LOOP','48')); NF=round(T_*30); hc,wc=G.hc,G.wc; g_=ndi.gaussian_filter
SG=.085  # each logo starts its step this much after the one before
FLICK,DIST,LINES,BAND=.28,1.,1.,1.            # strength of: flicker, distortion, horizontal lines everywhere, extra lines in the moving bands
TYPE,HOLD,GONE,MOVE=.075,2.28,.6,1.05 # seconds: per letter, name stays, flicker away, one step in the line
# ---------- geometry
P=np.array([(349,241),(449,152),(547,170),(459,281),(462,510),(484,516),(529,440),(497,420)],float)*3-(X0,Y0); P[7]=(1505.5-X0,1287-Y0); A,B,C,D,E_,F,Gg,Hh=P
QD=[(A,B,C,D),(A,D,F,E_),(D,C,Gg,F),(A,B,Hh,E_),(B,C,Gg,Hh)]    # top, front left, front right, back left, back right (corners: u goes 1->2, v goes 1->4)
YY,XX=np.mgrid[0:H,0:W].astype(np.float32)
def hom(src,dst):
    M=[];r=[]
    for (x,y),(u,v) in zip(src,dst): M+=[[x,y,1,0,0,0,-u*x,-u*y],[0,0,0,x,y,1,-v*x,-v*y]]; r+=[u,v]
    return np.append(np.linalg.solve(np.array(M,float),r),1).reshape(3,3)
SQ=[(0,0),(1,0),(1,1),(0,1)]
def ap(M,x,y): z=M[2,0]*x+M[2,1]*y+M[2,2]; return ((M[0,0]*x+M[0,1]*y+M[0,2])/z).astype(np.float32),((M[1,0]*x+M[1,1]*y+M[1,2])/z).astype(np.float32)
def aa(q,s=4): I=Image.new('L',(W*s,H*s)); ImageDraw.Draw(I).polygon([tuple(p*s) for p in q],fill=255); return np.asarray(I.resize((W,H),Image.BOX)).astype(np.float32)/255
MK=[aa(q) for q in QD]; UV=[ap(hom(q,SQ),XX,YY) for q in QD]; INS=np.maximum(np.maximum(MK[0],MK[1]),MK[2])
def seg(a,b,w):
    d=b-a; t=np.clip(((XX-a[0])*d[0]+(YY-a[1])*d[1])/(d@d),0,1); r=np.hypot(XX-a[0]-t*d[0],YY-a[1]-t*d[1]); return np.clip(w*1.5+.5-r,0,1)
OUT=[]                                         # outline of every plane
for k,L in enumerate(([(A,B),(B,C),(C,D),(D,A)],[(A,D),(D,F),(A,E_),(E_,F)],[(D,C),(C,Gg),(D,F),(F,Gg)],[(A,B),(A,E_)],[(B,C),(C,Gg)])): OUT.append(np.max([seg(a,b,1.75) for a,b in L],0)*.92)
THIN=[(3,[(B,Hh),(Hh,E_)]),(4,[(B,Hh),(Hh,Gg)])]
for k,L in THIN: OUT[k]=np.maximum(OUT[k],np.max([seg(a,b,1.) for a,b in L],0)*.34)
# ---------- picture without outline: painting next to the lines carried across them
_h=np.load('her_empty.npy',mmap_mode='r')[Y0:Y1,X0:X1].astype(np.float32); UN=np.load('her_under.npy').astype(np.float32)
def membrane(d,m):
    from scipy.sparse import coo_matrix; from scipy.sparse.linalg import splu
    p=np.where(m.ravel())[0]; ix=-np.ones(m.size,int); ix[p]=np.arange(len(p)); w=m.shape[1]; r=[];c=[];b=np.zeros((len(p),d.shape[-1])); Dd=d.reshape(-1,d.shape[-1])
    for o in(-1,1,-w,w): q=p+o; i=ix[q]; k=i>=0; r.append(np.where(k)[0]); c.append(i[k]); np.add.at(b,np.where(~k)[0],Dd[q[~k]])
    r=np.concatenate(r);c=np.concatenate(c); L=coo_matrix((-np.ones(len(r)),(r,c)),(len(p),)*2).tocsc(); L.setdiag(4); s=splu(L.tocsc()).solve(b); o=Dd.copy(); o[p]=s; return o.reshape(d.shape)
def _build():
    b0=np.array((497,420),float)*3-(X0,Y0)      # the back corner as it was painted; P[7] is where it is drawn now
    al=np.maximum(np.max(OUT[:3],0),np.max([seg(a,b,1.) for a,b in((B,b0),(b0,E_),(b0,Gg))],0)*.34); m=ndi.binary_dilation(al>.02,iterations=3); m[:2]=m[-2:]=False; m[:,:2]=m[:,-2:]=False
    # tint factor between clothes and glass is smooth: carry (glass - a*under) across the line, inside and outside separately
    ins=INS>.5; lu=UN[...,:3].mean(-1,keepdims=True); out=_h.copy(); d=_h-UN
    a=.33*UN; a[...,3]=UN[...,3]                # inside: what is left of the clothes under the tint
    for side in(True,False):
        s=ins==side; mm=m|~s; mm[:1]=mm[-1:]=False; mm[:,:1]=mm[:,-1:]=False; b=(_h-(a if side else UN)); b=np.stack([ndi.median_filter(b[...,c],5) for c in range(4)],-1)
        near=ndi.binary_dilation(m&s,iterations=2); mm=m|(ndi.binary_dilation(m,iterations=6)&~s); mm[:1]=mm[-1:]=False; mm[:,:1]=mm[:,-1:]=False; e=membrane(b,mm)+(a if side else UN); q=m&s; out[q]=e[q]
    return np.clip(out,0,1).astype(np.float32)
if os.path.exists('her_glass.npy') and not os.environ.get('REBUILD'): GL=np.load('her_glass.npy')
else: GL=_build(); np.save('her_glass.npy',GL)
HALO=GL-UN
# ---------- timeline
KEYS=['string','horizon','rocket','atom','check','gauge','album','mammoth','mission','ant']; NAME=[('String','Theory'),('Event','Horizon'),('Apollo',),('Fusion',),('Platform','Check'),('Falcon',),('Art','Station'),('Mammoth',),('Mission','Control'),('Credit','Hoarder')]; NL=len(KEYS)
VB=os.environ.get('HV')=='b'; REFILL=3.2; LAST=.25+REFILL+.27-MOVE if VB else 0      # version b: after the last logo the hologram is empty and fills up again
HOLD+=(T_-LAST-sum(.3+sum(map(len,n))*TYPE+(.18 if len(n)>1 else 0)+HOLD+GONE-.12+MOVE for n in NAME))/NL      # the names stay a little longer, so that the round is exactly T_ long
TL=[]; t=0.
for n in NAME: a=t+.3; b=a+sum(map(len,n))*TYPE+(.18 if len(n)>1 else 0); e=b+HOLD; f=e+GONE; TL.append((a,b,e,f)); t=f-.12+MOVE
assert abs(t+LAST-T_)<1e-6; FILL=t-MOVE+.25
if __name__=='__main__': print('timeline',[tuple(round(x,2) for x in q) for q in TL],'hold',round(HOLD,2))
sm=lambda x:(lambda x:x*x*x*(x*(6*x-15)+10))(min(max(x,0.),1.))
VAN=[.55,.9,.4,.75,.26,.52,.14,.28,0]             # flicker away, each 2 frames
#            centre (full px), size, x axis, y axis
SL=[((1214,705),146,G.TOP),((1292,914),152,G.LEFT),((1540,896),160,G.RIGHT),((1507,1124),138,G.RIGHT),((1346,1243),118,G.LEFT),((1503,1328),104,G.RIGHT),((1436,1470),40,((.95,.1),(.0,1)))]
REL=dict(string=1.04,horizon=1.04,rocket=1.10,atom=.98,check=1.,gauge=.90,album=1.02,mammoth=1.0,ant=1.06,mission=1.04)
_ax=lambda q:(lambda e:e/np.linalg.norm(e))(np.array(q))
_l=[np.linalg.norm(q) for q in G.TOP]; TOPR=(tuple(_ax(B-A)*_l[0]*1.0),tuple(_ax(D-A)*_l[1]*1.0))     # x along the text, y (down) away from her
SL[0]=(*SL[0][:2],TOPR)
def turn(a,b,f):                               # axis a -> b by angle and length, not in a straight line
    f=f*f*(3-2*f); p,q=np.arctan2(a[1],a[0]),np.arctan2(b[1],b[0]); d=(q-p+np.pi)%(2*np.pi)-np.pi; l=np.hypot(*a)*(1-f)+np.hypot(*b)*f; return l*np.cos(p+d*f),l*np.sin(p+d*f)
def slot(p):
    r=slot0(p)
    if p<1: f=max(p,0.); r=np.r_[r[:3],turn(TOPR[0],G.LEFT[0],f),turn(TOPR[1],G.LEFT[1],f)]
    return r
SV=np.array([[*c,z,*x,*y] for c,z,(x,y) in SL])
def slot0(p):                                   # place in the line, any value between 0 (top) and 6 (below the hologram)
    p=min(max(p,0.),6.); i=min(int(p),5); f=p-i; v=lambda j:SV[min(max(j,0),6)]; a,b=v(i),v(i+1); m0,m1=(b-v(i-1))*.32,(v(i+2)-a)*.32
    return (2*f**3-3*f*f+1)*a+(f**3-2*f*f+f)*m0+(-2*f**3+3*f*f)*b+(f**3-f*f)*m1
def state(i):                                  # logos: name, place, opacity; text: which name, letters, opacity, cursor. Always six in place; when they move up, the next one of the row comes in at the bottom
    lg=[]; t=(i%NF)/FPS; up=lambda n:TL[n%NL][3]-.12+(n//NL)*T_      # when the logo n has left and the others start moving up
    if VB and t>=FILL-.01:                      # an evenly spaced line walks in
        for k in range(6):
            u=min(max((t-FILL)/REFILL,0),1); p=k+6.1*(1-u*u*(3-2*u))
            if p<5.95 or k==5: lg.append((k,min(p,6),float(np.clip((6.-p)/.8,0,1))))
        return lg,None,None
    if t>=up(NL-1): t-=T_*(not VB)
    n=max(k for k in range(-1,NL) if k<0 or t>=up(k-1)); n=max(n,0); a,b,e,f=TL[min(n,NL-1)]; pt=t+T_ if n==0 else t; pn=n+NL if n==0 else n
    o=lambda p:float(np.clip((6.-p)/.8,0,1)); st=(t-(up(n-1)))
    if st<.12 and (n or not VB): j=int((TL[(n-1)%NL][3]-TL[(n-1)%NL][2]-.12+st)*FPS/2); lg.append(((n-1)%NL,0.,VAN[min(j,len(VAN)-1)]))
    if n>=NL: return lg,None,None
    for k in range(6):
        if VB and n+k>=NL: break
        p=k+1-sm((st-SG*k)/(MOVE-SG*5)) if n or not VB else float(k); v=1. if t<e or k else VAN[min(int((t-e)*FPS/2),len(VAN)-1)]
        if o(p)>0: lg.append(((n+k)%NL,p,v*o(p)))
    tx=(n,t-a,1. if t<e else VAN[min(int((t-e)*FPS/2),len(VAN)-1)],t-b) if t>=a-.25 else None
    return lg,tx,None
# ---------- drawing
@lru_cache(64)
def logo(k,v,z):
    G.LW=3.6*min(1,.45+.55*z/110); n=KEYS[k]; g=G.Cv((v[0],v[1]),z*REL[n],(v[3],v[4]),(v[5],v[6]),False); G.PL[n][0](g); return g.done()
MT=hom(QD[0],[(0,0),(402,0),(402,268),(0,268)]); TX_=ap(MT,XX,YY); TS=4
@lru_cache(64)
def text(n,ch,cur):
    w=NAME[n]; L=max(map(len,w)); adv=min(.083,.485/(L-1))*402; em=adv/.6; ft=ImageFont.truetype('cour.ttf',round(em*TS)); I=Image.new('L',(402*TS,268*TS)); d=ImageDraw.Draw(I)
    x0=.385*402; base=[56+em*.33,56+em*1.40] if len(w)>1 else [80+em*.33]; c=ch; pen=(x0,base[0])
    for l,s in enumerate(w):
        for j,q in enumerate(s):
            if c<=0: break
            d.text(((x0+j*adv)*TS,base[l]*TS),q,font=ft,fill=255,stroke_width=round(em*TS*.026),stroke_fill=255,anchor='ls'); c-=1; pen=(x0+(j+1)*adv,base[l])
            if j==len(s)-1 and l+1<len(w) and c>0: pen=(x0,base[l+1])
    if cur: x,y=pen; d.rectangle([(x+adv*.12)*TS,(y-em*.56)*TS,(x+adv*.62)*TS,(y+em*.06)*TS],fill=235)
    a=g_(np.asarray(I).astype(np.float32)/255,TS*.42); u,v=TX_; return ndi.map_coordinates(a,[v*TS,u*TS],order=1,cval=0)
# ---------- flicker and distortion: start, plane, depth, distortion px, brightness steps (each 2 frames)
_r=np.random.RandomState(21); EV=[]
for k in range(5):
    n=round((8 if k<3 else 6)*T_/48); t0=np.sort((np.arange(n)+_r.uniform(.12,.88,n))*T_/n+k*.0)
    for q in t0: st=tuple(_r.uniform(.1,1.,_r.randint(4,8))); EV.append((float(q%(T_-.6)),k,_r.uniform(.24,.40),_r.uniform(5,11)*(1 if _r.rand()<.75 else 0),st))
EV=[q for q in EV if q[1]!=0 or not any(e-.5<q[0]<f+.2 for _,_,e,f in TL)]     # the top panel stays calm while a logo leaves
if VB: EV.append((FILL,1,.25,5.,(.3,.8,.2,.5))); EV.append((FILL+.2,2,.25,5.,(.5,.9,.2,.4)))
_nz=_r.randn(NF,5)
def vis(i,k):
    t=(i%NF)/FPS; v=1-.05*(.5+.5*np.sin(2*np.pi*t/T_*(14+3*k)+k*1.7))+.008*_nz[i%NF,k]
    for t0,q,d,_,st in EV:
        j=int((i%NF-round(t0*30))//2)
        if q==k and 0<=j<len(st): v-=d*st[j]*FLICK*2
    return max(v,.3)
V0=[(Q[:,1].min(),Q[:,1].max()) for Q in map(np.array,QD)]
SLP=[(1,-.0),(1,.32),(1,-.62),(1,-.5),(1,.18)]                         # sideways inside every plane
def shift(i,k):                                # every row of plane k: sideways shift
    t=(i%NF)/FPS; y=np.arange(H); o=.7*np.sin(y/21-2*np.pi*20*t/T_+k*2)*DIST; lo,hi=V0[k]
    for e,(t0,q,_,px,st) in enumerate(EV):
        j=int((i%NF-round(t0*30))//2)
        if q==k and px and 0<=j<=len(st):
            r=np.random.RandomState(100*e+j); g=1. if j<len(st) else .35
            for _ in range(3): c=r.uniform(lo,hi); h=r.uniform(5,26); o+=px*g*r.uniform(-1,1)*DIST/(1+np.exp(np.clip((np.abs(y-c)-h)*1.2,-50,50)))
    return o.astype(np.float32)
def smp(a,o,k): return ndi.map_coordinates(a,[YY+o[:,None]*SLP[k][1],XX+o[:,None]],order=1,cval=0)
LN=(.5+.5*np.sin(np.arange(Y0,Y1)*2*np.pi/9)).astype(np.float32)[:,None]**1.5
def field(seed):                               # calm uneven pattern along the lines: stronger in some parts
    r=np.random.RandomState(seed); f=g_(r.randn(H,W).astype(np.float32),(34,130)); f=(f-f.mean())/f.std(); return np.clip(.5+.42*f,0,1)
FD=[field(30+k) for k in range(5)]; WT=[.62,.62,.62,.38,.38]; SPD=[5,6,6,4,5]
def lines(i,k):                                # opacity of the lines in plane k: uneven, plus a band that travels along the plane
    u,v=UV[k]; q=u if k==0 else v; p=((i%NF)/NF*SPD[k]+.23*k)%1*1.7-.35; w=.13 if k else .16; b=np.exp(-((q-p)/w)**2)
    return MK[k]*(.30*LINES*FD[k]+.62*BAND*b)
def leave(i):                                  # only the logo and the name that leave: rows slip sideways
    t=(i%NF)/FPS; o=np.zeros(H); lo,hi=V0[0]
    for n,(a,b,e,f) in enumerate(TL):
        if e<=t<f:
            j=int((t-e)*FPS/2); r=np.random.RandomState(900+50*n+j)
            for _ in range(4): c=r.uniform(lo,hi); h=r.uniform(4,18); o+=r.uniform(-1,1)*8*DIST/(1+np.exp(np.clip((np.abs(np.arange(H)-c)-h)*1.2,-50,50)))
    return o.astype(np.float32)
OWN=np.argmax([MK[0],MK[1],MK[2]],0)
def box(i):
    vs=[vis(i,k) for k in range(5)]; sh=[shift(i,k) for k in range(5)]; lg,tx,_=state(i)
    # glass: every plane carries a part of the tint
    fr=np.choose(OWN,[np.float32(vs[k]) for k in range(3)]); bk=np.where(MK[3]>=MK[4],np.float32(vs[3]),np.float32(vs[4])); kk=g_(fr*.66+bk*.34,1.2)[...,None]; h=UN+HALO*kk
    # lines
    am=np.zeros((H,W),np.float32)
    for k in range(5): am+=lines(i,k)*WT[k]*vs[k]
    am=np.clip(am,0,1); a=h[...,3]; h[...,:3]=h[...,:3]*(1-.34*am*(1-LN))[...,None]+(am*LN*.21*a)[...,None]*(hc*.75+wc*.25)
    # logos and name
    F=np.zeros((H,W),np.float32); L=F.copy()
    for k,p,o in lg:
        if o<=0: continue
        v=slot(p); (x,y),f,l=logo(k,tuple(np.round(v,2)),round(float(v[2]),2))
        for Z,z in((F,f),(L,l)): t=Z[max(0,y):y+z.shape[0],max(0,x):x+z.shape[1]]; np.maximum(t,z[max(0,-y):,max(0,-x):][:t.shape[0],:t.shape[1]]*o,out=t)
    if tx:
        n,ta,o,tb=tx; tot=sum(map(len,NAME[n])); ch=int(np.clip(ta/TYPE if len(NAME[n])<2 else (ta/TYPE if ta/TYPE<len(NAME[n][0]) else max(len(NAME[n][0]),(ta-.18)/TYPE)),0,tot))
        L=np.maximum(L,text(n,ch,False)*o)
    ot=[]
    for k in range(5): ot.append(smp(OUT[k],sh[k],k)*vs[k])
    if lg or tx:
        F,L=(np.choose(OWN,[smp(Z,sh[k]+(leave(i) if k==0 else 0),k)*min(1.,.25+.75*vs[k]) for k in range(3)]) for Z in(F,L)); L=L*INS; F=F*INS
        f=np.clip(F-L,0,1)*(.31+.036*LN); a=.62*f; h[...,:3]=h[...,:3]*(1-a[...,None])+(hc*.62+wc*.38)*(.80*f)[...,None]*1.15; h[...,3]=1-(1-h[...,3])*(1-a)
        q=L*.96; gl=(g_(L,4.5)*.34+g_(L,11)*.20)*(1-q); h[...,:3]=(h[...,:3]+gl[...,None]*hc*.55)*(1-q[...,None])+wc*q[...,None]; h[...,3]=1-(1-h[...,3])*(1-q)
    e=np.max(ot,0)[...,None]; h[...,:3]=h[...,:3]*(1-e)+(hc*.55+wc*.45)*e; h[...,3:]=1-(1-h[...,3:])*(1-e)
    return np.clip(h,0,1).astype(np.float32)
if __name__=='__main__':
    import time; bg=np.load('bg.npy',mmap_mode='r')[Y0:Y1,X0:X1].astype(np.float32); from concurrent.futures import ThreadPoolExecutor; Ts=[float(x) for x in sys.argv[1].split(',')]; t0=time.time(); ims=[]
    for t in Ts: o=box(round(t*30)); ims.append((np.clip(o[...,:3]+bg*(1-o[...,3:]),0,1)*255).astype(np.uint8))
    print('per frame',(time.time()-t0)/len(Ts)); n=int(sys.argv[2]); r=[np.hstack(ims[j:j+n]) for j in range(0,len(ims),n)]; Image.fromarray(np.vstack(r)).save('q.png')
