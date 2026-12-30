# a snowman
from com import *
HS=1.12
T=dict(trunk=1900,head=1800)
COL=dict(boot='#c8dae6',sole='#9cb8ca',legs='#edf3f5',tunic='#edf3f5',snow='#edf3f5',snowb='#c2d6e4',ice='#7cc8e4',icel='#c8f0fa',sleeve='#edf3f5',skin='#edf3f5',neck='#edf3f5',ink='#1a1c26')
def shard(f,p,q,r,c='ice'):
    p=np.array(p,float);q=np.array(q,float);d=q-p;L=np.linalg.norm(d);d/=L;u=np.cross(d,[.3,.2,1.]);u/=np.linalg.norm(u);v=np.cross(d,u);X=f.x-p[0];Y=f.y-p[1];Z=f.z-p[2];t=X*d[0]+Y*d[1]+Z*d[2];a=X*u[0]+Y*u[1]+Z*u[2];b=X*v[0]+Y*v[1]+Z*v[2];w=r*np.clip(1.15-1.1*t/L,.02,1.1)
    h=np.maximum.reduce([a*np.cos(k)+b*np.sin(k) for k in np.arange(5)*1.2566]);D=np.maximum(np.maximum(h-w,-t),t-L)*.8;f.add(c,D,.004);f.paint('icel',np.maximum(D-.01,a*.8+b*.6-w*.2)*-1+0*t if 0 else np.maximum(D-.01,w*.25-(a*.8+b*.6)),[c])
def trunk():
    f=Trunk(h=.0115,lo=(-.62,.08,-.7),hi=(.62,1.9,.56));f.add('snow',f.ell((0,.62,0),(.5,.46,.49)),.03);f.add('snow',f.ell((0,1.25,0),(.37,.34,.35)),.05);f.add('snow',f.cone((-.26,1.38,0),(.26,1.38,0),.14,.14),.1);f.paint('snowb',f.y-.33,['snow'])
    for p,q,r in(((0,1.3,-.2),(0,1.88,-.56),.15),((-.24,1.32,-.14),(-.54,1.74,-.38),.115),((.24,1.32,-.14),(.54,1.74,-.38),.115)):shard(f,p,q,r)
    for h,z in((1.38,.325),(1.2,.352)):f.add('ink',f.ell((0,h,z),(.05,.05,.035)),.005)
    return f
def leg():
    f=Leg();f.add('legs',f.ell((0,-.5,0),(.15,.26,.15)),.03);f.add('legs',f.chain([(0,.02,0),(0,-.4,0)],[.13,.13],.03),.05);f.add('boot',f.ell((0,-.77,.04),(.155,.095,.19)),.05);return f
def arm():
    f=F((-.23,-.76,-.22),(.23,.2,.22),.0095);f.add('sleeve',f.ell((0,-.12,0),(.14,.2,.14)),.03);f.add('sleeve',f.ell((0,-.48,0),(.14,.2,.14)),.05);return f
def head():
    f=Head(lo=(-.27,-.32,-.25),hi=(.27,.3,.56));f.add('skin',f.ell((0,.0,0),(.235,.24,.225)),.03);f.add('skin',f.chain([(-.17,.095,.12),(-.05,.05,.215),(.05,.05,.215),(.17,.095,.12)],[.04,.045,.045,.04],.02),.03)
    for s in S:f.cut('skin',f.ell((s*.09,.0,.22),(.055,.045,.05)),.012);f.add('ink',f.ell((s*.09,.0,.18),(.056,.047,.042)),.004);f.add('icel',f.ell((s*.082,.008,.217),(.016,.016,.01)),.002)
    f.add('ice',f.cone((0,-.05,.18),(0,-.09,.54),.052,.006),.006);f.paint('icel',np.maximum(-.03-(f.y+.05+.1*(f.z-.2)*-1)*-1-.03,.2-f.z)+9*(f.y<-.06),['ice'])
    P=[(-.13,-.1,.165),(-.07,-.145,.19),(0,-.155,.2),(.07,-.145,.19),(.13,-.1,.165)];f.paint('ink',f.chain(P,[.012,.022,.026,.022,.012],.01),['skin']);return f
