# the painted mouths for the words -> mouths.npy (as painted, lips pressed = b, open = a)
import numpy as np
from PIL import Image,ImageDraw
H=np.load('her.npy',mmap_mode='r'); k=3555/2000; b=(600,700,920,900)
A,B=[Image.open(f'../art/mouth_{n}.webp').convert('RGB').resize((320,200),3,box=[v/k for v in b]) for n in('a','b')]
O=Image.fromarray((np.clip(H[700:900,600:920,:3],0,1)*255).astype(np.uint8)); np.save('mouths.npy',np.stack([np.asarray(i) for i in(O,B,A)]))
z=11; W=160
for n,i in zip('OBA',(O,B,A)):
    c=i.crop((75,105,235,180)).resize((W*z,75*z),3); d=ImageDraw.Draw(c)
    for x in range(680,835,10): d.line([((x-675)*z,0),((x-675)*z,75*z)],fill=(255,60,60) if x%50==0 else (150,90,90)); d.text(((x-675)*z+2,0),str(x),fill=(255,255,0))
    for y in range(810,880,10): d.line([(0,(y-805)*z),(W*z,(y-805)*z)],fill=(150,90,90)); d.text((0,(y-805)*z),str(y),fill=(255,255,0))
    c.save(f'm3{n}.png')
