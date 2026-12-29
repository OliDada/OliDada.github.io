# Sculpting with distance fields: shapes of one material melt into each other, so there are no loose parts.
import numpy as np
from skimage import measure
V=lambda *a:np.array(a,float)
class F:
    def __init__(s,lo,hi,h):
        s.lo=np.array(lo,float);s.h=h;n=np.ceil((np.array(hi)-s.lo)/h).astype(int)+1;s.n=n
        s.x,s.y,s.z=np.meshgrid(*[s.lo[i]+np.arange(n[i])*h for i in range(3)],indexing='ij')
        s.g={};s.order=[];s.pt=[];s.sh=[]
    def add(s,name,d,k=.03):
        if name in s.g:
            a=s.g[name];h=np.clip(.5+.5*(a-d)/k,0,1);s.g[name]=a*(1-h)+d*h-k*h*(1-h)
        else: s.g[name]=d;s.order.append(name)
    def cut(s,name,d,k=.02):
        a=s.g[name];b=-d;h=np.clip(.5-.5*(a-b)/k,0,1);s.g[name]=a*(1-h)+b*h+k*h*(1-h)
    # colour without shape: wherever d is below nothing, surfaces of the named materials take another one
    def paint(s,name,d,on=None): s.pt.append((name,d,on))
    # darker or lighter: k is a field that multiplies the shading
    def shade(s,k,on=None): s.sh.append((k,on))
    # primitives
    def ell(s,c,r,rot=None):
        p=[s.x-c[0],s.y-c[1],s.z-c[2]]
        if rot is not None: p=s.rot(p,rot)
        k0=np.sqrt(sum((p[i]/r[i])**2 for i in range(3)));k1=np.sqrt(sum((p[i]/r[i]**2)**2 for i in range(3)))+1e-9
        return k0*(k0-1)/k1
    def rot(s,p,e): # inverse of xyz euler
        x,y,z=p;a,b,c=[-v for v in e]
        x,y=x*np.cos(c)-y*np.sin(c),x*np.sin(c)+y*np.cos(c)
        x,z=x*np.cos(b)+z*np.sin(b),-x*np.sin(b)+z*np.cos(b)
        y,z=y*np.cos(a)-z*np.sin(a),y*np.sin(a)+z*np.cos(a)
        return [x,y,z]
    def cone(s,a,b,ra,rb,flat=None): # capsule with two radii; flat squashes along an axis
        a=np.array(a,float);b=np.array(b,float);d=b-a;L=d@d
        t=np.clip(((s.x-a[0])*d[0]+(s.y-a[1])*d[1]+(s.z-a[2])*d[2])/L,0,1);t2=t
        q=[s.x-a[0]-d[0]*t,s.y-a[1]-d[1]*t,s.z-a[2]-d[2]*t]
        if flat: q=[q[i]*flat[i] for i in range(3)]
        return np.sqrt(sum(v*v for v in q))-(ra+(rb-ra)*t2)
    def chain(s,pts,rs,k=.03,flat=None):
        d=None
        for i in range(len(pts)-1):
            c=s.cone(pts[i],pts[i+1],rs[i],rs[i+1],flat)
            if d is None:d=c
            else:
                h=np.clip(.5+.5*(d-c)/k,0,1);d=d*(1-h)+c*h-k*h*(1-h)
        return d
    def box(s,c,r,rot=None,rd=.01):
        p=[s.x-c[0],s.y-c[1],s.z-c[2]]
        if rot is not None:p=s.rot(p,rot)
        q=[np.abs(p[i])-r[i]+rd for i in range(3)]
        return np.sqrt(sum(np.maximum(v,0)**2 for v in q))+np.minimum(np.maximum(np.maximum(q[0],q[1]),q[2]),0)-rd
    def tor(s,c,R,r,rot=None,sc=(1,1)):
        p=[s.x-c[0],s.y-c[1],s.z-c[2]]
        if rot is not None:p=s.rot(p,rot)
        return np.sqrt((np.sqrt((p[0]/sc[0])**2+(p[2]/sc[1])**2)-R)**2+p[1]**2)-r
    # cloth round an axis: radius from a profile, folds that grow downwards, open where |angle|<gap(y)
    def cloth(s,prof,th=.014,folds=0,nf=9,ph=0,sz=1,c=(0,0),gap=None,solid=False,hem=0,face=0):
        ys=np.array([p[0] for p in prof][::-1]);rs=np.array([p[1] for p in prof][::-1])
        X=s.x-c[0];Z=(s.z-c[1])/sz;th_=np.arctan2(X,Z);r=np.sqrt(X*X+Z*Z)
        y0,y1=ys[0],ys[-1];u=np.clip((y1-s.y)/(y1-y0),0,1)
        R=np.interp(s.y,ys,rs)+folds*u**1.3*(np.sin(nf*th_+ph)*.7+np.sin((nf*.5+.5)*th_*1.0+ph*2+1)*.5)
        d=(r-R) if solid else np.abs(r-R)-th
        hm=y0+hem*(np.sin(nf*th_*.5+ph)*.5+np.sin(nf*1.5*th_+1)*.3)
        d=np.maximum(d*.85,np.maximum(hm-s.y,s.y-y1))
        if gap is not None:
            g=np.interp(s.y,[p[0] for p in gap][::-1],[p[1] for p in gap][::-1]);a=np.abs(np.arctan2(np.sin(th_-face),np.cos(th_-face)));d=np.maximum(d,(g-a)*np.maximum(r,.02))
        return d
    def mesh(s,cols,names=None,sharp=None):
        names=names or s.order;A=np.stack([s.g[n] for n in names]);m=A.min(0) if getattr(s,'m',None) is None else s.m
        v,f,nn,_=measure.marching_cubes(m,0,spacing=(s.h,)*3);v=v+s.lo
        # gentle smoothing, without losing volume
        from scipy.sparse import coo_matrix
        E=np.concatenate([f[:,[0,1]],f[:,[1,2]],f[:,[2,0]]]);E=np.concatenate([E,E[:,::-1]]);M=coo_matrix((np.ones(len(E)),(E[:,0],E[:,1])),(len(v),len(v))).tocsr();M.data[:]=1;dg=np.asarray(M.sum(1)).ravel()
        for l in (.5,-.53)*3: v=v+l*((M@v)/dg[:,None]-v)
        ix=(v-s.lo)/s.h
        from scipy.ndimage import map_coordinates
        D=np.stack([map_coordinates(a,ix.T,order=1,mode='nearest') for a in A]);o=D.argmin(0);names=list(names);base=o.copy();mul=np.ones(len(v))
        for nm,d,on in s.pt:
            q=map_coordinates(np.broadcast_to(d,s.x.shape),ix.T,order=1,mode='nearest')<0
            if on is not None: q&=np.isin(base,[names.index(z) for z in on if z in names])
            if nm not in names:names.append(nm)
            o=np.where(q,names.index(nm),o)
        for k,on in s.sh:
            q=map_coordinates(np.broadcast_to(k,s.x.shape),ix.T,order=1,mode='nearest')
            if on is not None: q=np.where(np.isin(base,[names.index(z) for z in on if z in names]),q,1)
            mul*=q
        # shade: how much is in the way a little way out from the surface
        tri=v[f];fn=np.cross(tri[:,1]-tri[:,0],tri[:,2]-tri[:,0]);N=np.zeros_like(v)
        for i in range(3):np.add.at(N,f[:,i],fn)
        N/=np.linalg.norm(N,axis=1)[:,None]+1e-9
        t=map_coordinates(m,((v+N*.02-s.lo)/s.h).T,order=1,mode='nearest')
        if t.mean()<0:N=-N;f=f[:,::-1]
        ao=np.ones(len(v))
        for q in(.03,.06,.11):
            t=map_coordinates(m,((v+N*q-s.lo)/s.h).T,order=1,mode='nearest');ao-=np.clip((q-t)/q,0,1)*.33
        for _ in range(3): ao=.5*ao+.5*(M@ao)/dg
        return v,f,o,np.clip(np.clip(ao,0,1)*mul,0,1),names
