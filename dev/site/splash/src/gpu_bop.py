# step 14: the head as a 3D shape that turns round the ears (a nod), not one that slides down. gpu_bop.py f 440,450 | full
import sys,time; AR=sys.argv[1:]; sys.argv=['x']
import numpy as np,cupy as cp,subprocess,gpu_clean as Q,eyes as Y,smile as SM,talk as TK,hands as HD,back_light as HO,face_light as FLT
from PIL import Image,ImageDraw
from scipy import ndimage as ndi
from scipy.interpolate import PchipInterpolator as PC
from cupyx.scipy import ndimage as cnd
from concurrent.futures import ThreadPoolExecutor as E
F,G,T=Q.F,Q.G,Q.T; LB=(0,60,1400,1760); HW=HD.Win(LB); BB=T.box(HW); BB=(*BB[:2],max(BB[2],HW.x0-T.ox+4),BB[3]); PD=14; P=20; s=HD.sx
# ---- eyes: 48 s; the third blink stays closed
OPEN=6.98; LONG=[(0,.27,0),(.08,.55,0),(.16,1,0),(OPEN,1,-.12),(OPEN+.10,.2,0),(OPEN+.16,.07,0),(OPEN+.22,0,0)]
LOOP=float(__import__('os').environ.get('LOOP','48')); MUSIC=LOOP==64      # 64 s: the version with music, 32 bars of 2 s. She nods once a second and is lowest on the beat
T1=13.14; PLAN=((2.4,Q.ONE),(7.64,Q.TWO),(T1-.80,Q.ONE),(T1,LONG),(23.5,Q.ONE),(28.6,Q.TWO),(34.1,Q.ONE),(39.4,Q.ONE),(44.6,Q.TWO))
if MUSIC:
    T1=31.26; LONG=[(a+5.5 if a>1 else a,*b) for a,*b in LONG]; PLAN=((2.4,Q.ONE),(5.85,Q.TWO),(12.6,Q.ONE),(15.9,Q.ONE),(19.2,Q.ONE),(23.5,Q.TWO),(27.4,Q.ONE),(T1-.80,Q.ONE),(T1,LONG),(46.2,Q.ONE),(50.6,Q.ONE),(55.4,Q.ONE),(59.7,Q.TWO))
def lid(t):
    for a,L in PLAN:
        r=[x for x in L if x[0]<=t-a+1e-6]
        if r and t-a<L[-1][0]: return float(r[-1][1]),float(r[-1][2])
    return 0.,0.
# ---- nod: the head turns forward round the neck; how far a point goes down depends on how near to us it is (depth)
BEAT,N,B0=1.30,5,T1+.32; NOD=11.                  # seconds, how many, start; most movement (full-size px, middle of the face)
BOPS=[(B0,N)]                                     # every time she bops: start, how many
if MUSIC: BEAT=1.; BOPS=[(9.58,8),(T1+.32,12)]; B0,N=BOPS[-1]
kt=[BOPS[0][0]-1]; kd=[0.]
for b0,n_ in BOPS:
    for n,a in enumerate([.6,.9]+[1.]*(n_-4)+[.9,.6]): kt+=[b0+n*BEAT,b0+n*BEAT+.42*BEAT]; kd+=[0,a]
    kt+=[b0+n_*BEAT,b0+n_*BEAT+2]; kd+=[0,0]
NF_=PC(kt,kd); nod=lambda t:float(np.mean([NF_(t+x) for x in(-.03,-.015,0,.015,.03)]))
# ---- smile: comes as her eyes close, stays while she bops , goes back once she stops
SMAX=1.; SB=T.box(SM.SW); SMILES=[((b0-.22,b0+1.38),(b0+n*BEAT-.50,b0+n*BEAT+1.20)) for b0,n in BOPS]; _c={}
def smile(t):
    r=[q for q in SMILES if q[0][0]<t<q[1][1]]
    if not r: return 0.
    SI,SO=r[0]
    e=lambda a,b:float(np.clip((t-a)/(b-a),0,1)); q=lambda x:x*x*x*(x*(6*x-15)+10); return round(SMAX*q(e(*SI))*(1-q(e(*SO))),3)
_b=lambda n:B0+(n+.42)*BEAT; H_=BEAT/2; WORDS=tuple(x for k in((2,6) if MUSIC else(2,)) for x in(_b(k)-H_,_b(k)-H_/2,_b(k),_b(k+1),_b(k+1)+H_))      # !ba ba ba - - ba ba: three quick ones (the third when her head is lowest), a rest, two slow ones from the next beat on
def lips(t): w=TK.weights(t,WORDS); v=smile(t); return (v,w) if v>0 or w else None
def mouth(v):
    if v not in _c:
        if len(_c)>40: _c.clear()
        _c[v]=SM.face(v[0],TK.mix(*v[1]) if v[1] else None)
    return _c[v]
live=lambda t:any(b0-.03<t<b0+n*BEAT+.03 for b0,n in BOPS)
yy,xx=np.mgrid[0:HW.h,0:HW.w]; fy,fx=(yy+HW.y0+.5)/s,(xx+HW.x0+.5)/s; ss=HD.ss
# depth in full-size px, 0 = the plane through the ears: a rounded head with its hair, nose out, eye sockets in
TH=np.radians(float(__import__('os').environ.get('TH','4.6'))); PSI=np.radians(8.); CX,CY=760.,690.; CAM=6000.; ZB=30.; ZC=110.      # tilt, how much she faces right, turning point, camera, depth of turning point, of the ear cup
bump=lambda x,y,a,b,h:h*np.exp(-((fx-x)/a)**2/2-((fy-y)/b)**2/2)
dome=380*np.sqrt(np.clip(1-((fx-755)/400)**2-((fy-545)/470)**2,0,1)); dome=ndi.gaussian_filter(dome,12)+bump(782,775,32,42,42)+bump(770,835,60,22,12)-bump(690,650,45,24,12)-bump(895,655,32,22,12)
seg=lambda p,q:(lambda t:np.hypot(fx-p[0]-t*(q[0]-p[0]),fy-p[1]-t*(q[1]-p[1])))(np.clip(((fx-p[0])*(q[0]-p[0])+(fy-p[1])*(q[1]-p[1]))/((q[0]-p[0])**2+(q[1]-p[1])**2),0,1))
cup=np.maximum(1-ss(np.hypot((fx-440)/170,(fy-620)/260),.72,1.3),1-ss(seg((190,330),(430,560)),30.,110.)); low=ss(fy,640.,800.); Z1=dome*(1-cup)+ZC*cup; Z1=Z1*(1-low*(1-ss(fx,470.,600.)))+ZC*low*(1-ss(fx,470.,600.))
Z2=Z1*(1-low)+90*low                       # hair hanging beside the face: at the sides of the head
Z3=ZC+np.clip((fx-490)/215,0,1)*195      # microphone: from the cup to the mouth
EY,ER=[float(v) for v in __import__('os').environ.get('HP','10,2.2').split(',')]; ER=np.radians(ER)
ew=(1-ss(fx,470.,760.))*np.maximum(cup,1-ss(np.hypot((fx-755)/400,(fy-545)/470),.95,1.25)); EDY=G(((ew*EY+cup*(fx-440)*ER)*s).astype(np.float32)); EDX=G((-cup*(fy-640)*ER*s).astype(np.float32))
LAG=.09*ss(np.hypot((fx-755)/400,(fy-545)/470),.7,1.25)*(1-cup)      # seconds; loose hair comes a little late
# three layers: face (behind the collar), the rest (hair, headphones, hand), microphone arm on top. Towards the collar, the cuff and the shoulders the movement of the rest ends: there the painting stays as it is
from head_shape import FACE,MIC,JAW,EXT
def shp(p): i=Image.new('L',(HW.w*4,HW.h*4)); ImageDraw.Draw(i).polygon([((x*s-HW.x0)*4,(y*s-HW.y0)*4) for x,y in p],fill=255); return G(np.asarray(i.resize((HW.w,HW.h),Image.BOX)).astype(np.float32)/255)[...,None]
FM,MM=shp(FACE),shp(MIC); u=ss(fx,560.,760.); FADE=(1-ss(fy,775.,925.))*(1-u)+(1-ss(fy,700.,890.))*u; FADE=FADE*(1-(1-cup)*(1-ss(fx,215.,330.))*ss(fy,470.,570.)); ONE_=np.ones_like(fx); FL=[tuple(G(np.asarray(v,np.float32)) for v in q) for q in((Z1,ONE_,LAG*0),(Z2,FADE,LAG),(Z3,ONE_,LAG*0))]; GX,GY=G((fx-CX).astype(np.float32)),G((fy-CY).astype(np.float32))
# the hair along her right cheek goes with the cheek itself (all of it at the cheek's edge, less further out, nothing at the collar)
ck_=Image.new('L',(HW.w,HW.h)); ImageDraw.Draw(ck_).polygon([(x*s-HW.x0,y*s-HW.y0) for x,y in [(700,560),(938,560)]+JAW],fill=1)
CK=(1-ss(ndi.distance_transform_edt(np.asarray(ck_)<1)/s,8.,170.))*ss(fx,770.,835.)*ss(fy,560.,640.); CK=ndi.gaussian_filter(CK,3); CW=1-ss(fy,752.,860.); FE=G(np.maximum(FADE,CK*CW).astype(np.float32)); CK,CW=G(CK.astype(np.float32)),G(CW.astype(np.float32))
# her jaw keeps its own shape: with its line it passes in front of the hair and the far side of the collar; only the bottom of the chin (left of DX) stays behind the front of the collar
jo=[]
for i,(x,y) in enumerate(JAW): a,b=JAW[max(i-1,0)],JAW[min(i+1,len(JAW)-1)]; dx,dy=b[0]-a[0],b[1]-a[1]; l=np.hypot(dx,dy); e=7.*min(1,i/3); jo.append((x-dy/l*-e,y-dx/l*e) if 0 else (x+dy/l*e,y-dx/l*e))
FJ=shp([(400,640),(400,-10),(1400,-10),(1400,640)]+jo+[(x-2,y+6) for x,y in EXT]+[(585,640)])
RIM=[(711,915),(730,917),(752,917),(766,914),(780,908.5),(795,902.5),(810,896.5),(825,890),(838,881),(849,870),(857,861)]      # top line of the collar's front rim
al_=[(1400,640),(1400,1100),(864,1100),(862,861)]+RIM[::-1]+[(700,914),(700,640)]
AL=shp(al_)*G(ss(fx,708.,722.).astype(np.float32))[...,None]
OVER=__import__('os').environ.get('CHIN')=='over'      # the earlier look: the chin passes over the collar
if OVER: yE=PC([p[0] for p in sorted(JAW+EXT)],[p[1] for p in sorted(JAW+EXT)]); AL=shp([(1400,640),(1400,1100),(760,1100)]+[(x,float(yE(min(x,930)))+60) for x in range(760,584,-4)]+[(586,640)])*G(ss(fx,588.,606.).astype(np.float32))[...,None]
# the black line round the tip of the microphone belongs to the microphone: complete, also where the chin line covers it at rest
TIP_O=[(640,879),(658,891),(677,898.5),(690,903.5),(700,909),(707,915.5),(711,924),(712.3,934),(711,942.5),(706.5,949),(699,954),(689,957),(679,956.3),(664,950.5),(640,937)]
TIP_I=[(640,884),(658,896),(677,903.5),(688,908.5),(696.5,914),(702.5,921),(706.3,929),(707,936.5),(704.5,942.5),(699,948),(690,951.5),(680,951.5),(664,945),(640,932)]
TO=shp(TIP_O); TB=cp.clip(TO-shp(TIP_I),0,1)*G(ss(fx,644.,664.).astype(np.float32))[...,None]; MM=cp.maximum(MM,TO*G((fx>646).astype(np.float32))[...,None])
# collar and chin line painted on under the microphone: every point takes the painting beside it, at the same distance from the chin line
J_=sorted(JAW+EXT); yJ=PC([p[0] for p in J_],[p[1] for p in J_]); jx=np.clip(fx,586,914); dj=fy-yJ(jx); xs=np.where(fx<720,720+(720-fx)*.55,fx); xs=np.minimum(xs,790); UY,UX=G(((yJ(xs)+dj-fy)*s).astype(np.float32)),G(((xs-fx)*s).astype(np.float32))
MW=shp(MIC[:7]+[(690,907),(712,913),(714,930),(714,957),(702,957)]+MIC[14:]); md=ndi.binary_dilation(cp.maximum(MM,MW).get()[...,0]>.02,iterations=3); up=np.zeros_like(md); up[:-7]=md[7:]; UA=ndi.gaussian_filter((md&up&(fx<727)).astype(np.float32),.6)*np.clip(dj*s+.5,0,1)*ss(fx,585.,625.); UA=G(UA.astype(np.float32))[...,None]
# faint shadow of the collar on the cheek (only while she is down)
SHADE=float(__import__('os').environ.get('SHADE','0'))*(not OVER); SH=G((np.exp(-ndi.distance_transform_edt((FM if OVER else cp.maximum(FM,AL)).get()[...,0]>.5)/s/15)*ss(fy,848.,892.)*ss(fx,655.,735.)*(1-ss(fx,785.,835.))).astype(np.float32))[...,None]; TINT=G(np.array([1.,.8,.62],np.float32))
I=Image.new('L',(HW.w*4,HW.h*4)); ImageDraw.Draw(I).polygon([((x*s-HW.x0)*4,(y*s-HW.y0)*4) for x,y in((1040,722),(1347,450),(1500,420),(1500,1400),(1330,1400))],fill=255); PRI=G(np.asarray(I.resize((HW.w,HW.h),Image.BOX)).astype(np.float32)/255)[...,None]
# the front of the collar gives way when the chin comes down: everything above the fold sinks, the fold takes it up, below it nothing moves
COL=float(__import__('os').environ.get('COL','10')); yF=PC([640,660,680,700,720,750,790,810,840,870],[1000,988,976,965,959,957,955,951,947,935])(np.clip(fx,640,870))
CO=G((COL*s*(1-ss(fy,yF-6,yF+32))*ss(fx,652.,712.)*(1-ss(fx,775.,866.))).astype(np.float32)); give=lambda t:float(ss(np.float64(nod(t-.04)),.04,1.))      # full-size px at the lowest point
BODY=G(np.load('hb2/body.npy'))
def turn(F,t):                                     # where every point of a layer goes when the head turns (video px)
    z,f,lag=F; n0,n1=nod(t),nod(t-.09); th=TH*(n0+(n1-n0)*lag/.09); c,q=cp.cos(th),cp.sin(th); cs,sn=float(np.cos(PSI)),float(np.sin(PSI)); zz=z+ZB
    a=GX*cs-zz*sn; w=GX*sn+zz*cs; w2=w*c-GY*q; y2=GY*c+w*q; x2=a*cs+w2*sn; z2=-a*sn+w2*cs; k=(CAM-zz)/(CAM-z2); nn=n0+(n1-n0)*lag/.09; return ((y2*k-GY)*s+EDY*nn)*f,((x2*k-GX)*s+EDX*nn)*f
def smp(h,a,b,o=3):
    z=cp.pad(h,((PD,PD),(PD,PD),(0,0)),mode='edge'); c=cp.stack([a+PD,b+PD]); return cp.clip(cp.stack([cnd.map_coordinates(cnd.spline_filter(z[...,k],3,output=cp.float32) if o==3 else z[...,k],c,order=o,prefilter=False,mode='nearest') for k in range(z.shape[-1])],-1),0,1)
SKIN=[(806,451),(853,483),(893,538),(906,573),(910,602),(944,612),(940,632),(933,659),(926,695),(915,734),(901,773),(881,816),(857,851),(838,877),(806,899),(759,910),(712,906),(665,883),(587,773),(571,655),(634,475),(728,447)]      # her face without the hair
FLM=G(FLT.mask(Z1,fx,fy,cnd.gaussian_filter(shp(SKIN)[...,0],2.5).get()*(1-ss(fy,800.,868.)*(1-ss(fx,700.,760.))),s))[...,None]; FLS=FLT.signal(); FLC=G(FLT.TINT)
_e={}
def eye_change(K,l):
    if (K,l) not in _e: _e[K,l]=Y.face([(K,l)])-Y.F0
    return _e[K,l]
def changed(H,j):                                  # her head with everything that changes on it: eyes, mouth, the hologram's light
    t=j/30; H1=H.copy(); f=eye_change(*lid(t)); y,x=Y.EW.y0-HW.y0,Y.EW.x0-HW.x0; H1[y:y+f.shape[0],x:x+f.shape[1]]+=f; v=lips(t)
    if v: f=mouth(v)-SM.F0; y,x=SM.SW.y0-HW.y0,SM.SW.x0-HW.x0; H1[y:y+f.shape[0],x:x+f.shape[1]]+=f
    c=H1[...,:3]; e=FLM*float(FLS[j%len(FLS)]); q=c.mean(-1,keepdims=True); H1[...,:3]=c+(H1[...,3:]-c)*e*(FLC*(.75*q+.05)-(1-FLC)*c*.35); return H1
def bop(g,j,H,m,scr):
    t=j/30; H=G(H); H1=changed(H,j)
    y0,y1,x0,x1=BB; M,off=G(m[:,:2]),m[:,2]; gy,gx=cp.mgrid[y0:y1,x0:x1].astype('f4'); o=off-np.array([HW.y0+P,HW.x0+P]); cy=M[0,0]*gy+M[0,1]*gx+float(o[0]); cx=M[1,0]*gy+M[1,1]*gx+float(o[1])
    b,h0=smp(BODY,cy,cx),smp(H,cy,cx); pic=G(g[y0:y1,x0:x1])/255; pr=smp(PRI,cy,cx,1)
    q=np.array(T.BGV[:max(y1,HO.BH),:max(x1,HO.BW)]); q[:HO.BH,:HO.BW]=scr; bg=G(q[y0:y1,x0:x1]); a_=(h0+b*(1-h0[...,3:]))[...,3:]; bg=bg+(pic-bg)*HD.ss(1-a_,.9,1.)
    back=cp.clip(b[...,:3]+bg*(1-b[...,3:]),0,1); c0=cp.clip(h0[...,:3]+back*(1-h0[...,3:]),0,1); a0=h0[...,3:]; ex=pic-c0; w0=HD.ss(a0,.5,1.); exw=ex*w0
    def layer(F_,mask=None):                        # the piece moved by the field D; and that mask moved with it
        dy,dx=turn(F_,t)
        if F_ is FL[1]: ay,ax=turn(FL[0],t); dy,dx=dy+(ay*CW-dy)*CK,dx+(ax*CW-dx)*CK
        qy,qx=cy,cx
        for _ in range(9): c_=cp.stack([qy,qx]); qy,qx=cy-cnd.map_coordinates(dy,c_,order=1,mode='nearest'),cx-cnd.map_coordinates(dx,c_,order=1,mode='nearest')
        h1=smp(H1,qy,qx); c1=cp.clip(h1[...,:3]+back*(1-h1[...,3:]),0,1); a1=h1[...,3:]; e=cp.stack([cnd.map_coordinates(exw[...,k],cp.stack([gy-y0+qy-cy,gx-x0+qx-cx]),order=1,mode='nearest') for k in range(3)],-1)      # light on her goes with her
        o=c1+e*a1+ex*(1-HD.ss(cnd.uniform_filter(cnd.maximum_filter(cp.maximum(a0,a1)[...,0],7),3),0.,1.)[...,None])
        return o,(smp(mask,qy,qx,1) if mask is not None else None),(qy,qx)
    f_,fj,qf=layer(FL[0],FJ); o_,fm,q2=layer(FL[1],FM); w=HD.ss(cnd.map_coordinates(FE,cp.stack(q2),order=1,mode='nearest'),0.,.02)[...,None]; o_=pic+(o_-pic)*w
    n_,mm,q3=layer(FL[2],MM); n_=n_*(1-smp(TB,q3[0],q3[1],1)); ua=smp(UA,cy,cx,1)
    if SHADE: f_=f_*(1-SHADE*min(1.,nod(t))*TINT*smp(SH,cy-give(t)*cnd.map_coordinates(CO,cp.stack([cy,cx]),order=1,mode='nearest'),cx,1))
    uy,ux=[cnd.map_coordinates(v,cp.stack([cy,cx]),order=1,mode='nearest') for v in(UY,UX)]; u_=cp.stack([cnd.map_coordinates(pic[...,k],cp.stack([gy-y0+uy,gx-x0+ux]),order=1,mode='nearest') for k in range(3)],-1); o_=o_+(u_-o_)*ua
    gv=give(t); ay=cy
    if gv>0:
        for _ in range(4): ay=cy-gv*cnd.map_coordinates(CO,cp.stack([ay,cx]),order=1,mode='nearest')
        dc=ay-cy; y_=cp.stack([gy-y0+dc,gx-x0]); o2=cp.stack([cnd.map_coordinates(o_[...,k],y_,order=3,mode='nearest') for k in range(3)],-1); o_=cp.where(cp.abs(dc)[...,None]>1e-3,cp.clip(o2,0,1),o_); fm=cnd.map_coordinates(fm[...,0],y_,order=1,mode='nearest')[...,None]
    fm=cp.maximum(fm,fj*smp(AL,ay,cx,1)); out=o_+(f_-o_)*fm; out=out+(n_-out)*mm; k=min(1.,nod(t)/.06); c2=pic+(cp.clip(smp(H1,cy,cx)[...,:3]-h0[...,:3],-1,1)) if k<1 else 0      # at rest: exactly the painted picture
    out=out*k+c2*(1-k) if k<1 else out; out=out*(1-pr)+pic*pr; r=g.copy(); r[y0:y1,x0:x1]=(cp.clip(out,0,1)*255+.5).astype(cp.uint8).get(); return r
def load(j):
    t=j/30; i=j%480
    return (np.load(f'hb2/{i:03d}.npy').astype(np.float32),Q.M(i),HO.CLEAN+HO.screens_at(i)) if live(t) else None
def one(g,j,d):
    if d: return bop(g,j,*d)
    K,l=lid(j/30)
    if K>0: g=g.copy(); Q.add(g,Q.BE,Y.EW,Y.F0,Y.face([(K,l)]),Q.M(j))
    v=lips(j/30)
    if v: g=g.copy(); Q.add(g,SB,SM.SW,SM.F0,mouth(v),Q.M(j))
    return g
def frames(a=0,n=1440):
    r=subprocess.Popen(f'ffmpeg -loglevel error -ss {a/30-.012 if a else 0} -i clean.mkv -f rawvideo -pix_fmt rgb24 -'.split(),stdout=subprocess.PIPE)
    for j in range(a,a+n): yield j,np.frombuffer(r.stdout.read(F.OW*F.OH*3),np.uint8).reshape(F.OH,F.OW,3)
    r.kill()
if __name__=='__main__':
    t0=time.time()
    if AR[0]=='f':
        for j in map(int,AR[1].split(',')):
            for _,g in frames(j,1): Image.fromarray(one(g,j,load(j))).save(f'f15_{j}s{"o" if OVER else ""}.png')
        Image.fromarray((Z1/430*255).clip(0,255).astype(np.uint8)).save('w15.png')
    elif AR[0]=='seg':
        a,n=int(AR[1]),int(AR[2]); p=F.enc(f'step38{"b"*F.VB}_{a}.mp4',F.OW,F.OH,7)
        with E(4) as e,E(1) as w:
            for (j,g),d in zip(frames(a,n),F.ahead(e,load,((j,) for j in range(a,a+n)))): f=w.submit(p.stdin.write,one(g,j,d).tobytes()); j%20 or f.result()
        p.stdin.close(); print(p.wait())
    else:
        p=F.enc('step31.mp4',F.OW,F.OH,12)
        with E(5) as e,E(1) as w:
            for (j,g),d in zip(frames(),F.ahead(e,load,((j,) for j in range(1440)))): f=w.submit(p.stdin.write,one(g,j,d).tobytes()); j%20 or f.result()
        p.stdin.close(); print(p.wait())
    print('seconds',round(time.time()-t0,1))
