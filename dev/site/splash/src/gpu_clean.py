# steps 1-12: hands and strings (gpu_hands.py), tag, blink. gpu_clean.py seg <first frame> <frames> -> clean_<first>.mkv (without the blink, lossless) | f 0,300
import sys,time; AR=sys.argv[1:]; sys.argv=['x']
import numpy as np,cupy as cp,subprocess,gpu_hands as T,zip_tag as C,eyes as Y,hands as HD
from PIL import Image
from scipy.interpolate import PchipInterpolator as PC
from concurrent.futures import ThreadPoolExecutor as E
F,G=T.F,T.G; BT,BE=T.box(C.TW),T.box(Y.EW)
# a blink drawn by hand (25 pictures a second), copied drawing by drawing: (when the drawing appears, how far the lid is down, lift of the closed lashes)
ONE=[(0,.27,0),(.08,.55,0),(.16,1,0),(.24,1,-.12),(.32,.2,0),(.36,.07,0),(.40,0,0)]
TWO=[(0,.27,0),(.04,.55,0),(.08,1,0),(.20,1,-.12),(.24,.2,0),(.28,.05,0),(.32,.27,0),(.36,.55,0),(.44,1,0),(.52,1,-.12),(.56,.2,0),(.64,.07,0),(.68,0,0)]
PLAN=((2.4,ONE),(7.64,TWO),(13.14,ONE))            # one, two in a row, one; 4.8 s of rest between them
def _smooth(L):                                    # the same poses at the same moments, with movement in between
    T,K,J=[-.06],[0.],[0.]
    for (t,k0,j0),(t2,_,_) in zip(L,L[1:]):
        if k0==1 and j0==0: T+=[t+.02,max(t2-.02,t+.05)]; K+=[1,1]; J+=[0,0]
        else: T.append((t+t2)/2); K.append(k0); J.append(j0)
    T.append(L[-1][0]+.05); K.append(0.); J.append(0.); return PC(T,K),PC(T,J),T[0],T[-1]
_S={id(L):_smooth(L) for L in(ONE,TWO)}
def k(t,v):                                        # a: smooth, b: held drawings as in the original -> (0 open .. 1 closed, lift)
    for s,L in PLAN:
        u=(t-s+1)%16-1
        if v=='b':
            r=[x for x in L if x[0]<=u+1e-6]
            if r and u<L[-1][0]: return float(r[-1][1]),float(r[-1][2])
        else:
            f,g,a,b=_S[id(L)]
            if a<u<b: return min(max(float(f(u)),0.),1.),float(g(u))
    return 0.,0.
SUB=np.array([-3,-1,1,3])/8*.6/30                  # moments mixed into one frame
def add(g,b,w,h0,h,m): y0,y1,x0,x1=b; g[y0:y1,x0:x1]=(cp.clip(T.place(h0,h,w,b,m,G(T.BGV[y0:y1,x0:x1]),G(g[y0:y1,x0:x1])/255),0,1)*255+.5).astype(cp.uint8).get()
def base(d,st=True): g=T.finish(d,'2',st)[0]; add(g,BT,C.TW,C.TG0,T.once(('tag',d[0]),lambda:C.tag(d[0]/30)),d[3]); return g
LOOK=(2.6,8.1)                                      # changes while the eyes are shut: first blink -> at the camera, second one of the pair -> back
_q=lambda x:x*x*(3-2*x)
def state(t): e=lambda x,a,b:float(_q(min(max((x-a)/(b-a),0),1))); t%=16; return int(LOOK[0]<=t<LOOK[1]),round(e(t,2.45,2.95)*(1-e(t,8.0,8.5)),3)
_F={}
def blink(g,i,m,v):
    a,j=k(i/30,'b'); l,br=state(i/30) if v=='b' else (0,0.); q=(a,j,l,br)
    if a>0 or l or br>0:
        if q not in _F:
            if len(_F)>60: _F.clear()
            _F[q]=Y.face([q])
        add(g,BE,Y.EW,Y.F0,_F[q],m)
    return g
M=lambda i:np.load(f'base/{i%480:03d}m.npy')
if __name__=='__main__':
    t0=time.time()
    if AR[0]=='f':
        for i in map(int,AR[1].split(',')): Image.fromarray(np.concatenate([blink(base(T.data(i%480,i//480),False),i%480,M(i),v)[240:370,255:505] for v in 'ab'],1)).save(f'f12_{i}.png')
    elif AR[0]=='all':                             # clean frames (base12.mkv) and the finished video in one go
        n=int(AR[1]) if len(AR)>1 else 1440
        p=subprocess.Popen(f'ffmpeg -y -loglevel error -f rawvideo -pix_fmt rgb24 -s {F.OW}x{F.OH} -r 30 -i - -c:v libx264rgb -qp 0 -preset ultrafast -threads 4 base31.mkv'.split(),stdin=subprocess.PIPE); q=F.enc('step12_31.mp4',F.OW,F.OH,9)
        with E(5) as e,E(1) as w1,E(1) as w2:
            for j,d in enumerate(F.ahead(e,T.data,((n%480,n//480) for n in range(n)))): g=base(d); r=[w1.submit(p.stdin.write,g.tobytes()),w2.submit(q.stdin.write,blink(g.copy(),d[0],d[3],'a').tobytes())]; j%20 or [x.result() for x in r]
        p.stdin.close(); q.stdin.close(); print(p.wait(),q.wait())
    elif AR[0]=='seg':                             # clean frames a..a+n into clean_<a>.mkv, so that parts can run side by side
        a,n=int(AR[1]),int(AR[2]); p=subprocess.Popen(f'ffmpeg -y -loglevel error -f rawvideo -pix_fmt rgb24 -s {F.OW}x{F.OH} -r 30 -i - -c:v libx264rgb -qp 0 -preset ultrafast -threads 4 clean_{a}.mkv'.split(),stdin=subprocess.PIPE)
        with E(5) as e,E(1) as w1:
            for j,d in enumerate(F.ahead(e,T.data,((k%480,k//480) for k in range(a,a+n)))): r=w1.submit(p.stdin.write,base(d).tobytes()); j%20 or r.result()
        p.stdin.close(); print(p.wait())
    elif AR[0]=='blink':                           # only the blink again, on the saved clean frames
        r=subprocess.Popen('ffmpeg -loglevel error -i base12.mkv -f rawvideo -pix_fmt rgb24 -'.split(),stdout=subprocess.PIPE); q=[F.enc(f'step16_{v}.mp4',F.OW,F.OH,12) for v in 'b']
        with E(1) as w1,E(1) as w2:
            for j in range(960):
                g=np.frombuffer(r.stdout.read(F.OW*F.OH*3),np.uint8).reshape(F.OH,F.OW,3); f=[w.submit(x.stdin.write,blink(g.copy(),j%480,M(j),v).tobytes()) for v,x,w in zip('b',q,(w1,))]; j%20 or [x.result() for x in f]
        [x.stdin.close() for x in q]; print(r.wait(),[x.wait() for x in q])
    print('seconds',round(time.time()-t0,1))
