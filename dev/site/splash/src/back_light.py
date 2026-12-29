# step 6: the screens behind her head flicker and distort slightly (they stay in place) + their faint light on her hair and hood
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
from floating import s,ox,oy,OW,OH,P
FLICK,DIST,LIGHT,GLOW=.48,.45,1.,.55          # strength of: flicker, distortion, light on her, opacity of the screens' own glow (outline, halo, moving line)
T_=16.; hc=np.array([.36,.95,.93],np.float32); BW,BH=300,300     # screens box, output px
#         start, screen (0 top, 1 main), depth, distortion px, brightness steps (each 2 frames)
EV=[(1.9,1,.34,5.,(.6,.15,1.,.35,.1)),(4.7,0,.36,5.5,(.5,1.,.2,.6,.15)),(7.2,1,.20,0.,(.7,.2,.5)),(9.1,1,.38,6.5,(.5,1.,.25,.1,.7,.2)),(9.35,0,.22,3.,(.4,.8,.2)),(12.3,0,.32,5.,(1.,.3,.6,.1)),(14.2,1,.26,3.5,(.4,.9,.3,.1))]
def _rz(a,w,h):      # full size crop -> output px of the zoomed frame
    W,H=int(w*s),int(h*s); return np.stack([np.asarray(Image.fromarray(a[...,c].astype(np.float32)).resize((W,H),Image.LANCZOS,box=(0,0,W/s,H/s))) for c in range(a.shape[-1])],-1)
_n=np.load('bgn.npy').astype(np.float32); _f=np.load('bg.npy',mmap_mode='r')[:620,:700].astype(np.float32)
import back_screens as screens; A=screens.full(_n)[1]; A=np.pad(A,((0,20),(0,70))); lb,n=ndi.label(ndi.binary_dilation(A,iterations=2)); top=lb==lb[30,300]
_sd=ndi.distance_transform_edt(A)-ndi.distance_transform_edt(~A); _k=1-(1-GLOW)*np.clip((5.5-_sd)/2.5,0,1)      # full px inside the outline
_in=np.clip((_sd-3)/2.5,0,1)*np.exp(-np.clip(_sd,0,None)/9)*(1-GLOW)*.12
R=_rz(np.where(ndi.binary_dilation(A,iterations=9)[...,None],(_f-_n)*_k[...,None]-_in[...,None]*hc,0),700,620); WALL=_rz(_n,700,620)
_dt=ndi.distance_transform_edt(~(top&A)); _dm=ndi.distance_transform_edt(~(~top&A)); MT=_rz((_dt<_dm).astype(np.float32)[...,None],700,620)[...,0].clip(0,1); COV=_rz(ndi.gaussian_filter(A.astype(np.float32),1)[...,None],700,620)[...,0].clip(0,1)
RS=[R*m[...,None] for m in(MT,1-MT)]; CS=[COV*MT,COV*(1-MT)]; yy,xx=np.mgrid[0:BH,0:BW].astype(np.float32); yy+=oy; xx+=ox
_nz=np.random.RandomState(4).randn(480,2)
def vis(i,k):        # brightness of screen k in frame i
    t=(i%480)/30; a=2*np.pi*t/T_; v=1-.05*(.5+.5*np.sin(a*(5+2*k)+k))+.008*_nz[i%480,k]
    for t0,q,d,_,st in EV:
        j=int((i%480-round(t0*30))//2)
        if q==k and 0<=j<len(st): v-=d*st[j]*FLICK
    return v
def shift(i,k):      # sideways shift of every row
    t=(i%480)/30; y=yy[:,0]; o=.45*np.sin(y/11-2*np.pi*8*t/T_+k)*DIST; sp=0.
    for e,(t0,q,_,px,st) in enumerate(EV):
        j=int((i%480-round(t0*30))//2)
        if q==k and px and 0<=j<len(st)+1:
            r=np.random.RandomState(100*e+j); lo,hi=(0,55) if k==0 else (40,270); g=1. if j<len(st) else .35
            for _ in range(3+2*k): c=r.uniform(lo,hi); h=r.uniform(2,9); o+=px*g*r.uniform(-1,1)*DIST/(1+np.exp(np.clip((np.abs(y-c)-h)*2.5,-50,50)))
            sp=.22*px*g*DIST
    return o,sp
def screens_at(i):   # what to add to the clean wall
    out=np.zeros((BH,BW,3),np.float32); t=(i%480)/30
    for k in(0,1):
        o,sp=shift(i,k); v=vis(i,k)
        for c in range(3): out[...,c]+=v*ndi.map_coordinates(RS[k][...,c],[yy,xx+o[:,None]+(c-1)*sp],order=1 if sp else 3,mode='nearest',prefilter=False) if sp else v*ndi.map_coordinates(CF[k][c],[yy,xx+o[:,None]],order=3,mode='nearest',prefilter=False)
        p=((t/T_*4+.37*k)%1)*380-40; roll=np.exp(-((yy-oy-p)/13)**2); out+=(CS[k][oy:oy+BH,ox:ox+BW]*roll*.10*GLOW*v)[...,None]*hc
    return out
CF=[[ndi.spline_filter(r[...,c],3,output=np.float32,mode='nearest') for c in range(3)] for r in RS]; CLEAN=WALL[oy:oy+BH,ox:ox+BW]
# ---- light on her: fades with distance, strongest on edges that face the screens, follows the flicker
LW,LH=470,520
def _field(m): z=np.zeros((LH+oy,LW+ox),np.float32); h,w=m.shape; z[:min(h,LH+oy),:min(w,LW+ox)]=m[:LH+oy,:LW+ox]; z=np.pad(z,60,mode='edge'); d=ndi.distance_transform_edt(z<.5); f=ndi.gaussian_filter(np.exp(-d/62.),9); return f[60+oy:-60,60+ox:-60]
FL=[_field(c) for c in CS]
_m=np.load('mat.npy').astype(np.float32); _m=ndi.gaussian_filter(_m,2.5); MAT=np.pad(_rz(_m[...,None],1300,1300)[...,0],P,mode='edge')
def light(i,h,M,off): # h: her in this frame (premultiplied) -> light to add in the box LH x LW
    h=h[:LH,:LW]; a=h[...,3]; m=ndi.affine_transform(MAT,M,off,(LH,LW),np.float32,order=1,mode='nearest')
    soft=ndi.gaussian_filter(a,5,mode='nearest'); wide=ndi.gaussian_filter(a,13,mode='nearest'); rim=np.clip((1-soft)*1.5,0,1)*.75+np.clip((1-wide)*1.3,0,1)*.35
    lum=h[...,:3].mean(-1); e=.55*FL[0]*vis(i,0)**2+FL[1]*vis(i,1)**2
    return ((e*m*a*(.16+rim)*(.20+2.4*np.clip(lum,0,.16)))*LIGHT)[...,None]*hc
