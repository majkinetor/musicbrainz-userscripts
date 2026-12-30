# the painted layers (art/layers, top one first) -> lay/<layer>.png and layers.json, all of them together: flat.png, in the figure frame (see canvas.py); lays/: strings, torn wall, space, wall and flat in the string frame
import glob,json,os,numpy as np,canvas as K
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
n=lambda p,d:f'{d}/{os.path.basename(p)[:-5]}.png'; sv=lambda a,f:Image.fromarray(a).save(f,compress_level=1)
def one(p):
    a=np.asarray(Image.open(p).convert('RGBA')); assert a.shape==(K.CH,K.CW,4),(p,a.shape); wall=int(os.path.basename(p)[:2])>23; sv(K.fig(a,wall),n(p,'lay'))
    if wall: sv(K.strf(a),n(p,'lays'))
    return a.astype(np.float32)
os.makedirs('lays',exist_ok=True); P=sorted(glob.glob('../art/layers/*.webp'))
with ThreadPoolExecutor(6) as e: L=list(e.map(one,P))
json.dump([n(p,'lay') for p in P],open('layers.json','w')); json.dump([n(p,'lays') for p in P],open('layers_s.json','w')); C=A=0.
for l in L[::-1]: a=l[...,3:]/255; C=C*(1-a)+l[...,:3]*a; A=A*(1-a)+a
f=np.dstack([C/np.maximum(A,1e-6),A*255]).round().clip(0,255).astype(np.uint8); sv(f,'flatw.png'); sv(K.fig(f),'flat.png'); sv(K.strf(f),'lays/flat.png')
