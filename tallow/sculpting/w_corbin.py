from com import *
HS=1.16
T=dict(trunk=1900,head=1900,hair=1100,cloak=600)
COL=dict(boot='#5c3c26',sole='#1e1614',strap='#3a2418',legs='#2f5230',tunic='#4a7a38',sleeve='#e8dcc0',leather='#5c3c26',wrap='#5c3c26',skin='#d09c74',neck='#d09c74',belt='#4a2e1e',brass='#e0a83c',cloak='#2f5230',hood='#2f5230',white='#f6ecd6',ink='#1c1210',beard='#6a3a20',hair='#6a3a20',cap='#3a6a34',feather='#d8402c',quiver='#7a4a2a',fletch='#f0e4c8',shaft='#b08a50')
def trunk():
    f=Trunk(h=.0102,lo=(-.42,.5,-.46),hi=(.42,1.95,.36));torso(f,chest=(.2,.2,.14),waist=(.165,.2,.125));f.add('tunic',f.cloth([(1.06,.165),(.88,.27),(.56,.33)],solid=True,sz=.84),.05);a=np.arctan2(f.x,f.z);k=np.abs(((a/6.283*9)%1)-.5)*2;f.cut('tunic',np.maximum((f.y-(.6+.13*k))*.8,-9+0*f.y),.004);f.cut('tunic',f.cloth([(.78,.2),(.5,.27)],solid=True,sz=.84),.01)
    f.add('belt',f.cloth([(1.055,.19),(.985,.196)],th=.03,sz=.84),.006);f.add('brass',f.box((0,1.02,.18),(.045,.045,.016),rd=.01),.004)
    f.add('hood',f.cloth([(1.58,.11),(1.5,.18),(1.42,.245),(1.34,.265)],solid=True,sz=.84),.03);f.cut('hood',np.maximum(np.abs(f.x)-.35*(f.y-1.33)*.6,-f.z),.01)
    A=np.array([.15,1.5,-.25]);b=np.array([-.12,1.02,-.24]);f.add('quiver',f.cone(b,A,.06,.078),.01);d=(A-b)/np.linalg.norm(A-b)
    for x,z,l in((-.03,.01,.2),(.035,.02,.24),(.01,-.035,.17)):
        p=A+[x,0,z];q=p+d*l;f.add('shaft',f.cone(p-d*.05,q,.013,.013),.002);f.add('fletch',f.cone(q-d*.02,q+d*.09,.034,.026,flat=(1,1,1)),.004)
    f.add('neck',f.cone((0,1.45,-.01),(0,1.66,0),.066,.062),.008);return f
def leg(): f=Leg();boot(f,top=-.42,r=.078,cuff=.03,point=.03,thigh=.098);return f
def arm():
    f=Arm();f.add('sleeve',f.chain([(0,-.01,0),(0,-.24,0),(0,-.38,0)],[.1,.1,.088],.04),.04);f.add('wrap',f.chain([(0,-.38,0),(0,-.62,0)],[.07,.055],.02),.006);return f
def cloak(): f=Cloak(L=1.0);cape(f,L=.84,w=.34,gap=(1.2,1.6,1.8),folds=.04,hem=.02,nf=8);return f
def head():
    f=Head(lo=(-.2,-.32,-.22),hi=(.2,.24,.32));f.add('skin',f.ell((0,.03,-.01),(.128,.15,.14)),.03);f.add('skin',f.ell((0,-.07,.04),(.092,.085,.095)),.05);f.add('skin',f.chain([(0,.05,.125),(0,.0,.185),(0,-.03,.195)],[.022,.028,.028],.02),.02)
    for s in S:
        f.add('skin',f.ell((s*.07,-.018,.095),(.04,.032,.036)),.03);f.cut('skin',f.ell((s*.056,.03,.147),(.036,.025,.036)),.012);f.add('white',f.ell((s*.056,.028,.112),(.035,.023,.022)),.003);f.add('ink',f.ell((s*.052,.028,.13),(.013,.018,.009)),.002);f.add('hair',f.chain([(s*.014,.065,.146),(s*.056,.09,.138),(s*.1,.08,.095)],[.01,.015,.007],.01),.006);f.add('skin',f.ell((s*.132,.0,.0),(.024,.045,.032)),.012)
        f.add('beard',f.chain([(s*.004,-.062,.158),(s*.045,-.066,.148),(s*.095,-.045,.115)],[.017,.02,.007],.01),.006)
    f.add('beard',f.chain([(0,-.125,.1),(0,-.175,.135),(0,-.235,.16)],[.05,.04,.008],.02),.015);d=f.ell((0,.04,-.035),(.145,.15,.155));f.add('hair',np.maximum(d,(f.z-.03)+(f.y-.1)*-.5),.01);return f
def hair():
    # the hat: turned up at the back, a beak at the front, one long feather
    f=Hair(h=.0088,lo=(-.3,.02,-.42),hi=(.36,.58,.4));d=f.ell((0,.12,-.03),(.17,.17,.18));f.add('cap',np.maximum(d,.1-f.y),.01);f.add('cap',f.chain([(0,.22,-.03),(0,.27,-.12),(0,.24,-.24)],[.1,.07,.02],.05),.05)
    r=np.hypot(f.x*1.25,f.z*np.where(f.z>0,.8,1.05));w=.15+.38*np.clip(np.abs(f.x)-.1,0,1)+.35*np.clip(-f.z-.1,0,1)+.3*np.clip(f.z-.1,0,1);f.add('cap',np.maximum(np.abs(f.y-w)*.8-.018,(r-.225)*.8),.015)
    f.add('feather',f.chain([(.15,.18,.02),(.2,.33,-.08),(.21,.44,-.21),(.19,.47,-.36)],[.02,.055,.05,.008],.03,flat=(2.4,1,1)),.006);return f
