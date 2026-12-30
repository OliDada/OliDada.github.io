from kit import *
HS=1.12
T=dict(trunk=1900)
COL=dict(crossd='#5e3a24',cross='#8a5a34',boot='#4a3040',sole='#1e1418',strap='#c8a050',legs='#48506c',wood='#d8b078',woodd='#a07a4c',tunic='#b08a3e',sleeve='#b08a3e',trim='#5a2c40',wrap='#d8b078',ruff='#e8e0d0',belt='#3a2420',brass='#d8c090',cloak='#5a2c40',face='#e6d8bc',paint='#b84850',white='#f8f2e4',iris='#2a2028',brow='#4a2c2c',line='#2a1a20',hair='#33222a',cap='#5a2c40',pom='#d8b860',str='#efe8d8')
def trunk():
    f=Trunk(lo=(-.46,.05,-.36),hi=(.46,2.86,.36));c=np.array([0,2.72,-.06])
    f.add('cross',f.box(c,(.4,.034,.034),rot=(0,.25,.1),rd=.012),.01);f.add('cross',f.box(c+[0,.035,0],(.036,.03,.24),rot=(.1,.25,0),rd=.012),.01);f.add('crossd',f.tor(c+[0,.02,0],.055,.02),.004)
    for a,b in((c+[.37,.03,-.09],(.21,1.48,-.02)),(c+[-.37,-.03,.09],(-.21,1.48,-.02)),(c+[-.055,.03,-.22],(0,1.42,-.15))):f.add('str',f.cone(a,b,.0105,.0105),.003);f.add('str',f.ell(a,(.026,.026,.026)),.005);f.add('brass',f.ell(b,(.03,.03,.03)),.005)
    f.add('str',f.chain([c+[.2,.0,-.05],c+[.21,-.2,-.03],c+[.18,-.36,-.05],c+[.23,-.46,-.02]],[.0105]*4,.02),.003)
    torso(f,chest=(.19,.195,.14),waist=(.165,.2,.125));skirt(f,bot=.7,r=.285,rt=.17,folds=.05,nf=11,hem=.0,solid=False,th=.016);f.add('legs',f.cloth([(1.05,.155),(.78,.2)],sz=.8,solid=True),.02)
    f.paint('trim',np.abs(f.y-.735)-.018,['tunic']);ang=np.arctan2(f.x,f.z)
    for y in(1.12,1.23,1.34):f.add('brass',f.ell((0,y,.15+.004*(y>1.2)),(.024,.024,.016)),.004);f.paint('trim',np.maximum(np.abs(f.y-y)-.01,np.maximum(np.abs(f.x)-.1,-f.z)),['tunic'])
    f.add('belt',f.cloth([(1.03,.185),(.985,.187)],th=.018,sz=.8),.01);f.add('brass',f.box((0,1.007,.165),(.035,.03,.014),rd=.01),.004)
    for lay,(y,R) in enumerate(((1.5,.225),(1.545,.165))):
        r=np.sqrt(f.x**2+(f.z/.95)**2);y0=y+.026*np.sin(ang*(12-3*lay))*np.clip((r-.07)/.1,0,1)-.1*np.clip(r-.08,0,1);f.add('ruff',np.maximum(np.abs(f.y-y0)*.6-.011,r-R),.006)
    f.shade(1-.35*ss(.1,-.9,np.sin(ang*12)),['ruff']);f.add('woodd',f.cone((0,1.48,0),(0,1.66,0),.045,.045),.01);return f
def leg():
    f=Leg();f.add('legs',f.chain([(0,-.36,0),(0,-.2,.01),(-.01,.03,0)],[.09,.088,.1],.04),.03);f.add('trim',f.tor((0,-.36,0),.082,.014),.004)
    f.add('woodd',f.ell((0,-.43,0),(.056,.056,.056)),.01);f.add('wood',f.chain([(0,-.49,0),(0,-.56,-.004),(0,-.72,0)],[.045,.058,.042],.02),.006);f.paint('ruff',np.abs(((np.arctan2(f.x,f.z)/6.283*8)%1)-.5)-.2,['legs']);f.add('woodd',f.ell((0,-.745,0),(.042,.04,.042)),.006)
    f.add('boot',f.chain([(0,-.8,-.03),(0,-.8,.07),(0,-.795,.17)],[.06,.07,.055],.04),.02);f.add('boot',f.cone((0,-.8,0),(0,-.75,-.005),.058,.055),.02);f.add('sole',f.box((0,-.848,.06),(.068,.016,.15),rd=.014),.01);f.add('strap',f.box((0,-.745,.11),(.03,.012,.024),rot=(.3,0,0),rd=.008),.006);return f
def arm():
    f=Arm();f.add('sleeve',f.chain([(0,-.01,0),(0,-.14,0),(0,-.245,0)],[.09,.092,.07],.05),.03);f.add('trim',f.tor((0,-.245,0),.066,.013),.004);f.add('woodd',f.ell((0,-.3,0),(.047,.047,.047)),.01);f.add('wrap',f.chain([(0,-.35,0),(0,-.42,0),(0,-.55,0)],[.036,.048,.036],.02),.006);f.add('woodd',f.ell((0,-.585,0),(.035,.035,.035)),.006);return f
def cloak(): f=Cloak(L=.8);cape(f,L=.58,w=.29,gap=(1.3,1.7,1.9),folds=.045,hem=.06,nf=8);return f
def head():
    f=Head(lo=(-.2,-.26,-.22),hi=(.2,.24,.28));f.add('face',f.ell((0,.03,-.005),(.126,.155,.135)),.03);f.add('face',f.ell((0,-.06,.03),(.088,.095,.1)),.05)
    for s in S:f.add('face',f.ell((s*.068,-.015,.09),(.034,.03,.03)),.03);f.add('face',f.chain([(s*.02,.075,.125),(s*.08,.078,.1)],[.016,.014],.02),.02);f.add('woodd',f.ell((s*.125,.0,.0),(.014,.026,.026)),.004)
    f.add('face',f.chain([(0,.05,.12),(0,.0,.155),(0,-.012,.165)],[.013,.018,.018],.02),.02);f.paint('paint',f.ell((0,-.008,.175),(.022,.02,.025)),['face'])
    for s in S:
        f.cut('face',f.ell((s*.053,.028,.145),(.032,.026,.034)),.008);f.add('white',f.ell((s*.053,.028,.11),(.03,.025,.02)),.003);f.add('iris',f.ell((s*.05+.007,.022,.127),(.0125,.0135,.008)),.002)
        f.add('brow',f.chain([(s*.02,.09,.137),(s*.058,.114,.122),(s*.095,.09,.095)],[.006,.009,.004],.01),.004);f.paint('paint',f.ell((s*.086,-.034,.1),(.024,.022,.06)),['face'])
        f.paint('line',f.cone((s*.056,.0,.13),(s*.06,-.07,.11),.0055,.003),['face']);f.cut('face',f.box((s*.046,-.115,.11),(.005,.06,.05)),.003)
    f.cut('face',f.box((0,-.07,.14),(.048,.0065,.05)),.003);f.add('line',f.ell((0,-.088,.045),(.066,.055,.056)),.001);f.paint('line',np.maximum(np.abs(f.x)-.048,np.maximum(np.abs(f.y+.07)-.0065,-f.z)),['face'])
    # a crack, and the wood showing where the paint has gone
    f.paint('line',f.chain([(.05,.17,.06),(.035,.12,.11),(.06,.095,.11),(.05,.07,.12)],[.005,.004,.0035,.002],.005),['face']);f.paint('woodd',f.ell((-.09,.09,.08),(.035,.03,.04)),['face']);f.paint('woodd',f.ell((.05,-.14,.1),(.03,.018,.03)),['face'])
    crop(f,front=.045);return f
def hair():
    f=Hair(lo=(-.3,-.16,-.3),hi=(.34,.4,.24))
    for i in range(15):a=np.pi+(i-7)*.32;f.add('hair',f.ell((np.sin(a)*.13,.03-.03*(i%2),-.02+np.cos(a)*.13),(.044,.048,.044)),.012)
    # a small hat on one side, and the string that used to hold him up
    r=np.sqrt((f.x-.05)**2+(f.z+.02)**2);y0=.165-.32*(f.x-.05)+.3*np.clip(r-.1,0,1)*.6;f.add('cap',np.maximum(np.abs(f.y-y0)-.012,r-.15)*.8,.01);f.add('cap',f.chain([(.05,.16,-.02),(.075,.25,-.025)],[.1,.092],.02),.015);f.add('pom',f.tor((.056,.19,-.02),.1,.016,rot=(0,0,-.3)),.004)
    f.add('hair',f.ell((0,.09,-.03),(.138,.1,.14)),.01);f.cut('hair',f.ell((0,.02,-.0),(.124,.15,.133)),.004)
    return f
