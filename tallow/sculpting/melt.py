# creatures made of loose shapes -> whole ones. Every shape becomes a distance field, shapes run into each other where
# they touch, and the result is one skin per moving part. python melt.py [names]
import json,sys,numpy as np,igl,time,multiprocessing as mp
from sdf import F
from out import dec
from make import pack
from folk_ import PEOPLE
MORE=dict(fram=2.4,skate=2.8,champ=1.5,lampmoth=1.4,whale=3.6,ratking=1.6,grafter=1.6,btoad=1.4,strong=4,mill=1.5,bigcap=3.6,yeti=4.2,captain=4.4,jack=1.6,clog=1.5,hornet=1.5,mouth=1.7,king=4.8,herd=1.5,ram=1.3,bloom=4.2,tree=5,arch=1.25,nobody=1.2,stove=3.6,keeper=1.3,chand=3.2,dipper=1.3,chook=1.3,ferry=1.2,gard=1.6,stag=4,mayor=7,owl=4,crab=3.6,eel=3.4,p_smith=2,neigh=1.7,baker=1.8,picker=1.8,shearer=1.8,fiddler=1.8,lampman=1.8,graftm=1.9,clerk=1.3,hood=1.15,ringer=1.15,shorn=1.2,pyre=1.2,gander=2.1)
HD=('h','h2','h3','h4','h5')
def tidy(v,i):
    v=np.array(v,float).reshape(-1,3);t=np.array(i if i else range(len(v))).reshape(-1,3);u,inv=np.unique(np.round(v,3),axis=0,return_inverse=True);inv=inv.ravel();t=inv[t];t=t[(t[:,0]!=t[:,1])&(t[:,1]!=t[:,2])&(t[:,0]!=t[:,2])];return u,t
def info(v,t):
    a,b,c=v[t[:,0]],v[t[:,1]],v[t[:,2]];n=np.cross(b-a,c-a);A=np.linalg.norm(n,axis=1).sum()/2;V=abs(np.einsum('ij,ij->i',a-v.mean(0),n).sum()/6)
    e=np.sort(np.concatenate([t[:,[0,1]],t[:,[1,2]],t[:,[2,0]]]),1);_,k=np.unique(e,axis=0,return_counts=True);return A,V,3*V/max(A,1e-9),(k==1).any()
def part(name,q,budget,i=0):
    drop,fn,col_,h_=PEOPLE.get((name,i),((),None,{},None));gone=[l for j,l in enumerate(q['L']) if j in drop and not l['b']];q=dict(q,L=[l for j,l in enumerate(q['L']) if l['b'] or j not in drop])
    P=[(l,)+tidy(l['v'],l['i']) for l in q['L'] if not l['b']];g=[l for l in q['L'] if l['b']]
    P=[p for p in P if len(p[2])]
    if not P and not fn:return None,g
    allv=np.concatenate([p[1] for p in P]+[np.array(l['v']).reshape(-1,3) for l in gone]);e=.12 if fn else .05;lo,hi=allv.min(0)-e,allv.max(0)+e;h=h_ or float(np.clip((hi-lo).max()/92,.0085,.021));f=F(lo,hi,h);pts=np.stack([f.x,f.y,f.z],-1);R=[]
    for l,v,t in P:
        A,V,r,op=info(v,t);b0=np.maximum(((v.min(0)-.075-f.lo)/h).astype(int),0);b1=np.minimum(((v.max(0)+.075-f.lo)/h).astype(int)+2,f.n);sl=tuple(slice(a,b) for a,b in zip(b0,b1));x=pts[sl].reshape(-1,3)
        s=igl.signed_distance(np.ascontiguousarray(x),v,t.astype(np.int64),igl.SIGNED_DISTANCE_TYPE_FAST_WINDING_NUMBER)[0]
        if op:s=np.minimum(s,np.abs(s)-max(.012,h*.8))
        if r<h*.85:s=s-(h*.85-r)
        d=np.full(f.x.shape,.2);d[sl]=np.asarray(s).reshape(d[sl].shape);R.append((r,V,l['c'],d))
    R.sort(key=lambda q:-q[1]);m=None;seen=set();col={}
    for r,V,c,d in R:
        L=sum(int(c[i:i+2],16)*w for i,w in((1,.3),(3,.59),(5,.11)));k=float(np.clip(.6*r,.004,.055))*(1 if c in seen else .75 if L>40 else .25)
        if m is None:m=d.copy()
        else:
            q=np.clip(.5+.5*(m-d)/k,0,1);m=m*(1-q)+d*q-k*q*(1-q)
        seen.add(c);col[c]=np.minimum(col[c],d) if c in col else d
    for c in col:f.g[c]=col[c];f.order.append(c)
    if fn:
        f.x_={};fn(f);a=np.minimum.reduce(list(f.x_.values()));f.g.update(f.x_);f.order+=list(f.x_)
        if m is None:m=a
        else:
            z=np.clip(.5+.5*(m-a)/.008,0,1);m=m*(1-z)+a*z-.008*z*(1-z)
    f.m=m;v,fc,o,ao,names=f.mesh({});V,Tr,M,A=dec(v,fc,o,ao,int(min(len(fc),budget)));u=sorted(set(M.tolist()));re={a:i for i,a in enumerate(u)}
    return dict(c=[[names[a],col_.get(names[a],names[a])] for a in u],**pack(V,Tr,M*0+np.array([re[a] for a in M.tolist()]),A)),g
def go(a):
    k,D=a;t0=time.time();size=[max(1e-3,sum(info(*tidy(l['v'],l['i']))[0] for l in q['L'] if not l['b']))**.6 for q in D];tot=2100*MORE.get(k,1);out=[];n=0
    for i,(q,s) in enumerate(zip(D,size)):
        w=1.6 if q['r'] in HD and (k,i) in PEOPLE else 1;m,g=part(k,q,max(110,w*tot*s/sum(size)),i);out.append(m and dict(r=q['r'],**m));n+=m['t'] if m else 0
    s=json.dumps(out,separators=(',',':'));open(f'/home/claude/sc/mk/{k}.json','w').write(s);print(k,n,'triangles',len(s)//1024,'KB',round(time.time()-t0,1),'s',flush=True)
if __name__=='__main__':
    import os;os.makedirs('/home/claude/sc/mk',exist_ok=True);D=json.load(open('/home/claude/sc/loose.json'));K=sys.argv[1:] or [k for k in D if D[k]]
    for k in K:go((k,D[k]))
