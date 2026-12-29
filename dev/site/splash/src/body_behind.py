# what lies behind the microphone tip, for gpu_final.py: colours of the collar around it carried on smoothly
import numpy as np
from scipy import ndimage as ndi
from PIL import Image
B=np.load('hb2/body.npy').copy(); al=np.max([np.load(f'hb2/{i:03d}.npy')[...,3] for i in range(0,480,40)],0)
y0,y1,x0,x1=398,470,285,440; a=al[y0:y1,x0:x1]; b=B[y0:y1,x0:x1]; hole=ndi.binary_dilation(a>.01,iterations=2)
i=ndi.distance_transform_edt(hole,return_distances=False,return_indices=True); z=b[i[0],i[1]].astype('f8')
for n in range(6000): p=np.pad(z,((1,1),(1,1),(0,0)),'edge'); m=(p[:-2,1:-1]+p[2:,1:-1]+p[1:-1,:-2]+p[1:-1,2:])/4; z[hole]=m[hole]
yy,xx=np.mgrid[y0:y1,x0:x1]; k=np.clip((xx-328)/12,0,1)*np.clip((x1-xx)/40,0,1)*np.clip((yy-y0)/10,0,1)
B[y0:y1,x0:x1]=b+(z-b)*(k*ndi.gaussian_filter(hole.astype('f4'),.7))[...,None]; np.save('body_sway.npy',B.astype(np.float32))
c=np.s_[393:493,261:411]; Image.fromarray((np.hstack([B[c][...,:3]]).clip(0,1)*255).astype('u1')).resize((900,600),0).save('insp.png')
