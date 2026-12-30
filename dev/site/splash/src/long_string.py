# the wide picture: the fourth string, which leaves the painting on the right, drawn whole. Like the others it comes from space: out from behind the outer edge of the white hull and in a bow over it into the ship, and ends in a curl.
# Its light is the painted one where there is a painting, before and after it that of the third string. light(t) -> premultiplied light, video px, columns X0..X1, rows 0..Y1
import os; _off=os.environ.pop('OFF',None)
import numpy as np,strings as S
from scipy import ndimage as ndi
from scipy.interpolate import splprep,splev,PchipInterpolator
if _off is not None: os.environ['OFF']=_off
X0,X1,Y1=1740,2060,820; R1=S.R1; HW=int(R1)+4
fig=lambda p:np.c_[(np.array(p,float)[:,0]+S.ox)/S.sx,(np.array(p,float)[:,1]+S.oy)/S.sy]
o4,o3=S.ST['s4'],S.ST['s3']; mid=o4.c[8:-8]
ROOT=fig([(1883,260),(1895,267),(1904,278),(1907,291),(1904,303),(1896,313),(1884,322),(1869,329)]); TIP=fig([(1884,560),(1908,577),(1927,600),(1934,628),(1926,655),(1904,669),(1882,662),(1875,643),(1886,630)])
_p=np.r_[ROOT,mid[::12],TIP]; _t,_=splprep(_p.T,s=len(_p)*2.); C=S.even(np.array(splev(np.linspace(0,1,4000),_t)).T); N=len(C); A=np.arange(N)*3.; U=np.linspace(0,1,N); TG=S.tang(C); KAP=np.gradient(S.g1(np.unwrap(np.arctan2(*np.gradient(C,axis=0).T[::-1])),10)); ENV=S.ss(A,40,340); ROOTTEX=int(os.environ.get('RT',8))
h=np.arange(-HW,HW+1)
def strip(o):                                      # the light of a painted string laid out straight: along it, across it
    n=np.c_[-o.t[:,1],o.t[:,0]]; q=o.c[:,None]+n[:,None]*h[None,:,None]; return np.stack([ndi.map_coordinates(S.LF[c],[q[...,1]-S.B[1]+S.PAD,q[...,0]-S.B[0]+S.PAD],order=3,prefilter=False,mode='nearest') for c in range(4)],-1).clip(0,1)
s4,s3=strip(o4),strip(o3); a=int(np.hypot(*(C-o4.c[12]).T).argmin())-12; b=a+len(s4); T=np.zeros((N,len(h),4),np.float32)
T[:a+30]=s3[np.arange(a+30)+ROOTTEX]; k=N-(b-30); T[b-30:]=s3[len(s3)-k:]
w=S.ss(np.arange(N),a+8,a+28)*(1-S.ss(np.arange(N),b-28,b-8)); j=np.clip(np.arange(N)-a,0,len(s4)-1); T=T*(1-w)[:,None,None]+s4[j]*w[:,None,None]
T*=S.ss(np.arange(N),-2,6)[:,None,None]; TF=np.stack([ndi.spline_filter(np.pad(T[...,c],20,mode='edge'),3,output=np.float32) for c in range(4)])
yy,xx=np.mgrid[0:Y1,X0:X1]; PX,PY=(xx+S.ox+.5)/S.sx-.5,(yy+S.oy+.5)/S.sy-.5
def bend(t):                                       # like the others in strings.py: a wave runs along it from its root, the curl opens and closes a little; the loop is 16 s
    w=S.TAU/S.T; p=S.PH['s4']; ph=np.radians(8.)*ENV*(.55+.45*U)*np.sin(S.TAU*A/640.-3*w*t+p)+np.radians(1.4)*ENV*np.sin(w*t+p)
    d=np.gradient(C,axis=0); c,s=np.cos(ph),np.sin(ph); D=np.cumsum(np.c_[d[:,0]*c-d[:,1]*s,d[:,0]*s+d[:,1]*c]-d,axis=0); return C+D-D[0]
def light(t):
    out=np.zeros((Y1,X1-X0,4),np.float32); c=bend(t); tc=S.tang(c); co=np.c_[c[:,0]*S.sx-S.ox-X0,c[:,1]*S.sy-S.oy]; m=np.ones(out.shape[:2],bool); j=np.round(co).astype(int); j=j[(j[:,0]>=0)&(j[:,0]<X1-X0)&(j[:,1]>=0)&(j[:,1]<Y1)]; m[j[:,1],j[:,0]]=False; y,x=np.nonzero(ndi.distance_transform_edt(m)<R1*S.s+1.5)
    P=np.c_[PX[y,x],PY[y,x]]; dd,i=S.cKDTree(c).query(P,distance_upper_bound=R1+4); g=np.isfinite(dd); y,x,P,f=y[g],x[g],P[g],i[g].astype(float); n=np.arange(N); at=lambda Z:np.c_[np.interp(f,n,Z[:,0]),np.interp(f,n,Z[:,1])]; sp=np.hypot(*np.gradient(c,axis=0).T)
    for _ in range(6): v=P-at(c); al=(v*at(tc)).sum(1); f=np.clip(f+np.clip(.6*al/np.interp(f,n,sp),-2,2),0,N-1)
    v=P-at(c); tt=at(tc); al=(v*tt).sum(1); hh=-v[:,0]*tt[:,1]+v[:,1]*tt[:,0]
    z=np.stack([ndi.map_coordinates(TF[q],[f+al/3*((f<=0)|(f>=N-1))+20,hh+HW+20],order=3,prefilter=False,mode='nearest') for q in range(4)],-1).clip(0,1); z*=(1-S.ss(np.where((f<=0)|(f>=N-1),np.hypot(hh,al),np.abs(hh)),S.R0,R1))[:,None]
    q=np.zeros(N)
    for e in(-1,0,1,2): q+=np.exp(-((A-(((t+S.PH['s4']*1.3)/S.T*2)%1+e)*max(A[-1]+700,1)+350)/150.)**2)
    out[y,x]=(z*(1+.55*np.interp(f,n,q))[:,None]).clip(0,1); return out
