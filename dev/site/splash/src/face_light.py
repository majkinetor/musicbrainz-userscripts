# step 20: the big hologram's light on her face. It comes from the right and a little below, falls on what faces it (the depth of the head is known, gpu_bop.py)
# and follows the hologram: its flicker, the logo that flickers away, the empty hologram at the end of the loop. on(i) -> brightness in frame i
import os,numpy as np
from scipy import ndimage as ndi
LIGHT=float(os.environ.get('FACE_LIGHT','1.55')); TINT=np.array([.30,1.,.94],np.float32); SRC=(1300.,960.,260.)      # strength, colour, where the light comes from (figure frame, depth)
def signal():
    import hologram as H
    r=[]
    for i in range(H.NF):
        v=[H.vis(i,k) for k in range(5)]; lg=H.state(i)[0]; g=.42*v[0]+.40*v[1]+.18*v[3]; top=max([o for _,p,o in lg if p<.5],default=0.); r.append(max(1-(1-g)*3.8,.1)*(.52+.30*top+.18*min(sum(o for _,_,o in lg)/6,1)))
    r=np.array(r,np.float32); return ndi.gaussian_filter1d(r,.55,mode='wrap')
def mask(Z,fx,fy,skin,scale):                     # how much light every point gets
    Z=ndi.gaussian_filter(Z,3.); dy,dx=np.gradient(Z); dy,dx=dy*scale,dx*scale; n=np.sqrt(dx*dx+dy*dy+1); lx,ly,lz=SRC[0]-fx,SRC[1]-fy,SRC[2]-Z+120; d=np.sqrt(lx*lx+ly*ly+lz*lz)
    lam=np.clip((-dx*lx-dy*ly+lz*.35)/(n*d),0,1); lam=lam*lam*(3-2*lam); near=1/(1+np.exp((850-fx-.25*(fy-650))/60))      # the side turned to it, softly less across the face
    return ((.75*lam+.45*near*np.clip(lam*3+.3,0,1))*skin*LIGHT).astype(np.float32)
