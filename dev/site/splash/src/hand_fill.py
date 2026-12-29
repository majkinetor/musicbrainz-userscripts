# step 10: what the hands uncover is filled with pieces of the picture around it (graphics card) -> hfill.npz
import numpy as np,cupy as cp,time
from scipy import ndimage as ndi
from PIL import Image
Z=np.load('hcut.npz'); her=np.load('her.npy',mmap_mode='r'); out={}; R=8; S=120
def fill(H,un,soft,depth,known=None):
    h,w=un.shape; din=ndi.distance_transform_edt(un); todo=un&(din<=depth); I=H.copy(); I[un]=soft[un]; known=~un if known is None else known.copy(); ok=ndi.minimum_filter(known.astype(np.uint8),2*R+1,mode='constant')>0
    conf=known.astype(np.float32); g=np.gradient(ndi.gaussian_filter(H[...,:3].mean(-1)+H[...,3],1.2)); n=0; Ig=cp.asarray(I); left=int(todo.sum())
    while todo.any():
        ed=todo&ndi.binary_dilation(known); y,x=np.where(ed)
        if not len(y): break
        C=ndi.uniform_filter(conf,2*R+1); K=known.astype(np.float32); ny,nx=np.gradient(ndi.gaussian_filter(K,2)); L=ndi.gaussian_filter(I[...,:3].mean(-1)*K,1)/np.maximum(ndi.gaussian_filter(K,1),.05); gy,gx=np.gradient(L); gy,gx=gy*ok_(known),gx*ok_(known); gy=ndi.maximum_filter(np.abs(gy),7)*np.sign(ndi.uniform_filter(gy,7)); gx=ndi.maximum_filter(np.abs(gx),7)*np.sign(ndi.uniform_filter(gx,7))
        nn=np.hypot(nx,ny)+1e-6; D=np.abs(-gy*nx+gx*ny)/nn; p=C[y,x]*(D[y,x]+.004); got=np.zeros((h,w),bool)
        for k in np.argsort(-p)[:400]:           # several places far apart in one go
            cy,cx=y[k],x[k]
            if got[max(cy-2*R,0):cy+2*R+1,max(cx-2*R,0):cx+2*R+1].any(): continue
            a,b=min(max(cy,R),h-R-1),min(max(cx,R),w-R-1); sl=np.s_[a-R:a+R+1,b-R:b+R+1]; kn=known[sl]; ky,kx=np.where(kn)
            for q in(1,2,4,8):
                y0,y1,x0,x1=max(a-S*q,R),min(a+S*q,h-R),max(b-S*q,R),min(b+S*q,w-R); c=np.argwhere(ok[y0:y1,x0:x1])+[y0,x0]
                if len(c)>500: break
            if len(c)>14000: c=c[np.random.default_rng(0).choice(len(c),14000,False)]
            cc=cp.asarray(c); j=np.linspace(0,len(ky)-1,min(len(ky),110)).astype(int); oy,ox=cp.asarray(ky[j]-R),cp.asarray(kx[j]-R); T=Ig[a+oy,b+ox]; e=((Ig[cc[:,0,None]+oy,cc[:,1,None]+ox]-T[None])**2).sum((1,2)); e=e/len(j)+2e-7*((cc-cp.asarray([a,b]))**2).sum(1); m=c[int(e.argmin())]
            src=I[m[0]-R:m[0]+R+1,m[1]-R:m[1]+R+1]; f=~kn&un[sl]; I[sl][f]=src[f]; Ig[a-R:a+R+1,b-R:b+R+1]=cp.asarray(I[sl]); conf[sl][f]=C[a,b]*.98; known[sl]|=f; todo[sl]&=~f; got[cy,cx]=True; n+=1
    print(n,'pieces',left,'px'); return I
ok_=lambda k:ndi.binary_erosion(k,iterations=2)
t=time.time()
for n,b,d in(('L',(60,200,800,1130),36),):
    H=her[b[1]:b[3],b[0]:b[2]].astype(np.float32).copy(); out[n]=fill(H,Z[n+'_un'],Z[n+'_u'].astype(np.float32),d); print(time.time()-t)
out['P']=Z['L_p']; out['R']=Z['R_u']
np.savez('hfill.npz',**out); v=lambda p:np.clip(p[...,:3]+np.array([.8,.8,.78])*(1-p[...,3:]),0,1)
Image.fromarray((np.hstack([v(out['L'])[:, :],v(out['P'])])*255).astype('u1')).save('hf_l.png'); Image.fromarray((v(out['R'])*255).astype('u1')).save('hf_r.png')
