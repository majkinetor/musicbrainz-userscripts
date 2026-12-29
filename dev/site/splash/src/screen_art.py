# flat UI textures for the two background holograms (RGBA float, luminous colours)
from PIL import Image,ImageDraw,ImageFont
import numpy as np
from scipy import ndimage as ndi
from shapes import smooth,H,W,K
def F(n,s): return ImageFont.truetype(n,s)
def top():
    w,h=1500,430; im=Image.new('RGBA',(w,h),(0,0,0,0)); d=ImageDraw.Draw(im)
    pk=(255,150,215,255); wh=(235,255,250,255); mu=(170,225,225,255)
    d.rounded_rectangle((60,34,760,122),44,outline=pk,width=8); d.ellipse((92,56,128,92),outline=wh,width=6); d.line((124,88,140,104),fill=wh,width=7)
    d.text((165,50),'Search MusicBrainz',font=F('segoeuib.ttf',46),fill=mu)
    d.rounded_rectangle((590,50,740,106),28,fill=(255,150,215,120)); d.text((612,54),'Artist',font=F('segoeuib.ttf',36),fill=wh)
    cols=[(255,130,205),(190,150,255),(255,180,90),(110,235,170),(255,120,140),(140,160,255),(90,210,255),(190,235,90),(240,190,130)]
    for i,c in enumerate(cols):
        x=80+i*76; y=150
        if i in(0,6): d.rounded_rectangle((x,y,x+46,y+46),9,outline=c+(255,),width=7); d.ellipse((x+15,y+15,x+31,y+31),fill=c+(255,))
        elif i in(1,7): d.ellipse((x+10,y,x+36,y+24),outline=c+(255,),width=7); d.arc((x,y+22,x+46,y+68),180,360,fill=c+(255,),width=7)
        elif i in(4,): d.ellipse((x,y,x+46,y+46),outline=c+(255,),width=7); d.ellipse((x+17,y+17,x+29,y+29),fill=c+(255,))
        elif i==3: d.line((x+14,y+38,x+14,y+4,x+42,y,x+42,y+34),fill=c+(255,),width=7); d.ellipse((x,y+30,x+18,y+46),fill=c+(255,)); d.ellipse((x+28,y+26,x+46,y+42),fill=c+(255,))
        elif i in(5,8):
            for k in range(3): d.line((x,y+6+k*17,x+46,y+6+k*17),fill=c+(255,),width=8)
        else: d.polygon([(x,y),(x+26,y),(x+46,y+24),(x+24,y+46),(x,y+24)],outline=c+(255,),width=7)
    d.text((62,214),'Starred entities',font=F('segoeuib.ttf',50),fill=wh)
    for i,(x,ww) in enumerate([(62,190),(272,150),(442,210),(672,120)]): d.rounded_rectangle((x,292,x+ww,342),25,outline=cols[i]+(255,),width=6); d.line((x+30,317,x+ww-30,317),fill=mu,width=9)
    for i,(x,ww) in enumerate([(62,130),(212,230),(462,160)]): d.rounded_rectangle((x,360,x+ww,406),23,outline=cols[i+4]+(255,),width=6); d.line((x+30,383,x+ww-30,383),fill=mu,width=9)
    # covers
    for i,x in enumerate((850,1030)):
        d.rounded_rectangle((x,50,x+155,205),12,fill=[(120,200,210,150),(255,180,90,150)][i],outline=wh,width=6); d.ellipse((x+28,78,x+127,177),outline=wh,width=7); d.ellipse((x+65,115,x+90,140),fill=wh)
        d.line((x,238,x+150,238),fill=wh,width=12); d.line((x,268,x+100,268),fill=mu,width=9)
    for k in range(3): d.line((850,320+k*34,1180-k*50,320+k*34),fill=mu,width=10)
    # EH logo
    cx,cy=1350,150; R=88
    def rot(x,y,a=-15): 
        a=np.radians(a); return (cx+x*np.cos(a)-y*np.sin(a),cy+x*np.sin(a)+y*np.cos(a))
    pts=[rot(118*np.cos(t),32*np.sin(t)) for t in np.linspace(np.pi,2*np.pi,40)]; d.line(pts,fill=(255,160,100,255),width=12)
    d.polygon([(cx-4,cy-R),(cx-78,cy-42),(cx-78,cy+42),(cx-4,cy+R)],fill=(240,120,200,255)); d.polygon([(cx+4,cy-R),(cx+78,cy-42),(cx+78,cy+42),(cx+4,cy+R)],fill=(255,160,100,255))
    pts=[rot(118*np.cos(t),32*np.sin(t)) for t in np.linspace(0,np.pi,40)]; d.line(pts,fill=(255,225,120,255),width=13)
    d.text((1232,262),'Event',font=F('segoeuib.ttf',58),fill=wh); d.text((1232,322),'Horizon',font=F('segoeuib.ttf',58),fill=wh)
    return np.asarray(im).astype(np.float32)/255
def bot():
    # u runs along the ring: tail (left) ... right end behind the hair
    w,h=2000,430; im=Image.new('RGBA',(w,h),(0,0,0,0)); d=ImageDraw.Draw(im)
    wh=(235,255,250,255); mu=(170,225,225,255); vi=(195,170,255,255); gr=(120,240,170,255); am=(255,190,100,255)
    # toolbar, two groups of icon buttons
    for i,c in enumerate((vi,am)):
        x=520+i*165; d.rounded_rectangle((x,90,x+110,200),18,outline=c,width=8); d.ellipse((x+33,123,x+77,167),outline=c,width=8)
        d.rounded_rectangle((x,235,x+110,345),18,outline=gr if i else wh,width=8); d.line((x+28,290,x+50,315,x+86,265),fill=gr if i else wh,width=9)
    f=F('segoeuib.ttf',38)
    d.text((860,34),'Tracklist',font=F('segoeuib.ttf',44),fill=wh)
    for r in range(4):
        y=100+r*76; d.rounded_rectangle((860,y,1560,y+62),12,outline=(150,225,225,190),width=5)
        d.text((880,y+6),str(r+1),font=f,fill=am); d.line((925,y+31,925+[270,340,220,300][r],y+31),fill=wh,width=12)
        d.rounded_rectangle((1320,y+14,1430,y+48),17,fill=[(120,240,170,220),(195,170,255,220),(120,240,170,220),(255,190,100,220)][r]); d.line((1455,y+31,1535,y+31),fill=mu,width=10)
    d.rounded_rectangle((1610,40,1900,400),16,outline=wh,width=7); d.text((1635,54),'Credits',font=f,fill=vi)
    for k in range(6): d.line((1635,130+k*42,1635+[220,160,240,120,200,150][k],130+k*42),fill=[wh,mu][k%2],width=11)
    # tail: log
    d.text((60,60),'Log',font=F('segoeuib.ttf',48),fill=am)
    for k in range(6): d.ellipse((62,140+k*42,78,156+k*42),fill=[gr,gr,am,gr,gr,vi][k]); d.line((95,148+k*42,95+[230,180,260,150,220,190][k],148+k*42),fill=mu,width=10)
    return np.asarray(im).astype(np.float32)/255
def warp(C,tex,topc,botc,mirror=False,alpha=1.):
    """map a flat texture on the band between two curves; returns light rgb + alpha"""
    h,w=tex.shape[:2]; n=700; hh=170
    def res(c):
        q=smooth(c); d=np.r_[0,np.cumsum(np.hypot(*np.diff(q,axis=0).T))]; t=np.linspace(0,d[-1],n); return np.c_[np.interp(t,d,q[:,0]),np.interp(t,d,q[:,1])]
    a,b=res(topc),res(botc); O=np.zeros((H,W,4),np.float32); cn=np.zeros((H,W),np.float32)
    N=2400; M_=560; u=np.linspace(0,n-1,N); v=np.linspace(0,1,M_)
    ax=np.c_[np.interp(u,np.arange(n),a[:,0]),np.interp(u,np.arange(n),a[:,1])]; bx=np.c_[np.interp(u,np.arange(n),b[:,0]),np.interp(u,np.arange(n),b[:,1])]
    p=(ax[None]*(1-v[:,None,None])+bx[None]*v[:,None,None])*K
    ix=np.clip(p[...,0].round().astype(int),0,W-1); iy=np.clip(p[...,1].round().astype(int),0,H-1)
    t=ndi.map_coordinates; vv,uu=np.meshgrid(v*(h-1),np.linspace(0,w-1,N),indexing='ij')
    pre=np.dstack([tex[...,:3]*tex[...,3:],tex[...,3:]]); pre=ndi.gaussian_filter(pre,(1.2,1.2,0))
    smp=np.dstack([t(pre[...,c],[vv,uu],order=1) for c in range(4)])
    fi=(iy*W+ix).ravel(); cn=np.bincount(fi,minlength=H*W).reshape(H,W)
    for c in range(4): O[...,c]=np.bincount(fi,smp[...,c].ravel(),minlength=H*W).reshape(H,W)/np.maximum(cn,1)
    return O
if __name__=='__main__':
    for n,f in(('uitop',top),('uibot',bot)):
        a=f(); bg=np.array([.07,.25,.3]); Image.fromarray(((a[...,:3]*a[...,3:]+bg*(1-a[...,3:]))*255).astype(np.uint8)).save(n+'.png')
