# a ram on his hind legs
from com import *
HS=1.12
T=dict(trunk=2300,head=1500,hair=1700)
COL=dict(boot='#1e1a20',sole='#1e1a20',legs='#2e2830',tunic='#ece2cc',wool='#ece2cc',sleeve='#2e2830',skin='#2e2830',neck='#ece2cc',eye='#ffc83c',ink='#0e0a0c',horn='#b08a54',nose='#5c464a')
def fluff(f,c,o,R,n,r,seed=3,cond=lambda p:True):
    for i in range(n):
        y=1-2*(i+.5)/n;q=np.sqrt(1-y*y);b=i*2.39996+seed;p=np.array([np.cos(b)*q,y,np.sin(b)*q])
        if cond(p):f.add(c,f.ell(tuple(np.array(o)+p*np.array(R)),(r,r,r)),.022)
def trunk():
    f=Trunk(h=.0128,lo=(-.6,.4,-.58),hi=(.6,1.86,.56));f.add('wool',f.ell((0,1.12,-.03),(.4,.42,.36)),.03);f.add('wool',f.ell((0,1.42,-.06),(.34,.26,.3)),.08);fluff(f,'wool',(0,1.14,-.03),(.37,.44,.34),34,.125);fluff(f,'wool',(0,1.46,-.07),(.3,.22,.26),16,.115,1);return f
def leg():
    f=Leg(h=.009);f.add('legs',f.chain([(0,.02,0),(0,-.28,.05),(0,-.52,-.03),(0,-.74,0)],[.13,.09,.06,.058],.03),.03);[f.add('boot',f.chain([(s*.035,-.76,.0),(s*.045,-.81,.09)],[.058,.05],.02),.008) for s in S];return f
def arm():
    f=F((-.24,-.76,-.24),(.24,.2,.24),.0098);f.add('sleeve',f.chain([(0,.0,0),(0,-.3,0),(0,-.62,0)],[.11,.09,.085],.03),.03);fluff(f,'wool',(0,-.07,0),(.1,.13,.1),12,.09);f.add('wool',f.ell((0,-.07,0),(.13,.16,.13)),.02);return f
def head():
    f=Head(lo=(-.25,-.36,-.24),hi=(.25,.26,.4));f.add('skin',f.ell((0,.04,.0),(.145,.14,.15)),.03);f.add('skin',f.chain([(0,.03,.08),(0,-.07,.2),(0,-.14,.27)],[.125,.1,.085],.03),.05);f.add('nose',f.ell((0,-.1,.345),(.045,.026,.02)),.008);f.paint('ink',f.chain([(-.07,-.175,.27),(0,-.18,.35),(.07,-.175,.27)],[.011,.013,.011],.005),['skin'])
    for s in S:f.cut('skin',f.ell((s*.1,.055,.135),(.045,.036,.05)),.012);f.add('eye',f.ell((s*.09,.052,.115),(.042,.034,.044)),.003);f.add('ink',f.ell((s*.1,.05,.153),(.026,.013,.014)),.002);f.add('skin',f.chain([(s*.035,.085,.165),(s*.13,.11,.1)],[.028,.026],.02),.012)
    return f
def hair():
    f=Hair(h=.0098,lo=(-.46,-.28,-.34),hi=(.46,.4,.34));f.add('wool',f.ell((0,.12,-.05),(.15,.12,.14)),.03);fluff(f,'wool',(0,.13,-.05),(.13,.1,.12),12,.075,2,lambda p:p[1]>-.3);fluff(f,'wool',(0,-.02,-.1),(.13,.15,.08),16,.08,1,lambda p:p[2]<.1)
    for s in S:
        P=[];R=[]
        for i in range(9):
            t=i/8;b=1.75-t*5.0;q=.2-.1*t;P.append((s*(.12+.2*min(1,t*1.9)+.07*t),.045+np.sin(b)*q,-.06-np.cos(b)*q*1.0*-1*-1));R.append(.082*(1-t)**.7+.012)
        f.add('horn',f.chain(P,R,.012),.006)
    return f
