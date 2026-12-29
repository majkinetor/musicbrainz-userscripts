# only after repainting: writes the layers of a Krita file to art/layers/. python from_krita.py <file.kra>
import sys,zipfile,re,numpy as np
from pathlib import Path
from multiprocessing import Pool
from PIL import Image
W,H=3555,2358; OUT=Path(__file__).resolve().parent.parent/'art'/'layers'
def lzf(s,n):
    o=bytearray(); i=0; L=len(s)
    while i<L:
        c=s[i]; i+=1
        if c<32: o+=s[i:i+c+1]; i+=c+1
        else:
            l=c>>5
            if l==7: l+=s[i]; i+=1
            r=len(o)-((c&31)<<8)-s[i]-1; i+=1; l+=2
            if r+l<=len(o): o+=o[r:r+l]
            else:
                p=o[r:]; o+=(p*(l//len(p)+1))[:l]
    return bytes(o)
def one(a):
    kra,k,name,fn,x0,y0=a; z=zipfile.ZipFile(kra); d=z.read(fn); im=np.zeros((H,W,4),np.uint8)
    try: df=z.read(fn+'.defaultpixel')
    except KeyError: df=b'\0'*4
    if df[3]: im[:]=np.frombuffer(df,np.uint8)
    p=0; h={}
    while 1:
        e=d.index(b'\n',p); t=d[p:e].decode().split(); p=e+1; h[t[0]]=int(t[1])
        if t[0]=='DATA': break
    assert h['PIXELSIZE']==4
    for _ in range(h['DATA']):
        e=d.index(b'\n',p); tx,ty,_c,n=d[p:e].decode().split(','); p=e+1; n=int(n); b=d[p:p+n]; p+=n
        t=np.frombuffer(lzf(b[1:],16384),np.uint8).reshape(4,64,64).transpose(1,2,0) if b[0] else np.frombuffer(b[1:],np.uint8).reshape(64,64,4)
        X,Y=int(tx)+x0,int(ty)+y0; a0,b0,a1,b1=max(X,0),max(Y,0),min(X+64,W),min(Y+64,H)
        if a1>a0 and b1>b0: im[b0:b1,a0:a1]=t[b0-Y:b1-Y,a0-X:a1-X]
    im=im[...,[2,1,0,3]]; f=OUT/f'{k:02d}_{name.replace(" ","_")}.new'; Image.fromarray(im).save(f,'WEBP',lossless=True,exact=True,quality=60,method=4); return f
if __name__=='__main__':
    kra=sys.argv[1]; x=zipfile.ZipFile(kra).read('maindoc.xml').decode(); root=[n for n in zipfile.ZipFile(kra).namelist() if '/layers/layer' in n][0].split('/layers/')[0]; OUT.mkdir(exist_ok=True)
    g=lambda s,k:re.search(r'\b'+k+r'="([^"]*)"',s)[1]
    J=[(kra,i,g(s,'name'),f"{root}/layers/{g(s,'filename')}",int(g(s,'x')),int(g(s,'y'))) for i,s in enumerate(s for s in re.findall(r'<layer [^>]*>',x) if 'nodetype="paintlayer"' in s)]
    with Pool(8) as p: F=p.map(one,J,1)
    for f in OUT.glob('*.webp'): f.unlink()                 # the old ones go only when all the new ones are there
    for f in F: print(f.replace(f.with_suffix('.webp')).name)
