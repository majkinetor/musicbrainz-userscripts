# the logos of the big hologram, drawn from the real icons in userscripts/ (REPO sets another folder)
# every logo is its own sprite (fill + line), so each can be moved later
import os,re,sys,base64,numpy as np
from PIL import Image,ImageDraw
from scipy import ndimage as ndi
B0=X0,Y0,X1,Y1=1030,440,1660,1560; W,H=X1-X0,Y1-Y0; AP=4   # AP: one art pixel of the pixel version, in painting pixels
US=os.environ.get('REPO') or os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../../../userscripts')     # the real icons come from the userscripts
svg=base64.b64decode(re.search(r'base64,(\S+)',open(US+'/string_theory/string_theory.user.js',encoding='utf8').read(200000))[1]).decode()
ROPE=[np.array(re.findall(r'[-\d.]+',d),float).reshape(-1,2) for d in re.findall(r'<path d="([^"]+)"',svg)]; ROPE=[ROPE[0],ROPE[-1]]
def cub(*seg):                                  # points of a path of cubic curves: start, (c1,c2,end)…
    o=[np.array([seg[0]],float)]; p=np.array(seg[0],float); t=np.linspace(0,1,24)[1:,None]
    for c in seg[1:]:
        if len(c)==2: q=np.array([c],float)
        else: a,b,e=(np.array(z,float) for z in(c[:2],c[2:4],c[4:])); q=(1-t)**3*p+3*(1-t)**2*t*a+3*(1-t)*t*t*b+t**3*e
        o.append(q); p=q[-1]
    return np.concatenate(o)
def ell(cx,cy,rx,ry,r=0,n=180):
    a=np.linspace(0,2*np.pi,n,endpoint=False); x,y=rx*np.cos(a),ry*np.sin(a); r=np.radians(r); return np.stack([cx+x*np.cos(r)-y*np.sin(r),cy+x*np.sin(r)+y*np.cos(r)],1)
def offs(p,d):                                  # closed curve moved sideways
    t=np.roll(p,-1,0)-np.roll(p,1,0); t/=np.linalg.norm(t,axis=1,keepdims=True)+1e-9; return p+d*np.stack([t[:,1],-t[:,0]],1)
class Cv:
    def __init__(g,c,size,ax,ay,pix):
        g.pix=pix; g.ss=8/AP if pix else 4; g.c=np.array(c,float)-(X0,Y0); g.M=np.stack([ax,ay],1)*size/128.; g.k=AP if pix else 1
        g.sh=(H//g.k,W//g.k) if pix else None; r=int(size*.72)+12; g.o=(np.floor((g.c-r)/AP)*AP).astype(int); g.n=int(np.ceil(2*r/AP)*AP); g.L=g.F=None
        if pix: g.c=(np.floor(g.c/AP)+.5)*AP
        z=g.n//AP if pix else g.n*4; g.L=np.zeros((z,z),bool); g.F=g.L.copy()
    def T(g,p): return (np.asarray(p,float)-64)@g.M.T+g.c-g.o
    def mask(g,add,sub=()):
        q=8 if g.pix else 1; u=(8/AP) if g.pix else 4; z=g.L.shape[0]*q; I=Image.new('L',(z,z)); d=ImageDraw.Draw(I)
        for ps,v in((add,1),(sub,0)):
            for p in ps: d.polygon([tuple(a) for a in g.T(p)*u],fill=v)
        m=np.asarray(I)
        return m.reshape(g.L.shape[0],q,-1,q).mean((1,3))>=.5 if q>1 else m>0
    def out(g,m):
        return m&~ndi.binary_erosion(m) if g.pix else m&(ndi.distance_transform_edt(m)<=LW*4)
    def part(g,m,clip=None,gap=0):
        cl=np.ones_like(m) if clip is None else clip; l=g.out(m)&cl
        e=(ndi.binary_dilation(m,iterations=round(gap)) if g.pix else ndi.distance_transform_edt(~m)<=gap*AP*4)&cl if gap else m&cl
        g.F&=~e; g.L&=~e; g.F|=m&cl; g.L|=l
    def line(g,p,w=1.,closed=False):
        p=g.T(p); p=np.concatenate([p,p[:1]]) if closed else p
        I=Image.new('L',g.L.shape[::-1]); d=ImageDraw.Draw(I)
        if g.pix: d.line([tuple(np.floor(a/AP)) for a in p],fill=1)
        else:
            d.line([tuple(a*4) for a in p],fill=1,width=round(LW*4*w),joint='curve'); r=LW*2*w
            for a in(p[0],p[-1]): a=a*4; d.ellipse((a[0]-r,a[1]-r,a[0]+r,a[1]+r),fill=1)
        g.L|=np.asarray(I)>0
    def disk(g,p,r):                            # round shape; pixel version: a true pixel circle on the grid
        if not g.pix: return g.mask([ell(*p,r,r)])
        x,y=np.floor(g.T(p)/AP); k=np.arange(g.L.shape[0]); r=int(r*g.M[0,0]/AP+.5)+.35; return (k[None]-x)**2+(k[:,None]-y)**2<=r*r
    def mir(g,v=False):                         # pixel version: exact mirror halves around the middle pixel
        if not g.pix: return
        cx,cy=((g.c-g.o)//AP).astype(int)
        for A in(g.F,g.L):
            n=min(cx,A.shape[1]-cx-1); A[:,cx+1:cx+1+n]=A[:,cx-n:cx][:,::-1]
            if v: n=min(cy,A.shape[0]-cy-1); A[cy+1:cy+1+n]=A[cy-n:cy][::-1]
    def done(g):
        if g.pix: f=lambda a:np.kron(a,np.ones((AP,AP))).astype(np.float32)
        else: f=lambda a:a.reshape(g.n,4,g.n,4).mean((1,3)).astype(np.float32)
        return tuple(g.o),f(g.F),f(g.L)
LW=3.6
def string(g):
    for i,p in enumerate(ROPE):
        d=7 if g.pix else 6.5; g.part(g.mask([offs(p,d)],[offs(p,-d)]),gap=i)
        if g.pix and i==0: g.F[:]=False       # the rope behind is only an outline, so the front one reads at once
    g.mir()
def horizon(g):
    A=-15 if g.pix else -28; ring=g.mask([ell(64,64,66,20,A)],[ell(64,64,52 if g.pix else 54,8 if g.pix else 9.5,A)]); g.part(ring,~g.mask([[(60,0),(68,0),(68,128),(60,128)]]))
    for h in([(61.2,14),(18,39),(18,89),(61.2,114)],[(66.8,14),(110,39),(110,89),(66.8,114)]): g.part(g.mask([h]))
    a=np.radians(A); u=np.array([np.cos(a),np.sin(a)]); v=np.array([-u[1],u[0]]); c=np.array([64,64.]); g.part(ring,g.mask([[c-u*90,c+u*90,c+u*90+v*60,c-u*90+v*60]]),gap=0)
def rocket(g):
    b=cub((64,4),(84,20,91,44,89,63),(101,70,107,90,105,111),(88,99),(88,91),(40,91),(40,99),(23,111),(21,90,27,70,39,63),(37,44,44,20,64,4)); w=ell(64,46,9.5,9.5)
    m=g.mask([b],[w]); g.part(m); g.part(g.mask([[(47,95),(81,95),(77,104),(51,104)]])); g.part(g.mask([cub((51,108),(77,108),(75,118,68,122,64,131),(60,122,53,118,51,108))])); g.mir()
def atom(g):
    es=[ell(64,64,*((62,19) if g.pix else (60,23)),r) for r in(0,60,120)]; m=g.mask(es); g.F|=m
    for e in es:
        if g.pix: g.L|=g.out(g.mask([e]))
        else: g.line(e,closed=True)
    c=g.disk((64,64),5.5 if g.pix else 11.5); g.F&=~c; g.L|=c if g.pix else g.out(c); g.mir(True)
def gauge(g):
    c=g.disk((64,64),61); g.part(c)
    for a in range(-120,121,30 if g.pix else 24): r=np.radians(a-90); q=np.array([np.cos(r),np.sin(r)]); g.line([64+q*(48 if g.pix else 50),64+q*(38 if g.pix else 40)],.8)
    g.mir(); r=np.radians(112-90); q=np.array([np.cos(r),np.sin(r)]); n=np.array([-q[1],q[0]])
    if g.pix: g.line([(64,64),64+q*36])
    else: g.L|=g.mask([[64+n*5,64+q*46,64-n*5]])
    g.L|=g.disk((64,64),6 if g.pix else 8.5)
def check(g):
    q=54 if g.pix else 50; P=[(64+q*np.cos(a),64+q*np.sin(a)) for a in np.radians(np.arange(0,360,60))]
    for p in P: g.line([(64,64),p])
    for p in P: g.part(g.disk(p,14))
    g.part(g.disk((64,64),26)); g.mir(True); g.line([(53,64.5),(61,73),(76,56)],1.15)
def thick(p,w,cap=True):                         # open line with a width, as polygons
    p=np.asarray(p,float); o=[]
    for a,b in zip(p,p[1:]):
        d=b-a; n=np.array([d[1],-d[0]])/(np.hypot(*d)+1e-9)*w/2; o.append(np.array([a+n,b+n,b-n,a-n]))
    return o+[ell(*q,w/2,w/2,n=40) for q in(p if cap else p[1:-1])]
def rrect(x0,y0,x1,y1,r):
    a=np.radians(np.arange(0,91,10)); c=[(x1-r,y1-r,0),(x0+r,y1-r,90),(x0+r,y0+r,180),(x1-r,y0+r,270)]; return np.concatenate([np.stack([cx+r*np.cos(a+np.radians(k)),cy+r*np.sin(a+np.radians(k))],1) for cx,cy,k in c])
def album(g):                                   # Art Station: a record that looks out of its cover, with the sunset on it
    dx=-3; q=lambda x,y:(x+dx,y); cx=86+dx
    g.part(g.disk((cx,64),38)); a=np.radians(np.linspace(-90,90,60)); g.line(np.stack([cx+23.5*np.cos(a),64+23.5*np.sin(a)],1),.7)
    g.L|=g.mask([ell(cx+3,64,8.5,8.5)])
    sl=rrect(10+dx,22,88+dx,106,8); g.part(g.mask([sl]),gap=0 if g.pix else .9)
    b=np.radians(np.linspace(180,360,60)); g.line(np.stack([49+dx+21*np.cos(b),76+21*np.sin(b)],1),.85)
    g.line([q(12.5,76),q(85.5,76)],.85); g.line([q(12.5,88),q(85.5,88)],.7)
    for x0,x1 in((41,23),(49,49),(57,75)): g.line([q(x0,76),q(x1,103)],.7)
def mammoth(g):
    k=5.75; f=lambda p:(np.asarray(p,float)-(11.6,13.7))*k+64; c=lambda *z:f(cub(*z))
    body=c((21,19),(21,12.5,17.5,8.5,11.5,8.5),(7,8.5,4.2,11.2,4.2,15),(4.2,19)); head=ell(*f((7.6,10.6)),5*k,5*k)
    trunk=c((3.1,11.2),(1.6,13.6,2,16.6,3.7,18.1),(4.6,18.9,5.9,18.6,6.1,17.5),(6.3,16.5,5.7,15.8,5.3,15.3)); r=lambda x:rrect(*f((x,15.5)),*f((x+3,21.7)),1.3*k)
    m=g.mask([body,head,r(7),r(15)]+thick(trunk,2.7*k)); m=ndi.binary_fill_holes(m); g.part(m)
    g.part(g.mask(thick(c((5.2,14.6),(3.9,16.4,4.2,18.6,6.0,19.4)),1.75*k)),gap=0 if g.pix else .7)
    g.L|=g.mask([ell(*f((6.3,10.6)),3.4,3.4)])
def ant(g):                                     # Credit Hoarder: only the ant, without the badge it carries
    k=1.12; T=lambda p:(np.asarray(p,float)-(42.5,78))*k+64; S=lambda x,y:T((66+(x-66)*1.55,70+(y-70)*1.55))
    for a,b in(((26,86),(20,98)),((34,88),(36,100)),((46,82),(42,98)),((52,84),(60,98))): g.line([S(*a),S(*b)],1.35)
    for p in(((72,62),(78,52,86,48,92,48)),((70,62),(72,52,70,44,64,40))): g.line(T(cub(*p)),1.1)
    for (x,y),rx,ry in(((30,80),14,10),((50,76),8,8),((66,70),10,10)): g.part(g.mask([ell(*S(x,y),rx*1.55*k,ry*1.55*k)]))
def mission(g):                                 # Mission Control: the pyramid of six hexagons; the top one (violet in the icon) is solid
    for x,y in((46.7,70),(81.3,70),(29.4,100),(64,100),(98.6,100),(64,28)):
        h=[(x+17.2*np.cos(a),y+17.2*np.sin(a)) for a in np.radians(np.arange(30,390,60))]; m=g.mask([h]); g.part(m)
        if y==28: g.L|=g.mask([[(x+(p-x)*.62,y+(q-y)*.62) for p,q in h]])
UP=((1,0),(0,1)); LEFT=((.95,.14),(.07,1)); RIGHT=((.94,-.13),(-.05,1)); TOP=((1,.07),(-.10,.80))
PL=dict(string=(string,(1207,697),158,TOP,((1.07,0),(0,.90))),horizon=(horizon,(1292,914),160,LEFT,UP),rocket=(rocket,(1545,893),186,RIGHT,UP),atom=(atom,(1507,1124),138,RIGHT,((1.06,0),(0,1.06))),check=(check,(1346,1243),122,LEFT,UP),gauge=(gauge,(1503,1328),104,RIGHT,UP),
  album=(album,(1503,1328),104,RIGHT,UP),mammoth=(mammoth,(1503,1328),104,RIGHT,UP),ant=(ant,(1503,1328),104,RIGHT,UP),mission=(mission,(1503,1328),104,RIGHT,UP))
hc=np.array([.36,.95,.93],np.float32); wc=np.array([.93,1,.98],np.float32)
def sprites(pix):
    o={}
    for n,(f,c,sz,sk,pk) in PL.items(): g=Cv(c,sz,*(pk if pix else sk),pix); f(g); o[n]=g.done()
    return o
def put(h,sp,pix):
    F,L=(np.zeros((H,W),np.float32) for _ in'12')
    for (x,y),f,l in sp.values():
        for A,a in((F,f),(L,l)): t=A[max(0,y):y+a.shape[0],max(0,x):x+a.shape[1]]; np.maximum(t,a[:t.shape[0],:t.shape[1]],out=t)
    scan=(.5+.5*np.sin(np.arange(Y0,Y1)*2*np.pi/9))[:,None]; F=np.clip(F-L,0,1)*(.36*.86+.10*scan*.36); a=.62*F; rgb=h[...,:3]*(1-a[...,None])+(hc*.62+wc*.38)*(.80*F)[...,None]*1.15; al=1-(1-h[...,3])*(1-a)
    q=L*.96; gl=(ndi.gaussian_filter(L,4.5)*.34+ndi.gaussian_filter(L,11)*.20)*(1-q); rgb=(rgb+gl[...,None]*hc*.55)*(1-q[...,None])+wc*q[...,None]; return np.dstack([np.clip(rgb,0,1),1-(1-al)*(1-q)])
if __name__=='__main__':
    her=np.load('her_clean.npy'); h=her[Y0:Y1,X0:X1].astype(np.float32); bg=np.load('bg.npy',mmap_mode='r')[Y0:Y1,X0:X1].astype(np.float32); old=np.load('her.npy',mmap_mode='r')[Y0:Y1,X0:X1].astype(np.float32); V=[]
    for k,pix in(('v',False),('p',True)):
        sp=sprites(pix); np.savez_compressed(f'sp_{k}.npz',**{f'{n}_{i}':z for n,a in sp.items() for i,z in zip('ofl',a)}); o=put(h,sp,pix); her[Y0:Y1,X0:X1]=o.astype(np.float16); np.save(f'her_{k}.npy',her); V.append(o)
    im=[(np.clip(o[...,:3]+bg*(1-o[...,3:]),0,1)*255).astype(np.uint8) for o in[old]+V]; Image.fromarray(np.hstack(im)).save('lg.png')
    for k,a in zip('ovp',im): Image.fromarray(a).save(f'lg_{k}.png')
