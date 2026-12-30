# The strip under the video: its bottom mirrored downwards, more and more blurred and darker, dissolving into the stars. The video itself stays whole.
# edge.py <docs/assets/video>, after poster-music-wide.webp is made (make.sh does both).
import numpy as np; from PIL import Image; from scipy.ndimage import gaussian_filter as g
import sys; O=sys.argv[1]+'/'; H=100
a=np.asarray(Image.open(O+'poster-music-wide.webp').convert('RGB').resize((2216,1178),Image.LANCZOS)).astype(np.float32)[-420:]
m=np.concatenate([a,a[::-1]])                                              # the join is row 420
S=[0,3,7,14,26,44]; B=[g(m,(s,s,0),mode='nearest')[420:420+H] for s in S]
t=np.linspace(0,1,H)[:,None,None]; lv=np.clip(t**.6*1.15,0,1)*(len(S)-1); o=np.zeros((H,2216,3),np.float32)
for i,b in enumerate(B): o+=b*np.clip(1-abs(lv-i),0,1)
o=o*(1-t)**2.2+np.array([5,13,27])*(1-(1-t)**2.2)                       # and into shadow
al=(1-np.clip((t-.45)/.55,0,1)**2*(3-2*np.clip((t-.45)/.55,0,1)))*255
o+=np.random.default_rng(1).uniform(-.8,.8,(H,2216,1))                     # against bands
Image.fromarray(np.clip(np.concatenate([o,np.broadcast_to(al,(H,2216,1))],2)+.5,0,255).astype(np.uint8),'RGBA').save(O+'edge-wide.webp',quality=88,method=6)
