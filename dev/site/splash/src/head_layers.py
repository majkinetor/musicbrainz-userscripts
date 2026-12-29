# the picture cut in two for the head movement: head, hair, headphones and raised arm (hb2/<frame>.npy) and the body behind them (hb2/body.npy). head_layers.py body | x k n
import sys,time,os; AR=sys.argv[1:]; sys.argv=['x']; os.environ['HERF']='her_empty.npy'
from floating_stars import *
import hair as HR
class Box:
    def __init__(g,b):
        g.x0,g.y0=int(np.ceil(b[0]*s)),int(np.ceil(b[1]*s)); g.w,g.h=int(b[2]*s)-g.x0,int(b[3]*s)-g.y0; g.bx=(g.x0/s-b[0],g.y0/s-b[1],(g.x0+g.w)/s-b[0],(g.y0+g.h)/s-b[1]); g.s=np.s_[g.y0:g.y0+g.h,g.x0:g.x0+g.w]
        x,y=np.arange(g.w)[None],np.arange(g.h)[:,None]; g.m=np.clip(np.minimum(np.minimum(x,g.w-1-x),np.minimum(y,g.h-1-y))/6.,0,1)[...,None].astype(np.float32)
    def rz(g,a): return np.stack([np.asarray(Image.fromarray(a[...,c].astype(np.float32)).resize((g.w,g.h),Image.LANCZOS,box=g.bx)) for c in range(a.shape[-1])],-1)
HB={n:Box(g.b) for n,g in HR.G.items()}
import copy,head_mask as FT
from PIL import ImageDraw
FBX=FT.FB; m0=np.load('front.npz')['m'].copy(); fb=Box(FBX); 
def cut(b,fill=0.):                            # that part of the mask for a box of the hair
    o=np.full((b[3]-b[1],b[2]-b[0]),fill,np.float32); x0,y0=max(b[0],FBX[0]),max(b[1],FBX[1]); x1,y1=min(b[2],FBX[2]),min(b[3],FBX[3]); o[y0-b[1]:y1-b[1],x0-b[0]:x1-b[0]]=m0[y0-FBX[1]:y1-FBX[1],x0-FBX[0]:x1-FBX[0]]; return o
for n in('lf','bl','br'):
    b=HR.G[n].b; z=m0[b[1]-FBX[1]:b[3]-FBX[1],b[0]-FBX[0]:b[2]-FBX[0]]; z[:]=np.maximum(z,HR.G[n].m[:z.shape[0],:z.shape[1]])
FG={}; BODY=FT.her.copy(); MB=m0.copy()
for n,g in HR.G.items():
    q=copy.copy(g); mt=cut(g.b); q.src=g.src*mt[...,None]
    if g.rest is not None:
        live=np.clip((g.mv-.15)/.6,0,1); inn=ndi.binary_dilation(g.m>.02,iterations=2)
        if n in('bl','br','lf'):
            mr=mt*(1-ndi.gaussian_filter(inn.astype(np.float32),.8)*live); mr=np.minimum(mr,mt); x0,y0=g.b[0]-FBX[0],g.b[1]-FBX[1]; h_,w_=mt.shape; k=(inn&(live>.5))[...,None]; z=BODY[y0:y0+h_,x0:x0+w_]; z[:]=np.where(k,g.rest,z); MB[y0:y0+h_,x0:x0+w_]=np.minimum(MB[y0:y0+h_,x0:x0+w_],mr)
        else: mr=np.maximum(mt,g.m)
        q.rest=g.rest*mr[...,None]
    FG[n]=q
KEEP=dict(HR.G)
def fpatch(n,t):
    HR.G[n]=FG[n]; r=HR.patch(n,t); HR.G[n]=KEEP[n]; return r
F0_=fb.rz(FT.her*m0[...,None])
if AR[0]=='body':                               # her body without the piece; what is hidden: colours next to it carried on
    ok=ndi.binary_erosion(MB<.004,iterations=8,border_value=1); I_=Image.new('L',ok.shape[::-1]); ImageDraw.Draw(I_).polygon([(x-FBX[0],y-FBX[1]) for x,y in((1018,722),(1345,425),(1500,420),(1500,1400),(1310,1400))],fill=1); pm=np.asarray(I_)>0; ok&=~pm; I2=Image.new('L',ok.shape[::-1]); ImageDraw.Draw(I2).polygon([(x-FBX[0],y-FBX[1]) for x,y in((1036,722),(1347,445),(1500,415),(1500,1400),(1325,1400))],fill=1); pt=np.asarray(I2)>0; gap=pm&~pt; i=ndi.distance_transform_edt(~ok,return_distances=False,return_indices=True); f=BODY[i[0],i[1]]; sm=np.stack([ndi.gaussian_filter(f[...,c],(1.5,1.5)) for c in range(4)],-1); w=np.clip(ndi.gaussian_filter((ndi.binary_dilation(MB>.004,iterations=4)&~pt|gap&(np.mgrid[0:ok.shape[0],0:ok.shape[1]][0]<900-FBX[1])).astype(np.float32),1.),0,1)[...,None]; o=BODY*(1-w)+sm*w
    Y_,X_=np.mgrid[0:o.shape[0],0:o.shape[1]].astype(np.float32); X_+=FBX[0]; Y_+=FBX[1]      # touch-ups by hand
    pe=ndi.binary_erosion(pt,iterations=6); c_=((X_>930)&(X_<1345)&(Y_<np.interp(X_,[930,1046,1083,1110,1345],[880,872,851,836,836]))&~pe).astype(np.float32); o*=1-ndi.gaussian_filter(c_,.8)[...,None]*(X_<1345)[...,None]      # wall between hair and hologram
    r_=(X_>150)&(X_<520)&(Y_>540)&(Y_<680); hid=ndi.binary_dilation(MB>.02,iterations=3); A=BODY[...,3]; ex_=[];ey_=[]
    for c in range(150-FBX[0],520-FBX[0]):      # where the painted edge of the hood is visible
        v=np.arange(540-FBX[1],680-FBX[1]); g=[y for y in v if A[y-1,c]<=.5<A[y,c] and not hid[y-3:y+4,c].any()]
        if g: ex_.append(c); ey_.append(g[0])
    print('edge seen',len(ex_),[(x+FBX[0],y+FBX[1]) for x,y in zip(ex_,ey_)][::12]); ey=np.interp(np.arange(o.shape[1]),ex_,ey_)[None]+FBX[1]; d_=Y_-ey
    src=~ndi.binary_dilation(hid,iterations=2)&(A>.99)&(d_>9); i=ndi.distance_transform_edt(~src,return_distances=False,return_indices=True); q=BODY[i[0],i[1]]; q=np.stack([ndi.gaussian_filter(q[...,c],2) for c in range(4)],-1); ln=np.clip(1-np.abs(d_-3)/4,0,1)[...,None]; q[...,:3]*=1-.85*ln; q*=np.clip(d_+.5,0,1)[...,None]
    z=np.where(hid[...,None],q,BODY); k=ndi.gaussian_filter((r_&(d_<40)).astype(np.float32),1.2)[...,None]*r_[...,None]; o=o*(1-k)+z*k
    D=lambda x,y:np.hypot(X_-x,Y_-y); far=(D(584,953)>24)&(X_>584)&(MB<.004); i=ndi.distance_transform_edt(~far,return_distances=False,return_indices=True); c2=BODY[i[0],i[1]]; c2=np.stack([ndi.gaussian_filter(c2[...,c],3) for c in range(4)],-1)
    bt=np.roll(BODY,(953-1028,584-1070),(0,1)); d=np.clip(15-D(584,953),0,1)[...,None]; c2=c2*(1-d)+bt*d; k=(np.clip((1-np.hypot((X_-584)/60,(Y_-953)/34))*5,0,1)*np.clip((588-X_)/8,0,1))[...,None]; o=o*(1-k)+c2*k      # collar button: its hidden half from another button
    np.save('hb2/body.npy',fb.rz(o).astype(np.float32)); v=o[...,:3]+np.array([.9,.6,.8])*(1-o[...,3:]); Image.fromarray((v.clip(0,1)*255).astype(np.uint8)).save('body.png'); np.save('hb2/box.npy',[fb.x0,fb.y0,fb.w,fb.h])
    sys.exit()
for i in range(480)[int(AR[1])::int(AR[2])]:
    z=F0_.copy()
    for n,b in HB.items():
        y0,y1,x0,x1=max(b.y0,fb.y0),min(b.y0+b.h,fb.y0+fb.h),max(b.x0,fb.x0),min(b.x0+b.w,fb.x0+fb.w); d=b.rz(fpatch(n,i/FPS)-FG[n].src)*b.m; z[y0-fb.y0:y1-fb.y0,x0-fb.x0:x1-fb.x0]+=d[y0-b.y0:y1-b.y0,x0-b.x0:x1-b.x0]
    np.save(f'hb2/{i:03d}.npy',np.clip(z,0,1).astype(np.float16))
