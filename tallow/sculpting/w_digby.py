# a stout gravedigger: a battered hat, a great moustache, and his spade on his back
from com import *
HS=1.2
T=dict(trunk=2000,head=1900,hair=900,cloak=600)
COL=dict(boot='#3a2c22',sole='#181310',legs='#4a4438',tunic='#4a5440',sleeve='#e4d8bc',skin='#d49a7c',nose='#c27a62',neck='#b87e64',apron='#8a5c3c',belt='#2a201a',brass='#d8a038',cloak='#2e4634',white='#f6ecd6',iris='#1c1614',stache='#c4bcae',hair='#c4bcae',hat='#2a2630',hatb='#8c3a30',steel='#a0aab8',wood='#9a6a40')
def trunk():
    f=Trunk(h=.0108,lo=(-.46,.4,-.5),hi=(.46,2.12,.42));torso(f,chest=(.215,.2,.155),waist=(.225,.22,.17),belly=.07);f.add('tunic',f.cloth([(1.05,.215),(.85,.27),(.56,.31)],solid=True,sz=.84),.04);f.cut('tunic',f.cloth([(.75,.23),(.4,.27)],solid=True,sz=.84),.01)
    f.add('apron',f.chain([(0,1.3,.17),(0,1.05,.235),(0,.85,.25),(0,.6,.27)],[.12,.17,.18,.165],.05,flat=(1,1,5)),.012);f.add('belt',f.cloth([(1.03,.24),(.965,.245)],th=.03,sz=.88),.006);f.add('brass',f.box((0,.998,.232),(.045,.042,.016),rd=.01),.004)
    f.add('cloak',f.tor((0,1.52,.0),.13,.055,sc=(1,.95)),.03)
    a=np.array([.26,.72,-.31]);b=np.array([-.22,1.76,-.31]);d=(b-a)/np.linalg.norm(b-a);f.add('wood',f.cone(a,b,.028,.028),.004);f.add('steel',f.chain([b+d*.03,b+d*.24],[.14,.095],.03,flat=(1,1,5)),.006);neck(f,r=.085);return f
def leg(): f=Leg();boot(f,top=-.44,r=.105,cuff=.034,foot=.175,toe=.088,thigh=.125);return f
def arm(): f=Arm();f.add('sleeve',f.chain([(0,-.01,0),(0,-.24,0),(0,-.4,0)],[.115,.108,.1],.04),.04);f.add('sleeve',f.tor((0,-.41,0),.078,.032),.02);f.add('skin',f.chain([(0,-.4,0),(0,-.62,0)],[.07,.058],.01),.008);return f
def cloak(): f=Cloak(L=.95);cape(f,L=.74,w=.36,gap=(1.2,1.6,1.8),folds=.035,hem=.015,nf=7);return f
def head():
    f=Head(lo=(-.25,-.32,-.22),hi=(.25,.24,.32));f.add('skin',f.ell((0,.03,-.01),(.142,.15,.142)),.03);f.add('skin',f.ell((0,-.08,.03),(.135,.1,.115)),.05)
    for s in S:
        f.add('skin',f.ell((s*.078,-.02,.1),(.048,.038,.036)),.03);f.cut('skin',f.ell((s*.06,.03,.15),(.036,.025,.034)),.012);f.add('white',f.ell((s*.06,.028,.114),(.035,.023,.022)),.003);f.add('iris',f.ell((s*.056,.026,.133),(.013,.017,.009)),.002);f.add('skin',f.ell((s*.148,.0,.0),(.028,.05,.034)),.012)
        f.add('stache',f.chain([(s*.02,.075,.148),(s*.065,.085,.14),(s*.12,.05,.095)],[.02,.028,.014],.01),.006)
        f.add('stache',f.chain([(s*.01,-.065,.185),(s*.06,-.085,.175),(s*.125,-.13,.135),(s*.175,-.105,.09)],[.036,.048,.036,.01],.02),.014);f.add('hair',f.chain([(s*.142,.06,.0),(s*.148,-.03,.03),(s*.13,-.08,.055)],[.022,.034,.018],.02),.012)
    f.add('nose',f.ell((0,-.018,.185),(.05,.045,.054)),.012);f.add('hair',np.maximum(f.ell((0,.03,-.04),(.155,.14,.155)),(f.z-.0)+(f.y-.1)*-.4),.01);return f
def hair():
    # it has been sat on
    f=Hair(h=.0092,lo=(-.36,.0,-.36),hi=(.4,.62,.36));r=np.hypot(f.x,f.z+.02);w=.155+.2*np.clip(np.abs(f.x)-.16,0,1);f.add('hat',np.maximum(np.abs(f.y-w)*.85-.018,r-.275),.01)
    X=f.x-.16*np.clip(f.y-.28,0,1)**1.0;q=np.hypot(X,f.z+.03);R=.168+.03*np.clip(f.y-.3,0,1)/.2-.02*np.exp(-((f.y-.33)/.05)**2);f.add('hat',np.maximum(q-R,np.maximum(.1-f.y,f.y-.5+.22*X))*.8,.015);f.add('hatb',np.maximum(np.abs(q-.172)-.014,np.abs(f.y-.19)-.034)*.9,.004);return f
