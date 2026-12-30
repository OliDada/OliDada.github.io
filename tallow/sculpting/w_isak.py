# Isak, who cut ice out of the lake for a living: a long coat with fur at every edge, frost in the beard, a cap with flaps
from kit import *
HS=1.06
T=dict(trunk=2000)
COL=dict(lips='#3a5478',fish='#24405c',icel='#e2f8fa',iced='#5ea6c8',boot='#3a2e2a',sole='#161214',strap='#6a4a34',legs='#3a4250',tunic='#4c6478',lining='#d8d0c4',sleeve='#4c6478',wrap='#d8d0c4',skin='#7fa2b8',neck='#6a8ca4',belt='#4a3024',brass='#b8a070',fur='#d8d0c4',furd='#b0a498',rope='#b89a68',steel='#9cb0c0',ice='#a4dcea',white='#34485c',iris='#e8fbff',brow='#e8ecec',mouth='#5a3438',beard='#e4eaec',beardd='#b8c8d0',scarf='#8a3438',cap='#5a4438',frost='#d4ecf4')
def trunk():
    f=Trunk(lo=(-.46,.05,-.66),hi=(.46,1.74,.42));torso(f,chest=(.225,.2,.152),waist=(.2,.2,.15),belly=.02)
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
    # the block he was after, roped on. Somebody is still in it
    B=lambda e=0:f.box((0,1.2,-.42),(.3-e,.36-e,.17),rot=(.06,0,.05),rd=.03)
    f.add('ice',B(),.01);f.cut('ice',f.box((.3,1.56,-.3),(.12,.1,.2),rot=(0,0,.7)),.01);f.cut('ice',f.box((-.31,.86,-.55),(.1,.12,.12),rot=(0,.5,.5)),.01)
    f.paint('iced',np.maximum(f.box((0,1.2,-.4),(.245,.3,.4),rot=(.06,0,.05)),-1),['ice'])
    h=np.minimum(f.ell((.03,1.36,-.6),(.09,.11,.12)),f.chain([(.03,1.28,-.6),(.0,1.02,-.6),(.02,.85,-.6)],[.05,.12,.11],.05));h=np.minimum(h,f.chain([(-.08,1.15,-.6),(-.17,1.24,-.6),(-.15,1.4,-.6)],[.04,.034,.04],.03));zz=f.z+.592-.06*(f.y-1.2);f.add('fish',np.maximum(h,np.abs(zz)-.014),.003);f.paint('icel',np.minimum(f.ell((.0,1.38,-.6),(.016,.02,.05)),f.ell((.07,1.385,-.6),(.016,.02,.05))),['fish'])
    for x in(-.17,-.12):f.paint('icel',f.cone((x-.05,1.47,-.6),(x+.03,1.3,-.6),.013,.004),['ice','iced'])
    f.paint('icel',np.maximum(-(f.y-1.53),-1)+.02*np.sin(f.x*20),['ice'])
    for s in S:f.add('rope',f.chain([(s*.16,1.46,.08),(s*.2,1.5,-.1),(s*.2,1.57,-.42),(s*.2,1.2,-.61),(s*.2,.83,-.42),(s*.2,1.0,.0),(s*.17,1.2,.16),(s*.16,1.46,.08)],[.02]*8,.02),.01)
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
    # the beard is ice now, all the way down
    f.add('ice',f.ell((0,-.12,.06),(.118,.075,.09)),.02)
    for s in S:f.add('ice',f.chain([(s*.12,.02,.03),(s*.12,-.07,.05),(s*.08,-.13,.08)],[.02,.04,.05],.03),.02)
    for x,z,l,r in((0,.11,.32,.05),(-.052,.1,.25,.045),(.055,.1,.27,.045),(-.1,.075,.17,.04),(.102,.075,.19,.038),(-.028,.135,.17,.03),(.03,.135,.2,.03),(-.13,.04,.11,.028),(.132,.04,.1,.028)):f.add('ice',f.cone((x,-.12,z),(x*1.05,-.13-l,z+.006),r,.004),.012)
    for s in S:f.add('icel',f.chain([(s*.008,-.05,.172),(s*.05,-.068,.158),(s*.098,-.1,.12),(s*.108,-.17,.11)],[.018,.024,.014,.003],.015),.008)
    f.paint('icel',-f.y-.09+.03*np.sin(f.x*70),['ice']);f.paint('iced',.0+f.y+.24+.02*np.sin(f.x*50),['ice'])
    f.add('lips',f.ell((0,-.094,.155),(.03,.01,.014)),.004)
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
