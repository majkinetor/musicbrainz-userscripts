# where things lie on the canvas. The first version of the painting was 3555 x 2358 and every moving part is measured in it ("figure frame");
# in the extended painting she, the robots and the hologram lie FX, FY further, the strings and the torn wall SX_, SY_ further ("string frame"), the screens behind her QX, QY further
import numpy as np
CW,CH=3700,2358; W,H=3555,2358; FX,FY=392,3; SX_,SY_=144,-1; QX,QY=182,63
NW_,NH_=1812,1202; sx,sy=NW_/W,NH_/H            # size of the figure frame in the video, before the edges are cut
LX=int(FX*sx); NW=LX+int((CW-FX)*sx)            # video px left of the figure frame; all of it
OW,OH=1848,1178; ox,oy=18-LX,12                 # video, and where it starts in the figure frame
sox,soy=ox+(FX-SX_)*sx,oy+(FY-SY_)*sy           # the same in the string frame
qox,qoy=ox+(FX-QX)*sx,oy+(FY-QY)*sy             # and in the frame of the screens
def part(a,dx,dy,edge=True):                    # wide picture -> the old size, seen from dx, dy
    a=np.asarray(a); t=max(-dy,0); a=a[max(dy,0):,dx:dx+W][:H-t]; p=((t,H-t-a.shape[0]),(0,W-a.shape[1]))+((0,0),)*(a.ndim-2)
    return np.pad(a,p,'edge') if edge else np.pad(np.pad(a,(p[0],(0,0))+p[2:],'edge'),((0,0),p[1])+p[2:])
fig=lambda a,edge=True:part(a,FX,FY,edge); strf=lambda a,edge=True:part(a,SX_,SY_,edge)
def scaled(a):                                  # wide picture -> video size, the same pixel grid as the figure frame; column LX is column 0 of the figure frame
    from PIL import Image
    a=np.pad(np.asarray(a,np.float32),((0,FY),(0,0),(0,0)),'edge'); x=FX-LX/sx
    return np.stack([np.asarray(Image.fromarray(a[...,c]).resize((NW,NH_),Image.LANCZOS,box=(x,FY,min(x+NW/sx,CW),FY+H))) for c in range(a.shape[-1])],-1)
