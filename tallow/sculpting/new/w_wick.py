# a shepherd: a wool hood and a long white beard
from com import *
HS=1.06
T=dict(trunk=1300,head=1900,hair=900)
COL=dict(boot='#4a3428',sole='#2c1e18',legs='#4a3428',tunic='#7c5c40',cloak='#7c5c40',fleece='#ece2cc',sleeve='#7c5c40',skin='#d8a47c',neck='#d8a47c',beard='#efe8da',ink='#241814',white='#f8efdc')
def trunk():
    f=Trunk(h=.0108,lo=(-.5,.2,-.48),hi=(.5,1.74,.46));f.add('cloak',f.cloth([(1.52,.12),(1.4,.24),(1.15,.27),(.75,.33),(.3,.41)],solid=True,folds=.022,nf=7,sz=.9),.03);f.cut('cloak',f.cloth([(.7,.26),(.15,.36)],solid=True,sz=.9),.02);[f.add('fleece',f.ell((np.sin(b)*.235,1.41+.03*np.cos(b)*-1,np.cos(b)*.21),(.095,.085,.09)),.02) for b in np.arange(11)*.5712];return f
def leg(): f=Leg();boot(f,top=-.42,r=.09,cuff=.0,foot=.17,toe=.075,thigh=.1);return f
def arm():
    f=Arm(h=.0088);f.add('sleeve',f.chain([(0,-.01,0),(0,-.3,0),(0,-.52,0)],[.095,.085,.105],.03),.04);f.add('skin',f.cone((0,-.5,0),(0,-.63,0),.05,.046),.008);return f
def head():
    f=Head(h=.0072,lo=(-.24,-.68,-.22),hi=(.24,.24,.42));f.add('skin',f.ell((0,.03,-.01),(.14,.155,.145)),.03);f.add('skin',f.chain([(0,.05,.13),(0,-.01,.19),(0,-.035,.2)],[.026,.036,.04],.02),.02)
    for s in S:f.add('skin',f.ell((s*.075,-.02,.1),(.048,.036,.04)),.03);f.cut('skin',f.ell((s*.06,.03,.148),(.038,.026,.036)),.015);f.add('white',f.ell((s*.06,.028,.112),(.036,.024,.022)),.003);f.add('ink',f.ell((s*.056,.027,.13),(.014,.017,.009)),.002);f.add('beard',f.chain([(s*.015,.075,.15),(s*.065,.085,.14),(s*.125,.05,.09)],[.019,.028,.014],.01),.005)
    f.add('beard',f.chain([(0,-.13,.06),(0,-.26,.15),(0,-.42,.24),(0,-.62,.28)],[.135,.125,.095,.015],.05),.01)
    for s in S:f.add('beard',f.chain([(s*.13,.0,.02),(s*.11,-.1,.07)],[.03,.06],.03),.03);f.add('beard',f.chain([(0,-.068,.175),(s*.07,-.09,.16),(s*.14,-.16,.13)],[.032,.036,.012],.02),.01)
    return f
def hair():
    f=Hair(h=.0088,lo=(-.3,-.26,-.52),hi=(.3,.4,.24));d=f.ell((0,.02,-.03),(.21,.225,.215));d=np.maximum(d,-f.ell((0,-.0,.08),(.155,.17,.22)));f.add('cloak',np.maximum(d,f.z-.12),.02);f.add('cloak',f.chain([(0,.12,-.08),(0,.17,-.17),(0,.13,-.25)],[.14,.1,.03],.04),.05);f.add('cloak',f.chain([(0,-.08,-.1),(0,-.22,-.06)],[.17,.14],.04),.04);f.cut('cloak',f.ell((0,-.02,.08),(.15,.18,.2)),.01);return f
