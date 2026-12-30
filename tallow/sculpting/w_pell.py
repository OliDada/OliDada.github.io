# Pell: turned on a lathe. A skittle, a ball for a head, and paint where the clothes should be
from com import *
HS=1.0
T=dict(trunk=1700,head=3000,hair=700)
COL=dict(gap='#2a1218',boot='#26202a',sole='#141016',wood='#d0a46c',woodd='#94683c',legs='#e6dcc4',tunic='#a82c34',coat='#a82c34',coatd='#6e1a28',gold='#dcab4c',sleeve='#a82c34',cream='#e6dcc4',face='#ecdfc4',cheek='#d0585c',white='#fbf6e8',iris='#1c1620',line='#26181e',hair='#26202a',belt='#26202a')
def seam(f,on):f.shade(1-.12*ss(.3,.95,np.sin(f.y*85)),on)
def trunk():
    f=Trunk(lo=(-.42,.05,-.42),hi=(.42,1.74,.42));y=f.y;a=np.arctan2(f.x,f.z)
    f.add('coat',f.cloth([(1.47,.1),(1.4,.2),(1.26,.225),(1.1,.165),(1.03,.16),(.9,.25),(.74,.315),(.62,.29),(.58,.16)],solid=True,sz=1.0),.02)
    f.paint('cream',y-.8,['coat']);f.paint('gold',np.abs(y-.8)-.014,['coat','cream']);f.paint('belt',np.abs(y-1.06)-.04,['coat']);f.paint('gold',np.maximum(np.abs(y-1.06)-.034,np.maximum(np.abs(f.x)-.04,-f.z)),['belt'])
    # braid across the chest, painted straight on
    for h in(1.17,1.25,1.33):f.paint('gold',np.maximum(np.abs(y-h-.25*np.abs(f.x)*np.abs(f.x)*4)-.009,np.maximum(np.abs(f.x)-.12,-f.z)),['coat']);[f.paint('gold',f.ell((s*.125,h+.015,.18),(.02,.02,.1)),['coat']) for s in S]
    f.paint('gold',np.abs(y-1.43)-.012,['coat']);f.paint('wood',f.ell((.2,.7,.2),(.09,.06,.12))+.02*np.sin(f.x*60),['coat','cream','gold']);f.paint('wood',f.ell((-.17,1.32,-.12),(.07,.05,.09))+.015*np.sin(f.y*70),['coat','cream','gold']);f.paint('line',f.chain([(-.1,.98,.24),(-.13,.86,.26),(-.1,.72,.32)],[.006,.005,.002],.01),['coat','cream','gold'])
    seam(f,['coat','cream']);f.add('woodd',f.ell((0,1.5,0),(.075,.07,.075)),.004);return f
def leg():
    f=Leg();f.add('woodd',f.ell((0,-.04,0),(.085,.085,.085)),.01);f.add('legs',f.chain([(0,-.13,0),(0,-.24,0),(0,-.36,0)],[.062,.08,.056],.02),.004);f.add('woodd',f.ell((0,-.43,0),(.06,.06,.06)),.004);f.add('boot',f.chain([(0,-.5,0),(0,-.6,-.004),(0,-.76,0)],[.058,.078,.056],.02),.004);f.add('boot',f.ell((0,-.8,.05),(.076,.055,.125)),.03);f.paint('gold',np.abs(f.y+.51)-.012,['boot']);f.add('sole',f.box((0,-.848,.05),(.07,.014,.125),rd=.012),.01);return f
def arm():
    f=Arm();f.add('sleeve',f.ell((0,-.01,0),(.088,.09,.088)),.02);f.add('sleeve',f.chain([(0,-.09,0),(0,-.16,0),(0,-.24,0)],[.055,.066,.046],.02),.004);f.add('woodd',f.ell((0,-.3,0),(.052,.052,.052)),.004);f.add('sleeve',f.chain([(0,-.36,0),(0,-.44,0),(0,-.54,0)],[.046,.064,.05],.02),.004);f.paint('gold',np.abs(f.y+.52)-.014,['sleeve']);f.add('woodd',f.ell((0,-.585,0),(.04,.04,.04)),.004);return f
def head():
    # a block of a head, and a jaw on a pin that hangs down to his chest
    f=Head(lo=(-.27,-.46,-.26),hi=(.27,.24,.32));f.add('face',f.cloth([(.2,.17),(.15,.195),(-.04,.2),(-.08,.19)],solid=True,sz=.98),.02)
    f.add('face',f.chain([(0,.075,.18),(0,.02,.25),(0,.005,.27)],[.026,.036,.034],.01),.008);f.paint('cheek',f.ell((0,.005,.28),(.034,.03,.03)),['face'])
    for s in S:
        f.cut('face',f.ell((s*.08,.075,.2),(.05,.042,.03)),.008);f.add('white',f.ell((s*.08,.075,.17),(.049,.042,.026)),.003);f.add('iris',f.ell((s*.074,.068,.192),(.0145,.017,.009)),.002);f.add('hair',f.chain([(s*.025,.115,.198),(s*.08,.15,.182),(s*.145,.115,.145)],[.012,.02,.01],.01),.004);f.paint('cheek',f.ell((s*.135,.0,.15),(.04,.034,.08)),['face'])
        f.add('hair',f.chain([(s*.012,-.035,.2),(s*.07,-.045,.195),(s*.13,-.02,.165),(s*.16,.015,.14)],[.018,.026,.018,.006],.02),.006);f.add('gold',f.ell((s*.2,-.09,.03),(.018,.03,.03)),.004)
    # upper teeth in the head, lower teeth in the jaw
    f.add('gap',f.box((0,-.14,.07),(.13,.1,.1),rd=.02),.004)
    for i in range(7):f.add('white',f.box((-.09+i*.03,-.087,.178-.35*(-.09+i*.03)**2*4),(.0135,.03,.014),rd=.004),.001)
    f.add('face',f.box((0,-.295,.1),(.135,.085,.115),rd=.035),.02);f.add('face',f.chain([(-.165,-.09,.03),(-.15,-.26,.06)],[.026,.034],.01),.015);f.add('face',f.chain([(.165,-.09,.03),(.15,-.26,.06)],[.026,.034],.01),.015);f.cut('face',f.box((0,-.2,.08),(.105,.03,.1),rd=.01),.006)
    for i in range(7):f.add('white',f.box((-.084+i*.028,-.2,.19),(.0125,.026,.013),rd=.004),.001)
    f.add('hair',f.chain([(0,-.32,.215),(0,-.41,.2)],[.05,.012],.02),.008)
    f.paint('wood',f.ell((-.1,.17,.13),(.05,.03,.06))+.012*np.sin(f.x*80),['face']);f.paint('wood',f.ell((.1,-.35,.17),(.05,.03,.08))+.012*np.sin(f.x*80),['face']);f.paint('line',f.chain([(.11,.19,.12),(.13,.1,.165),(.12,.03,.18)],[.006,.005,.002],.01),['face']);seam(f,['face']);return f
def hair():
    f=Hair(lo=(-.28,-.14,-.3),hi=(.28,.62,.28));f.add('hair',f.cloth([(.19,.205),(.05,.215),(-.1,.2)],th=.03,gap=[(.19,.85),(-.1,1.35)]),.01)
    f.add('coat',f.cloth([(.56,.225),(.5,.23),(.3,.2),(.17,.21)],solid=True),.02);f.add('hair',f.tor((0,.18,0),.21,.024),.004);f.paint('gold',np.abs(f.y-.51)-.018,['coat']);f.paint('gold',np.abs(f.y-.235)-.013,['coat']);z=.21;f.add('gold',f.ell((0,.37,z),(.06,.07,.02)),.004);f.paint('wood',f.ell((.15,.5,.12),(.07,.06,.09))+.015*np.sin(f.x*70),['coat','gold']);seam(f,['coat']);return f
