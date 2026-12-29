# the moving piece (face, hair, headphones, glove, raised arm) cut from her, full size, box FB -> front.npz (m: 0..1)
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
FB=(0,60,1400,1760); import os
L={int(f[:2]):f for f in os.listdir('lay')}; A=lambda k:np.asarray(Image.open('lay/'+L[k]).convert('RGBA').crop(FB))[...,3]/255.
her=np.load('her_empty.npy',mmap_mode='r')[FB[1]:FB[3],FB[0]:FB[2]].astype(np.float32)
if __name__=='__main__':
    FR=(3,4,5,6,11); h,w=her.shape[:2]; cl=np.zeros((h,w),np.int8)
    for k in(19,18,17,16,15,14,13,12,11,10,9,8,7,6,5,4,3):          # bottom to top; 1 front, 2 body
        cl[A(k)>.5]=1 if k in FR else 2
    ln=A(0)>.25; f=cl==1; f=ndi.binary_opening(f,iterations=1)
    d1,d2=ndi.distance_transform_edt(~f),ndi.distance_transform_edt(cl!=2)
    i=ndi.distance_transform_edt(cl==0,return_distances=False,return_indices=True); near=cl[i[0],i[1]]
    m=f|((cl==0)&(near==1)&(d1<14))|(ln&(d1<7)&(d1<=d2+7))|((cl==0)&(d1<6))
    Y,X=np.mgrid[0:h,0:w]; Y+=FB[1]; m|=(X<430)&(Y<430)&(her[...,3]>.02)      # the thin curl is only line art
    pr=(Y-722)*(1347-1040)<0; e1=722-(X-1040)*(722-450)/(1347-1040); e2=1040+(Y-722)*(1330-1040)/(1400-722); m&=~((X>=e2-2)&(Y>722)|(Y>e1-3)&(X>1040)&(Y<=722))   # not the hologram
    m=ndi.binary_closing(m,iterations=2)|m; lb,n=ndi.label(m); sz=ndi.sum(m,lb,range(1,n+1)); m=np.isin(lb,1+np.flatnonzero(sz>400))
    np.savez_compressed('front.npz',m=np.clip(ndi.gaussian_filter(m.astype(np.float32),.8),0,1))
    v=her[...,:3]+np.array([.9,.6,.8],np.float32)*(1-her[...,3:]); M=m[...,None]; p=np.hstack([v*M+np.array([1,1,0])*(1-M),v*(1-M)+np.array([1,1,0])*M]); Image.fromarray((p.clip(0,1)*255).astype(np.uint8)).resize((2000,1214)).save('fr.png')
