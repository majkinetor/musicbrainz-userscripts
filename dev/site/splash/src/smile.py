# step 16: her smile. face(s): the mouth window SW, s = 0 as painted .. 1 full smile. Only the corners tilt up
import numpy as np,cupy as cp,hands as HD
from scipy import ndimage as ndi
from PIL import Image,ImageDraw
from cupyx.scipy import ndimage as cnd
from head_shape import JAW
G=HD.G; ss=HD.ss; B=(600,700,920,900); X0,Y0=B[:2]; W,H=B[2]-X0,B[3]-Y0; SW=HD.Win(B)
O=G(np.load('her.npy',mmap_mode='r')[B[1]:B[3],B[0]:B[2]].astype(np.float32)); SP=[cnd.spline_filter(O[...,k],3,output=cp.float32) for k in range(3)]
X,Y=SW.X+.5,SW.Y+.5
LIFT=3.9; WIDE=3.6      # full-size px at the very corner; nothing moves between x 726 and x 792 (the lips and the lip line)
i=Image.new('L',(W,H)); ImageDraw.Draw(i).polygon([(x-X0,y-Y0) for x,y in [(600,600),(938,600)]+JAW+[(600,860)]],fill=1)
IN=ndi.distance_transform_edt(np.pad(np.asarray(i),((400,0),(400,0)),mode='edge'))[400:,400:]; KEEP=G(IN.astype(np.float32)); KEEP=ss(KEEP,9.,30.)*ss(X,602.,640.)*ss(Y,702.,745.)
_t=cp.clip(((X-600)*80+(Y-754)*70)/(80**2+70**2),0,1); _d=cp.hypot(X-600-80*_t,Y-754-70*_t); KEEP=KEEP*ss(_d,5.5,12.5)      # the strand of hair that ends beside her mouth stays still   # the outline of the face stays where it is
def D(x,y):                                        # only the two corners tilt up: nothing in the middle, most at the tip, fading out in the skin beside it
    l=cp.clip((726-x)/34,0,None); r=cp.clip((x-792)/27,0,None); f=lambda u:cp.where(u<1,u*u*(3-2*u),cp.exp(-((u-1)/.55)**2/2))
    v=cp.where(x<760,cp.exp(-((y-824)/15)**2/2),cp.exp(-((y-820)/14)**2/2)); dy=-LIFT*(f(l)+f(r)*.95)*v
    k=cnd.map_coordinates(KEEP,cp.stack([y-Y0-.5,x-X0-.5]),order=1,mode='nearest'); u=(x-757)/62; h=cp.where(cp.abs(u)<1,u,cp.sign(u)*cp.exp(-((cp.abs(u)-1)/.38)**2/2))*cp.exp(-(cp.clip(cp.abs(y-840)-22,0,None)/12)**2/2)      # the lips a little wider: an even stretch from the middle outwards
    return WIDE*h*cp.where(u>0,.85,1.)*k,dy*k
def full(s,I=None):                                # I: another mouth (talk.py) in place of the painted one
    P=O[...,:3] if I is None else I; F=SP if I is None else [cnd.spline_filter(I[...,k],3,output=cp.float32) for k in range(3)]
    if s<=0: return cp.concatenate([P,O[...,3:]],-1)
    qx,qy=X,Y
    for _ in range(12): dx,dy=D(qx,qy); qx,qy=X-s*dx,Y-s*dy
    c=cp.stack([qy-Y0-.5,qx-X0-.5]); o=cp.clip(cp.stack([cnd.map_coordinates(k,c,order=3,prefilter=False,mode='nearest') for k in F],-1),0,1)
    m=ss(cp.hypot(qx-X,qy-Y),0.,.06)[...,None]; o=P+(o-P)*m; return cp.concatenate([o,O[...,3:]],-1)
face=lambda s,I=None:SW.rz(full(s,I)); F0=face(0)
if __name__=='__main__':
    im=lambda a:Image.fromarray((np.clip(a[...,:3].get(),0,1)*255).astype(np.uint8)).resize((W*3,H*3),3); S=Image.new('RGB',(W*6,H*6)); [S.paste(im(full(v)),(k%2*W*3,k//2*H*3)) for k,v in enumerate((0,.5,1,1.6))]; S.save('smile.png')
