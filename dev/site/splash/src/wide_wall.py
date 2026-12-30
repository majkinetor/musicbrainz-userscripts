# the wide picture for big screens: see_wall.py's picture, and to its right the rest of the wall, the ship's rim and the stars outside it, all still; over both the fourth string (long_string.py), which the painting cuts off: the frames are made with OFF=s4.
# wide_wall.py seg <first frame> <frames> -> wide_<first>.mkv | f 0,150 -> wide_<frame>.png   (HALF: the folder with the half-wall video)
import sys,subprocess
AR=sys.argv[1:]; import see_wall as S
import long_string as LS
np,ndi,ss,f32,VW,VH=S.np,S.ndi,S.ss,S.f32,S.VW,S.VH
RIGHT=368; FW=VW+RIGHT; RX,RY=1733,1                     # how much is added; where rim_right.webp lies in the picture
_x=(np.arange(FW)-(S.SKYX-S._t.shape[1]//2))%S._t.shape[1]; BACK,STARS,LAB=S._b[:VH,_x],S._s[:VH,_x],S._l[:VH,_x]
R=np.asarray(S.Image.open(S.ART/'rim_right.webp').convert('RGBA')).astype(f32); R=np.roll(R,RY,0); R[:221+RY]=0
RI=np.zeros((VH,FW,4),f32); _w=min(R.shape[1],FW-RX); RI[:,RX:RX+_w]=R[:,:_w]; RI[:,:VW]=0; A=RI[...,3:]/255
_solid=(RI[...,3]>250)&(np.arange(FW)[None]>=VW); _pad=np.pad(_solid,((0,60),(0,0)),mode='edge'); _pad[:,:VW+4]|=(np.arange(VH+60)>232+RY)[:,None]; _d=ndi.distance_transform_edt(np.pad(_pad,((0,0),(60,0)),mode='edge'))[:VH,60:]
_e=np.interp(np.arange(VH),[225,330,500],[26,36,44])[:,None]; RT=ss(_d-_e,0,5)               # the wall inside the rim lets the stars through; the rim gets wider on its way down
def join(F):                                              # what the painting's last columns differ from the added part: the shadow under the hull runs on along the rim's slope, the painted space dissolves into the page's
    y=np.arange(VH); L=np.median(F[:,-6:],1); g=lambda a,s:ndi.gaussian_filter1d(a,s,axis=0,mode='nearest'); x=np.arange(RIGHT)[None]
    a=slice(277,VH); d=np.zeros((VH,3),f32); d[a]=g(L[a]-RI[a,VW+2,:3],2); d[:277]=d[277]; f=ss(y,340,420)[:,None]; d=d*(1-f)+g(ndi.median_filter(d,(61,1)),25)*f; d*=ss(y,264,268)[:,None]; Y=y[:,None]-1.05*x*(1-ss(y,300,600))[:,None]
    wall=np.stack([np.interp(Y,y,d[:,c]) for c in range(3)],2)*(1-ss(x,0,70))[...,None]
    e=np.zeros((VH,3),f32); e[:214]=g(ndi.median_filter(L[:214],(25,1))-BACK[:214,VW],5); e[214:]=e[213]*np.exp(-(y[214:]-213)/60.)[:,None]; sky=np.zeros((VH,RIGHT,3),f32)
    n=e*ss(y,120,190)[:,None]; e=e-n; n[214:]=n[213]                # the dark next to the hull follows the hull
    for k in range(200): sky[:,k]=(g(e,1+k*.25)+np.stack([np.interp(y-.85*k,y,n[:,c]) for c in range(3)],-1))*(1-ss(k,0,200))
    return wall.astype(f32),sky
JOIN=None
def picture(i,F,H):
    global JOIN
    if JOIN is None: JOIN=join(F)
    P=S.picture(i,F,H).astype(f32); m=(S.bright(S.TP,i/S.FPS)[LAB]*(LAB>0))[...,None]; st=STARS*m
    r=RI[...,:3].copy(); r[:,VW:]+=JOIN[0]; r=r+RT[...,None]*(S.CLEAR*(BACK-r)+S.STAR*st); out=BACK+st; out[:,VW:]+=JOIN[1]; out[:,:VW]=P; out=out*(1-A)+r*A
    l=LS.light(i/S.FPS); w=out[:LS.Y1,LS.X0:LS.X1]; w[:]=w*(1-l[...,3:])+l[...,:3]*255
    return (np.clip(out,0,255)+.5).astype(np.uint8)
if __name__=='__main__':
    if AR[0]=='f':
        for i in map(int,AR[1].split(',')):
            for j,F,H in S.frames(i,1): S.Image.fromarray(picture(i,F,H)).save(f'wide_{i}.png')
    else:
        a,n=int(AR[1]),int(AR[2]); JOIN=join(next(S.frames(0,1))[1])
        p=subprocess.Popen(f'ffmpeg -y -v error -f rawvideo -pix_fmt rgb24 -s {FW}x{VH} -r {S.FPS} -i - -c:v libx264 -crf 12 -preset fast -threads 2 -pix_fmt yuv420p wide_{a}.mkv'.split(),stdin=subprocess.PIPE)
        for j,F,H in S.frames(a,n): p.stdin.write(picture(j,F,H).tobytes())
        p.stdin.close(); sys.exit(p.wait())
