# centre lines of the four strings (root first), snapped to the painted light
import numpy as np
from PIL import Image,ImageDraw
from scipy import ndimage as ndi
from scipy.interpolate import splprep,splev
P=dict(s1=[(850,12),(800,14),(740,35),(690,75),(645,130),(618,185),(610,240),(603,300),(585,350),(540,380),(480,402),(410,417),(345,405),(290,370),(255,320),(241,275),(262,240),(300,212),(320,175),(312,145),(285,125),(250,112),(215,118),(196,150)],
 s2=[(1012,145),(1035,185),(1038,220),(1010,255),(960,280),(938,310),(922,355),(895,395),(850,415),(805,395),(775,355),(785,315),(815,293),(852,305)],
 s3=[(1120,235),(1165,265),(1180,300),(1165,350),(1120,410),(1050,460),(960,498),(880,500),(800,512),(745,550),(712,610),(700,690),(710,770),(750,825),(810,862),(850,858),(890,825),(935,803),(980,820),(1005,860),(995,900),(962,932)],
 s4=[(1237,455),(1185,500),(1155,560),(1147,620),(1160,670),(1195,710),(1237,737)])
im=Image.open('lays/24_Strings.png').convert('RGBA'); A=np.asarray(im)[...,3].astype(np.float32)/255; G=ndi.gaussian_filter(A,1.5)
def res(c,n=None):
    d=np.r_[0,np.cumsum(np.hypot(*np.diff(c,axis=0).T))]; n=n or int(d[-1]/3); u=np.linspace(0,d[-1],n); return np.c_[np.interp(u,d,c[:,0]),np.interp(u,d,c[:,1])]
C={}
for k,p in P.items():
    p=np.array(p,float)*1.5+[1700,0]; t,_=splprep(p.T,s=0); c=res(np.array(splev(np.linspace(0,1,3000),t)).T)
    for w in(16,12,9):
        g=np.gradient(c,axis=0); g/=np.hypot(*g.T)[:,None]; n=np.c_[-g[:,1],g[:,0]]; h=np.arange(-w,w+1); q=c[:,None]+n[:,None]*h[None,:,None]
        v=ndi.map_coordinates(G,[q[...,1],q[...,0]],order=1)**2.5+1e-5; o=(v*h).sum(1)/v.sum(1); o=ndi.gaussian_filter1d(o,8); c=res(c+n*o[:,None])
    C[k]=np.c_[ndi.gaussian_filter1d(c[:,0],4,mode='nearest'),ndi.gaussian_filter1d(c[:,1],4,mode='nearest')]; print(k,len(c)*3,c[0].round(),c[-1].round())
np.savez('strc.npz',**C)
o=Image.new('RGB',im.size,(40,40,60)); o.paste(im,(0,0),im); d=ImageDraw.Draw(o)
for c in C.values(): d.line([tuple(x) for x in c],fill=(0,255,255),width=1)
o.crop((1900,0,3555,1460)).save('s2.png')
