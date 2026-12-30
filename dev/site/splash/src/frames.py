# frames of steps 1-9: floating, stars, claw, hair, screens, hologram, robots. frames.py hs|rob k n   (part k of n). base/ keeps the part without the hologram: delete it when an earlier step changes
import sys,time,os; AR=sys.argv[1:]; sys.argv=['x']; os.environ['HERF']='her_empty.npy'
from floating_stars import *
import claw as C, hair as HR, back_light as HO, hologram as BG, robots as RO, strings as SR
VR=dict(a='a',b='b',c='c')
class Box:
    def __init__(g,b):
        g.x0,g.y0=int(np.ceil(b[0]*s)),int(np.ceil(b[1]*s)); g.w,g.h=int(b[2]*s)-g.x0,int(b[3]*s)-g.y0; g.bx=(g.x0/s-b[0],g.y0/s-b[1],(g.x0+g.w)/s-b[0],(g.y0+g.h)/s-b[1]); g.s=np.s_[g.y0:g.y0+g.h,g.x0:g.x0+g.w]
        x,y=np.arange(g.w)[None],np.arange(g.h)[:,None]; g.m=np.clip(np.minimum(np.minimum(x,g.w-1-x),np.minimum(y,g.h-1-y))/6.,0,1)[...,None].astype(np.float32)
    def rz(g,a): return np.stack([np.asarray(Image.fromarray(a[...,c].astype(np.float32)).resize((g.w,g.h),Image.LANCZOS,box=g.bx)) for c in range(a.shape[-1])],-1)
cb=Box(C.CB); HB={n:Box(g.b) for n,g in HR.G.items()}; pb=Box(BG.B0); H0=np.load('her_empty.npy',mmap_mode='r')[BG.Y0:BG.Y1,BG.X0:BG.X1].astype(np.float32)
wd=np.zeros((nh,NW,3),np.float32); wd[:,LX:][cb.s]=cb.rz(C.wall()-np.load('bg.npy',mmap_mode='r')[C.CB[1]:C.CB[3],C.CB[0]:C.CB[2]].astype(np.float32))*cb.m; bgw=bg+wd[oy:oy+OH,LX+ox:LX+ox+OW]; WL=np.array([0,LX])      # her whole picture starts LX further left than the figure frame
PD=14; XR=min(OW,int(np.where(her[...,3].max(0)>0)[0].max())-ox+30); CO=np.stack(cf)
MG=14; WY,WX=max(pb.y0-oy-MG,0),pb.x0-ox-MG; WH_,WW_=pb.h+2*MG,pb.w+2*MG; assert WX>HO.LW,(WX,HO.LW)      # window of the hologram in the video
rb=Box(RO.RB); RY,RX=rb.y0-oy,rb.x0-ox; RT=max(0,-RY); RBG=np.load('bg.npy',mmap_mode='r')[RO.RB[1]:RO.RB[3],RO.RB[0]:RO.RB[2]].astype(np.float32); WR=np.s_[RY+RT:RY+rb.h,RX:RX+rb.w]
rm=np.clip(np.minimum(np.minimum(np.arange(rb.w)[None],rb.w-1-np.arange(rb.w)[None]),rb.h-1-np.arange(rb.h)[:,None])/6.,0,1)[...,None].astype(np.float32)      # no soft edge at the top: the picture ends there
hit=lambda b:b.x0<rb.x0+rb.w+PD+20 and b.x0+b.w>rb.x0-PD-20 and b.y0<rb.y0+rb.h+PD+20
def delta(T,v): return (rb.rz(RO.scene(T,*v)-RBG)*rm)[RT:]
def alpha(i,M,off):                            # how much of her covers the robots
    T=i/FPS; al=CO[3:4].copy(); z=[al]
    for n,b in HB.items():
        if not hit(b): continue
        d=b.rz(HR.patch(n,T)-HR.HER[HR.G[n].b[1]:HR.G[n].b[3],HR.G[n].b[0]:HR.G[n].b[2]])*b.m; d=(np.clip(her[b.s]+d,0,1)-her[b.s])[...,3]; d=ndi.spline_filter(np.pad(d,PD),3,output=np.float32); y0,x0=b.y0+P-PD,b.x0+P-PD+LX; c0,c1=max(0,-y0),max(0,-x0); d=d[c0:,c1:]; t_=al[0][y0+c0:y0+c0+d.shape[0],x0+c1:x0+c1+d.shape[1]]; t_+=d[:t_.shape[0],:t_.shape[1]]
    return np.clip(ndi.affine_transform(al[0],M,off+WL+M@np.array([RY+RT,RX]),(rb.h-RT,rb.w),np.float32,order=3,prefilter=False,mode='nearest'),0,1)
def add(co,b,d,o=(0,-LX)):
    d=np.clip(d,0,1) if False else d; d=np.pad(d,((PD,PD),(PD,PD),(0,0))); y0,x0=b.y0+P-PD-o[0],b.x0+P-PD-o[1]; cy0,cx0=max(0,-y0),max(0,-x0)
    for k in range(4): z=ndi.spline_filter(d[...,k],3,output=np.float32)[cy0:,cx0:]; t_=co[k][y0+cy0:y0+cy0+z.shape[0],x0+cx0:x0+cx0+z.shape[1]]; t_+=z[:t_.shape[0],:t_.shape[1]]
ROUNDS=range(BG.NF//480)
def frames(i,which=ROUNDS):                     # frame i (0-479) and frame i+480; the part without the hologram is kept in base/ (delete it when another step changes)
    fn=f'base/{i:03d}'
    if os.path.exists(fn+'.ok'): f=np.load(fn+'f.npy'); sub=np.load(fn+'s.npy').astype(np.float32); bw=np.load(fn+'b.npy').astype(np.float32); M,off=np.load(fn+'m.npy')[:,:2],np.load(fn+'m.npy')[:,2]
    else:
        f,sub,bw,M,off=base(i); np.save(fn+'f.npy',f); np.save(fn+'s.npy',sub.astype(np.float16)); np.save(fn+'b.npy',bw.astype(np.float16)); np.save(fn+'m.npy',np.c_[M,off]); open(fn+'.ok','w').close()
    cy_,cx_=pb.y0+P-60,pb.x0+P-60; out=[]; al=alpha(i,M,off)
    for w in which:
        z=sub.copy(); add(z,pb,pb.rz(BG.box(i+480*w)-H0)*pb.m,(P+pb.y0-60-P+P,P+pb.x0-60-P+P))
        h=np.clip(np.stack([ndi.affine_transform(z[k],M,off+M@np.array([WY,WX])-np.array([cy_,cx_]),(WH_,WW_),np.float32,order=3,prefilter=False,mode='nearest') for k in range(4)],-1),0,1)
        g=f.copy(); g[WY:WY+WH_,WX:WX+WW_]=(np.clip(h[...,:3]+bw*(1-h[...,3:]),0,1)*255+.5).astype(np.uint8); a=al.copy(); y0,y1,x0,x1=max(WY,RY+RT),min(WY+WH_,RY+rb.h),max(WX,RX),min(WX+WW_,RX+rb.w); a[y0-RY-RT:y1-RY-RT,x0-RX:x1-RX]=h[y0-WY:y1-WY,x0-WX:x1-WX,3]; out.append((star(i,g),a))
    return out
def base(i):
    T=i/FPS; D=[(cb,cb.rz(C.frame(T,True)-C.her)*cb.m)]+[(b,b.rz(HR.patch(n,T)-HR.HER[HR.G[n].b[1]:HR.G[n].b[3],HR.G[n].b[0]:HR.G[n].b[2]])*b.m) for n,b in HB.items()]
    co=CO.copy()
    for b,d in D: add(co,b,np.clip(her[b.s]+d,0,1)-her[b.s])
    t=2*np.pi*(i%N)/N; dy=-AMP*s*np.sin(t); dx=DRIFT*s*np.sin(t+1.9); a=np.radians(TILT)*np.sin(t-.9); c,q=np.cos(a),np.sin(a)
    M=np.array([[c,-q],[q,c]]); o=np.array([cy,cx]); off=o-M@(o+np.array([dy,dx]))+P+M@np.array([oy,ox])
    h=np.clip(np.stack([ndi.affine_transform(co[k],M,off+WL,(OH,XR),np.float32,order=3,prefilter=False,mode='nearest') for k in range(4)],-1),0,1)
    b=bgw.copy(); b[:HO.BH,:HO.BW]=HO.CLEAN+HO.screens_at(i)
    f=(np.clip(b,0,1)*255+.5).astype(np.uint8); c=h[...,:3]+b[:,:XR]*(1-h[...,3:]); f[:,:XR]=(np.clip(c,0,1)*255+.5).astype(np.uint8)
    q=c[:HO.LH,:HO.LW]; f[:HO.LH,:HO.LW]=(np.clip(q+HO.light(i,h,M,off)*(1-q),0,1)*255+.5).astype(np.uint8); out=[]
    cy_,cx_=pb.y0+P-60,pb.x0+P-60; sub=co[:,cy_:cy_+pb.h+120,LX+cx_:LX+cx_+pb.w+120]; bw=b[WY:WY+WH_,WX:WX+WW_]
    return f,sub,bw,M,off
KD={}
def robots9(i,F):                              # the robots are the same in every version
    if i not in KD:
        KD.clear(); d=delta(i/FPS,(True,True,'blue')); o=[]
        for w in ROUNDS: f=F[0][w].copy(); f[WR]=(np.clip(f[WR]/255.+d*(1-F[1][w][...,None]),0,1)*255+.5).astype(np.uint8); o.append(f)
        KD[i]=o
    return KD[i]
if AR[0]=='hs':                               # her with the moving hair round the raised hand, before she floats: hs/ (delete when the hair changes)
    LB=(60,200,800,1130); hb=Box(LB); q0=(hb.y0,hb.x0)
    for i in range(480*int(AR[1])//int(AR[2]),480*(int(AR[1])+1)//int(AR[2])):
        z=her[hb.s].copy()
        for n,b in HB.items():
            y0,y1,x0,x1=max(b.y0,hb.y0),min(b.y0+b.h,hb.y0+hb.h),max(b.x0,hb.x0),min(b.x0+b.w,hb.x0+hb.w)
            if y1<=y0 or x1<=x0: continue
            d=b.rz(HR.patch(n,i/FPS)-HR.HER[HR.G[n].b[1]:HR.G[n].b[3],HR.G[n].b[0]:HR.G[n].b[2]])*b.m; d=np.clip(her[b.s]+d,0,1)-her[b.s]; z[y0-hb.y0:y1-hb.y0,x0-hb.x0:x1-hb.x0]+=d[y0-b.y0:y1-b.y0,x0-b.x0:x1-b.x0]
        np.save(f'hs/{i:03d}.npy',z.astype(np.float16))
    sys.exit()
_z=lambda F:([x[0] for x in F],[np.pad(x[1],((0,0),(0,rb.w-x[1].shape[1])),'edge') for x in F])
if AR[0]=='rob':                              # the finished frames without strings and hands: three for each moment, one for each logo round of the hologram
    if AR[1]=='0': np.save('win.npy',[WR[0].start,WR[0].stop,WR[1].start,WR[1].stop])
    for i in range(480*int(AR[1])//int(AR[2]),480*(int(AR[1])+1)//int(AR[2])): [np.save(f'preb/{i:03d}_{w}.npy',f) for w,f in enumerate(robots9(i,_z(frames(i))))]
    sys.exit()
