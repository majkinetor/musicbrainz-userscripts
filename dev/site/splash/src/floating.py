# step 1: floating
import numpy as np,subprocess,sys
from PIL import Image
from scipy import ndimage as ndi
from concurrent.futures import ThreadPoolExecutor
AMP,DRIFT,TILT,SEC,FPS,ZOOM=12,3,.10,8,30,1.02
OW,OH=1776,1178; H,W=2358,3555; s=OW/W*ZOOM; nw,nh=round(W*s),round(H*s); s=nw/W; ox,oy=(nw-OW)//2,(nh-OH)//2
rs=lambda a: np.stack([np.asarray(Image.fromarray(a[...,c].astype(np.float32)).resize((nw,nh),Image.LANCZOS)) for c in range(a.shape[-1])],-1)
bg=np.clip(rs(np.load('bg.npy')),0,1)[oy:oy+OH,ox:ox+OW]; her=np.clip(rs(np.load(__import__('os').environ.get('HERF','her.npy'))),0,1)
P=20; hp=np.pad(her,((P,P),(P,P),(0,0)),mode='edge'); cf=[ndi.spline_filter(hp[...,c],3,output=np.float32) for c in range(4)]
N=SEC*FPS; cx,cy=1000*s,1700*s
def frame(i):
    t=2*np.pi*i/N; dy=-AMP*s*np.sin(t); dx=DRIFT*s*np.sin(t+1.9); a=np.radians(TILT)*np.sin(t-.9); c,q=np.cos(a),np.sin(a)
    M=np.array([[c,-q],[q,c]]); o=np.array([cy,cx]); off=o-M@(o+np.array([dy,dx]))+P+M@np.array([oy,ox])
    h=np.stack([ndi.affine_transform(k,M,off,(OH,OW),np.float32,order=3,prefilter=False,mode='nearest') for k in cf],-1); h=np.clip(h,0,1)
    return (np.clip(h[...,:3]+bg*(1-h[...,3:]),0,1)*255+.5).astype(np.uint8)
if __name__=='__main__':
    if len(sys.argv)>1:
        for i in map(int,sys.argv[1].split(',')): Image.fromarray(frame(i)).save(f'fr{i}.png')
        sys.exit()
    p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{OW}x{OH}','-r',str(FPS),'-i','-','-c:v','libx264','-crf','15','-preset','medium','-pix_fmt','yuv420p','-movflags','+faststart','float_test1.mp4'],stdin=subprocess.PIPE)
    with ThreadPoolExecutor(12) as ex:
        for k in range(0,N,24):
            for f in ex.map(frame,range(k,min(k+24,N))): p.stdin.write(f.tobytes())
    p.stdin.close(); print('ffmpeg',p.wait())
