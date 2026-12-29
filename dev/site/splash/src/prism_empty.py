# removes the sketched logos from her.npy -> her_empty.npy (rest untouched). Box = B0
import os,sys,numpy as np
from PIL import Image
from scipy import ndimage as ndi
from scipy.sparse import coo_matrix; from scipy.sparse.linalg import splu
from shapes import *; from shapes import smooth as _s
N=np.zeros((H,W,3),np.float32); N[440:1560,1030:1660]=np.load('../art/clothes_behind_hologram.npz')['rgb']; LW=1-np.asarray(Image.open('../art/lineart.webp').convert('L').resize((W,H),Image.BICUBIC)).astype(np.float32)/255
X0,Y0,X1,Y1=B0=(1030,440,1660,1560); cr=np.s_[Y0:Y1,X0:X1]; hc=np.array([.36,.95,.93],np.float32); Yk=(np.arange(H)/K)[:,None]*np.ones(W,np.float32)
PR=poly(PRISM); scan=.5+.5*np.sin(Yk*K*2*np.pi/9); yb=np.clip((Yk-160)/350,0,1); T=np.ones((H,W,3),np.float32); Em=np.zeros_like(T)
for q,tt,em in(([A,B,C,D],(.20,.47,.53),.05),([A,D,F,E_],(.36,.66,.70),.10),([D,C,G,F],(.26,.56,.62),.06)): M=poly(q); T[M]=tt; Em[M]=hc*em
T=T+(1-T)*(.16*yb[...,None]); Em+=PR[...,None]*hc*(.025*scan+.20*yb**3)[...,None]; gq=.62*PR[...,None]; Q=(N*(1-gq)+N.mean(-1,keepdims=True)*gq)*T+Em
E=np.zeros((H,W),np.float32)
for a,b,w,o in((A,B,1.7,1),(B,C,1.7,1),(C,D,1.7,1),(D,A,1.7,1),(D,F,1.7,.95),(A,E_,1.7,.95),(C,G,1.7,.95),(E_,F,2,1),(F,G,1.7,.95),(B,Hh,1,.35),(Hh,E_,1,.35),(Hh,G,1,.35)): E=np.maximum(E,o*stroke([a,b],w,False))
g=ndi.gaussian_filter; Q+=((g(E,3)+g(E,8)*.8)*(.25+.75*PR))[...,None]*hc*.42; e=(np.clip(E,0,1)*.92)[...,None]; Q=Q*(1-e)+(hc*.55+np.array([.93,1,.98])*.45)*e; Q=np.clip(Q,0,1)[cr]
bx=[[(374,210),(424,208),(429,232),(426,252),(376,252)],[(406,279),(431,276),(454,283),(453,304),(446,332),(407,329)],[(496,260),(531,260),(532,309),(519,337),(504,335),(495,318)],[(482,350),(524,350),(524,398),(482,398)],[(427,394),(471,394),(471,436),(427,436)],[(484,424),(518,424),(518,462),(484,462)]]
fl=np.asarray(Image.open('rest.png').convert('RGB')).astype(np.float32)[cr]/255; box=np.zeros((H,W),bool)
for q in bx: box|=poly(q)
box=box[cr]; fill=np.zeros((H,W),bool)
for q in([(419,285),(436,326),(420,320),(414,306)],[(428,283),(448,287),(448,318),(441,324)],[(519,263),(527,282),(530,302),(524,309),(498,316),(499,302),(508,282)]): fill|=poly(q)
XX=(np.arange(W)/K)[None]
for x,y,r in((446,415,7),(449,402,6),(435,409,6),(460,413,6),(437,422,6),(450,427,6),(501,442,16),(503,375,7)): fill|=(XX-x)**2+(Yk-y)**2<r*r
nx=fl-Q; wh=(fl.min(-1)>.62)|(nx.min(-1)>.13)|(g(LW,.8)[cr]>.45); ST=poly([(376,212),(424,210),(428,232),(424,250),(378,250)])[cr]
TX=poly([(400,205),(452,160),(505,168),(505,184),(450,232),(420,232),(418,212),(400,212)])[cr]; tx=TX&((fl.min(-1)>.55)|(g(LW,.8)[cr]>.4)); m=ndi.binary_dilation((box&(fill[cr]|wh))|tx,iterations=7); m=ndi.binary_closing(m,iterations=5); m&=~(ndi.binary_dilation(E[cr]>.5,iterations=2))
m&=ndi.binary_erosion(PR,iterations=4)[cr]; lb,n=ndi.label(m); sz=np.bincount(lb.ravel()); m&=sz[lb]>400; print('replaced px',m.sum())
def membrane(d,m):    # smooth surface through the values around the hole
    p=np.where(m.ravel())[0]; ix=-np.ones(m.size,int); ix[p]=np.arange(len(p)); w=m.shape[1]; r=[];c=[];b=np.zeros((len(p),d.shape[-1])); D=d.reshape(-1,d.shape[-1])
    for o in(-1,1,-w,w): q=p+o; i=ix[q]; k=i>=0; r.append(np.where(k)[0]); c.append(i[k]); np.add.at(b,np.where(~k)[0],D[q[~k]])
    r=np.concatenate(r);c=np.concatenate(c); L=coo_matrix((-np.ones(len(r)),(r,c)),(len(p),)*2).tocsc(); L.setdiag(4); s=splu(L.tocsc()).solve(b); o=D.copy(); o[p]=s; return o.reshape(d.shape)
ds=np.stack([ndi.median_filter(nx[...,k],7) for k in range(3)],-1); cor=membrane(ds,m); new=Q+cor; r2=poly(bx[2])[cr]&m; sc=(PR[...,None]*hc*.025*scan[...,None])[cr]; new[r2]=(membrane(np.stack([ndi.median_filter(fl[...,k],7) for k in range(3)],-1)-sc,m)+sc)[r2]; new=np.clip(new+np.random.RandomState(2).randn(*m.shape,1)*.005,0,1)
her=np.load('her.npy'); bg=np.load('bg.npy',mmap_mode='r')[cr].astype(np.float32); h=her[cr].astype(np.float32)
al=h[...,3]; cloth=np.asarray(Image.open('lay/18_Jacket_outside.png'))[cr][...,3]>127
solid=al>.97; bgpart=~solid&~m; med=np.median(al[ndi.binary_dilation(m,iterations=12)&~m&(al<.9)]) if (ndi.binary_dilation(m,iterations=12)&~m&(al<.9)).any() else 1.
onwall=m&(np.arange(Y0,Y1)[:,None]<770)&~cloth; a2=np.where(m,1.,al); a2=np.where(onwall,med,a2); s=g(m.astype(np.float32),1.2)[...,None]; s=np.where(m[...,None],np.maximum(s,0),0); s=np.where(ndi.binary_erosion(m,iterations=3)[...,None],1,s)
rgb=np.where(m[...,None],np.clip(new-bg*(1-a2[...,None]),0,None),h[...,:3]); o=np.dstack([rgb,a2]); o=h*(1-s)+o*s
her[cr]=o.astype(np.float16); np.save('her_empty.npy',her); v=o[...,:3]+bg*(1-o[...,3:]); print('wall alpha',med)
Image.fromarray((np.hstack([fl,np.clip(v,0,1),np.where(m[...,None],[1,0,1],fl)])*255).astype(np.uint8)).save('pc2.png')
