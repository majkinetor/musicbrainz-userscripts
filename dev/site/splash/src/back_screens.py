# complete screens (nothing cut out for the hair) drawn on a given wall crop; returns colour + coverage
import os,sys,numpy as np
from scipy import ndimage as ndi
from shapes import smooth,poly
from screen_art import warp
import screen_art as ui
K=3
def full(wall):
    H,W=wall.shape[:2]; h,w=600,630; hc=np.array((.36,.95,.93),np.float32); g=ndi.gaussian_filter
    ptop=([(24,26),(60,9),(95,1),(130,0),(168,4)],[(32,62),(60,48),(100,36),(130,35),(166,41)])
    mn=([(5,122),(9,96),(30,74),(60,58),(100,50),(130,53),(158,64)],[(33,150),(36,130),(46,111),(75,92),(110,83),(130,82),(150,86)])
    tl=([(5,122),(12,135),(22,143),(34,149),(62,153)],[(5,128),(9,146),(20,165),(38,182),(58,185)])
    shape=lambda q: poly(list(map(tuple,smooth(q[0])))+list(map(tuple,smooth(q[1])))[::-1])[:h,:w]
    Mt,Mm,Ml=map(shape,(ptop,mn,tl)); C=wall[:h,:w].astype(np.float32).copy()
    Y=np.mgrid[0:h,0:w][0]/K; scan=(.5+.5*np.sin(Y*K*2*np.pi/9))[...,None]; ee=np.zeros((h,w),np.float32)
    for M,t in((Ml,np.array((.30,.52,.56))*.9),(Mm&~Ml,np.array((.24,.52,.58))),(Mt,np.array((.22,.50,.57)))):
        a=g(M.astype(np.float32),.4*K)[...,None]; C=C*(1-a)+(C*t+hc*(.05+.02*scan))*a
        ee=np.maximum(ee,g((ndi.binary_dilation(M,iterations=3)^ndi.binary_erosion(M,iterations=2)).astype(np.float32),.35*K))
    tb=ui.bot(); big=np.zeros((H,W,3),np.float32)
    for tex,q,M in((ui.top(),ptop,Mt),(tb[:,470:],mn,Mm),(tb[:,:470],tl,Ml)):
        O=warp(big,tex,*q)[:h,:w]; al=np.clip(O[...,3]*1.15,0,1)*g(M.astype(np.float32),.3*K); rgb=O[...,:3]/np.maximum(O[...,3:],1e-3)
        C=C*(1-al[...,None])+(rgb*.93+.07)*al[...,None]; C+=(g(al,1.6*K)*M*.18)[...,None]*hc
    A=Mt|Mm|Ml; C+=(g(ee,2.5*K)*.25)[...,None]*hc*A[...,None]; e=(ee*.95)[...,None]; C=C*(1-e)+(hc*.62+.30)*e
    l=C.mean(-1,keepdims=True); return np.clip(l+(C-l)*1.06,0,1),A,np.maximum(g(A.astype(np.float32),1.2),np.clip(ee,0,1))
