# the painted face with closed eyes, lined up with the picture -> eyeC.png
import numpy as np
from PIL import Image
from scipy.ndimage import shift
from scipy.optimize import minimize
I='../art/eyes_closed.webp'
R=Image.open(I).convert('RGB'); F=Image.open('flat.png').convert('RGB'); print(R.size,F.size); s=F.size[0]/R.size[0]; s2=F.size[1]/R.size[1]; print(s,s2)
B=(480,380,1000,980)
def get(ox,oy,sx=s,sy=s2,b=B): return R.transform((b[2]-b[0],b[3]-b[1]),Image.AFFINE,(1/sx,0,(b[0]-ox)/sx,0,1/sy,(b[1]-oy)/sy),Image.BICUBIC)
f=np.asarray(F.crop(B)).astype(float); m=np.ones(f.shape[:2],bool); m[220:310,120:460]=0
e=lambda p:np.abs(np.asarray(get(*p)).astype(float)-f)[m].mean()
g=min((e((x,y)),x,y) for x in np.arange(-3,3.1,.5) for y in np.arange(-3,3.1,.5)); print(g)
E=(560,520,960,740); c=get(g[1],g[2],b=E); d=(f[m]-np.asarray(get(g[1],g[2])).astype(float)[m]); print('colour shift',d.mean(0))
c.save('eyeC.png'); c.crop((40,60,400,190)).resize((1440,520),3).save('c2.png')
