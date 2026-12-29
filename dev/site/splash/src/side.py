# the last stage: what the left edge of the picture cuts off (sleeve, collar, coat, cable, ends of the holograms), painted on, with a rim and stars outside it.
# side.py seg <first frame> <frames> -> side_<first>.mkv, the strip that goes to the left of splash.mp4 | f 0,60,150 -> side_<frame>.png, strip and picture together
# Everything is painted once, on the frame REF. Her part then moves exactly as she floats, the wall, the rim and the stars stay, the holograms flicker as in back_light.py.
import subprocess,sys,numpy as np
from pathlib import Path
from PIL import Image,ImageDraw
from scipy.ndimage import affine_transform, gaussian_filter as gf, gaussian_filter1d as gf1, distance_transform_edt as edt
HERE=Path(__file__).resolve().parent; ART=HERE.parent/'art'; AR=sys.argv; sys.argv=['x']; import back_light as HO; sys.argv=AR
exec(next(l for l in open(HERE/'floating.py') if l.startswith('AMP,DRIFT')))      # how she floats: the same numbers as there
VW,VH=1776,1178; WIDE=464; REF=150; EXTRA=30             # the picture; how much is added on the left; the frame it is painted on; rows below the picture, for when she rises
H=VH+EXTRA; XL=-760; XR=16; W=XR-XL; SS=3
def edges(a,n,w=16):                                     # the left edge of frames a..a+n
    r=subprocess.run(['ffmpeg','-v','error','-ss',str(max(0,a/FPS-.012)),'-i','splash.mp4','-frames:v',str(n),'-vf',f'crop={w}:{VH}:0:0','-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE,check=True).stdout
    return np.frombuffer(r,np.uint8).reshape(-1,VH,w,3).astype(np.float32)
def matrix(i):                                           # place in frame i -> place in the painting (see floating.py)
    H0,W0=2358,3555; s=VW/W0*ZOOM; nw,nh=round(W0*s),round(H0*s); s=nw/W0; o=np.array([1700*s,1000*s]); N=SEC*FPS; t=2*np.pi*(i%N)/N
    a=np.radians(TILT)*np.sin(t-.9); c,q=np.cos(a),np.sin(a); M=np.array([[c,-q],[q,c]])
    return M,o-M@(o+np.array([-AMP*s*np.sin(t),DRIFT*s*np.sin(t+1.9)]))+M@np.array([(nh-VH)//2,(nw-VW)//2])
edge=np.pad(edges(REF,1)[0][:,:3].mean(1),((0,EXTRA),(0,0)),mode='edge')
ys=np.arange(H); X=np.arange(XL,XR); XX,YY=np.meshgrid(X,ys); D=np.clip(-XX,0,None).astype(np.float32)
def cr(P,n=40):
    P=np.array(P,float); Q=np.vstack([2*P[0]-P[1],P,2*P[-1]-P[-2]]); o=[]
    for i in range(1,len(Q)-2):
        a,b,c,d=Q[i-1:i+3]; t=np.linspace(0,1,n,endpoint=False)[:,None]
        o.append(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    return np.vstack(o+[P[-1:]])
def px(P): return [((x-XL)*SS,y*SS) for x,y in P]
def down(im): return np.asarray(im.resize((W,H),Image.LANCZOS)).astype(np.float32)/255
def mask(P):
    m=Image.new('L',(W*SS,H*SS)); ImageDraw.Draw(m).polygon(px(P),fill=255); return down(m)
def ink(lines,width=5,taper=(0,0)):
    m=Image.new('L',(W*SS,H*SS)); d=ImageDraw.Draw(m)
    for L in lines:
        P=cr(L); s=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))]; T=s[-1]; n=int(T*2)+2; u=np.linspace(0,T,n)
        x=np.interp(u,s,P[:,0]); y=np.interp(u,s,P[:,1]); w=np.full(n,float(width))*(1+.13*np.sin(u/23+x[0]))
        if taper[0]: w*=np.clip(u/taper[0],.12,1)
        if taper[1]: w*=np.clip((T-u)/taper[1],.12,1)
        for a,b,r in zip(x,y,w*SS/2): d.ellipse([(a-XL)*SS-r,b*SS-r,(a-XL)*SS+r,b*SS+r],fill=255)
    return down(m)
def over(img,c,a): a=a[...,None]; return img*(1-a)+np.asarray(c,np.float32)*a
INK=(4,8,14)
def noise(s,seed):
    r=np.random.default_rng(seed); n=Image.fromarray((r.random((VH//s+3,W//s+3))*255).astype(np.uint8)).resize((W+2*s,H+2*s),Image.BICUBIC); return np.asarray(n).astype(np.float32)[:H,:W]/255
def hatch(paths,ang,ln,gap,seed,width=2):
    r=np.random.default_rng(seed); m=Image.new('L',(W*SS,H*SS)); d=ImageDraw.Draw(m)
    for L in paths:
        P=cr(L); s=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))]
        for u in np.arange(4,s[-1]-4,gap):
            u+=r.uniform(-1,1); x,y=np.interp(u,s,P[:,0]),np.interp(u,s,P[:,1]); l=ln*r.uniform(.6,1.15); a=np.deg2rad(ang+r.uniform(-6,6)); o=r.uniform(3,7)
            d.line(px([(x+o*np.cos(a),y+o*np.sin(a)),(x+(o+l)*np.cos(a),y+(o+l)*np.sin(a))]),fill=int(r.uniform(110,220)),width=max(2,round(width*SS*.75)))
    return gf(down(m),.5)
def stipple(seed,dens):
    r=np.random.default_rng(seed); return gf((r.random((H,W))<dens).astype(np.float32),.55)*2.2
def cloth(m,dark=.0,seed=1):
    """blue cloth: light at its outer (left/top) edge, dark towards the sleeve, brushy, stippled"""
    ed=edt(m>.5); lit=np.exp(-ed/42.); n=.6*noise(90,seed)+.4*noise(30,seed+1)
    v=np.clip(.16+.62*lit+.42*(n-.5)+.12*np.clip(D/160,0,1)-dark,0,1)
    v=v*(.62+.38*np.clip(ed/9,0,1))                                 # the paint darkens next to the ink
    c=np.stack([np.interp(v,[0,.25,.55,1],[4,11,24,44][i:i+1]*0 or q) for i,q in enumerate(([4,10,20,40],[13,31,57,92],[24,52,88,130]))],2)
    c+=(stipple(seed+5,.035)*np.clip(v*1.5,0,1)*34)[...,None]*np.array([.5,.9,1.1]); return c
def carry(c,f=46.,soft=1.2,edge=None):
    """meets the artwork's own colours at the cut"""
    edge=globals()['edge'] if edge is None else edge; k=np.exp(-(D/f)**1.5)[...,None]; return c*(1-k)+gf1(edge,soft,axis=0)[:,None]*k
# ---- wall
wp=[0,60,100,248,270]; wcol=np.stack([np.interp(ys,wp,[edge[max(0,p-3):p+4,c].mean() for p in wp]) for c in range(3)],1)
far=np.stack([np.interp(ys,[0,420,800,1177],v) for v in ([233,231,225,214],[233,230,224,214],[231,228,221,210])],1)
k=np.exp(-(D/150.)**1.2)[...,None]; WALL=far[:,None]*(1-k)+wcol[:,None]*k
WALL+=(noise(160,3)-.5)[...,None]*5+np.random.default_rng(2).normal(0,.7,(H,W,1))
def grooves(img,L):
    g=np.clip(ink(L,1.6),0,1); img=img-g[...,None]*20; img[1:]+=g[:-1,:,None]*9; return img
G=[[(-760,700),(-300,640),(-60,610)],[(-330,-10),(-352,200),(-330,330),(-362,648)],[(-352,200),(-200,235),(-60,220)],[(-520,668),(-560,1190)]]
def shadow(img,m,dx,dy,b,o):
    s=np.roll(np.roll(m,dy,0),dx,1); s[:dy]=0; s[:,dx:]=0; s=gf(s,b)*o; return over(img,(92,104,104),np.clip(s,0,1))
# ---- her own last pixels: the painting is a little wider than the video. What is painted on starts at XE and takes over her colours there
def own():
    h=np.load('her.npy',mmap_mode='r')[:,:400].astype(np.float32); f=h.shape[0]/round(2358*VW/3555*ZOOM); n=round(2358/f); h=np.stack([np.asarray(Image.fromarray(h[...,c]).resize((200,n),Image.LANCZOS,box=(0,0,200*f,2358))) for c in range(4)],-1)
    M,o=matrix(REF); return np.clip(np.stack([affine_transform(h[...,k],M,o+M@np.array([0,XL]),(H,W),order=3,mode='nearest',output=np.float32) for k in range(4)],-1),0,1)*255
XE=-15; OWN=own(); edge=OWN[:,XE-XL-1:XE-XL+2,:3].mean(1); D=np.clip(XE-XX,0,None).astype(np.float32)
COATE=edge.copy(); COATE[940:986]=edge[930:940].mean(0)*(1-np.linspace(0,1,46)[:,None])+edge[986:996].mean(0)*np.linspace(0,1,46)[:,None]      # the coat without the cable
# ---- shapes
hemO=[(8,298),(-10,306),(-22,313.5),(-38,325),(-68,355),(-99,404),(-115,462),(-112,524),(-90,578),(-52,622),(-18,652)]
hemI=[(8,325),(-8,335),(-18,341.5),(-34,353),(-58,378),(-81,418),(-94,464),(-91,518),(-70,562),(-36,604),(-8,632)]
arm=[(6,559),(-14,576),(-29,592),(-35,629),(-40,632),(-42,685),(-37,690),(-39,738),(-32,792),(-11,843)]      # the sleeve: straight edges and corners, as in the line art; its plates end at the two steps
bandT=[(6,650),(-14,641.5),(-44,627)]; bandB=[(6,694),(-15,697.5),(-46,683)]                                 # the band between the upper and the lower plate: a V, its corner under the light
def lining(img):
    m=mask(np.vstack([cr(hemO),[[6,652]]])); img=shadow(img,m,-7,9,13,.55)
    c=cloth(m,-.12,11); c=carry(c,20); 
    t=mask(np.vstack([cr(hemI),[[6,632]]]))
    # quilted lining: ribs run the way they do in the artwork, following the collar
    b=edt(t>.5); u=(XX+.0009*(YY-420)**2*1.0+ (YY-420)*-.10); rib=(np.cos((u+6)/33*2*np.pi)+1)/2
    v=.25+.75*rib**.7; v*=np.clip(1.12-(YY-330)/300,.35,1.05)*np.clip(.35+b/26,0,1)*(.86+.28*noise(22,31))
    q=np.stack([v*112,v*52,v*17],2); ee=edge.copy(); ee[509:]=edge[500:508].mean(0); kk=np.exp(-(D/26)**1.5)[...,None]; q=q*(1-kk)+gf1(ee,2,axis=0)[:,None]*kk
    c=c*(1-t[...,None])+q*t[...,None]; img=over(img,0,m)+c*m[...,None]
    img=over(img,INK,ink([hemO],5.5)); img=over(img,INK,ink([hemI],3.6)*.95)
    tk=[(-6,515),(-20,517),(-38,525),(-50,543),(-58,574)]; w=mask(np.vstack([cr(tk),[[-6,640]]])); cc=np.ones((H,W,3))*np.array([17,42,64])*(1.15-.5*np.clip((YY-520)/60,0,1))[...,None]; kk=np.exp(-(D/16)**1.5)[...,None]; ec=edge.copy(); ec[526:548]=ec[522:526].mean(0)*(1-np.linspace(0,1,22)[:,None])+ec[549:552].mean(0)*np.linspace(0,1,22)[:,None]; cc=cc*(1-kk)+gf1(ec,3,axis=0)[:,None]*kk
    img=over(img,0,w)+cc*w[...,None]; img=over(img,INK,ink([tk],3.6,(0,14))); img=over(img,INK,ink([[(-8,531),(-20,531),(-34,536)],[(-8,541),(-19,547),(-30,549)]],4.2,(0,22))*.9)
    img=over(img,(70,130,170),hatch([hemO[:6]],58,9,5,8)*.38*m*(1-t))
    return img,m
def ruled(lines,width): return np.clip(sum(ink([[p,q]],width) for L in lines for p,q in zip(L,L[1:])),0,1)      # straight lines with sharp corners
def armour(img):
    m=mask(arm+[(8,843),(8,559)]); y=lambda L:np.interp(X,*np.array(sorted(L)).T); up,lo=(np.clip(k*(YY-y(L))+.5,0,1) for k,L in((-1,bandT),(1,bandB)))
    e=edge.copy(); e[650:686]=np.median(e[684:690],0); tone=lambda a,b:np.median(e[a:b],0); lx=np.interp(ys,*np.array([(q,p) for p,q in arm]).T)[:,None]; f=np.clip((XX-lx)/(-4-lx),0,1); f=f*f*(3-2*f)      # f: 0 at the outline, 1 where the picture begins
    v=np.clip((YY-694)/140,0,1)[...,None]; U,N,L=tone(585,625),tone(680,690),tone(700,714)*(1-v)+tone(790,815)*v
    c=U*(up*(.62+.38*f))[...,None]+L*(lo*(.60+.40*f))[...,None]+N*((1-up-lo).clip(0,1)*(.68+.32*f))[...,None]; c=c*(.95+.10*noise(26,41))[...,None]
    bv=mask([(-14,576),(-29,592),(-35,628),(-29,627),(-23.5,594),(-10,580)])+mask([(-42,683),(-37,688),(-39,738),(-32,792),(-11,843),(-13,832),(-27,790),(-33,738),(-31,691)])*lo; c=c*(1-.30*np.clip(bv,0,1))[...,None]      # the side that turns away
    e[762:792]=e[759]*(1-np.linspace(0,1,30)[:,None])+e[794]*np.linspace(0,1,30)[:,None]; e[706:750]=e[704]*(1-np.linspace(0,1,44)[:,None])+e[750]*np.linspace(0,1,44)[:,None]; k=np.exp(-(np.clip(XE-XX,0,None)/13.)**2)[...,None]; c=c*(1-k)+gf1(e,3,axis=0)[:,None]*k                      # the picture's own colours, only where it begins
    lt=ruled([[(-10,580),(-23.5,594),(-29,626)]],1.5)*.35+ruled([[(-31,692),(-33,738),(-27,790),(-13,830)]],1.5)*.45; c=c+(lt*np.clip((XE+3-XX)/5,0,1))[...,None]*np.array([70,92,92])
    sh=lambda P,d:[(x,q+d) for x,q in P]; n=np.clip((XE+3-XX)/4,0,1)
    c=over(c,(178,202,200),ruled([sh(bandT,3.2)],1.8)*.8*n); c=over(c,(150,176,174),ruled([sh(bandB,3.4)],1.5)*.7*n)
    img=over(img,0,m)+c*m[...,None]; img=over(img,INK,ruled([bandT,bandB],3.2)*m*n); return over(img,INK,ruled([arm],5)),m
def cable(img,P,r=8.2):
    L=ink([P],2*r+5); img=over(img,INK,np.clip(L,0,1)); m=ink([P],2*r-2); ed=edt(m>.5)
    up=np.roll(m,4,0)*0+np.clip((gf(m,2.5)-np.roll(gf(m,2.5),7,0)),0,1)
    c=np.array([31,44,53])+up[...,None]*np.array([44,52,56]); return over(img,0,m)+c*m[...,None]
def drape(img,O,folds,seed=5,dark=0,hat=None):
    P=cr(O); m=mask(np.vstack([[[8,820]],P,[[8,1200]]])); img=shadow(img,m,-9,8,16,.6); c=cloth(m,dark,seed)
    f=ink(folds,4,(18,70)); sh=gf(ink(folds,24,(30,90)),9); lt=np.roll(sh,(-13,-9),(0,1))
    c=c*(1-.62*np.clip(sh*1.3,0,1))[...,None]+(np.clip(lt-sh,0,1)*36)[...,None]*np.array([.45,.85,1.1])
    c=carry(c,105,5,COATE); img=over(img,0,m)+c*m[...,None]
    img=over(img,(66,122,164),hatch([O]+(hat or []),24,17,6,seed)*.42*m*np.clip(D/30,0,1))
    j=hatch([[(-26,866),(-52,860)],[(-26,911),(-70,918)],[(-26,1001),(-78,1010)],[(-24,1122),(-90,1118)]],97,24,5,seed+3); img=over(img,(24,58,86),j*.5*m)
    img=over(img,INK,f*m); return over(img,INK,ink([O],5.8)),m
def holo(i):                                             # the ends of the screens behind her: the painting goes on for a few pixels past the edge
    return np.pad(HO.screens_at(i),((0,H-HO.BH),(0,0),(0,0)))[:,:MORE+3]
MORE=HO.ox; HO.xx=HO.xx-MORE; HO.ox=0
def rim():                                               # the mirror of the right one -> what it lets through, what it adds, how much is inside it
    r=np.asarray(Image.open(ART/'rim_right.webp').convert('RGBA')).astype(np.float32)[1100]; r=r[:np.where(r[:,3]>250)[0][-1]+1,:3][::-1]
    P=cr(RIM); m=mask(np.vstack([[[P[0,0],-30]],P,[[P[-1,0],1250],[40,1250],[40,-30]]])); d=gf(edt(m>.5),.7); n=75
    i=np.clip(d,0,n-1.01); a=np.floor(i).astype(int); f=(i-a)[...,None]; c=r[a]*(1-f)+r[a+1]*f; k=np.clip((44-d)/6,0,1)[...,None]
    return (1-k)*np.where(d[...,None]<n,np.clip(c/r[n-14:n].mean(0),0,1),1),c*k,m[...,None]
def sky():                                               # the stars tile, placed as on the page: its middle is at x 2388, it repeats sideways
    t=np.asarray(Image.open(ART/'sky.webp').convert('RGB')).astype(np.float32); return np.pad(t[:,(X-(2388-t.shape[1]//2))%t.shape[1]],((0,EXTRA),(0,0),(0,0)),mode='edge')
RIM=[(-150,-12),(-262,170),(-352,420),(-392,700),(-396,960),(-384,1192),(-380,1240)]
COAT=[(-24,806),(-48,818),(-76,842),(-106,872),(-122,914),(-118,946),(-146,984),(-176,1034),(-182,1086),(-206,1132),(-214,1192),(-218,1230)]
FOLDS=[[(-26,892),(-46,886),(-74,892),(-100,908)],[(-14,1073),(-44,1078),(-92,1066),(-138,1040)],[(-14,1105),(-32,1098),(-56,1100),(-82,1112)],[(-24,1186),(-60,1150),(-116,1130),(-168,1122)],[(-64,850),(-56,872),(-36,884)],[(-112,952),(-84,980),(-48,996)]]
CABLE=[(0,957),(-18,963),(-52,975),(-97,1001),(-128,1056),(-138,1120),(-132,1192),(-128,1230)]
def her(img): img,_=lining(img); img,_=drape(img,COAT,FOLDS); img=cable(img,CABLE); return armour(img)[0]
B,W_=her(np.zeros((H,W,3),np.float32)),her(np.full((H,W,3),255.,np.float32)); PIC=np.dstack([B,255-(W_-B).mean(2)]).astype(np.float32)      # on black and on white: her colours and how much she covers, shadow included
k=np.clip((XX-XE+3)/5.,0,1)[...,None]; PIC=PIC*(1-k)+OWN*k
def finish(p):                                           # the last pixels of the picture on the sleeve (x < 0): its outline, the light, and tone without the bands the cut left
    q=p[...,:3].copy(); g=np.clip((XX-XE+6)/5.,0,1)*np.clip((1-XX)/3.,0,1)
    t=np.clip((YY-704)/44,0,1)[...,None]; b=gf(q,(0,1,0)); w=b[702:706].mean(0)[None]*(1-t)+b[748:752].mean(0)[None]*t; z=g*np.clip((YY-702)/3,0,1)*np.clip((751-YY)/3,0,1)*(XX<2); q=q*(1-z[...,None])+w*z[...,None]
    cy=np.clip((q[...,1]-q[...,0]-34)/16,0,1)*(YY>644)*(YY<688)*(XX<1); cy=np.clip(gf((cy>.3).astype(np.float32),1.4)*2.4,0,1)*(XX<1); q=over(q,np.median(q[684:689,-XL-14:-XL],axis=(0,1)),cy)
    L=mask([(-20,653.5),(.5,662.5),(-6.5,682),(-25,674)]); q=over(q,(24,50,62),np.clip(gf(L,1.2)*1.7,0,1)*.85); q=over(q,(92,226,224),L)
    q=over(q,(168,246,240),gf(mask([(-17,658),(-9,661.5),(-14,674),(-20,671)]),2.2)*.55)
    o=ruled([[(4,559),(-14,576),(-18,580)]],5)*np.clip((3-XX)/3,0,1); q=over(q,INK,o); a=np.maximum(p[...,3],255*o); return np.dstack([q,a])
PIC=finish(PIC).astype(np.float32)
WALL=grooves(WALL,G); THROUGH,ADD,IN=rim(); SKY=sky(); M0,O0=matrix(REF)
V=np.s_[:VH,-XL-WIDE:-XL]; J=np.s_[:VH,-XL:-XL+3]; FALL,NEAR=(np.exp(-(np.clip(-XX[V],0,None)/f)**1.5)[...,None] for f in(60.,1.2))
HERS=np.clip((ys[:VH,None]-268)/24,0,1)                   # only where she is: above her is just the wall and the screens, and those match as they are
def strip(i,e,parts=False):                                          # e: the left edge of frame i
    M,o=matrix(i); A=np.linalg.inv(M0); L=A@M; f=A@(o-O0)+L@np.array([0,XL])-np.array([0,XL])
    h=PIC if i==REF else np.stack([affine_transform(PIC[...,k],L,f,order=3,mode='nearest',output=np.float32) for k in range(4)],-1)
    img=WALL.copy(); img[:,-XL-MORE:-XL+3]+=holo(i)*255; img=img*(1-np.clip(h[...,3:]/255,0,1))+h[...,:3]
    r=e[:,0]-(1.5*img[J][:,0]-.5*img[J][:,1]); r=r*HERS; q=gf1(r,14,axis=0)*HERS; v=img[V]+q[:,None]*FALL+(r-q)[:,None]*NEAR      # what still differs at the edge (light on her) fades out to the left, fine detail (grain) at once
    if parts:                                            # for see_through.py: without the sky, and how much of the wall can be seen
        lit=np.pad(np.abs(holo(i)).max(2)[:VH,:MORE]*255,((0,0),(WIDE-MORE,0))); t=(1-np.clip(h[V][...,3:]/255,0,1))*(1-np.clip(lit/90,0,1))[...,None]; return v*THROUGH[V]+ADD[V],t,THROUGH[V],ADD[V],IN[V]
    v=v*THROUGH[V]+ADD[V]; v=v*IN[V]+SKY[V]*(1-IN[V]); return (np.clip(v,0,255)+.5).astype(np.uint8)
if __name__=='__main__':
    if sys.argv[1]=='f':
        for i in map(int,sys.argv[2].split(',')): Image.fromarray(np.hstack([strip(i,edges(i,1)[0]),edges(i,1,VW)[0].astype(np.uint8)])).save(f'side_{i}.png')
    else:
        a,n=map(int,sys.argv[2:]); E=edges(a,n); assert len(E)==n,len(E)
        p=subprocess.Popen(f'ffmpeg -y -v error -f rawvideo -pix_fmt rgb24 -s {WIDE}x{VH} -r {FPS} -i - -c:v libx264 -qp 0 -preset ultrafast -threads 2 -pix_fmt yuv420p side_{a}.mkv'.split(),stdin=subprocess.PIPE)
        for j in range(n): p.stdin.write(strip(a+j,E[j]).tobytes())
        p.stdin.close(); sys.exit(p.wait())
