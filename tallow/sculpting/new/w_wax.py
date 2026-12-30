# a candle
from com import *
HS=1.0
T=dict(trunk=1500,head=1700,hair=700)
COL=dict(boot='#d8bc80',sole='#a88850',legs='#ecd9a4',tunic='#ecd9a4',wax='#ecd9a4',waxd='#cda866',sleeve='#ecd9a4',skin='#ecd9a4',neck='#ecd9a4',ink='#2a1812',wick='#2a201e',fire='#e8742c',firel='#ffd868')
def trunk():
    f=Trunk(h=.0112,lo=(-.56,.03,-.54),hi=(.56,1.74,.54));f.add('wax',f.cloth([(1.72,.24),(1.4,.255),(.8,.27),(.42,.32),(.16,.46)],solid=True,sz=.95),.06);f.cut('wax',f.cloth([(.4,.26),(.0,.4)],solid=True,sz=.95),.03)
    # five fat drips, and the pool they made
    for b,h,l in((.5,1.5,.42),(1.75,1.55,.62),(2.9,1.5,.5),(4.1,1.56,.7),(5.4,1.48,.36)):o=np.array([np.sin(b)*.26,0,np.cos(b)*.25]);f.add('wax',f.chain([o+[0,h,0],o*1.06+[0,h-l,0]],[.05,.075],.03),.05)
    for i in range(9):b=i*.7;f.add('wax',f.ell((np.sin(b)*.44,.1,np.cos(b)*.41),(.13,.085,.12)),.07)
    f.paint('waxd',f.y-.17,['wax']);return f
def leg():
    f=Leg();f.add('legs',f.chain([(0,-.79,0),(0,.02,0)],[.09,.12],.03),.03);f.add('boot',f.ell((0,-.8,.06),(.11,.06,.16)),.05);return f
def arm():
    f=Arm(h=.009);f.add('sleeve',f.chain([(0,-.01,0),(0,-.3,0),(0,-.6,0)],[.1,.085,.075],.05),.04);return f
def head():
    f=Head(lo=(-.27,-.36,-.27),hi=(.27,.26,.34));f.add('skin',f.cloth([(.24,.235),(-.1,.242),(-.36,.25)],solid=True,sz=.98),.03)
    f.add('skin',f.chain([(0,.05,.21),(0,-.05,.27),(0,-.1,.265)],[.03,.042,.05],.02),.03)
    for s in S:f.add('skin',f.chain([(s*.02,.085,.225),(s*.13,.1,.19)],[.034,.03],.02),.03);f.cut('skin',f.ell((s*.083,.02,.235),(.05,.042,.05)),.015);f.add('ink',f.ell((s*.083,.02,.185),(.052,.044,.04)),.004);f.add('firel',f.ell((s*.08,.014,.22),(.015,.015,.012)),.002)
    for s in S:f.add('skin',f.chain([(s*.03,-.12,.24),(s*.1,-.16,.22),(s*.125,-.27,.2)],[.04,.045,.04],.03),.03)
    f.paint('ink',f.chain([(-.045,-.175,.23),(.045,-.175,.23)],[.014,.014],.01),['skin']);return f
def hair():
    f=Hair(lo=(-.28,.1,-.28),hi=(.28,.64,.28));f.add('skin',f.cloth([(.27,.225),(.15,.232)],solid=True,sz=.98),.03);f.cut('skin',f.ell((0,.3,0),(.17,.06,.17)),.02)
    for b in(1.4,2.9,4.6):f.add('skin',f.chain([(np.sin(b)*.22,.25,np.cos(b)*.22),(np.sin(b)*.24,.13,np.cos(b)*.24)],[.045,.055],.02),.04)
    f.add('wick',f.chain([(0,.2,0),(0,.33,0)],[.02,.018],.01),.004);f.add('fire',f.chain([(0,.34,0),(0,.42,0),(.01,.52,-.01),(.0,.62,-.02)],[.05,.075,.042,.005],.03),.01);f.paint('firel',f.ell((0,.38,.03),(.055,.07,.06)),['fire']);return f
