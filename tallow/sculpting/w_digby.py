from kit import *
HS=1.12
COL=dict(boot='#3a2c22',sole='#181310',strap='#1e1814',legs='#4a4438',tunic='#5a5c44',waist='#7a4a38',sleeve='#d0c4a8',wrap='#d0c4a8',skin='#c88e74',nose='#c87060',neck='#a87458',apron='#7c5c40',belt='#2a201a',brass='#c8923a',scarf='#8c4a32',cloak='#34362a',white='#efe6d2',iris='#4a5a3c',brow='#8a8278',stache='#a8a094',hair='#8a8278',mouth='#4a2420',hat='#2c2a28',hatb='#7a6a50',hatd='#4a4438',steel='#8a94a2',wood='#8a6040',mud='#4a3a28')
def trunk():
    f=Trunk(lo=(-.46,.05,-.5),hi=(.46,2.05,.42));torso(f,chest=(.215,.2,.155),waist=(.215,.22,.16),belly=.06);skirt(f,bot=.56,r=.29,rt=.215,folds=.03,nf=8,hem=.03)
    f.paint('waist',np.maximum(np.abs(f.x)-.1-.25*np.clip(1.0-f.y,0,1),np.maximum(1.02-f.y,-f.z)),['tunic'])
    for i in range(4):f.add('brass',f.ell((0,1.1+i*.075,.225-.022*max(0,i-1)),(.014,.014,.012)),.003)
    # an apron with the graves still on it
    f.add('apron',f.chain([(0,1.02,.19),(0,.88,.212),(0,.64,.25)],[.16,.17,.15],.05,flat=(1,1,6)),.02);f.paint('mud',f.y-.62-.04*np.sin(f.x*40)-.03*np.sin(f.x*91),['apron']);belt(f,r=.23,pouch=0)
    f.add('scarf',f.tor((0,1.53,.0),.125,.05,sc=(1,.95)),.05);f.add('scarf',f.chain([(-.07,1.5,.12),(-.09,1.38,.18),(-.08,1.24,.2)],[.036,.034,.03],.02,flat=(1,1,1.7)),.02);f.paint('hatb',np.abs(((f.y*14)%1)-.5)-.13,['scarf'])
    # the spade, strapped across his back
    a=np.array([.26,.72,-.27]);b=np.array([-.2,1.78,-.27]);f.add('wood',f.cone(a,b,.021,.021),.004);d=(b-a)/np.linalg.norm(b-a);f.add('wood',f.cone(a-d*.0+[-.07,-.03,0],a+[.07,.03,0],.02,.02),.01)
    f.add('steel',f.chain([b+d*.02,b+d*.2],[.115,.075],.03,flat=(1,1,6)),.006);f.add('steel',f.cone(b-d*.05,b+d*.08,.03,.02),.01);f.paint('mud',-(f.y-1.93)+.02*np.sin(f.x*60),['steel'])
    f.add('belt',f.chain([(.19,1.45,.05),(.02,1.3,-.2),(-.05,1.25,-.28)],[.024]*3,.03),.01);f.add('belt',f.chain([(.2,1.44,.03),(.04,1.24,.19),(-.18,1.06,.13)],[.022]*3,.03,flat=(1,1,1.5)),.015);neck(f,r=.08);return f
def leg(): f=Leg();boot(f,top=-.46,r=.098,cuff=.034,foot=.17,toe=.082,straps=(-.62,),thigh=.12,heel=1);f.paint('mud',f.y+.74+.03*np.sin(np.arctan2(f.x,f.z)*5),['boot']);return f
def arm(): f=Arm();sleeve(f,r=(.105,.098,.085),to=-.42,wrap=None);f.add('sleeve',f.tor((0,-.42,0),.075,.028),.02);f.add('skin',f.chain([(0,-.42,0),(0,-.62,0)],[.066,.054],.01),.01);f.add('tunic',f.ell((0,0,0),(.125,.12,.12)),.02);return f
def cloak(): f=Cloak(L=.9);cape(f,L=.68,w=.33,gap=(1.2,1.6,1.8),folds=.04,hem=.08,nf=7);return f
def head():
    f=Head(lo=(-.24,-.3,-.24),hi=(.24,.24,.28));face(f,w=1.06,jaw=(.122,.092,.115),jy=-.07,cheek=.05,nose=((.045,.125),(.0,.155),(-.02,.165)),nr=(.018,.03,.036),nw=.024,bt=(.07,.07,.036),bw=(.017,.02,.01),eye=(.021,.0125),lid=.012,bags=1,mouth=(-.1,.02,.006),ears=1.2)
    f.paint('nose',f.ell((0,-.018,.17),(.04,.035,.05)),['skin']);f.add('skin',f.ell((0,-.14,.05),(.1,.05,.085)),.05)
    for s in S:f.add('stache',f.chain([(s*.004,-.052,.17),(s*.055,-.07,.158),(s*.11,-.1,.115),(s*.14,-.085,.08)],[.02,.032,.024,.008],.02),.012);f.add('stache',f.chain([(s*.138,.05,.02),(s*.142,-.03,.03),(s*.13,-.07,.05)],[.018,.03,.016],.02),.012)
    crop(f,'hair',front=.02,r=(.146,.13,.152));return f
def hair():
    f=Hair(lo=(-.36,-.05,-.4),hi=(.36,.52,.34));a=np.arctan2(f.x,f.z+.02);r=np.sqrt(f.x**2+(f.z+.02)**2);y0=.115+.12*f.z+.16*np.clip(np.abs(f.x)-.14,0,1)
    f.add('hat',np.maximum(np.abs(f.y-y0)-.012,r-.25)*.8,.01);f.add('hat',f.cloth([(.45,.178),(.3,.155),(.1,.165)],folds=.0,sz=1.03,c=(0,-.03),solid=True),.02)
    f.cut('hat',f.ell((.03,.49,-.02),(.15,.05,.14)),.02);f.cut('hat',f.box((-.1,.3,.13),(.055,.012,.05),rot=(0,0,.5)),.01);f.cut('hat',f.ell((0,.0,-.02),(.148,.17,.155)),.01)
    f.add('hatb',f.cloth([(.18,.166),(.125,.17)],th=.012,sz=1.03,c=(0,-.03)),.004);f.paint('hatd',f.box((.1,.36,.1),(.05,.035,.09),rot=(0,.6,.2)),['hat']);return f
