# step 8: thin robot, camera robot, bubble. Boxes turned in 3D (depth from the drawn edges), shadows follow. scene(t,shutter,pop) -> rgb of box RB (full size px)
import os,numpy as np
from PIL import Image,ImageDraw
from scipy import ndimage as ndi
from scipy.interpolate import PchipInterpolator
RB=(1060,0,1860,490); T=16.; g_=ndi.gaussian_filter
AMP,DRIFT=12.,3.                               # hover: same strength as hers, period 8 s
LAG_T,LAG_C=.8,1.7                             # hover runs a little after hers
X0,Y0=RB[:2]; W,H=RB[2]-X0,RB[3]-Y0; Y,X=np.mgrid[0:H,0:W].astype(np.float32); X+=X0; Y+=Y0
rd=lambda f:(lambda a:np.dstack([a[...,:3]*a[...,3:],a[...,3]]))(np.asarray(Image.open(f).convert('RGBA').crop(RB)).astype(np.float32)/255)
over=lambda a,b:a+b*(1-a[...,3:])
def poly(P,s=4): im=Image.new('L',(W*s,H*s)); ImageDraw.Draw(im).polygon([((x-X0)*s,(y-Y0)*s) for x,y in P],fill=255); return np.asarray(im.resize((W,H),Image.BOX)).astype(np.float32)/255
def stroke(P,w,s=4): im=Image.new('L',(W*s,H*s)); ImageDraw.Draw(im).line([((x-X0)*s,(y-Y0)*s) for x,y in P],fill=255,width=int(w*s),joint='curve'); return np.asarray(im.resize((W,H),Image.BOX)).astype(np.float32)/255
ss=lambda x,a,b:(lambda u:u*u*(3-2*u))(np.clip((x-a)/(b-a),0,1))
def near(a,ok): i=ndi.distance_transform_edt(~ok,return_distances=False,return_indices=True); return a[i[0],i[1]]
# ---------- pictures
line=rd('lay/00_Original_line_art.png'); LY=dict(bub=rd('lay/20_Speech_bubble.png'),thin=rd('lay/21_Robot_small.png'),cam=rd('lay/22_Robot_camera.png')); herA=np.load('her.npy',mmap_mode='r')[RB[1]:RB[3],RB[0]:RB[2],3].astype(np.float32)
D={k:ndi.distance_transform_edt(v[...,3]<.5) for k,v in LY.items()}; dm=np.min(list(D.values()),0); IM={}
for k,v in LY.items(): m=(D[k]<=dm)*np.clip((9-D[k])/2,0,1)*(herA<.5); IM[k]=over(line*m[...,None].astype(np.float32),v)
sol=np.max([v[...,3] for v in IM.values()],0)
# ---------- wall without the robots, and their shadow
bg=np.load('bg.npy',mmap_mode='r')[RB[1]:RB[3],RB[0]:RB[2]].astype(np.float32); db=ndi.distance_transform_edt(IM['bub'][...,3]<.05); dr=np.minimum(*[ndi.distance_transform_edt(IM[k][...,3]<.05) for k in('thin','cam')])
def fillwall():
    k=(dr>62)&(db>14)&(herA<.05)&(ndi.distance_transform_edt(herA<.05)>16); k[:,-30:]=True; kf=k.astype(np.float32); o=np.zeros_like(bg); done=np.zeros((H,W),bool)
    for sg in(8,16,30,60,120):
        w=g_(kf,sg); v=np.stack([g_(bg[...,c]*kf,sg) for c in range(3)],-1); m=(w>.10)&~done; o[m]=(v/np.maximum(w,1e-6)[...,None])[m]; done|=m
    o[~done]=bg[k].mean(0); return np.stack([g_(o[...,c],14) for c in range(3)],-1)
SM=fillwall(); grain=np.random.RandomState(5).randn(H,W,1).astype(np.float32)*.005
free=(sol<.02)&(herA<.05)&(ndi.distance_transform_edt(sol<.02)>2.5)
q=np.clip(np.stack([g_(np.where(free,bg[...,c]/SM[...,c],0),2.)/np.maximum(g_(free.astype(np.float32),2.),1e-3) for c in range(3)],-1),.5,1.03)
near62=np.clip((64-dr)/22,0,1)*(1-0); q=1+(q-1)*near62[...,None]; q[~free]=1; SH={}
_t,_c=[ndi.distance_transform_edt(IM[k][...,3]<.05) for k in('thin','cam')]
for k,d,o in(('thin',_t,_c),('cam',_c,_t)):
    own=np.clip((o-d)/8+.5,0,1); base=IM[k][...,3]>.02                    # behind the robot: shadow continues from its lower left edge
    s=q.copy(); ok=free&(d<9)&(q.mean(-1)<.97); f=near(q,ok) if ok.any() else q; f=np.stack([g_(f[...,c],9) for c in range(3)],-1)
    off=np.roll(np.roll(IM[k][...,3],9,0),-9,1); m=g_(np.maximum(off,0)*1.,5)[...,None]
    s=np.where(base[...,None],1+(f-1)*m,s); r=ndi.binary_dilation(base,iterations=4)&~free|base; s=np.where((~free&~base)[...,None],near(s,free|base),s)
    b=np.clip(g_((ndi.binary_dilation(base,iterations=3)).astype(np.float32),2),0,1)[...,None]; s2=np.stack([g_(s[...,c],2.5) for c in range(3)],-1); s=s*(1-b)+s2*b; SH[k]=np.minimum(1+(s-1)*own[...,None],1.).astype(np.float32)
zone=np.clip((74-np.minimum(dr,db*3))/10,0,1); zone=g_(zone,2)[...,None]*(np.minimum(np.minimum(X-X0,X0+W-1-X),200)/12).clip(0,1)[...,None]
CLEAN=bg*(1-zone)+(SM+grain)*zone
# ---------- 3D: box directions from the picture (orthographic), depth z towards us
def axes(us):
    u=np.array([np.array(v)/np.hypot(*v) for v in us],float); M=np.linalg.solve(np.array([u[:,0]**2,u[:,1]**2,u[:,0]*u[:,1]]),[1,1,0]); assert (M>0).all() and (M<1).all(),M; return np.c_[u*np.sqrt(M)[:,None],-np.sqrt(1-M)]
def grad(p,q): return np.linalg.solve(np.array([p[:2],q[:2]]),[p[2],q[2]])
def boxz(A,K,z): return np.min([z+gr[0]*(X-K[0])+gr[1]*(Y-K[1]) for gr in(grad(A[0],A[1]),grad(A[0],A[2]),grad(A[1],A[2]))],0)
at=lambda Z,p:float(Z[int(p[1]-Y0),int(p[0]-X0)])
def soft(Z,s=1.6): return g_(Z.astype(np.float32),s)
# camera: down, left (back to the lens), right
AC=axes([(-14,136),(-100,-26),(106,-45)]); up=lambda A,px:-A[0][2]*px/np.hypot(*A[0][:2])*1.
Kc=(1478,195); ZC=boxz(AC,Kc,0.); base_top=ZC
k2=(1507,121); z=at(ZC,(1505,142))+(-AC[0][2])*21/np.hypot(*AC[0][:2]); m=poly([(1466,112),(1493,100),(1534,110),(1534,138),(1506,145),(1468,139)]); Zb=boxz(AC,k2,z); ZC=np.where(m>.5,np.maximum(Zb,ZC),ZC)
k3=(1444,248); z=at(boxz(AC,Kc,0.),(1459,232))+22*(-AC[2][2])/np.hypot(*AC[2][:2]); m=poly([(1343,218),(1372,204),(1460,231),(1463,268),(1445,283),(1343,258)]); ZC=np.where(m>.5,np.maximum(boxz(AC,k3,z),ZC),ZC)
za=at(boxz(AC,Kc,0.),(1424,152)); m=poly([(1392,163),(1392,128),(1400,122),(1400,-5),(1445,-5),(1442,122),(1453,128),(1451,150),(1444,161)]); ZA=za+(158-Y)*(-AC[0][2])/np.hypot(*AC[0][:2])+10; am=poly([(1394,157),(1408,160.5),(1428,160.5),(1440,158),(1448,154),(1452.5,148),(1453.5,138),(1460,128),(1460,-5),(1380,-5),(1380,140),(1391,153)])
# lens: round body along -left
ld=-AC[1]; cE=np.array([1614.,251.]); c0=cE-58*ld[:2]/np.hypot(*ld[:2]); zb=at(boxz(AC,Kc,0.),c0); n2=ld[:2]/np.hypot(*ld[:2]); al=(X-c0[0])*n2[0]+(Y-c0[1])*n2[1]; pe=-(X-c0[0])*n2[1]+(Y-c0[1])*n2[0]; rr=45-.18*np.clip(al,0,70)
sl=ld[2]/np.hypot(*ld[:2]); ZL=zb+al*sl+rr*np.sqrt(np.clip(1-(pe/rr)**2,0,1))*np.hypot(*ld[:2]); gR=grad(AC[0],AC[2]); ZE=zb+58*sl+gR[0]*(X-cE[0])+gR[1]*(Y-cE[1]); ZL=np.minimum(ZL,ZE)
# thin: down, back, width
AT=axes([(-.05,1),(-.5,-.866),(1,0)]); Kt=(1200,304); ZT=boxz(AT,Kt,0.); k=(1153,302); z=at(ZT,(1186,304))+33*(-AT[2][2])/np.hypot(*AT[2][:2]); ZS=boxz(AT,k,z); sm=poly([(1108,244),(1147,244),(1151,250),(1158,262),(1166,270),(1175,276),(1188,303),(1185,365),(1150,366),(1138,362),(1108,325)])
ZC,ZL,ZT,ZS,ZA=soft(ZC),soft(ZL,1.),soft(ZT),soft(ZS),soft(ZA)
# ---------- lens on its own layer, box painted on behind it
lm=poly([(1581.5,199.5),(1573,198),(1566,195.5),(1555,190),(1545,190),(1533,195.5),(1523,204.5),(1516,216),(1512.5,230),(1511,245),(1512,257),(1520,266.5),(1536,273),(1547,277.5),(1553,281),(1562,292),(1600,302),(1640,290),(1650,215),(1595,188),(1587,197)]); CAM=IM['cam']; LENS=CAM*lm[...,None]
INK=np.array([.02,.03,.05,1],np.float32)
def hfill(im,m,face,lum):                      # (worked out in a small window round the hole)
    y,x=np.where((face>.01)&(m>.004)); q=np.s_[max(0,y.min()-45):y.max()+45,max(0,x.min()-45):x.max()+45]; o=np.zeros_like(im); o[...,3]=1; o[q]=hfill_(im[q],m[q],face[q],lum); return o
def hfill_(im,m,face,lum):                      # colour of the face carried on smoothly under the part m
    hole=(face>.01)&ndi.binary_dilation(m>.004,iterations=1); ok=(face>.6)&~hole&(im[...,3]>.98)&(im[...,:3].mean(-1)>lum)&(im[...,0]-im[...,2]<.12); f=near(im,ok); fx=ndi.binary_dilation(hole,iterations=2)&ok
    f0=f.copy(); f=np.stack([g_(f[...,c],6) for c in range(4)],-1)
    for n in range(500): f=np.where(ok[...,None],f0,np.stack([ndi.uniform_filter(f[...,c],3) for c in range(4)],-1))
    f[...,3]=1; return f
def under2(im,m,face,edge,w,lum=.5):           # picture without the part in m: face continued, hidden outline drawn
    F=poly(face); m=np.maximum(m,np.clip(g_(ndi.binary_dilation(m>.3,iterations=4).astype(np.float32),1.)*1.02,0,1)*F); f=hfill(im,m,F,lum); w0=m[...,None]; b=f*F[...,None]; l=stroke(edge[0],w)
    for e in edge[1:]: l=np.maximum(l,stroke(e,w))
    b=b*(1-l[...,None])+INK*l[...,None]; return im*(1-w0)+b*w0
BODY=under2(CAM,lm,[(1500,186),(1583,154),(1579,206),(1573,268),(1480,322)],[[(1580,196),(1573,269)],[(1530,293),(1573,269)]],6.5,.6)
ANT=BODY*am[...,None]; BODY=under2(BODY,am,[(1376,170),(1394,157),(1455,138),(1470,133),(1465,150),(1436,172)],[[(1386,160.5),(1394,156.5),(1454,138.5)]],7)
SIDE=IM['thin']*sm[...,None]; TB=under2(IM['thin'],sm,[(1152,222),(1200,304),(1200,404),(1152,346)],[[(1152,232),(1152,344),(1172,372)]],7,.2)
# ---------- timeline (16 s)
key=lambda *k:PchipInterpolator(*np.array(k,float).T)
c_pan =key((0,0),(2.6,0),(3.7,-6.5),(5.0,-6.2),(6.1,5.),(7.6,5.4),(8.7,-2),(10.2,-2.4),(11.6,0),(16,0))        # turn left/right, degrees
c_tilt=key((0,0),(2.6,0),(3.9,5.),(5.0,4.6),(6.2,-4.5),(7.6,-5.),(8.8,3.2),(10.2,3.),(11.7,0),(16,0))          # lens up/down
c_roll=key((0,0),(2.7,0),(3.8,-2.2),(5.1,-2.),(6.2,2.6),(7.6,2.4),(8.8,-3.2),(10.2,-3.),(11.7,0),(16,0))
c_mx  =key((0,0),(2.6,0),(3.9,7),(5.0,8),(6.3,3),(7.6,2),(8.9,10),(10.2,10),(11.7,0),(16,0)); c_my=key((0,0),(2.6,0),(3.9,-3),(5.0,-3),(6.3,6),(7.6,6),(8.9,1),(10.2,1),(11.7,0),(16,0))
POP,BACK=2.55,12.35                             # bubble pops as the robot starts, comes back after it has returned
SHUT=(4.55,7.1,7.42,9.75)                      # shutter clicks
t_look=key((0,0),(4.3,0),(6.4,1.),(9.3,.96),(11.6,0),(16,0)); LOOK=10.5                              # looks at the logos inside, then once at the name on top, then back
c_fwd=key((0,0),(2.6,0),(4.7,1.),(5.4,1.),(6.8,.6),(7.8,.62),(9.2,1.),(9.95,1.),(12.2,0),(16,0)); FWD=62.; GROW=.045      # flies forward along its lens, towards the strings, and a little nearer to us
def hover(t,lag): a=2*np.pi*t/8-lag; return DRIFT*np.sin(a+1.9),-AMP*np.sin(a)
def Rt(ax,deg): ax=np.array(ax,float)/np.linalg.norm(ax); a=np.radians(deg); K=np.array([[0,-ax[2],ax[1]],[ax[2],0,-ax[0]],[-ax[1],ax[0],0]]); return np.eye(3)+np.sin(a)*K+(1-np.cos(a))*K@K
def turn(a,Z,Q,c,mv,b):                        # turn picture a with depth Z by Q round the point c, then shift
    x0,y0,x1,y1=[int(v) for v in(b[0]-X0,max(b[1]-Y0,0),b[2]-X0,b[3]-Y0)]; x,y=X[y0:y1,x0:x1]-c[0]-mv[0],Y[y0:y1,x0:x1]-c[1]-mv[1]; I=np.linalg.inv(Q[:2,:2]); z=Z[y0:y1,x0:x1]
    px,py=x,y
    for n in range(26):
        z=ndi.map_coordinates(Z,[py+c[1]-Y0,px+c[0]-X0],order=1,mode='nearest')-c[2]; u,v=x-Q[0,2]*z,y-Q[1,2]*z; nx,ny=I[0,0]*u+I[0,1]*v,I[1,0]*u+I[1,1]*v; px,py=px+.75*(nx-px),py+.75*(ny-py)
    o=np.zeros((H,W,a.shape[-1]),np.float32); o[y0:y1,x0:x1]=np.stack([ndi.map_coordinates(a[...,k],[py+c[1]-Y0,px+c[0]-X0],order=1,mode='constant') for k in range(a.shape[-1])],-1); return o
def move(a,dx,dy,cval=0.): return np.stack([ndi.shift(a[...,k],(dy,dx),order=1,mode='constant',cval=cval) for k in range(a.shape[-1])],-1)
# ---------- shutter: blades in the plane of the glass
eC=np.array([1613.5,251.]); eM=np.linalg.inv(np.array([AC[2][:2],AC[0][:2]]).T); eu=eM[0,0]*(X-eC[0])+eM[0,1]*(Y-eC[1]); ev=eM[1,0]*(X-eC[0])+eM[1,1]*(Y-eC[1]); er=np.hypot(eu,ev); ea=np.arctan2(ev,eu); RG=30.
glass=np.clip(RG-er+.5,0,1)*(np.clip((LENS[...,2]-LENS[...,0]*1.1-.01)*20,0,1)*0+1)
def shut(t):
    v=0.
    for s in SHUT:
        d=t-s
        if 0<=d<.42: v=max(v,ss(d,0,.10) if d<.17 else 1-ss(d,.17,.42))
    return float(v)
def lens(c):
    if c<=0: return LENS
    n=6; r=RG*1.08*(1-c); th=ea+.9*c; w=2*np.pi/n; f=(th%w)-w/2; hole=er*np.cos(f)-r*np.cos(w/2)       # distance to the edge of a six-sided opening
    m=np.clip(hole*.8+.5,0,1)*glass if r>.4 else glass; k=np.floor(th/w)%n; col=np.stack([np.choose(k.astype(int),v) for v in([.50,.60,.70,.64,.54,.46],[.58,.68,.77,.71,.62,.54],[.63,.72,.80,.75,.66,.59])],-1).astype(np.float32)
    ln_=np.clip(1.5-er*np.abs(np.sin(f+w/2-.0))*1.,0,1)*0+np.clip(1.7-np.minimum((th%w),w-(th%w))*er,0,1); ed=np.clip(1.6-np.abs(hole-1),0,1); rim=np.clip((er-RG+3.5)/2.5,0,1); d=np.maximum(np.maximum(ln_*.8,ed*.9),rim*.75)[...,None]; col=col*(1-d)+np.array([.03,.07,.12])*d
    o=LENS.copy(); a=(m*(LENS[...,3]>0))[...,None]; o[...,:3]=o[...,:3]*(1-a)+col*a; return o.astype(np.float32)
# ---------- flash: comes out of the small dark window at the top of the front
fP=np.array([1500.5,205.5]); _d=(CAM[...,:3].mean(-1)<.30)&(poly([(1488,196),(1513,188),(1513,212),(1488,221)])>.5); FW=g_(ndi.binary_dilation(ndi.binary_opening(_d,iterations=1),iterations=2).astype(np.float32),1.)
HUE=dict(orange=((1.,.60,.18),(1.,.90,.72)),blue=((.22,.66,1.),(.78,.93,1.))); FO=.55      # halo colour, colour of the star; strength of the flash
def flash(t):
    v=0.
    for s in SHUT:
        d=t-s
        if 0<d<.40: v=max(v,float(ss(d,-.01,.05)*(1-ss(d,.08,.40))))
    return v
def flare(o,p,v,roll,hue):                         # white core, four thin rays, warm halo and a wide faint light
    x,y=X-p[0],Y-p[1]; a=np.radians(roll-8); u,w=np.cos(a)*x+np.sin(a)*y,-np.sin(a)*x+np.cos(a)*y; q=np.hypot(x,y); L=.55+.45*v
    ray=lambda l,k,n,th:np.clip(1-np.abs(l)/n,0,1)**1.5*np.exp(-(k/(th*np.clip(1-np.abs(l)/n,.05,1)))**2)
    d1,d2=(u+w)*.7071,(u-w)*.7071; R=np.maximum.reduce([ray(u,w,105*L,4.5),ray(w,u,85*L,4.5),ray(d1,d2,42*L,3.5),ray(d2,d1,42*L,3.5)])
    core=np.exp(-(q/(17*L))**2); A=1-(1-.72*np.clip(1.25*core,0,1)*min(1,1.3*v))*(1-.55*R*min(1,1.2*v))*(1-.62*FO*v*np.exp(-(q/50)**2))*(1-.26*FO*v*np.exp(-(q/125)**2)); wh=np.clip(core*1.3+R,0,1)[...,None]
    c0,c1=[np.array(c) for c in HUE[hue]]; hot=np.clip(core*1.5-.5,0,1)[...,None]; return o+((c0*(1-wh)+(c1*(1-hot)+hot)*wh)-o)*A[...,None]
# ---------- bubble
GR=1.; SW=.14; PO=.3                       # grows for 1 s, swells .14 s, pieces at PO strength
bC=(1257.,112.); tip=(1349.,172.)
def bubble(t,pop,mv):
    B=IM['bub']
    if not pop or t<POP or t>=BACK+GR: return move(B,*mv)
    d=t-POP
    if t>=BACK:                                # grows out of its tip, a little too big, then settles
        u=(t-BACK)/GR; s=max(.02,1-np.exp(-5.2*u)*np.cos(7.2*u)*(1-u)); a=.05+.95*float(ss(u,.03,.42))**1.7; M=np.array([1/s,1/s]); o=[(tip[1]-Y0)-(tip[1]-Y0+mv[1])/s,(tip[0]-X0)-(tip[0]-X0+mv[0])/s]; return np.stack([ndi.affine_transform(B[...,k],M,o,order=1) for k in range(4)],-1).astype(np.float32)*a
    if d<SW:                                  # swells
        s=1+.09*ss(d,0,SW); fa=float(1-(1-PO)*ss(d,.02,SW)); o=[(bC[1]-Y0)-(bC[1]-Y0+mv[1])/s,(bC[0]-X0)-(bC[0]-X0+mv[0])/s]; return np.stack([ndi.affine_transform(B[...,k],[1/s,1/s],o,order=1) for k in range(4)],-1).astype(np.float32)*fa
    if d<SW+.42:                                  # bursts: torn pieces and short lines fly out
        u=(d-SW)/.42; e=1-(1-u)**2.2; x,y=X-bC[0]-mv[0],Y-bC[1]-mv[1]-10*u*u; r=np.hypot(x,y); an=np.arctan2(y,x); n=11; R=np.random.RandomState(3); pw=R.uniform(-.12,.12,n); pr=R.uniform(.85,1.2,n); pl=R.uniform(.45,1.,n); o=np.zeros((H,W,4),np.float32); ink=np.array([.04,.05,.09]); wh=np.array([.97,.975,.98])
        for j in range(n):
            a0=2*np.pi*j/n+pw[j]; da=(an-a0+np.pi)%(2*np.pi)-np.pi; c=70+44*e*pr[j]; hw=.29*pl[j]*(1-.55*e); th=7.*(1-e)+1.4; q=np.clip(th*np.sqrt(np.clip(1-(da/hw)**2,0,1))+.5-np.abs(r-c-6*(da/hw)**2*np.sign(.5-j%2)),0,1)*(np.abs(da)<hw); qi=np.clip((th-2.2)*np.sqrt(np.clip(1-(da/hw)**2,0,1))+.5-np.abs(r-c-6*(da/hw)**2*np.sign(.5-j%2)),0,1)*(np.abs(da)<hw)*(e<.8)
            col=ink*(1-qi[...,None])+wh*qi[...,None]; f=q*(1-ss(u,.6,1.)); o=over(np.dstack([col*f[...,None],f]).astype(np.float32),o)
            if j%2==0:                         # short lines between the pieces
                a1=a0+np.pi/n; dx,dy=np.cos(a1),np.sin(a1); l=x*dx+y*dy; p=np.abs(-x*dy+y*dx); l0,l1=78+50*e,92+42*e*1.0+12*(1-u); f=np.clip(1.9*(1-.5*u)+.5-p,0,1)*np.clip(l-l0,0,1)*np.clip(l1+14*(1-u)-l,0,1)*(1-ss(u,.5,.95)); o=over(np.dstack([ink*f[...,None],f]).astype(np.float32),o)
        return o*PO
    return np.zeros((H,W,4),np.float32)
# ---------- one picture
cC=(1478.,232.,at(ZC,(1478,196))-95); cT=(1190.,318.,at(ZT,(1200,306))-60)
def scene(t,shutter=False,pop=False,fl=False):
    t=t%T; ht,hc=hover(t,LAG_T),hover(t,LAG_C); L=float(t_look(t)); fw=float(c_fwd(t)); mc=(hc[0]+float(c_mx(t))+n2[0]*FWD*fw,hc[1]+float(c_my(t))+n2[1]*FWD*fw); mt=(ht[0]+2.5*L,ht[1]+5.*L)
    b=CLEAN*move(SH['thin'],mt[0]*.8,mt[1]*.8,1.)*move(SH['cam'],mc[0]*.8,mc[1]*.8,1.)
    QT=Rt([0,0,1],1.5*L)@Rt(AT[2],-LOOK*L)
    th=over(turn(SIDE,ZS,QT,cT,mt,(1062,90,1300,470)),turn(TB,ZT,QT,cT,mt,(1062,90,1300,470))); b=th[...,:3]+b*(1-th[...,3:])
    QC=Rt([0,0,1],float(c_roll(t)))@Rt(AC[2],float(c_tilt(t)))@Rt(AC[0],float(c_pan(t)))*(1+GROW*fw)
    bu=bubble(t,pop,hc); b=bu[...,:3]+b*(1-bu[...,3:])
    v=flash(t) if fl else 0.; B_=BODY
    if v>0: B_=BODY.copy(); m=(FW*min(1,1.6*v)*.8)[...,None]; B_[...,:3]=B_[...,:3]*(1-m)+m*np.array(HUE[fl][1],np.float32)
    bd=turn(B_,ZC,QC,cC,mc,(1310,0,1850,430)); le=turn(lens(shut(t) if shutter else 0.),ZL,QC,cC,mc,(1470,100,1850,410)); r=over(le,over(turn(ANT,ZA,QC,cC,mc,(1340,0,1640,260)),bd)); o=r[...,:3]+b*(1-r[...,3:])
    if v>0: z=at(ZC,fP)-cC[2]; p=QC[:2,:2]@(fP-np.array(cC[:2]))+QC[:2,2]*z+np.array(cC[:2])+np.array(mc); o=flare(o,p,v,float(c_roll(t)),fl)
    return np.clip(o,0,1)
if __name__=='__main__':
    import sys; sv=lambda a,n,s=1:(lambda i:i.resize((i.width*s,i.height*s),3))(Image.fromarray((np.clip(a,0,1)*255).astype(np.uint8))).save(n)
    from concurrent.futures import ThreadPoolExecutor
    if sys.argv[1]=='x':
        print(AC.round(2),AT.round(2)); n=lambda Z:np.dstack([(Z-Z[60:330].min())/(np.ptp(Z[60:330]))]*3); z=np.where(X<1300,ZT/90+1,np.clip(ZC/180+1,0,1.3)); zz=np.dstack([z]*3)*np.clip(sol+.2,0,1)[...,None]
        r=scene(0); d=np.abs(r-bg); r0=np.vstack([np.hstack([CLEAN,CLEAN*SH['thin']*SH['cam']]),np.hstack([zz,np.dstack([ZL/120+1]*3)*lm[...,None]]),np.hstack([np.clip(BODY[...,:3]+.5*(1-BODY[...,3:]),0,1),bg])]); sv(r0,'rb_x.png')
    elif sys.argv[1]=='z':
        Ts=[float(v) for v in sys.argv[2].split(',')]; b=[int(v) for v in sys.argv[3].split(',')]; f=[v=='1' for v in sys.argv[4]]; sv(np.hstack([scene(q,*f)[b[1]:b[3],b[0]-X0:b[2]-X0] for q in Ts]),'rz.png',int(sys.argv[5]))
    else:
        Ts=[float(v) for v in sys.argv[1].split(',')]; c=int(sys.argv[2]); f=[v=='1' for v in sys.argv[3][:2]]+['orange']*(len(sys.argv[3])>2)
        with ThreadPoolExecutor(8) as ex: I=list(ex.map(lambda t:scene(t,*f),Ts))
        sv(np.vstack([np.hstack(I[k:k+c]) for k in range(0,len(I),c)]),'rb.png')
