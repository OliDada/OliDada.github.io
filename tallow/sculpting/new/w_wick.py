# Wick: he is made of it. A shepherd of tallow, burning down a little every day
from com import *
HS=1.0
T=dict(trunk=2600,head=2300,hair=900)
COL=dict(boot='#cdb27a',sole='#8a6c40',legs='#d8c08a',tunic='#e6d29c',wax='#e6d29c',waxl='#f6eac4',waxd='#b8945c',rag='#7a2630',ragd='#4e1622',sleeve='#e6d29c',skin='#eedcac',skind='#c4a066',neck='#d8c08a',dark='#3a2018',iris='#f2b440',white='#2c1814',mouth='#3a2018',wick='#2a201e',fire='#e8742c',firel='#ffd868')
def drips(f,c,R,rng,k=.03):
    for (b,y,r,l,w) in R:p=np.array([np.sin(b)*r,y,np.cos(b)*r*.9]);o=np.array([np.sin(b),0,np.cos(b)*.9]);f.add(c,f.chain([p-o*.03,p+o*.03+[0,-l*.5,0],p+o*.035+[0,-l,0]],[w*.8,w*.8,w],.03),k)
def trunk():
    f=Trunk(h=.0112,lo=(-.62,.03,-.58),hi=(.62,1.76,.58));rng=np.random.RandomState(4);y=f.y;a=np.arctan2(f.x,f.z)
    # a candle that has run: slumped shoulders, thick folds, a skirt of it round his feet
    f.add('wax',f.cloth([(1.62,.13),(1.52,.22),(1.4,.275),(1.1,.265),(.8,.28),(.45,.35),(.16,.5)],solid=True,sz=.9),.04);f.g['wax']+=.02*np.sin(a*7+y*3)*ss(1.4,.6,y)
    R=[]
    for i in range(18):R.append((i*.349+.1,1.43-.03*(i%3),.24,.28+.38*rng.rand(),.052+.02*rng.rand()))
    for i in range(17):R.append((i*.37+.2,.86-.08*(i%2),.275,.24+.3*rng.rand(),.055+.02*rng.rand()))
    drips(f,'wax',R,rng);f.cut('wax',f.cloth([(.42,.28),(.0,.42)],solid=True,sz=.9),.02)
    for i in range(15):b=i*.42;f.add('wax',f.ell((np.sin(b)*.49,.12+.02*(i%2),np.cos(b)*.44),(.085,.07,.085)),.05)
    f.paint('waxl',1.36+.05*np.sin(a*9)-y,['wax']);f.paint('waxd',y-.3-.06*np.sin(a*11),['wax']);f.shade(1-.2*ss(.1,.9,np.sin(a*18+2*np.sin(y*6))),['wax'])
    # what is left of a shepherd's scarf, sunk into him
    f.add('rag',f.tor((0,1.5,.01),.225,.062,sc=(1,.88)),.02);f.add('rag',f.chain([(.13,1.47,.2),(.17,1.3,.3),(.15,1.1,.34)],[.06,.065,.05],.02,flat=(1,1,1.6)),.02);f.paint('ragd',np.abs(((f.y*9+a*.9)%1)-.5)-.12,['rag']);neck(f,hi=1.64,r=.1);return f
def leg():
    f=Leg();f.add('legs',f.chain([(0,-.79,0),(0,-.45,0),(0,.02,0)],[.095,.09,.12],.03),.03);f.add('boot',f.ell((0,-.8,.07),(.11,.06,.17)),.05);f.add('sole',f.box((0,-.85,.06),(.09,.012,.14),rd=.01),.01);return f
def arm():
    f=Arm(h=.009);f.add('sleeve',f.chain([(0,-.01,0),(0,-.28,0),(0,-.6,0)],[.12,.1,.075],.05),.04)
    for i in range(6):b=i*1.05;f.add('sleeve',f.chain([(np.sin(b)*.08,-.18-.05*(i%3),np.cos(b)*.08),(np.sin(b)*.1,-.34-.05*(i%2),np.cos(b)*.1)],[.03,.034],.02),.03)
    return f
def head():
    # his face is going too. The beard has already run
    f=Head(lo=(-.27,-.46,-.26),hi=(.27,.26,.3));f.add('skin',f.ell((0,.03,-.01),(.165,.17,.165)),.03);f.add('skin',f.ell((0,-.09,.02),(.15,.12,.13)),.06)
    f.add('skin',f.chain([(0,.05,.14),(0,-.01,.195),(.004,-.075,.2)],[.026,.034,.04],.02),.03);f.add('skin',f.chain([(.004,-.075,.2),(.008,-.13,.195)],[.026,.012],.01),.02)
    for s in S:
        f.cut('skin',f.ell((s*.068,.022,.165),(.043,.034+.008*(s>0),.05)),.02);f.add('white',f.ell((s*.068,.02,.125),(.046,.04,.03)),.004);f.add('iris',f.ell((s*.066,.016,.153),(.0165,.0165,.01)),.002)
        f.add('skin',f.chain([(s*.014,.085,.165),(s*.075,.088,.155),(s*.15,.02,.1)],[.03,.036,.028],.02),.03);f.add('skin',f.chain([(s*.12,.05,.13),(s*.135,-.05,.12),(s*.13,-.13,.1)],[.024,.026,.016],.02),.03)
        f.add('skin',f.chain([(s*.03,-.1,.175),(s*.075,-.13,.165),(s*.105,-.22,.13)],[.026,.034,.022],.02),.03)
    for x,l,z,r in((-.11,.2,.1,.036),(-.062,.27,.135,.04),(-.01,.31,.15,.042),(.045,.24,.145,.04),(.1,.21,.105,.036)):f.add('skin',f.chain([(x,-.14,z-.01),(x*1.05,-.14-l*.6,z+.012),(x*1.05,-.14-l,z)],[r,r*.85,r*.9],.02),.024)
    f.add('mouth',f.ell((0,-.118,.17),(.034,.014,.02)),.004);f.paint('skind',f.y+.27+.02*np.sin(f.x*60),['skin']);f.shade(1-.16*ss(.2,.9,np.sin(f.x*55)),['skin']);return f
def hair():
    f=Hair(lo=(-.28,-.1,-.3),hi=(.28,.62,.26))
    # the top of a candle: a rim, a pool, and a flame no bigger than it needs to be
    f.add('skin',f.cloth([(.24,.15),(.16,.175),(.06,.176)],solid=True,c=(0,-.01)),.02);f.add('skin',f.tor((0,.225,-.01),.135,.034),.03)
    for i in range(8):b=i*.79+.3;l=.07+.09*(i%3);f.add('skin',f.chain([(np.sin(b)*.165,.21,-.01+np.cos(b)*.165),(np.sin(b)*.185,.21-l,-.01+np.cos(b)*.18)],[.032,.036],.02),.02) if np.cos(b)<.75 else None
    f.cut('skin',f.ell((0,.27,-.01),(.115,.05,.115)),.02);f.paint('waxl' if 0 else 'skind',f.ell((0,.22,-.01),(.11,.03,.11)),['skin'])
    f.add('wick',f.chain([(0,.2,-.01),(.005,.29,-.01),(.02,.33,-.005)],[.017,.015,.013],.01),.004);f.add('fire',f.chain([(.01,.325,-.008),(.015,.39,-.01),(-.005,.47,-.015),(.012,.56,-.03)],[.04,.058,.034,.005],.03),.01);f.paint('firel',f.chain([(.01,.3,.0),(.012,.4,.0)],[.05,.03],.02),['fire']);return f
