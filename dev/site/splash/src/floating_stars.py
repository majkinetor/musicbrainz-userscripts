# step 2: floating + stars; 16 s loop = two float cycles
import numpy as np,subprocess,sys,pickle
import floating as A
from floating import *
import stars as ST
from band import B
S=pickle.load(open('stars.pkl','rb')); FN=int(ST.T*FPS); COL=np.array([.90,.97,1.],np.float32)
x0,y0=int(B[0]*s),int(B[1]*s); pw,ph=int((B[2]-B[0])*s)-1,int((B[3]-B[1])*s)-1; BX=(x0/s-B[0]+0,y0/s-B[1],(x0+pw)/s-B[0],(y0+ph)/s-B[1]); BX=(max(BX[0],0),max(BX[1],0),BX[2],BX[3])
SX,SY=pw/(BX[2]-BX[0]),ph/(BX[3]-BX[1])
def patch(f):
    a,g=ST.draw(S,f); c=np.maximum(a,g)*ST.soft; return np.clip(np.asarray(Image.fromarray(c).resize((pw,ph),Image.LANCZOS,box=BX)),0,1)
wx,wy=x0-ox-30,y0-oy-30; WW,WH=pw+60,ph+60; wy=max(wy,0); wx=max(wx,0)
def star(i,base):
    t=2*np.pi*(i%N)/N; dy=-AMP*s*np.sin(t); dx=DRIFT*s*np.sin(t+1.9); a=np.radians(TILT)*np.sin(t-.9); c,q=np.cos(a),np.sin(a)
    M=np.array([[c,-q],[q,c]]); o=np.array([cy,cx]); off=o-M@(o+np.array([dy,dx]))+M@np.array([oy+wy,ox+wx])-np.array([y0+(BX[1]+B[1])*s-y0,x0+(BX[0]+B[0])*s-x0])
    k=ndi.affine_transform(patch(i),M,off,(WH,WW),np.float32,order=1)[...,None]*.96; r=base.copy(); b=np.s_[wy:wy+WH,wx:wx+WW]; z=r[b].astype(np.float32); r[b]=(z*(1-k)+COL*255*k+.5).clip(0,255).astype(np.uint8); return r
def both(i): b=frame(i); return star(i,b),star(i+N,b)
if __name__=='__main__':
    if len(sys.argv)>1:
        for i in map(int,sys.argv[1].split(',')): Image.fromarray(star(i,frame(i%N))).save(f'fs{i}.png')
        sys.exit()
    enc=lambda n: subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{OW}x{OH}','-r',str(FPS),'-i','-','-c:v','libx264','-crf','14','-preset','medium','-threads','6','-pix_fmt','yuv420p',n],stdin=subprocess.PIPE)
    p=[enc('h0.mp4'),enc('h1.mp4')]
    with ThreadPoolExecutor(12) as ex:
        for k in range(0,N,24):
            for f in ex.map(both,range(k,min(k+24,N))):
                for q,z in zip(p,f): q.stdin.write(z.tobytes())
    for q in p: q.stdin.close(); print('ffmpeg',q.wait())
    open('hl.txt','w').write("file 'h0.mp4'\nfile 'h1.mp4'\n"); subprocess.run('ffmpeg -y -loglevel error -f concat -i hl.txt -c copy -movflags +faststart stars_test1.mp4'.split(),check=True)
