# wall, peel and space without the strings, for the right part
import json,numpy as np
from PIL import Image
F=json.load(open('layers.json')); b=(1700,0,3555,1500)
rd=lambda f:(lambda a:np.dstack([a[...,:3]*a[...,3:],a[...,3]]))(np.asarray(Image.open(f).convert('RGBA').crop(b)).astype(np.float32)/255)
from concurrent.futures import ThreadPoolExecutor as E
with E(4) as e: S,P,Q,W=e.map(rd,F[24:28])
over=lambda a,b:a+b*(1-a[...,3:])
U=over(P,over(Q,W)); bg=np.load('bg.npy',mmap_mode='r')[b[1]:b[3],b[0]:b[2]].astype(np.float32); d=np.abs(over(S,U)[...,:3]-bg).max(-1); on=S[...,3]>.01
print('on strings: max',d[on].max(),'n>.02',(d[on]>.02).sum()); y,x=np.where((d>.03)); print(x.min()+1700,x.max()+1700,y.min(),y.max()); np.save('und.npy',U[...,:3].astype(np.float16))
