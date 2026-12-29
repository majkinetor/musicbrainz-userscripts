# the last stage: the wall lets the stars behind it through, the stars twinkle, and the right side gets its rim. Uses side.py for the left side.
# see_through.py seg <first frame> <frames> -> wide_<first>.mkv | f 0,150 -> wide_<frame>.png | tiles -> stars_*.webp, the stars for the page round the video
import sys,os,subprocess,numpy as np
AR=sys.argv[1:]; sys.argv=['x']
import side as S
from PIL import Image
from scipy import ndimage as ndi
CLEAR=float(os.environ.get('CLEAR','.20'))      # how much of the space behind shows through the wall (0 none, 1 no wall)
STAR=float(os.environ.get('STAR','1.8'))        # how bright the stars are behind the wall: 1 as outside, more makes the faint ones white too
TWINKLE=.55                                     # how far a star dims at most
LEFT,RIGHT=S.WIDE,368; VW,VH=S.VW,S.VH; FW=LEFT+VW+RIGHT; LOOP=float(os.environ.get('LOOP','48')); ss=lambda x,a,b:(lambda u:u*u*(3-2*u))(np.clip((x-a)/(b-a),0,1))
rgb=lambda f:np.asarray(Image.open(S.ART/f).convert('RGBA')).astype(np.float32)
def full(name,k=3):                             # a layer of the painting, cut and scaled like the video
    p=next(f for f in os.listdir('lay') if name in f); H0,W0=2358,3555; s=VW/W0*S.ZOOM; nw,nh=round(W0*s),round(H0*s); a=Image.open('lay/'+p).convert('RGBA').getchannel('A').resize((nw,nh),Image.LANCZOS); x,y=(nw-VW)//2,(nh-VH)//2
    return np.asarray(a.crop((x,y,x+VW,y+VH))).astype(np.float32)/255
# ---- the sky: the tile of the page; the painted space at the top right stays as painted
def grab(i): return S.edges(i,1,VW)[0]
def once(name,f):                               # the parts of the video that never change are worked out once
    if not os.path.exists(name): z=f(); np.save(f'{os.getpid()}{name}',z); os.replace(f'{os.getpid()}{name}',name)
    return np.load(name)
_tile=rgb('sky.webp')[...,:3]; TX=(np.arange(-LEFT,VW+RIGHT)-(2388-_tile.shape[1]//2))%_tile.shape[1]
def split(a):                                   # stars and what is behind them; every star gets a number
    l=a.max(2); g=ndi.gaussian_filter(ndi.median_filter(l,13),2); r=np.clip(l-g-5,0,None); lb,n=ndi.label(ndi.binary_dilation(r>14)); d,ix=ndi.distance_transform_edt(lb==0,return_indices=True); lb=lb[tuple(ix)]*(d<7)
    st=a*(r/np.maximum(l,1))[...,None]*(lb>0)[...,None]; return a-st,st,lb,n
def phases(n,seed):                             # every star has its own slow rhythm, some also a quick flicker; all of them fit into the loop
    q=np.random.RandomState(seed); return q.randint(4,15,n+1),q.rand(n+1),q.randint(17,41,n+1),q.rand(n+1),q.rand(n+1)**1.6,(q.rand(n+1)<.35)
def bright(P,t):
    a,p,b,o,amp,quick=P; w=2*np.pi*t/LOOP; v=.5+.5*np.sin(w*a+2*np.pi*p); f=(.5+.5*np.sin(w*b+2*np.pi*o))**3*quick
    return 1.12-TWINKLE*(.35+.65*amp)*(.75*v*v+.6*f)
_b,_s,TL,TN=split(_tile); TP=phases(TN,7); BACK,STARS,LAB=_b[:,TX],_s[:,TX],TL[:,TX]
# ---- the wall without anything in front of it, and where it can be seen at all
hull=lambda:np.maximum(full('Peeled_wall'),full('26_Space'))
def wall():
    with __import__('concurrent.futures').futures.ThreadPoolExecutor(6) as ex: f=np.stack(list(ex.map(grab,range(0,480,20))))
    hi=np.percentile(f,85,axis=0).astype(np.float32); mv=(hi-np.percentile(f,25,axis=0)).max(2); H=np.load('look_her.npy') if 0 else HERS_
    sat=hi.max(2)-hi.min(2); ok=(mv<5)&(sat<26)&(hi.min(2)>185)&(H<.02)&(hull()<.02); ok&=~BOX; ok=ndi.binary_erosion(ok,iterations=3); w=ok.astype(np.float32); g=lambda a,s:ndi.gaussian_filter(a,s)
    out=np.zeros_like(hi)
    for c in range(3):
        z=0.; m=0.
        for s_ in(6,25,90,300): k=1e-3**([6,25,90,300].index(s_)); z=z+k*g(hi[...,c]*w,s_); m=m+k*g(w,s_)
        out[...,c]=z/np.maximum(m,1e-9)
    return out
def her_():
    h=np.load('her.npy',mmap_mode='r')[...,3].astype(np.float32); s=VW/3555*S.ZOOM; nw,nh=round(3555*s),round(2358*s); return np.asarray(Image.fromarray(h).resize((nw,nh),Image.LANCZOS)).clip(0,1)
HER=once('st_her.npy',her_); _a=ndi.maximum_filter(HER,29); HERS_=_a[12:12+VH,18:18+VW]
BOX=np.zeros((VH,VW),bool)
for x0,y0,x1,y1 in((525,70,650,215),(570,0,850,170),(860,440,1110,790)): BOX[y0:y1,x0:x1]=True      # the robots: no wall is sure there
CW=once('st_wall.npy',wall); HULL=once('st_hull.npy',hull); SEED=(HERS_<.02)&~BOX&(HULL<.02); FREE=1-ss(HULL,.02,.5); NEAR=1-ss(ndi.distance_transform_edt(HULL<.3),44,70).astype(np.float32)      # near the hull its shadow lies on the wall
def seen(F):                                    # how much of the wall can be seen at every place of the picture
    q=F/CW; t=np.clip(q.min(2)*1.03,0,1)*(1-ss((F-CW).max(2),9,26)); lb,n=ndi.label(ndi.uniform_filter(t,3)>.80); good=np.zeros(n+1,bool); good[np.unique(lb[SEED&(lb>0)])]=True; good[0]=False
    m=good[lb]; e=ndi.binary_dilation(m,iterations=3); t=ss(t,.12,1.)*np.where(m,1,e); near=1-ndi.gaussian_filter(ndi.maximum_filter(ss(F.max(2)-F.min(2),45,90),5),1.2); return (t*(1-NEAR)+near*NEAR)*FREE
# ---- the right side: rim, wall and the end of the painted space, all still
R=rgb('rim_right.webp'); RX=1660; RI=np.zeros((VH,VW+RIGHT,4),np.float32); _w=min(R.shape[1],VW+RIGHT-RX); RI[:,RX:RX+_w]=R[:,:_w]; RA=RI[...,3:]/255
_solid=(RI[...,3]>250)&(np.arange(VW+RIGHT)[None]>1700); _solid[:224]&=RI[:224,:,:3].min(2)>120; _pad=np.pad(_solid,((0,60),(0,0)),mode='edge'); _pad[:,:1780]|=(np.arange(VH+60)>232)[:,None]; _d=ndi.distance_transform_edt(np.pad(_pad,((0,0),(60,0)),mode='edge'))[:VH,60:]
_e=np.interp(np.arange(VH),[225,330,500],[26,36,44])[:,None]; RT=ss(_d-_e,0,5)      # the rim gets wider on its way down
def picture(i,e,F,raw=False):                             # e: left edge of frame i, F: frame i
    t=i/S.FPS; out=np.zeros((VH,FW,3),np.float32); T=np.zeros((VH,FW),np.float32); m=bright(TP,t)[LAB][...,None]*(LAB>0)[...,None]; st=STARS*m; sky=BACK+st
    v,tl,TH,AD,IN=S.strip(i,e,True); T[:,:LEFT]=tl[...,0]*TH.min(2)*IN[...,0]
    out[:,LEFT:LEFT+VW]=F; T[:,LEFT:LEFT+VW]=seen(F)
    out[:,LEFT+VW:]=sky[:,LEFT+VW:]; a=RA; r=out[:,LEFT:]; r[:]=r*(1-a)+RI[...,:3]*a; T[:,LEFT:]=T[:,LEFT:]*(1-a[...,0])+RT*a[...,0]
    if raw: return out
    if JOIN is not None: out[:,LEFT+VW-2:LEFT+VW-2+JN]+=JOIN
    w=np.concatenate([np.minimum(S.WALL[:VH,-S.XL-LEFT:-S.XL],255),CW,np.broadcast_to(CW[:,-1:],(VH,RIGHT,3))],1)
    out[:,:LEFT]=v; sp=SPACE; out[:,LEFT:LEFT+VW]+=(SPS*(bright(SPP,t)[SPL]-1)[...,None])*sp
    out=out+T[...,None]*(CLEAR*(BACK-np.minimum(w,out))+STAR*st)
    out[:,:LEFT]=out[:,:LEFT]*IN+sky[:,:LEFT]*(1-IN); return (np.clip(out,0,255)+.5).astype(np.uint8)
_sp=once('st_space.npy',lambda:full('26_Space')); SPACE=(ndi.minimum_filter(_sp*(full('Peeled_wall')<.05),7)>.5).astype(np.float32); SPACE=ndi.gaussian_filter(SPACE,1.5)[...,None]*(1-RA[:,:VW])
SPB,SPS,SPL,SPN=split(grab(150)*(SPACE>0)); SPP=phases(SPN,11)
JN,JOIN=40,None
def join():                                     # the hull and its shadow run on from the video's last column into the rim, along the rim's slope
    F=grab(150); L=np.median([grab(i)[:,-4] for i in range(0,480,40)],0).astype(np.float32); o=picture(150,F[:,:16],F,raw=True); L=ndi.shift(L,(1.7,0),order=1,mode='nearest'); d=L-o[:,LEFT+VW-2]; y=np.arange(VH); d*=(ss(y,205,216)*(1-ss(y,262,325)))[:,None]
    x=np.arange(JN); Y=y[:,None]-1.*x[None]; return np.stack([np.interp(Y,y,d[:,c]) for c in range(3)],2).astype(np.float32)*(1-ss(x,0,JN))[None,:,None]
def frames(a,n):
    p=subprocess.Popen(['ffmpeg','-v','error','-ss',str(max(0,a/S.FPS-.012)),'-i','splash.mp4','-frames:v',str(n),'-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
    for j in range(a,a+n): yield j,np.frombuffer(p.stdout.read(VW*VH*3),np.uint8).reshape(VH,VW,3).astype(np.float32)
if __name__=='__main__':
    JOIN=once('st_join.npy',join)
    if AR[0]=='f':
        for i in map(int,AR[1].split(',')):
            for j,F in frames(i,1): Image.fromarray(picture(i,F[:,:16],F)).save(f'wide_{i}.png')
            if AR[-1]=='t': Image.fromarray((seen(F)*255).astype(np.uint8)).save(f't_{i}.png')
    elif AR[0]=='tiles':                        # the sky without stars, and the stars in three groups the page fades in and out by themselves
        z=lambda a:Image.fromarray((np.clip(a,0,255)+.5).astype(np.uint8)); z(_b).save('sky_base.webp',quality=82,method=6)
        for g in range(3):
            m=_s*((TL>0)&(TL%3==g))[...,None]; l=m.max(2,keepdims=True); z(np.concatenate([m/np.maximum(l,1)*255,l],2)).save(f'sky_stars{g}.webp',quality=80,method=6)
    elif AR[0]=='seg':
        a,n=int(AR[1]),int(AR[2]); p=subprocess.Popen(f'ffmpeg -y -v error -f rawvideo -pix_fmt rgb24 -s {FW}x{VH} -r {S.FPS} -i - -c:v libx264 -crf 12 -preset fast -threads 2 -pix_fmt yuv420p wide_{a}.mkv'.split(),stdin=subprocess.PIPE)
        for j,F in frames(a,n): p.stdin.write(picture(j,F[:,:16],F).tobytes())
        p.stdin.close(); sys.exit(p.wait())
