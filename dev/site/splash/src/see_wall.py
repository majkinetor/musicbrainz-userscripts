# the last stage: the wall lets the stars behind it through and they twinkle. How much wall can be seen at every place is exact: the difference between the picture and the same picture with the wall at half its brightness (half_wall.py).
# see_wall.py seg <first frame> <frames> -> see_<first>.mkv | f 0,150 -> see_<frame>.png | b 0,150: the same from preb/, before the last stages
import sys,os,subprocess,numpy as np
AR=sys.argv[1:]; sys.argv=['x']
from pathlib import Path
from PIL import Image
from scipy import ndimage as ndi
import canvas as K
ART=Path(__file__).resolve().parent.parent/'art'; HALF=os.environ.get('HALF','../half64'); FPS=30; VW,VH=K.OW,K.OH; f32=np.float32
CLEAR=float(os.environ.get('CLEAR','.20'))      # how much of the space behind shows through the wall (0 none, 1 no wall)
STAR=float(os.environ.get('STAR','1.8'))        # how bright the stars are behind the wall: 1 as outside, more makes the faint ones white too
TWINKLE=.55                                     # how far a star dims at most
SKYX=int(os.environ.get('SKYX','2588'))         # where the middle of the sky's tile lies in the picture
LOOP=float(os.environ.get('LOOP','64')); ss=lambda x,a,b:(lambda u:u*u*(3-2*u))(np.clip((x-a)/(b-a),0,1))
view=lambda a:np.clip(K.scaled(a),0,1)[K.oy:K.oy+VH,K.LX+K.ox:K.LX+K.ox+VW]
def layer(name): p=next(f for f in (ART/'layers').iterdir() if name in f.name); return view(np.asarray(Image.open(p).convert('RGBA').getchannel('A')).astype(f32)[...,None]/255)[...,0]
def split(a):                                   # stars and what is behind them; every star gets a number
    l=a.max(2); g=ndi.gaussian_filter(ndi.median_filter(l,13),2); r=np.clip(l-g-5,0,None); lb,n=ndi.label(ndi.binary_dilation(r>14)); d,ix=ndi.distance_transform_edt(lb==0,return_indices=True); lb=lb[tuple(ix)]*(d<7)
    st=a*(r/np.maximum(l,1))[...,None]*(lb>0)[...,None]; return a-st,st,lb,n
def phases(n,seed):                             # every star has its own slow rhythm, some also a quick flicker; all of them fit into the loop
    q=np.random.RandomState(seed); return q.randint(4,15,n+1),q.rand(n+1),q.randint(17,41,n+1),q.rand(n+1),q.rand(n+1)**1.6,(q.rand(n+1)<.35)
def bright(P,t):
    a,p,b,o,amp,quick=P; w=2*np.pi*t/LOOP; v=.5+.5*np.sin(w*a+2*np.pi*p); f=(.5+.5*np.sin(w*b+2*np.pi*o))**3*quick
    return 1.12-TWINKLE*(.35+.65*amp)*(.75*v*v+.6*f)
def still():                                    # what never changes: the clean wall, and where the wall may be seen through (not the hull, not the small holograms)
    W=view(np.load('bgn.npy').astype(f32)); A=np.zeros((K.CH,K.CW,1),f32); a=np.pad(np.load('scrA.npy'),40); a=ndi.binary_closing(a,iterations=14)[40:-40,40:-40]; A[:a.shape[0],:a.shape[1],0]=a; S=view(A)[...,0]; S=np.clip(ndi.gaussian_filter(ndi.maximum_filter(S,5),.5),0,1)
    hull=np.maximum(layer('Peeled_wall'),layer('26_Space'))
    g=lambda c:ndi.gaussian_filter(c,25); w=(hull<.02).astype(f32); m=np.maximum(g(w),1e-4); return np.stack([g(W[...,c]*w)/m for c in range(3)],-1)*255,(1-S)*(1-ss(hull,.02,.5)),S
_t=np.asarray(Image.open(ART/'sky.webp').convert('RGB')).astype(f32); _tx=(np.arange(VW)-(SKYX-_t.shape[1]//2))%_t.shape[1]; _b,_s,_l,_n=split(_t); BACK,STARS,LAB=_b[:VH,_tx],_s[:VH,_tx],_l[:VH,_tx]; TP=phases(_n,7)
WALL,FREE,SCR=still()
def seen(F,H): D=np.clip((F-H)*2,0,255); T=np.clip((D/np.maximum(WALL,60)).mean(2)*1.02-.02,0,1); return D,T
def picture(i,F,H):
    D,T=seen(F,H); m=bright(TP,i/FPS)[LAB]*(LAB>0); out=F+FREE[...,None]*(-CLEAR*D+T[...,None]*(CLEAR*BACK+STAR*STARS*(m*ndi.grey_opening(T,3)/np.maximum(T,1e-3))[...,None])); return (np.clip(out,0,255)+.5).astype(np.uint8)
def video(name,a,n):
    p=subprocess.Popen(['ffmpeg','-v','error','-ss',str(max(0,a/FPS-.012)),'-i',name,'-frames:v',str(n),'-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
    for _ in range(n): yield np.frombuffer(p.stdout.read(VW*VH*3),np.uint8).reshape(VH,VW,3).astype(f32)
frames=lambda a,n:zip(range(a,a+n),video('splash.mp4',a,n),video(HALF+'/splash.mp4',a,n))
if __name__=='__main__':
    if AR[0] in 'fb':
        for i in map(int,AR[1].split(',')):
            j,F,H=next(frames(i,1)) if AR[0]=='f' else (i,*[np.load(f'{d}/preb/{i%480:03d}_{i//480}.npy').astype(f32) for d in('.',HALF)])
            Image.fromarray(picture(j,F,H)).save(f'see_{i}.png'); AR[-1]=='t' and Image.fromarray((seen(F,H)[1]*FREE*255).astype(np.uint8)).save(f'seen_{i}.png')
    else:
        a,n=int(AR[1]),int(AR[2]); p=subprocess.Popen(f'ffmpeg -y -v error -f rawvideo -pix_fmt rgb24 -s {VW}x{VH} -r {FPS} -i - -c:v libx264 -crf 12 -preset fast -threads 2 -pix_fmt yuv420p see_{a}.mkv'.split(),stdin=subprocess.PIPE)
        for j,F,H in frames(a,n): p.stdin.write(picture(j,F,H).tobytes())
        p.stdin.close(); sys.exit(p.wait())
