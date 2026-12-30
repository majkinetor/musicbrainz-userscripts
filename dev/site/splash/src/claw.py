# step 3: claw robot tries to lift the sleeve. frame(t,arms) -> premultiplied RGBA patch (full size px, box CB) replacing her there
import numpy as np
from PIL import Image,ImageDraw
from scipy import ndimage as ndi
from scipy.interpolate import PchipInterpolator
CB=(1600,560,2260,1260); T=16.
LIFT=18.; ARM=7.; TREM=1.1          # px, degrees, px
her=np.load(__import__('os').environ.get('HERF','her.npy'),mmap_mode='r')[CB[1]:CB[3],CB[0]:CB[2]].astype(np.float32).copy(); H,W=her.shape[:2]
Y,X=np.mgrid[0:H,0:W].astype(np.float32); q3=lambda P:[(x/3+140,y/3+180) for x,y in P]
def poly(P): im=Image.new('L',(W*4,H*4)); ImageDraw.Draw(im).polygon([(x*4,y*4) for x,y in P],fill=255); return np.asarray(im.resize((W,H),Image.BOX)).astype(np.float32)/255
ss=lambda x,a,b: (lambda u:u*u*(3-2*u))(np.clip((x-a)/(b-a),0,1))
rob=np.asarray(Image.open('lay/23_Robot_claw.png').convert('RGBA').crop(CB))[...,3]>25
jl=lambda n:np.asarray(Image.open(n).convert('RGBA').crop(CB))[...,3]>128
jk=ndi.binary_dilation((jl('lay/18_Jacket_outside.png')|jl('lay/19_Jacket_inside.png')|jl('lay/17_White_trim_and_cuff.png')),iterations=5)
rm=ndi.binary_dilation(rob,iterations=4)|(ndi.binary_dilation(rob,iterations=11)&~jk)
mr=np.clip(ndi.gaussian_filter(rm.astype(np.float32),.7),0,1)
R=her*mr[...,None]
def nearest(a,ok): i=ndi.distance_transform_edt(~ok,return_distances=False,return_indices=True); return a[i[0],i[1]]
# sleeve: everything above the gap, with cloth continued under the hands
sep=poly([(0,0),(W,0),(W,300)]+q3([(980,360),(985,440),(960,470),(860,560),(740,600),(660,620),(420,680)])+[(250,416),(220,427),(190,437),(165,431),(140,421),(110,412),(80,404),(0,400)])
usl=poly([(0,0),(W,0),(W,300)]+q3([(980,360),(985,440),(960,470),(860,520),(740,555),(660,580),(420,640),(280,640)])+[(200,425),(0,400)])
hard=mr<.02; J=her.copy(); clo=hard&(her[...,3]>.97)&(sep>.5)&(ndi.gaussian_filter(her[...,:3].mean(-1),1.5)>.15); tip=lambda x,y,q:np.hypot(X-(x/3+140),Y-(y/3+180))<q; rob2=ndi.binary_dilation(rob,iterations=1)|(ndi.binary_dilation(rob,iterations=12)&(tip(640,460,26)|tip(250,530,20))); under=rob2&(usl>.5); keepJ=(sep>.5)&~rob2
nf=nearest(her,clo); J[under]=nf[under]; J[(mr>=.02)&~under&~keepJ]=0; big,_n=ndi.label(J[...,3]>.5); sz=np.bincount(big.ravel()); sz[0]=0; ok=ndi.binary_dilation((sz>8000)[big],iterations=4); J[~ok&(X>90)]=0
SL=J*sep[...,None]; REST=J*(1-sep[...,None])
# robot parts
flame=poly(q3([(965,1128),(1090,1128),(1092,1200),(1060,1300),(990,1300),(962,1200)]))
ball=np.clip(126/3-np.hypot(X-(1205/3+140),Y-(838/3+180))+.5,0,1)
rarm=np.maximum(ball,poly(q3([(600,360),(1020,380),(1180,690),(1120,800),(1075,805),(1040,778),(1000,765),(760,585),(690,560),(600,500),(570,440)])))
larm=poly(q3([(180,440),(500,535),(620,563),(680,568),(792,782),(757,838),(733,900),(724,945),(690,960),(180,720)]))*(1-rarm)
lo=lambda *m: (np.max(m,0)<.995).astype(np.float32); Bd=R*lo(rarm,larm,flame)[...,None]; FL=R*flame[...,None]; RA=R*rarm[...,None]; LA=R*(ndi.binary_dilation(larm>0,iterations=1)*lo(rarm))[...,None]
bo=(R[...,3]>.98)&((1-flame)*(1-rarm)*(1-larm)>.99); f=nearest(R,bo&(R[...,:3].mean(-1)>.35)); u=np.clip(ball*np.clip(118/3-np.hypot(X-(1205/3+140),Y-(838/3+180))+.5,0,1)+poly(q3([(1040,800),(1130,800),(1130,900),(1040,900)]))*rarm,0,1)[...,None]; Bd=Bd+f*u*(1-Bd[...,3:]); u=(poly(q3([(985,768),(1110,768),(1110,797),(985,795)]))*np.maximum(rarm,0)); u=np.maximum(u,poly(q3([(1000,790),(1052,735),(1105,800)]))*rarm)*1.; u=ndi.gaussian_filter(u,1.2)[...,None]; ln=np.dstack([np.full((H,W),v,np.float32) for v in(.02,.03,.05,1.)]); Bd=np.where(u>0,ln*u+Bd*(1-u),Bd)
f=nearest(R,(larm>.99)&(R[...,3]>.98)); u=(poly(q3([(700,960),(724,945),(733,900),(757,838),(792,782),(840,800),(800,930),(760,980)]))*R[...,3]*(1-larm)*(1-rarm))[...,None]; LA=LA+f*u*(1-LA[...,3:])
Bd[(Y<428)]=0; LA[(X-140)*3>675]*=((Y-180)*3>590)[(X-140)*3>675][...,None]
g=np.array; HL,HR=g([q3([(440,590)])[0]])[0],g([q3([(820,490)])[0]])[0]; PL,PR=g(q3([(790,880)])[0]),g(q3([(1205,838)])[0]); RL,RR=93.,140.; HC=(HL+HR)/2
# acting
k=np.array([(0,0),(1.5,0),(3.2,.55),(3.9,.48),(5.2,.94),(5.8,1),(6.25,.68),(7.1,1),(8.3,.93),(9.7,.2),(10.5,-.03),(11.2,0),(12.4,0),(13.3,.3),(14,.27),(15,0),(16,0)]); E_=PchipInterpolator(k[:,0],k[:,1])
def act(t):
    E=float(E_(t%T)); e=max(E-.45,0)/.55; tr=TREM*e*(np.sin(2*np.pi*5.2*t)+.55*np.sin(2*np.pi*8.3*t+1)); wob=E*np.sin(2*np.pi*t/1.6); return E,e,tr,wob
def rot(p,c,a): ca,sa=np.cos(a),np.sin(a); x,y=p[0]-c[0],p[1]-c[1]; return x*ca-y*sa-x,x*sa+y*ca-y
def pose(t,arms):
    E,e,tr,wob=act(t); th=np.radians(ARM*max(E,0)+(.5*tr if arms else 0))*(1. if arms else 0); phi=np.radians(-1.0*E+.9*wob)
    lift=LIFT*E*(.45 if arms else 1.); by=-lift+(.4 if arms else 1)*tr; bx=.8*wob
    def body(x,y): a=rot((x,y),HC,phi); return a[0]+bx-comp[0],a[1]+by
    comp=[0.]
    def arm(P,Rr):
        def d(x,y):
            r=np.hypot(x-P[0],y-P[1]); h=ss(r,Rr-14,Rr+14); a=rot((x,y),P,th); W0=P+(WR[id(P)]-P); w=rot(W0,P,th); b=rot((x,y),W0,.35*th); ax=a[0]*(1-h)+(w[0]+b[0])*h; ay=a[1]*(1-h)+(w[1]+b[1])*h; q=body(x+ax,y+ay); return ax+q[0],ay+q[1]
        return d
    WR={id(PL):g(q3([(620,650)])[0]),id(PR):g(q3([(940,510)])[0])}; L,Rg=arm(PL,RL),arm(PR,RR)
    comp[0]=.75*((L(*HL)[0]+Rg(*HR)[0])/2-bx); L_,R_=L(*HL),Rg(*HR)
    def sleeve(x,y):
        u=ss(x,HL[0]-10,HR[0]+10); w=ss(x,75,215)*(.72+.28*ss(y,60,300)); return (L_[0]*(1-u)+R_[0]*u)*w,(L_[1]*(1-u)+R_[1]*u)*w
    n=lambda i,p:np.sin(2*np.pi*i*t/T+p); fl=1+.05*n(37,0)+.045*n(61,1)+.03*n(101,2)+.20*max(E,0)+.03*tr; sw=.9*n(29,.5)+.6*n(53,2.)-1.5*wob*0; fx,fy=q3([(1027,1125)])[0]
    def flm(x,y): v=np.clip((y-fy)/50,0,1.3); ax=sw*v*v*1.6+(x-fx)*.05*n(47,.3)*v; ay=(y-fy)*(fl-1)*(y>fy); q=body(x+ax,y+ay); return ax+q[0],ay+q[1]
    return dict(body=body,L=L,R=Rg,sleeve=sleeve,flame=flm,br=1+.05*n(43,1)+.03*n(83,0)+.06*max(E,0))
def warp(a,d,b):
    x0,y0,x1,y1=b; x,y=X[y0:y1,x0:x1],Y[y0:y1,x0:x1]; qx,qy=x,y
    for _ in range(4): dx,dy=d(qx,qy); qx,qy=x-dx,y-dy
    return np.stack([ndi.map_coordinates(a[...,c],[qy,qx],order=1,mode='constant') for c in range(4)],-1)
# faint blue shadow on the wall: the robot's own outline, shifted down left and blurred, so it follows every movement
SHC,SHA=np.array([.40,.70,.74],np.float32),.25; SHO,SHB=(26,-34),12.    # colour, strength; shift (down, right), blur in px
SHE=np.clip(np.minimum(np.minimum(X,W-1-X),np.minimum(Y,H-1-Y))/40,0,1)
def shadow(a): return ndi.gaussian_filter(ndi.shift(a,SHO,order=1),SHB)*SHA*SHE
def frame(t,arms):
    if abs(E_(t%T))<1e-6: p=None
    P=pose(t,arms); o=REST.copy(); sil=np.zeros((H,W),np.float32); bs=(60,0,W,460); rb=(190,240,W,H)
    def put(a,d,b,m=1.):
        k=warp(a,d,b); 
        if m!=1: k[...,:3]=np.minimum(k[...,:3]*m,k[...,3:])
        s=np.s_[b[1]:b[3],b[0]:b[2]]; o[s]=k+o[s]*(1-k[...,3:])
        if a is not SL and a is not FL: sil[s]=np.maximum(sil[s],k[...,3])
    put(SL,P['sleeve'],bs); o[:,:60]=np.where(sep[:,:60,None]>0,her[:,:60],o[:,:60])
    put(LA,P['L'],rb); put(FL,P['flame'],(440,520,520,H),P['br']); put(Bd,P['body'],rb); put(RA,P['R'],rb); q=(shadow(sil)*(1-o[...,3]))[...,None]; o[...,:3]+=SHC*q; o[...,3:]+=q; return np.clip(o,0,1)
def wall():
    # the wall behind the robot: old edges smoothed away
    b=np.load('bg.npy',mmap_mode='r')[CB[1]:CB[3],CB[0]:CB[2]].astype(np.float32); d=ndi.distance_transform_edt(her[...,3]<.05); near=ndi.binary_dilation(rob,iterations=13); k=(~ndi.binary_dilation(rob,iterations=12))&(d>7); k[:, :60]=True
    out=np.zeros_like(b); done=np.zeros((H,W),bool); kf=k.astype(np.float32)
    for sg in(5,10,20,40,90):
        w=ndi.gaussian_filter(kf,sg); v=np.stack([ndi.gaussian_filter(b[...,c]*kf,sg) for c in range(3)],-1); m=(w>.12)&~done; out[m]=(v/np.maximum(w,1e-6)[...,None])[m]; done|=m
    out[~done]=b[~done]; out=np.stack([ndi.gaussian_filter(out[...,c],6) for c in range(3)],-1)+np.random.RandomState(2).randn(H,W,1).astype(np.float32)*.004
    hid=ndi.binary_dilation(rob,iterations=12)|((her[...,3]>.05)&(X>150)&(Y>280)&(Y<470)&(X<420)); a=np.clip(ndi.gaussian_filter(hid.astype(np.float32),4)*1.6-.3,0,1)[...,None]*ss(X,70,140)[...,None]; return b*(1-a)+out*a
if __name__=='__main__':
    bg=wall(); c=lambda p:p[...,:3]+bg*(1-p[...,3:])
    st=c(her); r=c(frame(0,True)); d=np.abs(r-st).max(-1); print('rest vs painting: px>.06',int((d>.06).sum()),'max',d.max())
    I=[st,c(frame(0,True)),c(frame(5.8,False)),c(frame(5.8,True))]; o=np.vstack([np.hstack(I[:2]),np.hstack(I[2:])]); Image.fromarray((np.clip(o,0,1)*255).astype(np.uint8)).save('cl4.png')
    o=np.hstack([v[290:470,210:510] for v in(I[1],I[2],I[3])]); im=Image.fromarray((np.clip(o,0,1)*255).astype(np.uint8)); im.resize((im.width*2,im.height*2),Image.LANCZOS).save('cl5.png')
