import sys,json,time,importlib,multiprocessing as mp,os
from make import one
def go(p):
    t=time.time();s=one('w_bones',[p]);open(f'mkb/{p}.json','w').write(s);print(p,round(time.time()-t),flush=True)
if __name__=='__main__':
    import w_bones;os.makedirs('mkb',exist_ok=True);K=sys.argv[1:] or w_bones.P
    [go(k) for k in K]
