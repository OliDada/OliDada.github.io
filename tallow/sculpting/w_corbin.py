from kit import *
HS=1.08
COL=dict(boot='#4a3322',sole='#1e1614',strap='#2c1e16',legs='#4a4436',tunic='#55663c',trim='#c8a050',sleeve='#c0ad84',leather='#5c3c26',wrap='#5c3c26',skin='#c08c6a',neck='#a87458',belt='#3c281c',brass='#c8923a',cloak='#36422e',hood='#36422e',white='#efe6d2',iris='#d89a2a',brow='#3a281e',beard='#4a3426',stache='#54402e',hair='#4a3426',mouth='#4a2420',cap='#36422e',feather='#d04a38',feath2='#f0d9a8',quiver='#6a4226',fletch='#e0d6c0',paint='#3c6a3a',shaft='#9a7448')
def trunk():
    f=Trunk(lo=(-.42,.05,-.46),hi=(.42,1.95,.36));torso(f,chest=(.2,.2,.14),waist=(.165,.2,.125));skirt(f,bot=.6,r=.27,rt=.168,folds=.02,nf=8,hem=.015)
    f.paint('trim',np.abs(f.y-(.625+.015*(np.sin(8*np.arctan2(f.x,f.z/.8)*.5+.6)*.5)))-.018,['tunic'])
    f.paint('trim',np.maximum(np.abs(f.x)-.014,np.maximum(1.2-f.y,-f.z)),['tunic'])
    belt(f,r=.185);f.add('belt',f.chain([(.19,1.45,.05),(.08,1.3,.145),(-.06,1.14,.155),(-.18,1.02,.1)],[.024]*4,.03,flat=(1,1,1.6)),.02);f.add('belt',f.chain([(.19,1.45,.0),(.1,1.35,-.16),(-.1,1.1,-.17)],[.024]*3,.03),.02)
    f.add('brass',f.ell((.03,1.235,.165),(.02,.02,.012)),.004)
    # a hood lying on the shoulders
    f.add('hood',f.cloth([(1.58,.105),(1.5,.17),(1.42,.235),(1.35,.25)],th=.02,folds=.03,nf=7,sz=.82,hem=.05),.03);f.add('hood',f.tor((0,1.54,-.02),.115,.045,sc=(1,1.05)),.05);f.add('hood',f.chain([(0,1.52,-.12),(0,1.42,-.2)],[.08,.03],.04),.05)
    # the quiver, slung low across the back
    a=np.array([.14,1.5,-.24]);b=np.array([-.12,1.02,-.23]);f.add('quiver',f.cone(b,a,.056,.07),.01);f.add('strap',f.tor(tuple(a*.93+b*.07),.066,.014,rot=(0,0,-.5)),.005);f.add('strap',f.tor(tuple(a*.4+b*.6),.06,.012,rot=(0,0,-.5)),.005)
    d=(a-b)/np.linalg.norm(a-b)
    for i,(x,z) in enumerate(((-.03,.0),(.025,.02),(.02,-.03),(-.01,.035),(-.035,-.03))):
        p=a+[x,0,z];q=p+d*(.14+.03*(i%3));f.add('shaft',f.cone(p-d*.05,q,.008,.008),.002)
        for g in(0,2.1,4.2):f.add('fletch' if i%2 else 'feather',f.cone(q-d*.02+[np.cos(g)*.016,0,np.sin(g)*.016],q+d*.05+[np.cos(g)*.02,0,np.sin(g)*.02],.009,.006),.004)
    neck(f);return f
def leg(): f=Leg();boot(f,top=-.3,r=.074,cuff=.022,straps=(-.7,-.55,-.4),point=.03,thigh=.098);return f
def arm():
    f=Arm();sleeve(f,r=(.09,.09,.078),to=-.37,wrap=None);f.add('wrap',f.chain([(0,-.38,0),(0,-.62,0)],[.068,.05],.02),.01)
    for y in(-.42,-.5,-.58):f.add('strap',f.tor((0,y,0),.066-.0012*(-y-.42)*100*.9,.008),.004)
    f.add('tunic',f.ell((0,-.02,0),(.115,.09,.115)),.02);return f
def cloak(): f=Cloak(L=1.1);cape(f,L=.86,w=.33,gap=(1.1,1.6,1.8),folds=.05,hem=.1,nf=9);return f
def head():
    f=Head(lo=(-.2,-.3,-.24),hi=(.2,.24,.3));face(f,w=.93,jaw=(.08,.092,.098),chin=1,cheek=.034,nose=((.052,.12),(.012,.172),(-.028,.182)),nr=(.014,.022,.017),nw=.015,bt=(.055,.08,.066),bw=(.012,.013,.006),mouth=(-.078,.022,.005),lid=.010)
    f.add('beard',f.chain([(0,-.115,.105),(0,-.155,.115),(.0,-.205,.118)],[.034,.028,.007],.02),.02)
    for s in S:f.add('stache',f.chain([(s*.004,-.05,.152),(s*.035,-.06,.142),(s*.072,-.052,.122)],[.011,.012,.004],.01),.006);f.add('beard',f.chain([(s*.122,.04,.03),(s*.118,-.03,.04),(s*.1,-.07,.05)],[.016,.016,.006],.02),.01)
    for s in S:
        for i in range(2):f.paint('paint',f.cone((s*(.066+i*.022),-.012,.12),(s*(.072+i*.022),-.05,.11),.008,.006),['skin'])
    crop(f,front=.03);return f
def hair():
    f=Hair(h=.0085,lo=(-.3,-.12,-.42),hi=(.36,.52,.42));d=f.ell((0,.07,-.02),(.162,.165,.175));d=np.maximum(d,.075+f.z*-.12-f.y);f.add('cap',d,.01)
    f.add('cap',f.chain([(0,.2,-.04),(0,.2,-.16),(-.02,.13,-.24)],[.08,.06,.02],.05),.05)
    # a beak of a brim
    b=f.chain([(0,.1,.1),(0,.105,.2),(0,.085,.33)],[.115,.085,.012],.04,flat=(1,4.2,1));f.add('cap',b,.02)
    f.add('cap',f.tor((0,.098,-.025),.158,.02,sc=(1,1.08)),.02);f.cut('cap',f.ell((0,.0,-.015),(.138,.17,.15)),.01)
    f.add('strap',f.tor((0,.125,-.025),.162,.009,sc=(1,1.07)),.003)
    # the feather
    P=[(.15,.13,.03),(.19,.26,-.06),(.2,.38,-.19),(.17,.44,-.33)];f.add('feather',f.chain(P,[.016,.042,.036,.008],.03,flat=(2.6,1,1)),.01);f.paint('feath2',f.chain(P,[.008,.009,.008,.004],.01),['feather']);return f
