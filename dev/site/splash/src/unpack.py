# the painted layers (art/layers, top one first) -> lay/<layer>.png, layers.json, and all of them together: flat.png
import glob,json,os,numpy as np
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
def one(p): f=f'lay/{os.path.basename(p)[:-5]}.png'; Image.open(p).convert('RGBA').save(f,compress_level=1); return f
os.makedirs('lay',exist_ok=True)
with ThreadPoolExecutor(8) as e: F=list(e.map(one,sorted(glob.glob('../art/layers/*.webp'))))
json.dump(F,open('layers.json','w')); print(*F,sep='\n'); C=A=0.
for f in F[::-1]: l=np.asarray(Image.open(f)).astype(np.float32); a=l[...,3:]/255; C=C*(1-a)+l[...,:3]*a; A=A*(1-a)+a
Image.fromarray(np.dstack([C/np.maximum(A,1e-6),A*255]).round().clip(0,255).astype(np.uint8)).save('flat.png',compress_level=1)
