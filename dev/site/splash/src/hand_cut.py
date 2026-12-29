# step 10: cuts the parts of both hands: hcut.npz
import json,numpy as np
from PIL import Image
from scipy import ndimage as ndi
from scipy.sparse import coo_matrix; from scipy.sparse.linalg import splu
from skimage.segmentation import watershed
F=json.load(open('layers.json')); her=np.load('her.npy',mmap_mode='r')
A=lambda i,b:np.asarray(Image.open(F[i]).convert('RGBA').crop(b)).astype(np.float32)[...,3]/255
crop=lambda b:her[b[1]:b[3],b[0]:b[2]].astype(np.float32).copy()
def hfill(src,un):                             # smooth filling of un from all sides
    h,w=un.shape; un=un.copy(); idx=-np.ones((h,w),int); m=int(un.sum()); idx[un]=np.arange(m); y,x=np.where(un); rhs=np.zeros((m,src.shape[2])); R,C=[],[]; dg=np.zeros(m)
    for dy,dx in((0,1),(0,-1),(1,0),(-1,0)):
        Y,X=y+dy,x+dx; ok=(Y>=0)&(Y<h)&(X>=0)&(X<w); dg+=ok; j=np.where(ok,idx[Y.clip(0,h-1),X.clip(0,w-1)],-1); q=j>=0; R.append(np.where(q)[0]); C.append(j[q]); z=ok&~q; rhs[z]+=src[Y[z],X[z]]
    R=np.concatenate(R); C=np.concatenate(C); S=splu(coo_matrix((np.r_[dg,-np.ones(len(R))],(np.r_[np.arange(m),R],np.r_[np.arange(m),C])),(m,m)).tocsc()).solve(rhs); o=src.copy(); o[y,x]=S; return o
soft=lambda m:np.clip(ndi.gaussian_filter(m.astype(np.float32),.8)*1.6-.3,0,1)
near=lambda m,n:ndi.distance_transform_edt(~m)<=n
big=lambda m,n:(lambda l:np.isin(l,np.flatnonzero(np.bincount(l.ravel())>n)[1:]))(ndi.label(m)[0])
out={}
# ---- raised hand
b=LB=(60,200,800,1130); H=crop(b); ln=A(0,b)>.25; g=big(A(4,b)>.5,400); hp=big(ndi.binary_opening(A(5,b)>.04,iterations=2),400); hpv=A(5,b)>.5; hp=ndi.binary_fill_holes(hp); hp|=ndi.binary_closing(np.pad(hp,20),iterations=16)[20:-20,20:-20]&near(g,1)
hand=ndi.binary_fill_holes(g|(ln&near(g,7))) & ~((~g)&~(ln&near(g,7)))
hand=big(g|(ln&near(g,7)),200); phones=big((hp|(ln&near(hp,4))),200)
disk=lambda n:np.hypot(*np.mgrid[-n:n+1,-n:n+1])<=n+.3
hand=big(ndi.binary_opening(hand,disk(4)),200); yy,xx=np.mgrid[b[1]:b[3],b[0]:b[2]]; EDG=[(395,662),(440,684),(472,701),(489,716),(488,745),(491,782),(500,820),(512,850)]; from PIL import ImageDraw as ID; im=Image.new('L',H.shape[1::-1]); ID.Draw(im).polygon([(x-b[0],y-b[1]) for x,y in EDG+[(395,850)]],fill=1); phones&=~((np.asarray(im)>0)&near(hand,9)); phones=big(ndi.binary_opening(phones,disk(4)),200)
# headphones: whole, with the cup going on under the fingers
vis=phones&~near(hand,2); hid=phones&near(hand,2); P=hfill(np.where(vis[...,None],H,0),hid) if False else None
src=H.copy(); un=near(hand,4)&phones; # only visible cup pixels feed the hidden part
un=near(hand,4)&phones; lum=ndi.gaussian_filter(H[...,:3].mean(-1),1); feed=phones&~un&hpv&~near(A(0,b)>.12,1.5)&(lum>.12); sm=ndi.gaussian_filter(src*feed[...,None],(4,4,0))/np.maximum(ndi.gaussian_filter(feed.astype(np.float32),4),1e-3)[...,None]; src_=src; src=sm; i=ndi.distance_transform_edt(~feed,return_distances=False,return_indices=True); sm=src[i[0],i[1]]; work=np.where((feed&phones)[...,None],src,sm); P=np.where(un[...,None],hfill(work,un),src_)
im=Image.new('L',(H.shape[1]*4,H.shape[0]*4)); ID.Draw(im).line([((x-b[0]+1.5)*4,(y-b[1]-1)*4) for x,y in EDG[:-1]],fill=255,width=20,joint='curve'); e_=(np.asarray(im.resize(H.shape[1::-1],Image.LANCZOS)).astype(np.float32)/255*near(hand,4))[...,None]; P=P*(1-e_)+np.array([.015,.035,.06,1.],np.float32)*e_
out['L_p']=P*soft(phones)[...,None]; out['L_h']=H*soft(hand)[...,None]
un=near(hand|phones,3); out['L_un']=un; out['L_u']=hfill(H,un); out['L_um']=soft(near(hand|phones,2)); out['L_mask']=np.stack([hand,phones])
# ---- lowered hand: fingers along the drawn lines
b=RB_=(1270,1590,1700,2130); H=crop(b); la=A(0,b); ln=la>.25; g=big(A(8,b)>.5,400); glove=big(g|(ln&near(g,7)),200)
Cn=dict(thumb=[(1348,1880),(1360,1940),(1364,2005)],index=[(1385,1880),(1430,1960),(1490,2055)],middle=[(1440,1880),(1490,1950),(1562,2040)],ring=[(1490,1850),(1540,1930),(1587,2000)],pinky=[(1535,1800),(1565,1870),(1607,1940)])
palm=[(1300,1690),(1400,1700),(1500,1690),(1400,1790),(1490,1790),(1350,1800)]
mk=np.zeros(g.shape,int); from skimage.draw import line
def dl(p,v):
    for (x0,y0),(x1,y1) in zip(p,p[1:]): r,c=line(y0-b[1],x0-b[0],y1-b[1],x1-b[0]); mk[r,c]=v
for k,(n,p) in enumerate(Cn.items()): dl(p,k+1)
dl(palm,6); lab=watershed(ndi.gaussian_filter(la,1.),mk,mask=glove); i=ndi.distance_transform_edt(~((lab>0)&(la<.35)&g),return_distances=False,return_indices=True); lab=np.where(glove,lab[i[0],i[1]],0)
out['R_lab']=lab; out['R_h']=H*soft(glove)[...,None]; un=near(glove,3); out['R_un']=un; out['R_u']=hfill(H,un); out['R_um']=soft(near(glove,2)); out['R_ln']=la
out['R_src']=H
np.savez('hcut.npz',**out)
pur=np.array([1,0,1.]); v=lambda p:np.clip(p[...,:3]+pur*(1-p[...,3:]),0,1); s=lambda a:Image.fromarray((a*255).astype(np.uint8))
s(np.hstack([v(out['L_p']),v(out['L_h']),v(out['L_u'])])).save('hc_l.png')
col=np.array([(0,0,0),(1,0,0),(0,1,0),(0,.4,1),(1,1,0),(0,1,1),(.6,.6,.6)])[lab]; s(np.hstack([v(out['R_h']),np.clip(col*.6+H[...,:3]*.7,0,1),v(out['R_u'])])).save('hc_r.png')
