# Isak, who cut ice out of the lake for a living: a long coat with fur at every edge, frost in the beard, a cap with flaps
from kit import *
HS=1.06
COL=dict(boot='#3a2e2a',sole='#161214',strap='#6a4a34',legs='#3a4250',tunic='#4c6478',lining='#d8d0c4',sleeve='#4c6478',wrap='#d8d0c4',skin='#c08a80',neck='#a87468',belt='#4a3024',brass='#b8a070',fur='#d8d0c4',furd='#b0a498',rope='#b89a68',steel='#9cb0c0',ice='#a8dce8',white='#e8f0f0',iris='#a8d8e8',brow='#e8ecec',mouth='#5a3438',beard='#e4eaec',beardd='#b8c8d0',scarf='#8a3438',cap='#5a4438',frost='#d4ecf4')
def trunk():
    f=Trunk(lo=(-.46,.05,-.42),hi=(.46,1.74,.42));torso(f,chest=(.225,.2,.152),waist=(.2,.2,.15),belly=.02)
    skirt(f,bot=.34,r=.35,rt=.195,folds=.03,nf=7,hem=.02,gap=[(1.06,.05),(.8,.25),(.34,.5)],solid=False,th=.022);skirt(f,c='legs',bot=.6,r=.2,rt=.16,folds=0,hem=0)
    # fur down the front and round the hem
    for s in S:
        for i in range(9):y=1.42-i*.125;x=.028+.0*i+(.0 if y>1.0 else (1.0-y)*.2);z=.15 if y>1.0 else .165+(1.0-y)*.13;f.add('fur',f.ell((s*x,y,z),(.034,.075,.028)),.025)
    for i in range(26):
        a=i/26*6.283+.12;r=.352+.018*np.sin(7*a+.6)
        if abs(((a+3.1416)%6.283)-3.1416)<.5:continue
        f.add('fur',f.ell((np.sin(a)*r,.345+.012*(i%2),np.cos(a)*r*.8),(.045,.04,.04)),.025)
    f.shade(1-.25*ss(.3,.9,np.sin(f.x*90+f.y*40)*np.sin(f.y*80+f.z*70)),['fur'])
    # a rope over the shoulder, and the big hook he pulls the blocks with
    f.add('rope',f.chain([(-.21,1.44,.05),(-.1,1.28,.155),(.06,1.12,.175),(.2,.98,.12)],[.02]*4,.02),.01);f.add('rope',f.chain([(-.2,1.44,-.03),(-.02,1.25,-.165),(.18,1.0,-.12)],[.02]*3,.02),.01)
    belt(f,y=1.0,r=.212,pouch=0)
    f.add('steel',f.chain([(.235,.99,.06),(.25,.82,.08),(.25,.68,.1),(.235,.6,.15),(.21,.61,.2),(.2,.66,.21)],[.013,.014,.014,.013,.01,.004],.01),.004);f.add('steel',f.tor((.235,1.0,.06),.028,.009,rot=(1.4,0,.2)),.003)
    f.add('strap' if 0 else 'belt',f.box((-.2,.88,.09),(.05,.075,.035),rot=(0,-.6,0),rd=.02),.01)
    # scarf, wound twice
    f.add('scarf',f.tor((0,1.5,.0),.125,.045,sc=(1,.9)),.03);f.add('scarf',f.tor((0,1.57,.0),.11,.036,sc=(1,.9)),.02);f.add('scarf',f.chain([(.07,1.5,.14),(.09,1.36,.175),(.085,1.2,.185)],[.036,.038,.045],.02,flat=(1,1,1.8)),.02)
    f.shade(1-.2*ss(.2,.8,np.sin(f.y*120)),['scarf'])
    neck(f,hi=1.66);return f
def leg():
    f=Leg();boot(f,top=-.44,r=.09,cuff=0,straps=(-.7,-.58),thigh=.115)
    for i in range(12):
        a=i/12*6.283;f.add('fur',f.ell((np.sin(a)*.098,-.44+.01*(i%2),np.cos(a)*.098),(.04,.045,.04)),.025)
    return f
def arm():
    f=Arm();sleeve(f,r=(.105,.095,.09),to=-.5,wrap=None)
    for i in range(11):
        a=i/11*6.283;f.add('fur',f.ell((np.sin(a)*.074,-.52+.01*(i%2),np.cos(a)*.074),(.036,.042,.036)),.022)
    f.add('wrap',f.cone((0,-.52,0),(0,-.625,0),.056,.05),.01);return f
def head():
    f=Head();face(f,w=1.02,jaw=(.1,.095,.105),chin=1,cheek=.046,brow=.027,nose=((.05,.122),(.0,.168),(-.024,.176)),nr=(.018,.025,.031),nw=.023,bt=(.056,.072,.05),bw=(.014,.017,.01),eye=(.021,.0125),bags=1,ears=.9)
    # beard, and what has frozen to it
    f.add('beard',f.ell((0,-.12,.055),(.112,.08,.09)),.03)
    for s in S:f.add('beard',f.chain([(s*.118,.01,.03),(s*.115,-.07,.05),(s*.08,-.13,.08)],[.022,.04,.05],.03),.03)
    for i,(x,l,z) in enumerate([(-.09,.1,.045),(-.05,.15,.07),(0,.19,.085),(.05,.16,.072),(.092,.1,.045)]):f.add('beard',f.chain([(x*.85,-.14,.07),(x,-.16-l*.45,z+.012),(x*.8,-.16-l,z)],[.05,.04,.012],.03),.018)
    for s in S:f.add('beard',f.chain([(s*.008,-.052,.17),(s*.05,-.07,.155),(s*.095,-.1,.115)],[.019,.026,.01],.02),.01)
    for i,(x,y,z,l) in enumerate([(-.07,-.22,.085,.1),(-.028,-.27,.1,.13),(.018,-.3,.1,.1),(.062,-.24,.09,.12),(.0,-.045,.185,.05)]):f.add('ice',f.cone((x,y,z),(x,y-l,z+.004),.0125,.002),.004)
    f.paint('beardd',-.235-f.y+.02*np.sin(f.x*60),['beard']);f.paint('frost',np.maximum(.045-f.y,-1)+.2*(f.y<-.0)+.25*(f.z<.13),['brow'])
    f.add('mouth',f.ell((0,-.092,.15),(.024,.008,.012)),.004)
    f.paint('mouth',f.ell((0,-.03,.185),(.02,.012,.02)),[]);return f
def hair():
    f=Hair(lo=(-.36,-.36,-.4),hi=(.36,.42,.32));d=f.ell((0,.09,-.025),(.172,.185,.178));d=np.maximum(d,.03-f.y);f.add('cap',d,.01);f.cut('cap',f.ell((0,.01,-.01),(.142,.16,.15)),.01)
    # the band turned up, the flaps down
    rng=np.random.RandomState(4)
    for i in range(20):
        a=i/20*6.283;f.add('fur',f.ell((np.sin(a)*.168,.095+.05*np.cos(a)*.6+.012*(i%2),-.02+np.cos(a)*.172),(.044,.055,.044)),.03)
    for s in S:
        for i in range(5):f.add('fur',f.ell((s*(.158+.006*np.sin(i*2)),.05-i*.055,.0+.006*i),(.034,.044,.066-.006*i)),.03)
        f.add('rope',f.chain([(s*.155,-.2,.03),(s*.15,-.29,.05),(s*.135,-.33,.07)],[.009,.008,.008],.01),.004)
    f.shade(1-.28*ss(.2,.9,np.sin(f.x*95+f.y*30)*np.sin(f.y*85+f.z*70)),['fur']);f.paint('furd',f.y+.12-.03*np.sin(f.z*60),['fur'])
    f.add('steel',f.tor((0,.13,.165),.024,.007,rot=(1.4,0,0)),.003);return f
