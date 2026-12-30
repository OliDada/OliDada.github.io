# a match
from com import *
HS=1.12
T=dict(trunk=900,head=1900)
COL=dict(boot='#dcb884',sole='#a87c4c',legs='#dcb884',tunic='#dcb884',wood='#dcb884',char='#2c242a',sleeve='#2c242a',skin='#c43a2c',skind='#8c2222',neck='#2c242a',white='#ffd45c',iris='#2a1014',mouth='#2a1014',tooth='#ffe9b0')
def trunk():
    f=Trunk(h=.009,lo=(-.28,.6,-.26),hi=(.28,1.74,.26));f.add('wood',f.box((0,1.2,0),(.115,.46,.1),rd=.03),.02);f.add('wood',f.box((0,.86,0),(.15,.09,.1),rd=.04),.05);f.add('wood',f.box((0,1.45,0),(.145,.06,.1),rd=.04),.05);f.paint('char',1.3+.05*np.sin(np.arctan2(f.x,f.z)*3)-f.y,['wood']);return f
def leg():
    f=Leg(h=.0085);f.add('wood',f.chain([(0,.02,0),(0,-.78,0)],[.062,.05],.01),.02);f.add('wood',f.chain([(0,-.8,-.02),(0,-.805,.15)],[.05,.042],.02),.02);return f
def arm():
    f=Arm(h=.0082);f.add('sleeve',f.chain([(0,-.0,0),(0,-.3,.0),(0,-.62,0)],[.058,.046,.042],.02),.02);return f
def head():
    f=Head(lo=(-.24,-.28,-.24),hi=(.24,.34,.27));f.add('skin',f.ell((0,.04,0),(.185,.24,.18)),.03);f.add('skin',f.ell((0,-.1,.01),(.145,.12,.14)),.06);f.paint('skind',.2-f.y+.03*np.sin(np.arctan2(f.x,f.z)*4),['skin'])
    for s in S:f.cut('skin',f.ell((s*.075,.03,.175),(.056,.05,.05),(0,0,s*.45)),.01);f.add('white',f.ell((s*.075,.03,.122),(.058,.05,.045),(0,0,s*.45)),.003);f.add('iris',f.ell((s*.066,.022,.164),(.018,.022,.01)),.002)
    P=[(-.12,-.05,.12),(-.06,-.105,.15),(0,-.118,.158),(.06,-.105,.15),(.12,-.05,.12)];f.cut('skin',f.chain(P,[.014,.034,.04,.034,.014],.01),.01);f.add('mouth',f.chain([(x*.92,y,z-.03) for x,y,z in P],[.02,.038,.044,.038,.02],.01),.003)
    for i in range(6):u=(i-2.5)/2.6;f.add('tooth',f.cone((u*.095,-.062+.05*u*u,.158-.04*u*u),(u*.093,-.105+.05*u*u,.163-.04*u*u),.017,.004),.003)
    return f
