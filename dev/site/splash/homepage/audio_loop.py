# 32 bars (61.44 s, 125 BPM) of the track from 4:38 as a seamless loop -> loop.wav, and the page's file: the loop with half a second of itself before and after it, so that the encoder's padding never plays
# audio_loop.py <track> <out folder>
import sys,subprocess,numpy as np
SR=48000; BAR=1.92; S0=145*BAR; L=32*BAR; X=BAR                      # start 278.4 s (a bar line), length, crossfade: the last bar
src,out=sys.argv[1:3]
x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',src,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True,check=True).stdout,np.float32).reshape(-1,2)
n=lambda t:round(t*SR); a=n(S0); l=n(L); f=n(X)
y=x[a:a+l].copy(); pre=x[a-f:a]; end=y[-f:].copy()                      # the bar before the start fades in under the last bar
c=float((pre*end).sum()/np.sqrt((pre**2).sum()*(end**2).sum())); u=np.linspace(0,1,f)[:,None]; u=u*u*(3-2*u); i,o=u,1-u; k=1/np.sqrt(i*i+o*o+2*max(c,0)*i*o); y[-f:]=end*o*k+pre*i*k
print('alike',round(c,3),'peak',np.abs(y).max()); w=lambda z,*p:subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ac','2','-ar',str(SR),'-i','-',*p],input=z.astype(np.float32).tobytes(),check=True)
g=min(1,.97/np.abs(y).max()); y=y*g; w(y,'-c:a','pcm_s24le',out+'/loop.wav'); h=n(.5); w(np.concatenate([y[-h:],y,y[:h]]),'-c:a','libmp3lame','-b:a','160k',out+'/loop.mp3')
r=lambda z:20*np.log10(np.sqrt((z**2).mean())+1e-9); z=np.concatenate([y,y]); q=n(.1); print('level round the seam, per .24 s',[round(float(r(z[l+n(t):l+n(t+.24)])),1) for t in np.arange(-1.92,1.92,.24)])
d=np.abs(np.diff(z,axis=0)).max(1); print('jump at the seam',d[l-1],'typical max',np.percentile(d[l-SR:l+SR],99))
