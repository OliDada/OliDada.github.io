# a slim snowman in a winter coat
from com import *
HS=1.1
T=dict(trunk=1900,head=1500,hair=600)
COL=dict(boot='#3a3038',sole='#241c22',legs='#3a3038',tunic='#34507c',coat='#34507c',coatd='#22365a',snow='#edf3f5',sleeve='#34507c',skin='#edf3f5',neck='#edf3f5',ink='#1a1c26',scarf='#c43a34',ice='#8cd0ea',tin='#8c96a0',tind='#5c6672')
def trunk():
    f=Trunk(h=.0108,lo=(-.44,.3,-.42),hi=(.44,1.78,.5));f.add('snow',f.ell((0,.82,.02),(.235,.24,.235)),.02);f.add('snow',f.ell((0,1.2,.02),(.19,.19,.185)),.04)
    f.add('coat',f.cloth([(1.46,.15),(1.36,.235),(1.12,.235),(.85,.285),(.42,.34)],th=.03,sz=.88,gap=[(1.46,.25),(1.1,.5),(.42,.75)]),.02);f.add('coat',f.cone((-.2,1.36,-.01),(.2,1.36,-.01),.09,.09),.06)
    for h,z in((1.24,.2),(1.12,.2),(.9,.25)):f.add('ink',f.ell((0,h,z),(.036,.036,.03)),.004)
    f.add('scarf',f.tor((0,1.5,.0),.155,.075),.02);f.add('scarf',f.chain([(.1,1.47,.17),(.13,1.25,.25),(.14,1.0,.29)],[.06,.06,.075],.02,flat=(1,1,.5)) if 0 else f.chain([(.1,1.47,.17),(.13,1.25,.24),(.14,1.0,.28)],[.055,.055,.065],.02),.02);return f
def leg(): f=Leg();boot(f,top=-.46,r=.092,cuff=.02,foot=.17,toe=.08,thigh=.1);return f
def arm():
    f=Arm(h=.0088);f.add('sleeve',f.chain([(0,-.01,0),(0,-.3,0),(0,-.54,0)],[.1,.085,.092],.03),.04);f.add('skin',f.ell((0,-.6,0),(.06,.06,.06)),.01);return f
def head():
    f=Head(lo=(-.25,-.27,-.24),hi=(.25,.27,.52));f.add('skin',f.ell((0,.0,0),(.215,.215,.205)),.03);f.add('skin',f.chain([(-.15,.095,.11),(-.05,.055,.195),(.05,.055,.195),(.15,.095,.11)],[.032,.036,.036,.032],.02),.03)
    for s in S:f.cut('skin',f.ell((s*.082,.005,.2),(.05,.04,.045)),.012);f.add('ink',f.ell((s*.082,.005,.162),(.05,.042,.038)),.004);f.add('ice',f.ell((s*.075,.012,.196),(.015,.015,.01)),.002)
    f.add('ice',f.cone((0,-.045,.16),(0,-.08,.48),.045,.006),.006)
    for i in range(5):u=(i-2)/2;f.add('ink',f.ell((u*.105,-.125+.045*u*u,.166-.035*u*u),(.019,.019,.02)),.003)
    return f
def hair():
    # a bucket, a little to one side
    f=Hair(lo=(-.3,.02,-.3),hi=(.3,.56,.3));r=.2;y=f.y+f.x*r;x=f.x-(f.y-.15)*r;q=np.hypot(x,f.z+.01);R=.205-.17*(y-.13);d=np.maximum(q-R,np.maximum(.13-y,y-.42));f.add('tin',d,.01);f.add('tind',np.hypot(q-.21,y-.14)-.022,.004);f.add('tind',np.hypot(q-.165,y-.415)-.014,.004);return f
