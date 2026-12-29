# step 17: she mouths a few words. The two painted mouths and the one of the picture; between them the lip edges slide. mix(wO,wB,wA) -> picture of the window of smile.py
import numpy as np,cupy as cp,smile as S
from scipy.interpolate import PchipInterpolator as PC
from cupyx.scipy import ndimage as cnd
G,ss=S.G,S.ss; I=G(np.load('mouths.npy').astype(np.float32)/255); I[0]=S.O[...,:3]
xs=np.arange(S.W)+S.X0+.5; ys=S.Y
# per picture: top of the upper lip, its lower edge, upper edge of the lower lip, its lower edge (full-size px); the same outside the mouth in all three
END=lambda p,a,b:[(600,a),(688,a)]+p+[(824,b),(920,b)]
E={'O':([(710,821.5),(740,822),(760,821),(780,819.5),(800,817)],
 [(700,821.5),(710,824.5),(720,827),(730,829.5),(740,832),(750,833.5),(760,834.5),(770,834),(780,832.5),(790,830),(800,826),(810,820.5)],
 [(700,828.5),(710,829.5),(720,831.5),(730,834),(740,836),(750,838.5),(760,840),(770,839),(780,837),(790,834),(800,830),(810,824.5)],
 [(710,843),(720,850),(730,857),(740,860),(750,862),(760,861.5),(770,860.5),(780,857),(790,851),(800,842),(808,834)]),
'B':([(710,821.5),(740,823.5),(760,823),(780,821.5),(800,818.5)],
 [(700,821.5),(710,823.5),(720,825.5),(730,829),(740,832.5),(750,835),(760,836.5),(770,836),(780,834.5),(790,831.5),(800,827.5),(810,822)],
 [(700,829),(710,829.5),(720,831),(730,833.5),(740,836.5),(750,839),(760,841),(770,842),(780,840.5),(790,837.5),(800,833.5),(810,829)],
 [(710,839),(720,846),(730,853),(740,858),(750,860.5),(760,860),(770,859),(780,857),(790,852),(800,843),(808,836)]),
'A':([(710,823),(720,822),(740,819),(760,816),(780,815),(800,816)],
 [(700,822),(710,825),(720,827),(730,828.5),(740,829.5),(750,830.5),(760,830.5),(770,830),(780,829.5),(790,827.5),(800,823.5),(810,819.5)],
 [(700,830),(710,834.5),(720,837.5),(730,841.5),(740,845),(750,848),(760,850),(770,849.5),(780,847.5),(790,843.5),(800,837.5),(810,830)],
 [(706,839),(710,843),(720,851),(730,859),(740,865),(750,868),(760,868.5),(770,867),(780,862.5),(790,857),(800,847),(808,838)])}
jy=np.interp(xs,[p[0] for p in S.JAW[::-1]],[p[1] for p in S.JAW[::-1]])
def lines(q):
    r=[PC(*np.array(END(p,a,b),float).T)(xs) for p,a,b in zip(q,(819.,821.,823.,832.),(815.,817.,819.,826.))]
    for i in range(1,4): r[i]=np.maximum(r[i],r[i-1]+1.2)
    return np.stack([np.full_like(xs,803.)]+r+[np.maximum(np.minimum(883.,jy-7),r[3]+3)])
L={k:lines(v) for k,v in E.items()}
_t,_b=[np.stack([L[k][i] for k in L]) for i in(1,4)]
MK=ss(S.X,684.,692.)*(1-ss(S.X,820.,826.))*ss(ys-G(_t.min(0))[None],-12.,-6.)*(1-ss(ys-G(_b.max(0))[None],5.,13.))      # where the two mouths replace the painted one
SP=[[cnd.spline_filter(I[n,...,k],3,output=cp.float32) for k in range(3)] for n in range(3)]
def mix(wO,wB,wA):
    w=np.array([wO,wB,wA],float); w/=w.sum(); T=sum(a*L[k] for a,k in zip(w,'OBA')); in_=np.array([w[0],w[1],0.]); a=float(ss(np.float64(w[2]),.15,.5)); in_=in_/max(in_.sum(),1e-6)*(1-a) if in_.sum()>0 else in_; in_[2]=1-in_.sum()
    g=lambda v:G(v)[None]; IN=cp.clip(ys-g(T[2])+.5,0,1)*cp.clip(g(T[3])-ys+.5,0,1); out=cp.zeros_like(I[0])
    for n,k in enumerate('OBA'):
        if w[n]<=0 and in_[n]<=0: continue
        P,q=L[k],ys*1
        for i in range(5): z=(ys>=g(T[i]))&(ys<g(T[i+1])); q=cp.where(z,g(P[i])+(ys-g(T[i]))*g((P[i+1]-P[i])/(T[i+1]-T[i])),q)
        c=cp.stack([q-S.Y0-.5,S.X-S.X0-.5]); p=cp.clip(cp.stack([cnd.map_coordinates(v,c,order=3,prefilter=False,mode='nearest') for v in SP[n]],-1),0,1)
        out+=p*(w[n]*(1-IN)+in_[n]*IN)[...,None]
    return I[0]+(out-I[0])*MK[...,None]
q=lambda x:x*x*(3-2*x)
def weights(t,ON):                                 # ON: the moments the lips open. (seconds from there, pressed, open)
    k=[(ON[0]-.22,0,0),(ON[0]-.07,1,0),(ON[0],1,0)]
    for i,a in enumerate(ON):
        g=ON[i+1]-a if i<len(ON)-1 else 9.; h=a-ON[i-1] if i else 9.; fast=min(g,h)<.5       # g, h: time to the next and from the last one
        if i: k+=([(a-(.05 if fast else .09),1,0),(a,1,0)] if h<.9 else [(ON[i-1]+.72,0,0),(a-.22,0,0),(a-.07,1,0),(a,1,0)])
        k+=[(a+(.075 if fast else .10),0,.9 if g<.5 else 1),(a+(.14 if g<.5 else .24 if g<.9 else .30 if fast else .34),0,.82 if g<.5 else .9)]
    k+=[(ON[-1]+.95,0,0)]
    if not k[0][0]<t<k[-1][0]: return None
    for a,b in zip(k,k[1:]):
        if a[0]<=t<b[0]: u=q((t-a[0])/(b[0]-a[0])); B,A=[round(x+(y-x)*u,3) for x,y in zip(a[1:],b[1:])]; return (round(1-A-B,3),B,A) if A+B>0 else None
if __name__=='__main__':
    from PIL import Image
    im=lambda a:Image.fromarray((np.clip(a.get(),0,1)*255).astype(np.uint8)).crop((60,70,240,190)).resize((720,480),3); R=Image.new('RGB',(2160,1440))
    for i,(w,s) in enumerate([((0,1,0),0),((0,.75,.25),0),((0,.5,.5),0),((0,0,1),0),((.5,0,.5),0),((.5,.5,0),0),((0,1,0),1.),((0,0,1),1.),((0,.3,.7),1.)]): R.paste(im(S.full(s,mix(*w))[...,:3]),(i%3*720,i//3*480))
    R.save('talk.png')
