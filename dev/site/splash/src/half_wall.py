# runs a script of this folder with the wall at half its brightness and nothing else changed: half_wall.py <script> <arguments>. str_under.npy (the wall with the painted specks round the strings) comes from the normal build. The difference to the normal picture is exactly the wall that can be seen (see_wall.py)
import sys,os,runpy,numpy as np
HALF=.5; _load=np.load
def load(f,*a,**k):
    n=os.path.basename(str(f))
    if n in('bg.npy','bgs.npy','bgn.npy','bgw.npy','und.npy','str_under.npy'): a=_load(f); return (a*a.dtype.type(HALF)).astype(a.dtype)
    return _load(f,*a,**k)
np.load=load; sys.argv=sys.argv[1:]; sys.path[0]=os.path.dirname(os.path.abspath(sys.argv[0])); runpy.run_path(sys.argv[0],run_name='__main__')
