# a face with leaves for hair, on a stick

from com import *
HS=1.12
T=dict(trunk=1000,head=1700,hair=1500)
COL=dict(boot='#6a4c36',sole='#6a4c36',legs='#6a4c36',tunic='#6a4c36',bark='#6a4c36',leaf='#6a9a34',leafd='#467030',sleeve='#6a4c36',skin='#d8bc7c',neck='#6a4c36',white='#ffe070',ink='#24140f')
def blade(f,c,p,d,up,l,w,k=.006,curl=.2):
    p=np.array(p,float);d=np.array(d,float);d/=np.linalg.norm(d);up=np.array(up,float);up-=d*(up@d);up/=np.linalg.norm(up)+1e-9;t=np.cross(d,up);X=f.x-p[0];Y=f.y-p[1];Z=f.z-p[2];u=(X*d[0]+Y*d[1]+Z*d[2])/l;v=X*t[0]+Y*t[1]+Z*t[2];n=X*up[0]+Y*up[1]+Z*up[2]+curl*l*np.clip(u,0,1.2)**2-1.4*np.abs(v)*.25
    W=w*np.sin(np.clip(u*.9+.1,0,1)*np.pi)**.8;f.add(c,np.maximum(np.maximum((np.abs(v)-W)*.7,np.abs(n)*.85-.016),np.maximum(-u,u-1)*l*.8),k)
def trunk():
    f=Trunk(h=.0098,lo=(-.42,.5,-.4),hi=(.42,1.72,.4));f.add('bark',f.chain([(0,.84,0),(0,1.1,0),(0,1.4,0),(0,1.6,0)],[.105,.08,.095,.06],.04),.03);f.add('bark',f.cone((-.17,1.4,0),(.17,1.4,0),.055,.055),.05)
    for i in range(6):b=i/6*6.283;o=np.array([np.sin(b),0,np.cos(b)]);blade(f,'leaf' if i%2 else 'leafd',o*.07+[0,1.0,0],o*.75+[0,-1,0],o+[0,.4,0],.4,.13)
    return f
def leg():
    f=Leg(h=.0085);f.add('legs',f.chain([(0,.02,0),(0,-.42,0),(0,-.78,0)],[.06,.048,.044],.02),.02);f.add('boot',f.chain([(0,-.8,-.02),(0,-.81,.15)],[.05,.03],.02),.02);return f
def arm():
    f=Arm(h=.0085);f.add('sleeve',f.chain([(0,0,0),(0,-.3,0),(0,-.62,0)],[.052,.043,.04],.02),.02);return f
def head():
    f=Head(lo=(-.24,-.32,-.22),hi=(.24,.26,.32));f.add('skin',f.ell((0,.0,0),(.19,.21,.16)),.03);f.add('skin',f.chain([(0,.06,.15),(0,-.05,.215)],[.03,.045],.02),.02);f.add('skin',f.chain([(-.13,.1,.1),(0,.065,.165),(.13,.1,.1)],[.034,.036,.034],.02),.02)
    for s in S:f.cut('skin',f.ell((s*.082,.015,.165),(.056,.05,.05)),.012);f.add('ink',f.ell((s*.082,.015,.118),(.058,.052,.036)),.003);f.add('white',f.ell((s*.08,.013,.138),(.038,.036,.024)),.002);f.add('ink',f.ell((s*.074,.011,.159),(.013,.02,.008)),.002)
    f.cut('skin',f.chain([(-.075,-.115,.135),(0,-.13,.155),(.075,-.115,.135)],[.014,.022,.014],.01),.008);f.paint('ink',f.chain([(-.075,-.115,.13),(0,-.13,.15),(.075,-.115,.13)],[.02,.03,.02],.01),['skin']);return f
def hair():
    f=Hair(h=.0095,lo=(-.5,-.34,-.3),hi=(.5,.6,.22));f.add('leafd',np.maximum(f.ell((0,.03,-.04),(.2,.21,.16)),f.z-.02),.01)
    for ring,(n,l,w,z,t) in enumerate(((10,.36,.12,-.07,-.35),(9,.27,.1,.0,.0))):
        for i in range(n):b=-2.45+4.9*(i+.0)/(n-1);o=np.array([np.sin(b),np.cos(b),0]);blade(f,('leafd','leaf')[ring],o*.13+[0,.03,z],o+[0,0,t],(o[0]*.1,o[1]*.1,1),l,w)
    for i in range(5):b=np.pi+(i-2)*.6;blade(f,'leaf' if i%2 else 'leafd',(np.sin(b)*.15,.14,-.05+np.cos(b)*.13),(np.sin(b)*.3,-1,np.cos(b)*.5),(np.sin(b),.2,np.cos(b)),.34,.12)
    return f
