# step 12: the blink. face(k): her face in the window EW, k = 0 open .. 1 closed (the lid slides between the open and the closed painting, the lashes are a layer of their own)
import numpy as np,cupy as cp,hands as HD
from scipy import ndimage as ndi
from scipy.interpolate import PchipInterpolator as PC
from PIL import Image
from cupyx.scipy import ndimage as cnd
G=HD.G; B=(560,520,960,740); X0,Y0=B[:2]; W,H=B[2]-X0,B[3]-Y0; EW=HD.Win(B); ss=HD.ss
def new_eyes(O):                                   # the painted eyeballs of art/eyes_open.webp instead of the first ones: only the inside of the eyes, softly to its edge
    from PIL import ImageDraw
    N=np.asarray(Image.open('../art/eyes_open.webp').convert('RGB')).astype(np.float32)/255; m=Image.new('L',(W*4,H*4)); d=ImageDraw.Draw(m)
    for p in INSIDE: d.polygon([((x-X0)*4,(y-Y0)*4) for x,y in p],fill=255)
    m=ndi.gaussian_filter(np.asarray(m.resize((W,H),Image.BOX)).astype(np.float32)/255,1.2)[...,None]; return (O*(1-m)+N*m).astype(np.float32)
INSIDE=([(637,646),(648,640.5),(668,634),(690,632),(712,635.5),(731,642.5),(734,648),(730,657),(721,663.5),(707,668),(690,669),(675,668),(657,663),(644,655)],
 [(854,662.5),(862,655),(875,648.5),(890,643.5),(906,642),(920,645.5),(928,649),(924,658),(917,666.5),(907,673.5),(895,675.5),(880,674.5),(869,671),(860,665.5)])
O=np.load('her.npy',mmap_mode='r')[B[1]:B[3],B[0]:B[2]].astype(np.float32); AL=O[...,3:]; O=O[...,:3]; OLD=O; O=new_eyes(O); C=np.asarray(Image.open('eyeC.png').convert('RGB')).astype(np.float32)/255
# lash lines, full-size pixels: the main line, upper wing, lower wing; (x,y,half width) open and closed, same number of points
A={'a':dict(
 o=[[(621,651,.6),(629,647,1.6),(645,638.5,2.3),(668,631.5,2.4),(690,629.5,2.4),(712,633,2.5),(735,642,2.6)],[(728,639,2.6),(737,643,2.6),(745,645.5,1.9),(753,645.3,1.3),(763,643,.5)],[(734,643,2.2),(739,648,1.9),(745,653,1.5),(750,655.5,1.),(756,657.5,.5)]],
 c=[[(627,644,.9),(635,650.5,1.8),(648,658.5,2.5),(667,666,3.1),(689,668.5,3.4),(711,666.2,3.2),(731,660.8,2.6)],[(724,662.3,2.7),(733,660.8,2.3),(742,662.3,1.7),(749,664,1.4),(757.5,664,.6)],[(722,663.5,2.),(730,664.3,1.7),(736,667.5,1.4),(743,670.3,1.),(751,671.3,.5)]]),
 'b':dict(
 o=[[(843,669.5,.6),(848,664,1.6),(858,655.5,2.1),(873,646.5,2.2),(889,641,2.2),(906,639.5,2.2),(923,643.5,2.2)],[(918,642,2.2),(925,644.5,2.1),(929,646,1.6),(933,646,1.1),(937,644.5,.5)],[(923,645,1.8),(927,649,1.4),(930,651.5,1.1),(932,653,.8),(935,654,.4)]],
 c=[[(846,664.5,1.),(850,668.5,2.),(859,673,2.7),(873,675.7,3.),(888,675.7,3.),(903,672.7,2.7),(918,667.3,2.1)],[(914,669,2.1),(920,666.3,1.8),(924,665,1.4),(927,664.4,1.1),(931,664.4,.5)],[(918,667,1.6),(922,666.3,1.3),(925,667.5,1.),(927,669.5,.8),(929,671,.4)]])}
CR={'a':([(626,630),(640,621),(660,615.5),(685,613.5),(708,617),(728,627),(742,638)],[(626,630),(640,621),(660,616),(685,614),(708,618.5),(728,628),(742,640)]),
    'b':([(850,650),(862,638),(875,630),(893,624.5),(912,625),(926,632),(934,640)],[(850,655),(862,645),(875,637),(893,633),(912,635),(926,641),(934,646)])}
TOP={'a':[(600,604),(640,602),(690,603),(740,606),(790,612)],'b':[(830,630),(860,622),(893,615),(915,614),(945,620)]}
EX={'a':((600,650),(785,652)),'b':((832,668),(945,655))}
xs=np.arange(W)+X0+.5
def curve(p): p=np.array(p,float); return PC(p[:,0],p[:,1],extrapolate=False)(np.clip(xs,p[0,0],p[-1,0]))
def strokes(L,S=2):                                # crisp soft-edged lines, cupy, one picture for the eye
    yy,xx=cp.mgrid[0:H,0:W].astype(cp.float32)+.5; r=cp.zeros((H,W),cp.float32)
    for l in L:
        l=np.array(l,float); u=np.linspace(0,1,len(l)); q=PC(u,l)(np.linspace(0,1,90)); q=G(q-np.array([X0,Y0,0])); d=cp.hypot(xx[...,None]-q[:,0],yy[...,None]-q[:,1])-q[:,2]; r=cp.maximum(r,cp.clip(.5-d.min(-1)/1.3,0,1))
    return r
def fill(I,m):                                     # smooth surface under the removed lines
    import hand_cut as hcut; return hcut.hfill(I,m)
def _fill(I,m):
    J=I.copy(); w=(~m).astype(np.float32); lo=[(I,w)]
    out=np.zeros_like(I); done=np.zeros(m.shape,np.float32)
    for s in(1.5,3,6,12): b=ndi.gaussian_filter(w,s); v=ndi.gaussian_filter(I*w[...,None],(s,s,0))/np.maximum(b,1e-4)[...,None]; g=np.clip(b*4,0,1)*(1-done); out+=v*g[...,None]; done+=g
    J[m]=(out/np.maximum(done,1e-4)[...,None])[m]
    for _ in range(300): J[m]=((np.roll(J,1,0)+np.roll(J,-1,0)+np.roll(J,1,1)+np.roll(J,-1,1))/4)[m]
    return J
# open painting without the wings and the outer tail; closed painting without its lash line
wide=lambda L,e:[[(x,y,r+e) for x,y,r in l] for l in L]
mo=np.zeros((H,W),bool); mc=mo.copy()
for k in'ab':
    a=A[k]; mo|=strokes(wide([a['o'][1][1:],a['o'][2][1:],a['o'][0][:2]],2.6)).get()>.4; mc|=strokes(wide(a['c'],3.2)).get()>.3
eye=ndi.binary_opening(OLD.mean(-1)<.16,iterations=5); eye=ndi.binary_dilation(eye,iterations=6)&(OLD.mean(-1)<.30); mo&=~eye
O1,C1=G(_fill(O,mo)),G(_fill(C,mc)); OG=G(O); LC=G(np.array([.012,.03,.06]))
yy=cp.arange(H,dtype=cp.float32)[:,None]+Y0+.5; XI=cp.broadcast_to(cp.arange(W,dtype=cp.float32),(H,W))
smp=lambda I,y:cp.stack([cnd.map_coordinates(I[...,c],cp.stack([y-Y0-.5,XI]),order=1,mode='nearest') for c in range(3)],-1)
def edge(k,l,off=0):                               # the main line with its upper wing, run out to fixed points beyond the corners
    a=A[k][l]; p=[(x,y+off) for x,y,_ in a[0]]+[(x,y+off) for x,y,_ in a[1][2:]]; return curve([EX[k][0]]+p+[EX[k][1]])
def fixed(p,k): return curve([(EX[k][0][0],EX[k][0][1]-8)]+list(p)+[(EX[k][1][0],EX[k][1][1]-8)])
P={k:dict(uo=edge(k,'o'),uc=edge(k,'c'),ko=fixed(CR[k][0],k),kc=fixed(CR[k][1],k),t=curve(TOP[k])) for k in'ab'}
gx={k:ss(xs,EX[k][0][0],EX[k][0][0]+16.)*(1-ss(xs,EX[k][1][0]-16.,EX[k][1][0]+0.)) for k in'ab'}
# --- looking at the camera: the eyeballs again without the teal glow, the glow and a faint iris in the middle, the lids a little wider
WIDE=.13
LO={'a':[(632,647),(640,657),(655,666),(675,671),(690,672),(708,671),(722,666),(732,657),(736,646)],'b':[(850,662),(858,667),(868,674),(880,678),(895,679),(908,677),(920,669),(927,657),(931,647)]}
IR={'a':(686,649.5,17.5,18.5),'b':(892,658.5,14.5,17.5)}       # middle and half axes of the iris
SPOT={'a':((698,638,9),(658,652,4)),'b':((895,650,8),(866,660,3.6))}   # the white reflections, they stay
GLOW={'a':(670,657),'b':(870,664)}
_yy,_xx=np.mgrid[0:H,0:W]; _yy=_yy+Y0+.5; _xx=_xx+X0+.5
MOVE={'a':(4.,-1.5),'b':(3.,-1.5)}                  # the white reflections drift a little
def eyeball():                                     # black eyes, no iris: only the painted glow and reflections, moved
    D=np.array([.018,.035,.055],np.float32); out=O.copy()
    for n in'ab':
        q=P[n]; up=q['uo']*(1+WIDE)-q['uc']*WIDE; lo=curve(LO[n]); x0,x1=LO[n][0][0],LO[n][-1][0]
        inn=np.clip((lo[None]-_yy)/5,0,1)*np.clip((_xx-x0)/6,0,1)*np.clip((x1-_xx)/6,0,1); inn=ndi.gaussian_filter(inn,1.)*(_yy<lo[None])
        cx,cy,rx,ry=IR[n]; gx,gy=GLOW[n]; pk=np.maximum(O[int(gy-Y0)-2:int(gy-Y0)+3,int(gx-X0)+4:int(gx-X0)+14].mean((0,1))-D,0)
        y0=cy+6.5; e=D+np.exp(-((_xx-cx)/(rx*1.35))**2-((_yy-y0)/np.where(_yy<y0,8.,8.5))**2)[...,None]*pk*1.1
        dx,dy=MOVE[n]
        for (x,y,w),f in zip(SPOT[n],(1.,.5)):     # lift each white reflection off the black, set it down a little further
            m=1-ss(np.hypot(_xx-x,(_yy-y)*1.25),w*.95,w*1.3); L=O.mean(-1); lum=ss(L*m,.30,.62); co=[_yy-dy*f-Y0-.5,_xx-dx*f-X0-.5]; al=ndi.map_coordinates(lum,co,order=1)[...,None]; pic=np.stack([ndi.map_coordinates(O[...,c],co,order=1) for c in range(3)],-1); e=e*(1-al)+pic*al
        above=(_yy>up[None]-1)&(_yy<q['uo'][None]+4); a=np.maximum(inn,above*np.clip((_xx-x0-4)/5,0,1)*np.clip((x1-_xx)/5,0,1)); out=out*(1-a[...,None])+e*a[...,None]
    m=G(mo.astype(np.float32))[...,None]; return G(out.astype(np.float32))*(1-m)+O1*m
EL=eyeball()
BROW=G((np.interp(_yy[:,0],[545,585,606,622],[0,1,1,0])[:,None]*np.maximum(np.clip((xs-628)/30,0,1)*np.clip((815-xs)/30,0,1),np.clip((xs-838)/22,0,1)*np.clip((932-xs)/26,0,1))[None]).astype(np.float32))
def face3(k,j=0.,look=0,brow=0.):          # j: closed lashes a little further (+) or less far (-); look 1: at the camera; brow: lifted 0..1
    if k<=0 and not look and brow<=0: return OG
    base=smp(OG,yy+BROW*5*brow) if brow>0 else OG; out=base.copy(); w=float(ss(np.float64(k),.05,.85)); lw=float(ss(np.float64(k),.8,1.)); EB=EL if look else O1; op=-WIDE*look
    if k<=0 and not look: return out
    for n in'ab':
        q=P[n]; K=op+(k+j)*(1-op); e=q['uo']*(1-K)+q['uc']*K; cr=np.minimum(q['ko']*(1-K)+q['kc']*K,e-3); t=np.minimum(q['t'],cr-3); g=lambda v:G(v)[None]
        def src(K,U): K=np.minimum(K,U-2.5); T=np.minimum(t,K-3); a=g(T)+(yy-g(t))*g((K-T)/(cr-t)); b=g(K)+(yy-g(cr))*g((U-K)/(e-cr)); return cp.where(yy<g(t),yy,cp.where(yy<g(cr),a,b))
        sh=BROW*5*brow; lid=smp(O1,cp.broadcast_to(src(q['ko'],q['uo']-3.2)+sh,(H,W)))*(1-w)+smp(C1,cp.broadcast_to(src(q['kc'],q['uc'])+sh,(H,W)))*w
        low=EB*(1-lw)+C1*lw; low=low if j==0 else smp(low,yy-g((q['uc']-q['uo'])*j)*cp.exp(-(cp.clip(yy-g(e),0,None)/16)**2)); m=cp.clip(g(e)-yy+.5,0,1)[...,None]; f=lid*m+low*(1-m)
        ls=[[tuple(np.array(a)*(1-np.array([K,K,max(k,0)]))+np.array(b)*np.array([K,K,max(k,0)])) for a,b in zip(lo,lc)] for lo,lc in zip(A[n]['o'],A[n]['c'])]; s=strokes(ls)[...,None]*.97; f=f*(1-s)+LC*s
        f0=1. if look else float(ss(np.float64(k),0,.07)); z=g(gx[n])[...,None]*cp.clip((yy-(604 if n=='a' else 612))/8,0,1)[...,None]*cp.clip((700-yy)/12,0,1)[...,None]*f0; out=out*(1-z)+f*z
    return out
def face(ks): I=[face3(*k) for k in ks]; return EW.rz(cp.concatenate([sum(I)/len(I),G(AL)],-1))   # several moments: a soft blur of the movement
F0=EW.rz(cp.concatenate([G(OLD),G(AL)],-1))     # as she is in the frames so far, with the first eyes
if __name__=='__main__':
    s=lambda a:Image.fromarray((np.clip(a.get(),0,1)*255).astype(np.uint8)).crop((40,20,400,190)).resize((1080,510),3)
    L=[OG,face3(0,0,1,1),face3(.27,0,1,1),face3(1.,0,1,1)]; S=Image.new('RGB',(2160,1020))
    for i,a in enumerate(L): S.paste(s(a),(i%2*1080,i//2*510))
    S.save('look.png'); T=Image.new('RGB',(720,240)); [T.paste(s(a).resize((360,170),1),(i*360,30)) for i,a in enumerate(L[:2])]; T.save('looks.png')
