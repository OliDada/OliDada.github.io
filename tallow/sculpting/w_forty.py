from kit import *
HS=1.12
COL=dict(boot='#2a2224',sole='#141014',strap='#5a4a44',legs='#3a3038',tunic='#5a4850',sleeve='#5a4850',wrap='#d8ccb4',fleece='#d8ccb4',fleeced='#a89c88',belt='#241c1e',brass='#d8a838',cloak='#3a3038',bone='#dccfb2',boned='#a8987a',horn='#8a7450',hornd='#5a4a34',line='#171218',tag='#e0b040',iron='#2a2a34',patch='#6e5a5c')
def fluff(f,c,at,r,k=.02): f.add(c,f.ell(at,(r,r,r)),k)
def trunk():
    f=Trunk(lo=(-.46,.05,-.4),hi=(.46,1.72,.42));torso(f,chest=(.225,.2,.16),waist=(.2,.2,.152))
    skirt(f,bot=.36,r=.33,rt=.2,folds=.045,nf=8,hem=.05,gap=[(1.06,.0),(.95,.1),(.36,.32)],solid=False,th=.02);skirt(f,c='legs',bot=.62,r=.2,rt=.18,folds=0,hem=0)
    # a man's coat, buttoned wrong
    for s in S:f.add('tunic',f.chain([(s*.02,1.02,.155),(s*.05,1.22,.165),(s*.12,1.42,.12)],[.022,.028,.03],.02),.02)
    for i in range(4):f.add('brass',f.ell((.045+.012*(i%2),1.02+i*.085,.182-.004*i),(.017,.017,.012)),.003)
    f.paint('patch',f.box((-.14,.72,.2),(.06,.07,.12)),['tunic']);belt(f,r=.216,buckle='iron',pouch=0)
    # the wool under it
    rng=np.random.RandomState(3)
    for i in range(34):
        a=i*2.4;r=.19-.03*(i%3);fluff(f,'fleece',(np.sin(a)*r,1.45+.045*(i%3),np.cos(a)*r*.8),.062+.012*rng.rand())
    for i in range(9):fluff(f,'fleece',(np.sin(i*2.1)*.045,1.38-i*.036,.165+.006*np.cos(i)),.038)
    f.shade(1-.3*ss(.25,-.55,np.sin(f.x*46)*np.sin(f.y*43+1)*np.sin(f.z*45)+.15),['fleece'])
    f.add('iron',f.cone((0,1.42,.21),(0,1.36,.235),.012,.012),.003);f.add('brass',f.chain([(0,1.355,.235),(0,1.3,.24),(0,1.265,.243)],[.024,.036,.05],.01),.003);f.add('iron',f.ell((0,1.225,.244),(.018,.02,.018)),.003)
    return f
def leg(): f=Leg();boot(f,top=-.62,r=.082,cuff=0,foot=.12,toe=.075,thigh=.125);f.add('boot',f.cone((0,-.8,0),(0,-.8,.12),.085,.07),.03);f.cut('boot',f.box((.004,-.78,.21),(.011,.1,.09)),.01)
def leg():
    f=Leg()
    f.add('boot',f.chain([(0,-.8,.02),(0,-.7,.0)],[.082,.062],.02),.02);f.add('boot',f.ell((.0,-.81,.075),(.08,.055,.095)),.03);f.cut('boot',f.box((.0,-.8,.16),(.01,.09,.09)),.01)
    f.add('wrap',f.chain([(0,-.68,.0),(0,-.5,-.02),(0,-.36,0)],[.06,.072,.088],.03),.02)
    for i in range(12):fluff(f,'wrap',(np.sin(i*2.4)*.055,-.66+.02*(i%4),np.cos(i*2.4)*.055),.034)
    f.add('legs',f.chain([(0,-.42,0),(0,-.22,.01),(-.01,.03,0)],[.1,.105,.125],.04),.02);f.add('strap',f.tor((0,-.4,0),.1,.016),.005);return f
def arm():
    f=Arm();sleeve(f,r=(.105,.092,.088),wrap=None);f.add('sleeve',f.tor((0,-.53,0),.075,.024),.02);f.add('wrap',f.cone((0,-.53,0),(0,-.62,0),.062,.055),.01)
    for i in range(9):fluff(f,'wrap',(np.sin(i*2.4)*.05,-.575+.012*(i%2),np.cos(i*2.4)*.05),.03)
    f.paint('patch',f.box((.0,-.3,-.09),(.06,.06,.06)),['sleeve']);return f
def cloak(): f=Cloak(L=1.1);cape(f,L=.84,w=.36,gap=(1.1,1.5,1.7),folds=.05,hem=.13,nf=8);return f
def head():
    f=Head(lo=(-.3,-.36,-.26),hi=(.3,.26,.46));f.add('bone',f.ell((0,.05,-.005),(.115,.125,.14)),.03)
    f.add('bone',f.chain([(0,.05,.08),(0,.01,.2),(0,-.055,.33)],[.095,.068,.045],.04),.05);f.add('bone',f.chain([(0,.075,.1),(0,.05,.2),(0,-.005,.31)],[.045,.036,.024],.03),.03)
    for s in S:
        f.add('bone',f.chain([(s*.05,.11,.09),(s*.1,.085,.06)],[.032,.036],.02),.03);f.add('bone',f.chain([(s*.095,.0,.06),(s*.07,-.03,.17)],[.03,.022],.02),.025)
        f.cut('bone',f.ell((s*.095,.045,.095),(.036,.034,.044)),.012);f.add('line',f.ell((s*.078,.045,.085),(.034,.034,.04)),.002)
        f.cut('bone',f.ell((s*.026,-.022,.335),(.013,.017,.055),rot=(.35,0,0)),.006);f.cut('bone',f.ell((s*.06,.015,.23),(.012,.014,.06)),.01)
    f.add('line',f.ell((0,-.02,.3),(.024,.022,.045)),.001)
    f.add('boned',f.chain([(0,-.095,.05),(0,-.11,.17),(0,-.105,.29)],[.06,.042,.028],.03),.01)
    for i in range(6):
        for s in S:f.add('bone',f.cone((s*(.034-.002*i),-.075+.004*i,.2+i*.02),(s*(.032-.002*i),-.1+.002*i,.2+i*.02),.0085,.007),.002)
    f.paint('line',f.cone((.03,.17,.05),(.045,.1,.11),.004,.003),['bone']);f.paint('line',f.cone((.045,.12,.1),(.02,.09,.125),.003,.002),['bone'])
    f.add('fleece',f.cone((0,-.1,-.05),(0,-.2,-.02),.11,.13),.03)
    for i in range(12):fluff(f,'fleece',(np.sin(i*2.4)*.1,-.17+.03*(i%2),-.03+np.cos(i*2.4)*.09),.045)
    f.add('tag',f.box((-.155,-.02,.0),(.012,.045,.036),rot=(0,0,-.2),rd=.008),.003);return f
def hair():
    f=Hair(lo=(-.42,-.3,-.4),hi=(.42,.34,.3))
    # horns that go once round
    for s in S:
        P=[];R=[]
        for i,t in enumerate(np.linspace(0,1,17)):
            a=.35+t*5.0;r=.165-.075*t;P.append((s*(.085+.2*t+.05*np.sin(t*3.1)),.02+np.sin(a+.9)*r,-.05-np.cos(a+.9)*r));R.append(.058-.047*t+.0045*(-1)**i)
        f.add('horn',f.chain(P,R,.008),.02)
    f.shade(1-.35*ss(.0,.9,np.sin(np.arctan2(f.y-.02,f.z+.05)*15)),['horn'])
    for i in range(9):f.add('fleece',f.ell((np.sin(i*2.4)*.05,.155+.008*(i%2),-.05+np.cos(i*2.4)*.055),(.042,.036,.042)),.02)
    return f
