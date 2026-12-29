# her without the hologram, for the part behind it -> her_under.npy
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
np.save('her_under.npy',her[440:1560,1030:1660].astype(np.float32))
