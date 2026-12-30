from com import *
HS=1.14
T=dict(trunk=1500,head=1900,hair=1000)
COL=dict(boot='#1c1a22',sole='#121018',legs='#1f1d28',tunic='#34313f',sleeve='#34313f',lining='#8c2438',wrap='#f0e8d8',skin='#d8a88c',neck='#f0e8d8',linen='#f0e8d8',belt='#7a4a30',brass='#e0a83c',bead='#a82c3c',veil='#24222e',ink='#1a1218',white='#fbf4e4',lips='#9c4a44')
def trunk():
    f=Trunk(h=.0115,lo=(-.52,.02,-.5),hi=(.52,1.72,.5));torso(f,chest=(.205,.2,.145),waist=(.175,.2,.135));f.add('tunic',f.cloth([(1.1,.17),(.85,.23),(.45,.34),(.07,.45)],solid=True,folds=.022,nf=8,sz=.9),.05);f.cut('tunic',f.cloth([(.6,.22),(.0,.4)],solid=True,sz=.9),.02)
    f.add('belt',f.cloth([(1.05,.19),(.995,.195)],th=.026,sz=.86),.006)
    P=[(.1,1.0,.18),(.15,.84,.235),(.12,.7,.285)]
    for t in np.linspace(0,1,7):
        i=min(1,int(t*2));u=t*2-i;p=np.array(P[i])*(1-u)+np.array(P[i+1])*u;f.add('bead',f.ell(p,(.025,.025,.025)),.003)
    f.add('brass',f.box((.115,.565,.325),(.02,.1,.018),rot=(-.24,0,0),rd=.006),.004);f.add('brass',f.box((.115,.595,.32),(.062,.02,.018),rot=(-.24,0,0),rd=.006),.004)
    f.add('linen',f.cloth([(1.58,.1),(1.5,.17),(1.4,.24),(1.31,.265)],solid=True,sz=.86),.02);return f
def leg(): f=Leg();boot(f,top=-.55,r=.075,cuff=0,thigh=.1,heel=1);return f
def arm():
    f=Arm(h=.009);f.add('sleeve',f.chain([(0,-.01,0),(0,-.3,0),(0,-.5,0)],[.1,.09,.115],.05),.04);f.cut('sleeve',f.cone((0,-.5,0),(0,-.72,0),.085,.12),.012);f.add('lining',f.tor((0,-.55,0),.112,.02),.004);f.add('wrap',f.cone((0,-.3,0),(0,-.62,0),.056,.045),.004);return f
def head():
    f=Head(lo=(-.24,-.32,-.22),hi=(.24,.24,.32));f.add('linen',f.ell((0,.01,-.02),(.168,.19,.165)),.03);f.add('linen',f.ell((0,-.15,.02),(.15,.12,.145)),.05);f.cut('linen',f.ell((0,.005,.16),(.122,.14,.1)),.01);f.add('skin',f.ell((0,.01,.03),(.128,.142,.125)),.004);f.add('skin',f.ell((0,-.06,.07),(.095,.075,.082)),.04);f.add('skin',f.chain([(0,.045,.145),(0,-.01,.195),(0,-.025,.197)],[.022,.03,.031],.02),.02)
    for s in S:f.add('skin',f.ell((s*.07,-.03,.12),(.04,.034,.034)),.025);f.cut('skin',f.ell((s*.056,.03,.165),(.037,.026,.034)),.012);f.add('white',f.ell((s*.056,.028,.13),(.036,.024,.022)),.003);f.add('ink',f.ell((s*.052,.027,.148),(.014,.018,.009)),.002);f.add('ink',f.chain([(s*.02,.062,.156),(s*.056,.08,.15),(s*.1,.078,.115)],[.01,.014,.007],.01),.005)
    f.paint('lips',f.chain([(-.036,-.09,.15),(0,-.086,.155),(.036,-.09,.15)],[.012,.014,.012],.005),['skin']);return f
def hair():
    # one veil from the crown to the middle of the back
    f=Hair(h=.0095,lo=(-.4,-.78,-.46),hi=(.4,.32,.24));f.add('veil',f.ell((0,.045,-.035),(.185,.205,.19)),.01);f.add('veil',f.cloth([(.1,.185),(-.12,.205),(-.4,.27),(-.72,.33)],th=.03,folds=.02,nf=7,ph=1.2,sz=.9,c=(0,-.03),gap=[(.1,.85),(-.1,1.0),(-.72,1.45)]),.03)
    f.cut('veil',f.ell((0,.0,.15),(.15,.19,.2)),.015);f.cut('veil',f.ell((0,-.0,-.02),(.15,.17,.15)),.01);return f
