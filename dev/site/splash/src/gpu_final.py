# step 19, the last one: her head moves a little now and then. gpu_final.py seg 5 <first frame> <frames> -> final_<first>.mp4 | f 5 100,200. 5 is the version in use, the others are earlier tries
import sys,time; A=sys.argv[1:]; sys.argv=['x','f','']
import gpu_bop as B
from gpu_bop import *
V=int(A[1]); W2=2*np.pi
E0=lambda t:float(1-ss(np.float64(t),10.6,13.1)+ss(np.float64(t),20.2,22.9))      # the bop stays as it is: the sway ends before it and comes back after it
S_=lambda t,T,p=0.:np.sin(W2*(t/T-p))
# little movements now and then: each starts just before a blink, quick at first and settling softly, then she rests. (start, seconds, nod, turn, lean)
MV=[(2.2,1.3,.32,.70,.15),(7.35,1.5,-.12,.05,-.42),(10.4,1.7,0,0,0),(23.2,1.4,-.22,-.50,-.25),(28.3,1.2,.36,.72,.18),(33.8,1.5,.05,.15,-.38),(39.1,1.3,-.18,-.45,.10),(44.3,1.4,.34,.62,.22),(46.2,1.7,0,0,0)]
GROOVE=0.
if MUSIC:
    MV=[(2.2,1.3,.32,.70,.15),(5.6,1.5,-.12,.05,-.42),(7.8,1.7,0,0,0),(19.,1.4,-.22,-.50,-.25),(23.3,1.2,.36,.72,.18),(27.2,1.5,.05,.15,-.38),(29.6,1.7,0,0,0),(46.,1.3,-.18,-.45,.10),(50.4,1.4,.34,.62,.22),(55.2,1.4,-.20,-.50,-.20),(59.5,1.5,.10,.30,-.30),(62.,1.7,0,0,0)]
    GROOVE=.9; _g=PC([0,.42,1],[0,1,0])           # degrees: between the bops she keeps nodding a little, lowest on the same beats
def groove(t):
    if not GROOVE: return 0.
    e=min(min(float(ss(np.float64(b0-t),0.,1.6)) if t<b0+n*BEAT/2 else float(ss(np.float64(t-b0-n*BEAT),0.,1.6)) for b0,n in BOPS),1.); return GROOVE*e*float(np.mean([_g((t+x+.42)%1) for x in(-.03,-.015,0,.015,.03)]))
def moves(t,k):
    p=np.zeros(3)
    for a,d,*q in MV:
        u=float(np.clip((t-a)/d,0,1))**.8; e=u*u*u*(u*(6*u-15)+10); p=p+(np.array(q)-p)*e
    return tuple(p*k)
SWAY={4:lambda t:moves(t,1.),5:lambda t:moves(t,1.7),0:lambda t:(0,0,0),                                     # degrees: nod (+ = down), turn (+ = to the right), lean (+ = to the right)
 1:lambda t:(.50*S_(t,9.6)+.12*S_(t,16,.3),0,0),
 2:lambda t:(.14*S_(t,8,.2),.75*S_(t,12)+.15*S_(t,6.857,.2),.06*S_(t,12,.1)),
 3:lambda t:(.58*S_(t,12,.25),.27*S_(t,12,.1),.76*S_(t,12))}[V]
J0=45.20; JOLT=__import__('os').environ.get('JOLT')=='1'; B.PLAN=B.PLAN if MUSIC else B.PLAN[:-1]+((45.80 if JOLT else 44.6,Q.TWO),); JK=PC([0,J0,J0+.17,J0+.42,J0+.95,J0+2.7,48],[0,0,1,.72,.66,0,0]); JP=np.array([-1.25,-.25,-.12,-3.,-2.])*JOLT      # the jolt, as the first logo appears, eyes open; the quick double blink comes after it (before: 44.6): nod, turn, lean, shift x and y (full-size px)
def pose(t,ls=0.,lj=0.):
    e=lambda u:(E0(u) if V<4 else 1.)*np.array([*SWAY(u%LOOP),0,0],float)+np.array([groove(u%LOOP),0,0,0,0])
    return e((t-ls)%LOOP)+JP*float(np.mean([JK(min((t-lj+x)%LOOP,48)) for x in(-.03,-.015,0,.015,.03)]))
BODY=G(np.load('body_sway.npy'))      # only the place behind the tip of the microphone differs
NX,NY=700.,930.      # the neck: she leans round this point
# how much a point follows: all of the face, then softly less outside the jaw; nothing at the front of the collar, the cuff and the shoulders
sj=lambda p:np.asarray((lambda i:(ImageDraw.Draw(i).polygon([(x*s-HW.x0,y*s-HW.y0) for x,y in p],fill=1),i)[1])(Image.new('L',(HW.w,HW.h))))>0
face=sj([(400,640),(520,420),(940,420),(940,640)]+JAW+EXT+[(585,640)]); mic=sj(MIC)
wf=1-ss(ndi.distance_transform_edt(~(face|mic))/s,0.,34.)
rx=[p[0] for p in RIM]; ry=[p[1] for p in RIM]; yr=np.interp(fx,rx,ry); rim=ss(yr-fy,1.,42.); gate=ss(fx,712.,735.)*(1-ss(fx,857.,885.)); rim=1-(1-rim)*gate; rim=np.where(fy>860,np.where(mic,1,rim),rim)
fd=np.maximum(FADE,(CK*CW).get()); WT=np.maximum(fd,wf)*rim; WT=ndi.gaussian_filter(WT,2.); ZZ=wf*np.where(mic&(fy>800),Z3,Z1)+(1-wf)*Z2; ZZ=ndi.gaussian_filter(ZZ,2.)
WT,ZZ,LG=G(WT.astype(np.float32)),G(ZZ.astype(np.float32)),G((LAG/.09*(1-wf)).astype(np.float32))
def field(t):
    p,q=pose(t),pose(t,.30 if V<4 else .12,.10); a=[float(p[k])+float(q[k]-p[k])*LG for k in range(5)]; r=np.pi/180; cs,sn=float(np.cos(PSI)),float(np.sin(PSI)); zz=ZZ+ZB
    th=a[0]*r; c,k=cp.cos(th),cp.sin(th); u=GX*cs-zz*sn; w=GX*sn+zz*cs; w2=w*c-GY*k; y=GY*c+w*k; x=u*cs+w2*sn; z=-u*sn+w2*cs
    b=a[1]*r; c,k=cp.cos(b),cp.sin(b); x,z=x*c+z*k,z*c-x*k; f=(CAM-zz)/(CAM-z); x,y=x*f,y*f
    l=a[2]*r; c,k=cp.cos(l),cp.sin(l); ox,oy=x-(NX-CX),y-(NY-CY); x,y=ox*c-oy*k+(NX-CX),ox*k+oy*c+(NY-CY)
    n=th/TH; return ((y-GY+a[4])*s+EDY*n)*WT,((x-GX+a[3])*s+EDX*n)*WT
still=lambda t:np.abs(pose(t)).max()<1e-4 and np.abs(pose(t,.3,.1)).max()<1e-4
def move(g,j,H,m,scr):
    t=j/30; K,l=lid(t); H=G(H); H1=H
    if K>0: f=Y.face([(K,l)])-Y.F0; y,x=Y.EW.y0-HW.y0,Y.EW.x0-HW.x0; H1=H.copy(); H1[y:y+f.shape[0],x:x+f.shape[1]]+=f
    v=lips(t)
    if v: f=mouth(v)-SM.F0; y,x=SM.SW.y0-HW.y0,SM.SW.x0-HW.x0; H1=H1.copy(); H1[y:y+f.shape[0],x:x+f.shape[1]]+=f
    y0,y1,x0,x1=BB; M,off=G(m[:,:2]),m[:,2]; gy,gx=cp.mgrid[y0:y1,x0:x1].astype('f4'); o=off-np.array([HW.y0+P,HW.x0+P]); cy=M[0,0]*gy+M[0,1]*gx+float(o[0]); cx=M[1,0]*gy+M[1,1]*gx+float(o[1])
    b,h0=smp(BODY,cy,cx),smp(H,cy,cx); pic=G(g[y0:y1,x0:x1])/255; pr=smp(PRI,cy,cx,1)
    q=np.array(T.BGV[:max(y1,HO.BH),:max(x1,HO.BW)]); q[:HO.BH,:HO.BW]=scr; bg=G(q[y0:y1,x0:x1]); a_=(h0+b*(1-h0[...,3:]))[...,3:]; bg=bg+(pic-bg)*HD.ss(1-a_,.9,1.)
    back=cp.clip(b[...,:3]+bg*(1-b[...,3:]),0,1); c0=cp.clip(h0[...,:3]+back*(1-h0[...,3:]),0,1); ex=pic-c0; exw=ex*HD.ss(h0[...,3:],.5,1.)
    dy,dx=field(t); qy,qx=cy,cx
    for _ in range(6): c_=cp.stack([qy,qx]); qy,qx=cy-cnd.map_coordinates(dy,c_,order=1,mode='nearest'),cx-cnd.map_coordinates(dx,c_,order=1,mode='nearest')
    h1=smp(H1,qy,qx); c1=cp.clip(h1[...,:3]+back*(1-h1[...,3:]),0,1); e=cp.stack([cnd.map_coordinates(exw[...,k],cp.stack([gy-y0+qy-cy,gx-x0+qx-cx]),order=1,mode='nearest') for k in range(3)],-1)
    ed=HD.ss(cnd.uniform_filter(cnd.maximum_filter(cp.maximum(h0,h1)[...,3],7),3),0.,1.); dd=cnd.maximum_filter(cp.hypot(qy-cy,qx-cx),9); ed=ed*cp.clip(dd/.8,0,1)      # what is left over at the old edge goes as soon as the edge has moved away
    out=c1+e+(ex-exw)*(1-ed[...,None]); out=out*(1-pr)+pic*pr; r=g.copy(); r[y0:y1,x0:x1]=(cp.clip(out,0,1)*255+.5).astype(cp.uint8).get(); return r
def load2(j):
    t=j/30; i=j%480
    if live(t): return load(j)
    return None if still(t) else (np.load(f'hb2/{i:03d}.npy').astype(np.float32),Q.M(i),HO.CLEAN+HO.screens_at(i))
def one2(g,j,d): return one(g,j,d) if d is None or live(j/30) else move(g,j,*d)
if __name__=='__main__':
    t0=time.time()
    if A[0]=='f':
        for j in map(int,A[2].split(',')):
            for _,g in frames(j,1): Image.fromarray(one2(g,j,load2(j))).save(f'sw{V}_{j}.png'); Image.fromarray(one(g,j,None)).save(f'sw_{j}.png')
        w=WT.get(); Image.fromarray(np.hstack([(w*255).clip(0,255),(ZZ.get()/430*255).clip(0,255)]).astype(np.uint8)).save('wsway.png')
    else:
        a,n=int(A[2]),int(A[3]); p=F.enc(f'final_{a}.mp4',F.OW,F.OH,7)
        with E(4) as e,E(1) as w:
            for (j,g),d in zip(frames(a,n),F.ahead(e,load2,((j,) for j in range(a,a+n)))): f=w.submit(p.stdin.write,one2(g,j,d).tobytes()); j%20 or f.result()
        p.stdin.close(); print(p.wait())
    print('seconds',round(time.time()-t0,1))
