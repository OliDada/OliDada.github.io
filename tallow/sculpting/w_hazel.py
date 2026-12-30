# a hare in uniform
from com import *
HS=1.04
T=dict(trunk=1400,head=1700,hair=900)
COL=dict(boot='#a8744a',sole='#a8744a',legs='#3a3c4c',tunic='#4a3428',steel='#aeb8c4',steeld='#6f7b8c',sleeve='#3a3c4c',fur='#a8744a',furl='#e8d0a4',skin='#a8744a',neck='#a8744a',belt='#4a3428',brass='#d8a038',scarf='#b8323c',cloak='#b8323c',ink='#1a1210',eye='#ffc83c',nose='#5a2c28',ear='#d88c78')
T.update(cloak=400,trunk=1700)
def trunk():
    # a breastplate, a belt and a red scarf
    f=Trunk(h=.01,lo=(-.38,.6,-.36),hi=(.38,1.76,.36));f.add('tunic',f.ell((0,.98,0),(.165,.17,.13)),.03);f.add('steel',f.ell((0,1.28,.0),(.21,.2,.165)),.03);f.add('steel',f.ell((0,1.13,.0),(.172,.13,.14)),.05);f.add('steel',f.cone((0,1.42,.12),(0,1.1,.15),.018,.018),.05)
    for i in range(5):b=(i-2)*.62;f.add('tunic',f.box((np.sin(b)*.19,.84,np.cos(b)*.155),(.054,.1,.016),rot=(0,b,0),rd=.012),.004)
    for i in range(5):b=np.pi+(i-2)*.62;f.add('tunic',f.box((np.sin(b)*.19,.84,np.cos(b)*.155),(.054,.1,.016),rot=(0,b,0),rd=.012),.004)
    f.add('belt',f.cloth([(1.0,.185),(.93,.19)],th=.03,sz=.84),.004);f.add('brass',f.box((0,.965,.175),(.045,.042,.016),rd=.01),.004)
    for s in S:f.add('steel',f.ell((s*.225,1.42,0),(.105,.09,.11)),.006)
    f.add('scarf',f.tor((0,1.52,.005),.115,.06,sc=(1,.95)),.03);f.add('scarf',f.tor((0,1.58,.01),.095,.045),.02);return f
def leg():
    f=Leg(h=.009);f.add('legs',f.chain([(0,.02,-.01),(0,-.22,.05),(0,-.46,-.04)],[.108,.098,.07],.03),.03);f.add('fur',f.chain([(0,-.44,-.04),(0,-.78,-.02)],[.058,.052],.03),.006);f.add('boot',f.chain([(0,-.79,-.05),(0,-.805,.1),(0,-.81,.27)],[.052,.058,.052],.03),.03);return f
def arm():
    f=Arm(h=.0086);f.add('sleeve',f.chain([(0,-.01,0),(0,-.3,0),(0,-.42,0)],[.085,.07,.066],.03),.03);f.add('tunic',f.cone((0,-.38,0),(0,-.56,0),.078,.062),.006);f.add('fur',f.cone((0,-.5,0),(0,-.63,0),.05,.05),.006);return f
def cloak():
    # not a cloak at all: the two ends of the scarf
    f=F((-.3,-.98,-.34),(.3,.12,.06),.0105)
    for s,l in((1,.92),(-1,.72)):f.add('scarf',np.maximum(np.maximum(np.abs(f.x-s*(.06+.09*np.clip(-f.y,0,1)))-(.05+.055*np.clip(-f.y,0,1)),np.abs(f.z+.17+.06*np.clip(-f.y,0,1)+s*.012)-.018),np.maximum(-f.y-l,f.y-.03)),.01)
    return f
def head():
    f=Head(lo=(-.22,-.3,-.22),hi=(.22,.26,.36));f.add('fur',f.ell((0,.04,-.01),(.13,.135,.15)),.03);f.add('fur',f.chain([(0,.02,.08),(0,-.03,.2)],[.115,.085],.03),.05);f.add('furl',f.ell((0,-.085,.17),(.075,.05,.1)),.02);[f.add('furl',f.ell((s*.045,-.055,.235),(.05,.042,.05)),.015) for s in S];f.add('nose',f.ell((0,-.0,.286),(.03,.02,.02)),.006);f.add('fur',f.chain([(0,-.05,.0),(0,-.24,-.02)],[.1,.085],.03),.05)
    for s in S:f.cut('fur',f.ell((s*.13,.06,.105),(.045,.042,.055)),.012);f.add('eye',f.ell((s*.112,.058,.095),(.042,.042,.052)),.003);f.add('ink',f.ell((s*.135,.056,.118),(.018,.027,.024)),.002);f.add('fur',f.chain([(s*.05,.095,.155),(s*.14,.115,.09)],[.027,.022],.02),.012)
    return f
def hair():
    f=Hair(h=.0086,lo=(-.26,.04,-.34),hi=(.26,.82,.2))
    for s,P in((1,[(.065,.13,-.03),(.1,.4,-.06),(.13,.62,-.1),(.15,.79,-.16)]),(-1,[(-.065,.13,-.03),(-.1,.38,-.05),(-.13,.56,-.02),(-.17,.55,.12)])):
        f.add('fur',f.chain(P,[.05,.075,.062,.012],.03,flat=(1,1,1.8)),.02);f.paint('ear',np.maximum(f.chain([(p[0]*1.02,p[1],p[2]+.05) for p in P[:3]],[.022,.046,.03],.02),-f.z-.07),['fur'])
    return f
