# steps 1-10 on the graphics card: finished frames + hands + Curl strings. gpu_hands.py f 0,300 | prev 12 | full 12
import sys,time; AR=sys.argv[1:]; sys.argv=['x']
import numpy as np,cupy as cp,gpu_strings as F,hands as HD,back_light as HO
from PIL import Image
from cupyx.scipy import ndimage as cnd
from concurrent.futures import ThreadPoolExecutor as E
G=F.G; OW,OH,ox,oy=F.OW,F.OH,18,12; P=20; PD=14; MG=16
b=np.load('bg.npy',mmap_mode='r'); BGV=np.clip(np.stack([np.asarray(Image.fromarray(b[...,c].astype(np.float32)).resize((HD.nw,HD.nh),Image.LANCZOS)) for c in range(3)],-1),0,1)[oy:oy+OH,ox:ox+OW]
def box(w): y0,x0=max(w.y0-oy-MG,0),max(w.x0-ox-MG,0); return y0,min(w.y0+w.h-oy+MG,OH),x0,min(w.x0+w.w-ox+MG,OW)
BL,BR=box(HD.LW),box(HD.RW)
def place(h0,h1,w,b,m,bgd,pic):                # pic: that part of the finished frame, 0-1
    M,off=m[:,:2],m[:,2]; y0,y1,x0,x1=b; o=off+M@np.array([y0,x0],float)-np.array([w.y0+P-PD,w.x0+P-PD]); r=[]
    for h in(h0,h1):
        z=cp.pad(h,((PD,PD),(PD,PD),(0,0)),mode='edge'); r.append(cp.clip(cp.stack([cnd.affine_transform(cnd.spline_filter(z[...,k],3,output=cp.float32),cp.asarray(M),cp.asarray(o),output_shape=(y1-y0,x1-x0),order=3,prefilter=False,mode='nearest') for k in range(4)],-1),0,1))
    c0,c1=[cp.clip(h[...,:3]+bgd*(1-h[...,3:]),0,1) for h in r]; L=cp.clip((pic-c0)/cp.maximum(1-c0,.05),0,.6); return pic+(c1-c0)*(1-L)
yy,xx=np.mgrid[0:HD.LW.h,0:HD.LW.w]; fy,fx=(yy+HD.LW.y0+.5)/HD.sy,(xx+HD.LW.x0+.5)/HD.sx; ed=lambda d:HD.ss(d,0,14.); KEEP=G(np.maximum(HD.ss(fy,362.,386.),1-HD.ss(fx,395.,425.))*ed((HD.LW.w-1-xx).astype(float))*ed((HD.LW.h-1-yy).astype(float)))[...,None]   # the band above the cup stays as it is, with the hair that crosses it
gate=lambda x:float(HD.ss(np.float64(x),0,.12))
def data(i,w,st=True): return i,F.load(i,w),np.pad(np.load(f'hs/{i:03d}.npy').astype(np.float32),((0,1),(0,0),(0,0)),'edge'),np.load(f'base/{i:03d}m.npy'),HO.CLEAN+HO.screens_at(i)
MEM={}; RAISED=False                           # the headphone movement was dropped
def once(k,f):                                 # the hands repeat after 16 s: drawn once
    if k in MEM: return G(MEM[k])
    h=f(); MEM[k]=h.get().astype(np.float16); return h
def finish(d,V,st=True):                               # one picture for each version of the lowered hand
    i,f,Hs,m,scr=d; t=i/30; g=f.copy(); g[:F.wy,F.wx:]=F.put(f,F.light(t,'c')) if st else g[:F.wy,F.wx:]; T0=HD.T0
    a=gate(max(HD.c_curl(t),HD.c_up(t),abs(HD.c_turn(t))))
    if RAISED and a>0:
        y0,y1,x0,x1=BL; bk=BGV.copy() if 0 else np.array(BGV[y0:y1,x0:x1]); q=np.array(BGV[:max(y1,HO.BH),:max(x1,HO.BW)]); q[:HO.BH,:HO.BW]=scr; bk=G(q[y0:y1,x0:x1]); H=G(Hs); h=once(('l',i),lambda:H+(HD.left(t,H)-H)*a*KEEP); g[y0:y1,x0:x1]=(cp.clip(place(H,h,HD.LW,BL,m,bk,G(g[y0:y1,x0:x1])/255),0,1)*255+.5).astype(cp.uint8).get()
    out=[]
    for v in V:
        z=g.copy(); k=gate(max(HD.act(t,v).values()))
        if k>0: y0,y1,x0,x1=BR; h=once((v,i),lambda:HD.HR0+(HD.right(t,v)-HD.HR0)*k); z[y0:y1,x0:x1]=(cp.clip(place(HD.HR0,h,HD.RW,BR,m,G(BGV[y0:y1,x0:x1]),G(g[y0:y1,x0:x1])/255),0,1)*255+.5).astype(cp.uint8).get()
        out.append(z)
    return out
if __name__=='__main__':
    md,t0=AR[0],time.time()
    if md=='f':
        for i in map(int,AR[1].split(',')):
            for v,z in zip('12',finish(data(i%480,i//480),'12')): Image.fromarray(z).save(f'f10_{v}_{i}.png')
    elif md=='prev':                           # both hands close up: raised | lowered v1 | lowered v2, 16 s
        y0,y1,x0,x1=[a//2*2 for a in BL]; r0,r1,q0,q1=[a//2*2 for a in BR]; hh=min(y1-y0,r1-r0); W=(x1-x0)+2*(q1-q0); p=F.enc('prev10.mp4',W//2*2,hh,8)
        with E(5) as e:
            for d in F.ahead(e,data,((i,0) for i in range(0,480,2))): a,c=finish(d,'12',False); p.stdin.write(np.hstack([a[y1-hh-(y1-y0-hh)//2//2*2:][:hh,x0:x1],a[r0:r0+hh,q0:q1],c[r0:r0+hh,q0:q1]]).tobytes())
        p.stdin.close(); print(p.wait())
    elif md=='time':
        import cProfile,pstats; D=[data(i,0) for i in range(310,322)]; finish(D[0],'12'); q=cProfile.Profile(); q.enable(); [data(i,0) for i in range(330,336)]; [finish(d,'12') for d in D]; q.disable(); pstats.Stats(q).sort_stats('cumtime').print_stats(22)
    else:
        VS=AR[1]; pr={v:F.enc(f'step10_{v}.mp4',OW,OH,14//len(VS)) for v in VS}
        with E(6) as e,E(2) as wr:
            for d in F.ahead(e,data,((n%480,n//480) for n in range(960))): list(wr.map(lambda a:pr[a[0]].stdin.write(a[1].tobytes()),zip(VS,finish(d,VS))))
        [q.stdin.close() for q in pr.values()]; print([q.wait() for q in pr.values()])
    print('seconds',round(time.time()-t0,1))
