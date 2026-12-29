# builds bg.npy (still) and her.npy (moving), premultiplied, full size
import json,sys,numpy as np
from PIL import Image
from scipy import ndimage as ndi
from concurrent.futures import ThreadPoolExecutor
from shapes import poly,HA,HB
F=json.load(open('layers.json')); H,W=2358,3555
def rd(f): a=np.asarray(Image.open(f)).astype(np.float32)/255; a=a.copy(); a[...,:3]*=a[...,3:]; return a
with ThreadPoolExecutor(8) as ex: L=list(ex.map(rd,F))
over=lambda a,b: a+b*(1-a[...,3:])
def stack(ids):
    o=np.zeros((H,W,4),np.float32)
    for i in ids: o=over(L[i],o)
    return o
Y,X=np.mgrid[0:H,0:W]
core=stack([23,19,18,17,16,15,14,13,12,11,10,9,8,7,6,5,4,3]); ca=core[...,3]
# old rim: pieces of wall on the hair shadow layer, outside her
sh=L[2]; lum=sh[...,:3].mean(-1)/np.maximum(sh[...,3],1e-3); keep=(ca>.5); sh=sh*ndi.gaussian_filter(keep.astype(np.float32),.8)[...,None]
her=stack([23,19,18,17,16,15,14,12,11,10,9,8,7,6,5,4]); her=over(L[3],her); her=over(sh,her)
S=her[...,3]>.5
# lines: robots keep theirs
rob=stack([22,21,20]); rm=rob[...,3]>.5; dr=ndi.distance_transform_edt(~rm); ds=ndi.distance_transform_edt(~S)
isr=((dr<ds)|(rm&~S)); ln=L[0]; print('line px far from both',int(((ln[...,3]>.3)&(np.minimum(dr,ds)>25)).sum()))
rob=over(ln*isr[...,None],rob); her=over(ln*(~isr)[...,None],her)
# specks inside her
a=her[...,3]; hol=a<.97; lb,n=ndi.label(hol); sz=np.bincount(lb.ravel()); small=hol&(sz<500)[lb]; print('specks filled',int(small.sum()))
sol=a>=.97; idx=ndi.distance_transform_edt(~sol,return_distances=False,return_indices=True); her[small]=her[idx[0][small],idx[1][small]]
S=her[...,3]>.02
# holograms
ho=L[1]; scr=(X<620)&(Y<580); prism=ho*(~scr)[...,None]; her=over(prism,her)
# wall behind her
wl=over(L[27],np.zeros_like(L[27])); known=(L[27][...,3]>.99)&(ds>9)&(ndi.distance_transform_edt(~(her[...,3]*(~(prism[...,3]>.02))>.3))>9)
def fill(rgb,k):
    s=4; r=rgb[::s,::s].copy(); kk=ndi.binary_erosion(k,iterations=2)[::s,::s].astype(np.float32); out=np.zeros_like(r); done=np.zeros(kk.shape,bool)
    for sg in(3,6,12,25,60,150,400):
        w=ndi.gaussian_filter(kk,sg); v=np.stack([ndi.gaussian_filter(r[...,c]*kk,sg) for c in range(3)],-1); ok=(w>.06)&~done
        if sg==400: ok=~done
        out[ok]=(v/np.maximum(w,1e-6)[...,None])[ok]; done|=ok
    out=np.stack([ndi.gaussian_filter(out[...,c],3) for c in range(3)],-1)
    return np.stack([np.asarray(Image.fromarray(out[...,c]).resize((W,H),Image.BICUBIC)) for c in range(3)],-1)
f=fill(L[27][...,:3],known)+np.random.RandomState(1).randn(H,W,1).astype(np.float32)*.005
inner=(ds<250)|~known
kw=ndi.gaussian_filter(known.astype(np.float32),2.5); kw=np.clip(kw*2-1,0,1)[...,None]
wall=np.dstack([L[27][...,:3]*kw+f*(1-kw),np.ones((H,W),np.float32)])
# keep the holes under the peel as they were: space and peel lie on top
pl=over(L[25],L[26]); bg=over(L[24],over(pl,wall))
# the wall without screens, and how matt she is, for the light of the screens behind her head
np.save('bgn.npy',bg[:620,:700,:3].astype(np.float16))
v=np.zeros((H,W),np.float32); wt={18:1.,19:.5,17:.6,3:1.,2:1.,5:.45}
for i in [23,19,18,17,16,15,14,12,11,10,9,8,7,6,5,4,3,2]: v=v*(1-L[i][...,3])+wt.get(i,0)*L[i][...,3]
np.save('mat.npy',v[:1300,:1300].astype(np.float16))
# screens: the painted ones wherever they can be seen, the complete drawn ones behind the hair
from back_screens import full
sc=ho*scr[...,None]; U,A,cov=full(bg[...,:3]); h,w=A.shape; ar=ndi.binary_dilation(A,iterations=8)
dsr=ndi.distance_transform_edt(~S[:h,:w]); own=np.clip((dsr-9)/5,0,1)*ar; own=own[...,None].astype(np.float32); b=bg[:h,:w,:3]
drawn=b*(1-cov[...,None])+U*cov[...,None]; painted=sc[:h,:w,:3]+b*(1-sc[:h,:w,3:]); near=(ar&(dsr<60))[...,None]
bg[:h,:w,:3]=np.where(ar[...,None],painted*own+drawn*(1-own),b)
bg=over(rob,bg)
np.save('bg.npy',bg[...,:3].astype(np.float16)); np.save('her.npy',her.astype(np.float16))
sv=lambda n,a: Image.fromarray((np.clip(a,0,1)*255).astype(np.uint8)).save(n,compress_level=1)
c=her[...,:3]+bg[...,:3]*(1-her[...,3:]); sv('rest.png',c); sv('bg.png',bg[...,:3])
r=np.asarray(Image.open('flat.png').convert('RGB')).astype(np.float32)/255; e=np.abs(c-r).max(-1); print('changed vs painting: px>.06',int((e>.06).sum())); sv('diff.png',e*3)
