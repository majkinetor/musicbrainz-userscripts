# light blue area of the vest design (stars stay inside), crop box in full size pixels; paths through its middle
import numpy as np
from PIL import Image,ImageDraw
from scipy import ndimage as ndi
from skimage.graph import route_through_array
B=(640,860,1340,1860)
def build():
    r=np.asarray(Image.open('rest.png').convert('RGB').crop(B)).astype(np.float32)/255
    g=ndi.gaussian_filter(r,(1,1,0)); R,G,Bl=g[...,0],g[...,1],g[...,2]
    im=Image.new('L',(700,1000)); ImageDraw.Draw(im).polygon([(292,95),(365,150),(352,300),(440,350),(515,470),(515,560),(470,645),(495,690),(495,775),(556,800),(556,845),(530,880),(500,850),(500,830),(430,775),(330,825),(150,840),(140,790),(330,770),(415,720),(425,660),(405,645),(435,560),(425,480),(305,362),(270,460),(140,600),(85,595),(85,560),(200,460),(280,280)],fill=1); P=np.array(im)>0
    c=P&(Bl>.275)&(Bl-R>.13)
    im=Image.new('L',(700,1000)); ImageDraw.Draw(im).polygon([(432,632),(468,628),(476,664),(440,668)],fill=1); c|=np.array(im)>0
    c=ndi.binary_opening(ndi.binary_closing(c,iterations=2),iterations=2); lb,n=ndi.label(c); sz=np.bincount(lb.ravel()); sz[0]=0; print('parts',sorted(sz)[::-1][:5]); c=lb==sz.argmax(); c=ndi.binary_fill_holes(c)
    D=ndi.distance_transform_edt(c); np.save('band.npy',c)
    ends=dict(top=(318,118),left=(120,572),low=(166,815),tail=(540,850))
    cost=np.where(c,1/(np.maximum(D,1)/20)**1.6,1e4)
    def sn(p): d=ndi.distance_transform_edt(~c,return_indices=True)[1]; return d[0][p[1],p[0]],d[1][p[1],p[0]]
    paths={}
    for k in('left','low','tail'):
        q,_=route_through_array(cost,sn(ends['top']),sn(ends[k]),geometric=True); q=np.array(q,float)[:,::-1]; q=ndi.gaussian_filter1d(q,16,axis=0,mode='nearest')
        d=np.r_[0,np.cumsum(np.hypot(*np.diff(q,axis=0).T))]; s=np.arange(0,d[-1],1.); q=np.c_[np.interp(s,d,q[:,0]),np.interp(s,d,q[:,1])]; paths[k]=q; w=D[q[:,1].round().astype(int),q[:,0].round().astype(int)]; print(k,len(q),'half width',w[::60].round())
    np.savez('paths.npz',**paths)
    o=(r*255).astype(np.uint8).copy(); e=c&~ndi.binary_erosion(c,iterations=2); o[e]=(255,255,0); o=Image.fromarray(o); d=ImageDraw.Draw(o)
    for k,cl in(('left','red'),('low','lime'),('tail','magenta')): d.line([tuple(p) for p in paths[k]],fill=cl,width=3)
    o.save('st3.png')
if __name__=='__main__': build()
