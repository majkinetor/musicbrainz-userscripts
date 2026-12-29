# step 4: outer hair strands trail her floating. patch(k,t) -> premultiplied RGBA full size patch for box G[k].b
import numpy as np
from PIL import Image,ImageDraw
from scipy import ndimage as ndi
AMP_=1.8; BAND=7.5; T0=8.
HER=np.load(__import__('os').environ.get('HERF','her.npy'),mmap_mode='r')
# strands: centre line root -> tip (x,y,half width), tip movement in px, extra lateness
S=dict(
 T1=([(430,232,16),(390,231,17),(355,243,14),(330,262,10),(310,290,10),(303,310,10),(315,328,10),(335,333,9),(354,330,8)],8,.0),
 S1=([(300,490,16),(275,486,15),(248,490,15),(228,508,14),(214,532,13),(207,560,11),(204,585,8),(206,612,6)],9,.3),
 S2=([(305,517,14),(285,526,13),(268,542,10),(255,568,8)],5,.1),
 S3=([(338,553,20),(310,565,17),(290,583,16),(280,605,13),(274,635,11),(270,665,10),(258,686,8),(234,693,7)],10,.5),
 F1=([(1036,238,13),(1034,215,13),(1026,192,13),(1006,173,11),(980,175,9)],6,.2),
 F2=([(1045,322,14),(1080,345,11),(1105,370,10),(1120,405,9),(1133,440,9),(1150,470,8),(1170,494,7)],10,.4),
 L1=([(528,905,0),(560,952,0),(584,997,0),(601,1040,0),(608,1070,0),(608,1098,0),(601,1120,0),(584,1146,0)],11,.4),
 L2=([(490,900,0),(512,955,0),(530,1005,0),(539,1052,0)],6,.2),
 L3=([(462,905,0),(484,960,0),(495,990,0),(502,1034,0)],5,.0),
 L4=([(570,900,0),(606,915,0),(632,935,0),(645,960,0),(651,988,0)],5,.3),
 R1=([(998,890,0),(1008,930,0),(1012,970,0),(1013,1015,0)],6,.0),
 R2=([(1018,905,0),(1036,935,0),(1070,980,0)],4.5,.2),
 R3=([(1040,900,0),(1056,925,0),(1077,948,0)],4,.3),
 R4=([(1060,887,0),(1085,910,0),(1108,935,0),(1123,958,0)],4,.4),
 # step 5: inner strands, and the outer one on the right (O)
 I1=([(790,160,24),(828,184,26),(830,202,26),(803,208,20),(785,224,24),(784,242,18),(800,251,12),(822,247,7)],7,.2),
 I2=([(735,360,16),(765,335,16),(795,325,16),(830,338,17),(865,358,17),(890,358,18),(900,340,14)],5,.4),
 I3=([(870,486,15),(885,520,15),(892,545,11),(898,570,9),(904,592,8),(907,605,6)],5,.3),
 I4=([(616,470,15),(609,520,15),(610,565,14),(616,600,11),(624,630,6)],5,.0),
 I5=([(588,505,13),(586,550,14),(590,595,14),(600,640,14),(612,672,12),(629,699,7)],6,.3),
 I6=([(560,696,20),(576,736,18),(602,768,16),(632,792,12),(660,811,9),(682,822,7)],6,.5),
 I7=([(968,622,9),(975,660,9),(976,700,9),(972,740,7),(966,762,5)],5,.1),
 I8=([(1006,716,9),(985,748,9),(962,778,8),(930,812,5)],6,.4),
 I9=([(1005,650,12),(1020,690,13),(1032,740,14),(1040,790,13),(1044,830,10),(1044,862,8)],7,.2),
 O=([(1076,440,34),(1091,490,34),(1110,540,28),(1123,590,22),(1129,645,14)],8,.3))
REACH=dict(c1=26,c2=16,i2=28,fr=32)
PB=[(443,900),(452,925),(466,948),(480,968),(489,985),(493,1010),(499,1035),(505,1033),(504,1005),(498,980),(506,990),(520,1010),(533,1030),(536.5,1047),(540.5,1047),(541,1020),(537,990),(530,955),(523,926),(545,952),(570,996),(588,1040),(595,1072),(598,1103),(590,1125),(580,1142),(586,1149),(600,1132),(612,1108),(619,1080),(618,1055),(612,1030),(600,1000),(580,958),(560,925),(549,917),(583,922),(614,936),(630,957),(648,989),(654,989),(650,960),(640,935),(632,922),(610,910),(560,890),(520,870),(470,870)]
PR=[(985,890),(996,925),(1004,950),(1006,975),(1010,1016),(1016,1014),(1018,980),(1016,945),(1015,925),(1028,948),(1045,968),(1060,973),(1065,968),(1060,957),(1050,940),(1046,928),(1060,942),(1074,951),(1080,944),(1060,920),(1046,900),(1068,918),(1088,938),(1104,957),(1110,960),(1116,955),(1112,948),(1109,936),(1120,946),(1128,953),(1131,942),(1115,920),(1094,902),(1070,880),(1050,860),(1000,860)]
GR=dict(tl=((250,170,470,370),['T1'],None),lf=((150,430,400,740),['S1','S2','S3'],None),c1=((930,130,1080,260),['F1'],None),c2=((1010,290,1210,530),['F2'],None),bl=((400,840,700,1190),['L1','L2','L3','L4'],PB),br=((950,830,1170,1050),['R1','R2','R3','R4'],PR),bu=((270,330,410,490),[],None),
 i1=((720,110,890,300),['I1'],None),i2=((690,285,950,425),['I2'],None),i3=((820,430,940,640),['I3'],None),fl=((525,440,710,860),['I4','I5','I6'],None),fr=((880,570,1110,920),['I7','I8','I9'],None),ou=((1020,390,1190,690),['O'],None))
def dense(P):
    P=np.array(P,float); d=np.r_[0,np.cumsum(np.hypot(*np.diff(P[:,:2],axis=0).T))]; u=np.linspace(0,d[-1],160)
    from scipy.interpolate import PchipInterpolator as I
    q=np.stack([I(d,P[:,i])(u) for i in range(3)],1); tg=np.gradient(ndi.gaussian_filter1d(q[:,:2],6,axis=0,mode='nearest'),axis=0); tg/=np.hypot(*tg.T)[:,None]; return q,tg,u/d[-1]
class Gp: pass
def holo(b):
    ho=np.asarray(Image.open('lay/01_Holograms.png').convert('RGBA').crop(b))[...,3]>60; ho=ndi.binary_opening(ho,iterations=1)
    return np.clip(ndi.gaussian_filter(ndi.binary_dilation(ho,iterations=1).astype(np.float32),.6),0,1),np.clip((ndi.distance_transform_edt(~ho)-2)/14,0,1).astype(np.float32)
def build(n):
    b,names,pol=GR[n]; g=Gp(); g.b=b; w,h=b[2]-b[0],b[3]-b[1]; g.src=HER[b[1]:b[3],b[0]:b[2]].astype(np.float32).copy();
    if n=='lf': c=g.src[562-b[1]:592-b[1],202-b[0]:222-b[0]]; c[(c[...,:3].mean(-1)>.42)]=0
    Y,X=np.mgrid[0:h,0:w].astype(np.float32); g.X,g.Y=X,Y
    if n=='bu':   # the lock behind the antenna only swells a little: no cutting needed
        r=np.hypot((X+b[0]-312)/34,(Y+b[1]-412)/52); k=np.clip(1-r**2,0,1)**2*4*AMP_; z=np.zeros_like(k); g.f=[(-k*.8,-k*.2),(-k*.3,z),(z,z),(z,z)]; g.rest=None; return g
    mk=np.zeros((h,w),np.float32); num=np.zeros((4,2,h,w),np.float32); den=np.full((h,w),1e-9,np.float32)
    g.own=[]; sd=[]
    for nm in names:
        n0=num.copy(); P,a,late=S[nm]; q,tg,s=dense(P); q=q-[b[0],b[1],0]; D=np.hypot(X[...,None]-q[:,0],Y[...,None]-q[:,1]); i=D.argmin(-1); d=D.min(-1); hw=q[i,2]
        if pol is None: mk=np.maximum(mk,np.clip((hw-d)/(4 if n in('fl','i3') else 1)+.5,0,1))
        si=ndi.gaussian_filter(s[i].astype(np.float32),2.5); e=a*AMP_*np.clip(si,0,1)**1.6
        tx,ty=[ndi.gaussian_filter(tg[i,j].astype(np.float32),3) for j in(0,1)]; W=np.exp(-(d/(14 if n in('i2','fr') else 7))**2)+1e-7/(1+d); den+=W
        ps=.35+late+1.1*si
        # she moves (dx,dy); the hair wants to stay behind, mostly bending, hardly stretching
        def add(j,vx,vy):
            al=vx*tx+vy*ty; num[j,0]+=W*e*(vx-.8*al*tx); num[j,1]+=W*e*(vy-.8*al*ty)
        add(0,-np.cos(1.9-ps),np.cos(ps)); add(1,np.sin(1.9-ps),np.sin(ps))
        p2=late*5+2*si; add(2,.22*np.cos(p2),.16*np.sin(p2)); add(3,.22*np.sin(p2),-.16*np.cos(p2))
        if n in('lf','fl'): g.own.append([((num[j,0]-n0[j,0])/W,(num[j,1]-n0[j,1])/W) for j in range(4)]); sd.append(d-hw)
    if n in REACH:
        D=np.full((h,w),1e9,np.float32)
        for nm in names:
            q,_,_=dense(S[nm][0]); D=np.minimum(D,(np.hypot(X[...,None]-(q[:,0]-b[0]),Y[...,None]-(q[:,1]-b[1]))-q[:,2]).min(-1))
        k=np.clip(1-D/REACH[n],0,1); k=k*k*(3-2*k);
        if n=='fr': k=k*holo(b)[1]
        g.D=D; g.f=[(num[j,0]/den*k,num[j,1]/den*k) for j in range(4)]; g.rest=None; return g
    if pol:
        im=Image.new('L',(w*4,h*4)); ImageDraw.Draw(im).polygon([((x-b[0]+.5)*4,(y-b[1]+.5)*4) for x,y in pol],fill=255); mk=np.asarray(im.resize((w,h),Image.BOX)).astype(np.float32)/255
    g.f=[(num[j,0]/den,num[j,1]/den) for j in range(4)]; g.top=None
    if n=='br':
        ho=np.asarray(Image.open('lay/01_Holograms.png').convert('RGBA').crop(b))[...,3]>60; ho=ndi.binary_opening(ho,iterations=1); g.top=np.clip(ndi.gaussian_filter(ndi.binary_dilation(ho,iterations=1).astype(np.float32),.6),0,1)
        g.fade=np.clip((ndi.distance_transform_edt(~ho)-2)/14,0,1).astype(np.float32); mk*=1-g.top
    def poly(pp): im=Image.new('L',(w*4,h*4)); ImageDraw.Draw(im).polygon([((x-b[0]+.5)*4,(y-b[1]+.5)*4) for x,y in pp],fill=255); return np.asarray(im.resize((w,h),Image.BOX)).astype(np.float32)/255
    if n=='ou': g.top=holo(b)[0]; mk=mk*poly([(1020,390),(1115,390),(1122,470),(1130,520),(1138,570),(1139,605),(1136,625),(1130,641),(1125,641),(1112,612),(1096,580),(1070,536),(1052,508),(1040,492),(1020,470)])*(1-g.top)
    if n=='i1': lum=g.src[...,:3].mean(-1); mk=np.where(Y+b[1]>230,poly([(765,222),(766,236),(770,245),(777,254),(787,257),(799,259),(808,254),(816,249),(824,245),(822,242),(812,245),(804,243),(797,239),(792,232),(792,222)])*np.clip((.55-lum)/.15,0,1),mk); g.dk=np.where(Y+b[1]>230,np.clip((lum-.3)/.06,0,1),0)[...,None]
    if n in('bl','fl'):   # the microphone lies over the hair
        hp=np.asarray(Image.open('lay/05_Headphones.png').convert('RGBA').crop(b))[...,3]>60; hp=ndi.binary_dilation(ndi.binary_opening(hp,iterations=2),iterations=5); g.top=ndi.gaussian_filter(hp.astype(np.float32),.6); mk*=1-g.top
    if n=='fl': lb=np.argmin(sd,0); seam=np.zeros((h,w),bool); seam[:,1:]=(lb[:,1:]!=lb[:,:-1])&(np.minimum(lb[:,1:],lb[:,:-1])==0)
    if n=='fl': eye=(Y+b[1]>640)&(Y+b[1]<664)&(X+b[0]>618)|(X+b[0]>685)&(Y+b[1]>812); mk=np.where(eye,0,mk).astype(np.float32);
    # what is behind: joined along each row from both sides
    bad=ndi.binary_dilation(mk>.02,iterations=2)
    if n=='i1': bad|=ndi.binary_dilation(mk>.02,iterations=8)&(Y+b[1]>228)&(Y+b[1]<257)
    F=g.src.copy(); xs=np.arange(w)
    if n=='fl': bad&=~eye
    for y in range(h):
        k=~bad[y]
        if n=='fl' and y+b[1]<640: k=k|seam[y]
        if k.any() and (~k).any():
            xx_=xs[~k]
            if n in('i1','i3','fl'):      # each side runs on under the strand, meeting in the middle
                kk=xs[k]; j=np.clip(np.searchsorted(kk,xx_),1,len(kk)-1); u=np.clip((xx_-kk[j-1])/np.maximum(kk[j]-kk[j-1],1),0,1); u=u*u*(3-2*u); xx_=kk[j-1]+u*(kk[j]-kk[j-1])
            sv=g.src[y,k]
            if n=='fl':     # quiet skin colour beside the strand, no streaks from marks that end at it
                kk=xs[k]; cut=np.where(np.diff(kk)>1)[0]; sv=sv.copy()
                for q in cut:
                    if kk[q]+1<w and q>0 and q+9<len(kk):
                        if not seam[y,kk[q]]: sv[q]=np.median(g.src[y,kk[max(0,q-7):q+1]],0)
                        if not seam[y,kk[q+1]]: sv[q+1]=np.median(g.src[y,kk[q+1:q+10]],0)
            for c in range(4): F[y,~k,c]=np.interp(xx_,xs[k],sv[:,c])
    F=np.where(bad[...,None],ndi.gaussian_filter(F,(1.2,0,0)),F)
    if n=='ou':
        xx,yy=X+b[0],Y+b[1]; wide=ndi.binary_dilation(mk>.02,iterations=7)&(xx>1058)&(g.top<.02); F[bad|wide]=0
        zz=bad&(yy<514)&(xx<1058+(yy-495)*.62); F[zz]=(np.array([.004,.03,.045,1])*np.clip((513-yy)/14,0,1)[...,None])[zz]
        z=(xx>1115)&(xx<1146)&(yy>622)&(yy<656); F[z]=np.roll(g.src,(23,-26),(0,1))[z]
    if n=='i1':     # the headband goes on behind the curl
        xl,xr=750,838; y0,y1=226-b[1],290-b[1]; ys=np.arange(y0,y1)
        for x in range(xl+1,xr):
            u=(x-xl)/(xr-xl); e_=BAND*u**1.6; z=bad[ys,x-b[0]]
            for cc in range(4): F[ys[z],x-b[0],cc]=((1-u)*np.interp(ys-e_,np.arange(h),g.src[:,xl-b[0],cc])+u*np.interp(ys-e_+BAND,np.arange(h),g.src[:,xr-b[0],cc]))[z]
    if n=='fl':     # skin under the strands: smooth surface from all sides; marks and the mouth do not bleed in
        from scipy.sparse import coo_matrix; from scipy.sparse.linalg import splu
        yy,xx=Y+b[1],X+b[0]; lum=g.src[...,:3].mean(-1); un=bad&~(seam&(yy<600))|((yy>505)&~bad&(lum<ndi.median_filter(lum,13)-.03)&(ndi.distance_transform_edt(~bad)<12)&(xx>575))|((yy>806)&(yy<846)&(xx>676)&~bad)
        un[0]=un[-1]=False; un[:,0]=False; un[:,-1]=False; ed=un.copy(); ed[:,-2]=False; un=ed
        idx=-np.ones((h,w),int); idx[un]=np.arange(un.sum()); m_=int(un.sum()); py,px=np.where(un); rhs=np.zeros((m_,4)); R_,C_=[],[]
        for dy_,dx_ in((0,1),(0,-1),(1,0),(-1,0)):
            j=idx[py+dy_,px+dx_]; q=j>=0; R_.append(np.where(q)[0]); C_.append(j[q]); rhs[~q]+=g.src[py[~q]+dy_,px[~q]+dx_]
        R_=np.concatenate(R_); C_=np.concatenate(C_); A=coo_matrix((np.r_[np.full(m_,4.),-np.ones(len(R_))],(np.r_[np.arange(m_),R_],np.r_[np.arange(m_),C_])),(m_,m_)).tocsc()
        sol=np.zeros((h,w,4),np.float32); sol[un]=splu(A).solve(rhs); z=bad&un; F[z]=sol[z]
    if n=='tl': F[bad]=0; F[ndi.binary_dilation(mk>.02,iterations=6)&(X+b[0]<345)]=0
    if n=='lf':
        xx,yy=X+b[0],Y+b[1]; wide=ndi.binary_dilation(mk>.02,iterations=6); zone=(xx<268)|((yy>495)&(xx<290)); F[wide&zone&(yy<568)]=0; F[bad&(yy<578)]=0
        # jacket edge under the first strand: carried over from clean columns on both sides
        k=np.where(~bad[590-b[1]])[0]+b[0]; xl=k[k<205].max()-3; xr=k[k>205].min()+3; y0,y1=555-b[1],630-b[1]
        col=lambda x: g.src[:,x-b[0]]; top=lambda x: y0+int(np.argmax(col(x)[y0:y1,3]>.5)); tl_,tr_=top(xl),top(xr); print('edge',xl,tl_+b[1],xr,tr_+b[1]); ys=np.arange(y0,y1)
        for x in range(xl+1,xr):
            u=(x-xl)/(xr-xl); e_=tl_*(1-u)+tr_*u; c=np.zeros((len(ys),4),np.float32)
            for cc in range(4): c[:,cc]=(1-u)*np.interp(ys-e_+tl_,np.arange(h),col(xl)[:,cc])+u*np.interp(ys-e_+tr_,np.arange(h),col(xr)[:,cc])
            z=bad[ys,x-b[0]]; F[ys[z],x-b[0]]=c[z]
        F[(xx>279)&(xx<290)&(yy>500)&(yy<512)]=0
        # jacket edge behind the third strand
        e_=594+(xx-266)*17/30; al=np.clip(yy-e_+.5,0,1)[...,None]; z=bad&(xx>=264)&(xx<=300)&(yy>=588)&(yy<614); low=np.broadcast_to(F[615-b[1]][None],F.shape); F[z]=(low*al)[z]
    # only where strands really move; the root stays joined with the hair
    mv=np.sqrt(sum(a*a+c*c for a,c in g.f[:2])); live=np.clip((mv-.15)/.6,0,1)[...,None]
    if n=='lf': live=np.maximum(live,((xx>279)&(xx<290)&(yy>500)&(yy<512)|(wide&zone&(mk<.02)&(yy<568)))[...,None])
    if n=='ou': live=np.maximum(live,((wide&(yy>470))|z)[...,None])
    g.rest=F*live+g.src*(1-live); m=mk[...,None]; g.spr=(g.src*(1-g.dk)+np.array([.01,.03,.05,1],np.float32)*g.dk if n=='i1' else g.src)*m; g.m=mk; g.mv=mv
    if g.own: lab=np.argmin(sd,0); g.part=[g.spr*(ndi.gaussian_filter((lab==k).astype(np.float32),1.2) if n=='fl' else (lab==k))[...,None] for k in range(len(names))]
    return g
G={n:build(n) for n in GR}
def patch(n,t):
    g=G[n]; a=2*np.pi*t/T0; c=[np.cos(a),np.sin(a),np.cos(1.5*a),np.sin(1.5*a)]
    def warp(s,f):
        fx=sum(k*v[0] for k,v in zip(c,f)); fy=sum(k*v[1] for k,v in zip(c,f)); qx,qy=g.X,g.Y
        for _ in range(3): qx,qy=g.X-ndi.map_coordinates(fx,[qy,qx],order=1,mode='nearest'),g.Y-ndi.map_coordinates(fy,[qy,qx],order=1,mode='nearest')
        return np.stack([ndi.map_coordinates(s[...,k],[qy,qx],order=3,mode='nearest') for k in range(4)],-1)
    if g.rest is None: return np.clip(warp(g.src,g.f),0,1)
    # strands side by side each move on their own, so no edge is drawn twice between them
    k=np.clip(sum(warp(p,f) for p,f in zip(g.part,g.own)) if g.own else warp(g.spr,g.f),0,1)
    if g.top is not None: k=k*(1-g.top[...,None])
    # soft cut edges must not let the filled part shine through where nothing moves
    o=k+g.rest*(1-k[...,3:]); return np.clip(o,0,1)
if __name__=='__main__':
    bg=np.load('bg.npy',mmap_mode='r'); I=[]
    for n,g in G.items():
        b=g.b; B=bg[b[1]:b[3],b[0]:b[2]].astype(np.float32); c=lambda p:p[...,:3]+B*(1-p[...,3:])
        row=[c(g.src),c(g.src if g.rest is None else g.rest)]+[c(patch(n,t)) for t in(0,2,4,6)]
        o=(np.clip(np.hstack(row),0,1)*255).astype(np.uint8); im=Image.fromarray(o); z=2; im.resize((im.width*z,im.height*z),Image.LANCZOS).save(f'hp_{n}.png'); print(n,im.size,'max move',max(float(np.abs(patch(n,t)-g.src).max()) for t in(0,)))
