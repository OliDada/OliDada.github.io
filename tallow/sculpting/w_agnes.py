from kit import *
HS=1.06
COL=dict(boot='#1c1a22',sole='#121018',legs='#1f1d28',tunic='#34313f',scap='#24222e',sleeve='#34313f',lining='#7a2438',wrap='#d8d0c0',skin='#c8a08a',neck='#d8d0c0',linen='#e4dccc',belt='#5a4432',brass='#d8a838',bead='#9c2a34',cloak='#24222e',veil='#24222e',white='#efe6d2',iris='#6a7a8c',brow='#c8c0b4',mouth='#6a3430',lips='#a8685c',rim='#d8a838',line='#a87c68')
def trunk():
    f=Trunk(lo=(-.5,-.0,-.46),hi=(.5,1.72,.48));torso(f,chest=(.205,.2,.145),waist=(.178,.2,.135))
    skirt(f,bot=.07,r=.44,rt=.175,folds=.055,nf=10,hem=.03,sz=.88,solid=False,th=.02);f.add('tunic',f.cloth([(1.06,.17),(.7,.25)],sz=.86,solid=True),.05)
    # the scapular: a long dark panel, front and back
    for z in S:f.add('scap',f.chain([(0,1.45,z*.13),(0,1.05,z*.165),(0,.62,z*.262),(0,.2,z*.365)],[.1,.095,.115,.13],.06,flat=(1,1,5.5)),.02)
    f.add('belt',f.cloth([(1.045,.195),(1.0,.198)],th=.02,sz=.86),.01)
    # rosary
    P=[(.1,1.0,.18),(.15,.86,.225),(.13,.7,.27),(.08,.6,.292)]
    for t in np.linspace(0,1,15):
        i=min(2,int(t*3));u=t*3-i;p=np.array(P[i])*(1-u)+np.array(P[i+1])*u;f.add('bead',f.ell(p,(.017,.017,.017)),.003)
    f.add('brass',f.box((.075,.52,.315),(.013,.062,.012),rot=(-.2,0,0),rd=.006),.004);f.add('brass',f.box((.075,.54,.31),(.04,.013,.012),rot=(-.2,0,0),rd=.006),.004)
    # collar
    f.add('linen',f.cloth([(1.58,.09),(1.52,.15),(1.44,.215),(1.37,.235)],th=.018,folds=.0,sz=.84),.03);f.add('linen',f.cone((0,1.45,0),(0,1.65,0),.095,.082),.03)
    f.add('brass',f.ell((0,1.41,.2),(.02,.02,.012)),.004);return f
def leg(): f=Leg();boot(f,top=-.55,r=.075,cuff=0,thigh=.1,heel=1);return f
def arm():
    f=Arm(h=.009);f.add('sleeve',f.chain([(0,-.01,0),(0,-.3,0),(0,-.52,0)],[.095,.088,.115],.05),.04);f.cut('sleeve',f.cone((0,-.5,0),(0,-.72,0),.085,.12),.012);f.paint('lining',f.y+.522,['sleeve']);f.add('wrap',f.cone((0,-.3,0),(0,-.62,0),.056,.045),.004)
    f.shade(1-.18*ss(.2,.8,np.sin(f.y*52+f.x*16)*.5+.5)*np.clip(1-abs(f.y+.31)/.16,0,1),['sleeve']);return f
def cloak(): f=Cloak(L=.8);cape(f,L=.6,w=.31,gap=(1.2,1.6,1.8),folds=.035,hem=.05,nf=8);return f
def head():
    f=Head(lo=(-.24,-.3,-.24),hi=(.24,.27,.24));face(f,w=.95,jaw=(.086,.088,.098),chin=1,cheek=.036,nose=((.05,.12),(.0,.158),(-.026,.162)),nr=(.013,.017,.02),nw=.016,bt=(.064,.07,.05),bw=(.007,.009,.005),browc='brow',mouth=(-.086,.022,.004),lips='lips',lid=.012,ears=0,bags=1,brow=.018)
    for s in S:f.add('rim',f.tor((s*.055,.02,.148),.036,.0062,rot=(1.5,0,0)),.002);f.paint('line',f.cone((s*.036,-.05,.13),(s*.052,-.085,.12),.005,.004),['skin'])
    f.add('rim',f.cone((-.02,.028,.158),(.02,.028,.158),.006,.006),.002)
    # the wimple, tight round the face
    w=f.ell((0,.02,-.02),(.15,.17,.158));w=np.minimum(w,f.cone((0,-.06,.0),(0,-.24,.01),.128,.12));w=np.maximum(w,-f.ell((0,-.005,.12),(.098,.128,.13)));f.add('linen',w,.005)
    f.add('linen',f.chain([(np.sin(a)*.1,-.005+np.cos(a)*.13,.115-.03*abs(np.sin(a))+.012*np.cos(a)) for a in np.linspace(0,6.283,19)],[.013]*19,.01),.008)
    f.add('linen',f.chain([(-.09,-.1,.1),(0,-.145,.12),(.09,-.1,.1)],[.03,.034,.03],.03),.03)
    f.shade(1-.2*ss(.3,.9,np.sin(f.y*70+f.x*20))*ss(-.09,-.15,f.y),['linen']);return f
def hair():
    f=Hair(h=.0095,lo=(-.38,-.62,-.42),hi=(.38,.32,.24));v=f.ell((0,.04,-.035),(.178,.2,.185));v=np.maximum(v,-f.y+.02);f.add('veil',v,.01)
    f.add('veil',f.cloth([(.12,.165),(.0,.185),(-.2,.225),(-.5,.3)],th=.014,folds=.045,nf=9,ph=1.2,sz=.95,c=(0,-.03),gap=[(.12,.75),(0,1.05),(-.5,1.25)],hem=.05),.04)
    f.cut('veil',f.ell((0,.015,-.02),(.158,.182,.165)),.01);f.cut('veil',f.ell((0,-.02,.17),(.15,.185,.19)),.02);f.shade(1-.25*ss(-.3,-.5,f.y),['veil']);return f
