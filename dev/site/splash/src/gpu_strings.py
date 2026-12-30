# strings on the graphics card. gpu_strings.py prev abc | full abc | cmp
import sys,time,subprocess,numpy as np,cupy as cp,strings as S
from cupyx.scipy import ndimage as cnd
from concurrent.futures import ThreadPoolExecutor as E
G=lambda a:cp.asarray(np.ascontiguousarray(a),cp.float32); LF=G(S.LF); FREE=G(S.FREE); FIX=G(S.FIX); OW,OH=S.OW,S.OH; wy,wx=S.wh,S.wx0; rw=np.load('win.npy'); R0,R1,s,B,PAD=S.R0,S.R1,S.s,S.B,S.PAD
yy,xx=cp.mgrid[0:S.wh,0:S.ww]; PX=((xx+S.ox+S.wx0+.5)/S.sx-.5).astype('f4'); PY=((yy+S.oy+.5)/S.sy-.5).astype('f4')
def ss(x,a,b): u=cp.clip((x-a)/(b-a),0,1); return u*u*(3-2*u)
def lerp(A,f): i=cp.clip(f.astype(cp.int32),0,len(A)-2); w=f-i; w=w[:,None] if A.ndim>1 else w; return A[i]*(1-w)+A[i+1]*w
def light(t,var):
    out=cp.zeros((S.wh,S.ww,4),'f4')
    for k,o in S.ST.items():
        c_=S.bend(k,t,var); tc_=S.tang(c_); sp=np.gradient(c_,axis=0); c,tc,sp,ot,oc=map(G,(c_,tc_,np.hypot(*sp.T),o.t,o.c)); n=o.n
        m=cp.ones((S.wh,S.ww),bool); j=np.round(np.c_[c_[:,0]*S.sx-S.ox-S.wx0,c_[:,1]*S.sy-S.oy]).astype(int); j=j[(j[:,0]>=0)&(j[:,0]<S.ww)&(j[:,1]>=0)&(j[:,1]<S.wh)]; m[cp.asarray(j[:,1]),cp.asarray(j[:,0])]=False
        y,x=cp.nonzero(cnd.distance_transform_edt(m)<R1*s+1.5); P=cp.stack([PX[y,x],PY[y,x]],1); d=cp.empty(len(P),'f4'); f=cp.empty(len(P),'f4')
        for q in range(0,len(P),40000): e=((P[q:q+40000,None,0]-c[None,:,0])**2+(P[q:q+40000,None,1]-c[None,:,1])**2); f[q:q+40000]=e.argmin(1); d[q:q+40000]=e.min(1)
        g=d<(R1+4)**2; y,x,P,f=y[g],x[g],P[g],f[g]
        for _ in range(6): v=P-lerp(c,f); al=(v*lerp(tc,f)).sum(1); f=cp.clip(f+cp.clip(.6*al/lerp(sp,f),-2,2),0,n-1)
        v=P-lerp(c,f); tt=lerp(tc,f); al=(v*tt).sum(1); h=-v[:,0]*tt[:,1]+v[:,1]*tt[:,0]; t0=lerp(ot,f); q=lerp(oc,f)+t0*al[:,None]+cp.stack([-t0[:,1],t0[:,0]],1)*h[:,None]; co=cp.stack([q[:,1]-B[1]+PAD,q[:,0]-B[0]+PAD])
        z=cp.clip(cp.stack([cnd.map_coordinates(LF[i],co,order=3,prefilter=False,mode='nearest') for i in range(4)],-1),0,1); z*=(1-ss(cp.where((f<=0)|(f>=n-1),cp.hypot(h,al),cp.abs(h)),R0,R1))[:,None]
        if var=='b':
            b=np.zeros(n)
            for i in(-1,0,1,2): b+=np.exp(-((o.a-(((t+S.PH[k]*1.3)/S.T*2)%1+i)*max(o.a[-1]+700,1)+350)/150.)**2)
            z=cp.clip(z*(1+.55*lerp(G(b),f))[:,None],0,1)
        l=cp.zeros_like(out); l[y,x]=z; out=l+out*(1-l[...,3:])
    return out
VB=True
def load(i,w): return np.load(f'preb/{i:03d}_{w}.npy')
def put(f,l): q=cp.asarray(f[:wy,wx:]).astype('f4')/255+FIX; return (cp.clip(q*(1-l[...,3:])+l[...,:3],0,1)*255+.5).astype(cp.uint8).get()
enc=lambda name,w,h,th:subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{w}x{h}','-r','30','-i','-','-c:v','libx264','-crf',__import__('os').environ.get('CRF','17'),'-preset','medium','-threads',str(th),'-pix_fmt','yuv420p','-movflags','+faststart',name],stdin=subprocess.PIPE)
def ahead(e,F,it,n=10):                         # pictures read in advance, in order
    q=[]
    for a in it:
        q.append(e.submit(F,*a))
        if len(q)>=n: yield q.pop(0).result()
    for x in q: yield x.result()
if __name__=='__main__':
    m=sys.argv[1]; V=sys.argv[2] if len(sys.argv)>2 else 'abc'; t0=time.time()
    if m=="cmp":
        for v in V:
            for t in(2.5,4.6,9.): a=light(t,v).get(); t1=time.time(); b=S.light(t,v); print(v,t,"max difference",np.abs(a-b).max().round(4),"px>.01",int((np.abs(a-b).max(-1)>.01).sum()))
    elif m=='prev':                             # only the moving area, versions side by side, 16 s
        cw,ch=(wx-0)%2,wy//2*2; x0=wx+(OW-wx)%2; w=(OW-x0)//2*2; p=enc('prev.mp4',w//2//2*2*len(V),ch//2//2*2,8); W2,H2=w//2//2*2,ch//2//2*2
        with E(4) as e:
            for i,f in enumerate(ahead(e,load,((i,0) for i in range(480)))):
                r=[]
                for v in V: a=put(f,light(i/30,v))[:2*H2,x0-wx:x0-wx+2*W2].astype(np.uint16); r.append(((a[::2,::2]+a[1::2,::2]+a[::2,1::2]+a[1::2,1::2]+2)//4).astype(np.uint8))
                p.stdin.write(np.hstack(r).tobytes())
        p.stdin.close(); p.wait()
    else:
        P={v:enc(f'strings_{v}.mp4',OW,OH,max(4,14//len(V))) for v in V}
        with E(6) as e, E(len(V)) as wr:        # the big hologram repeats after 32 s, so 960 pictures
            for n,f in enumerate(ahead(e,load,((n%480,n//480) for n in range(960)))):
                o=[]
                for v in V: g=f.copy(); g[:wy,wx:]=put(f,light(n%480/30,v)); o.append((v,g))
                list(wr.map(lambda a:P[a[0]].stdin.write(a[1].tobytes()),o))
        [q.stdin.close() for q in P.values()]; print([q.wait() for q in P.values()])
    print('seconds',round(time.time()-t0,1))
