from kit import *
HS=1.06
T=dict(trunk=1900)
COL=dict(burn='#6a3038',comb='#c03c30',gildd='#a8702a',gild='#e0a438',boot='#2a2622',sole='#121014',strap='#8a5a30',legs='#363848',tunic='#4a6290',lining='#c8843c',shirt='#dcd8d0',sleeve='#4a6290',wrap='#6a4a34',skin='#c89478',neck='#b07c62',belt='#4a3020',brass='#d8963c',copper='#c8783a',cloak='#2c3a54',white='#f2f0ea',iris='#dff4ff',brow='#dcd8e4',mouth='#5a2c30',hair='#e4e0ee',haird='#9cc4e4',scar='#ecb8a8',strapg='#3a261c',lens='#a8d8f0',rope='#b89a68')
def trunk():
    f=Trunk(h=.0115,lo=(-.48,.05,-.46),hi=(.48,3.08,.4));torso(f,chest=(.19,.2,.135),waist=(.155,.2,.118))
    skirt(f,bot=.28,r=.33,rt=.165,folds=.05,nf=8,hem=.04,gap=[(1.06,.2),(.8,.45),(.28,.75)],solid=False,th=.018);skirt(f,c='legs',bot=.7,r=.18,rt=.15,folds=0,hem=0)
    f.paint('lining',np.maximum(np.abs(f.y-(.34+.0*f.x))-.022,-1),['tunic'])
    # shirt, lapels, high collar
    f.paint('shirt',np.maximum(np.abs(f.x)-.05*ss(1.02,1.35,f.y)-.012,np.maximum(1.04-f.y,-f.z)),['tunic'])
    for s in S:f.add('tunic',f.chain([(s*.03,1.08,.13),(s*.07,1.28,.145),(s*.1,1.46,.09)],[.018,.034,.03],.02,flat=(1,1,1.5)),.015)
    f.add('tunic',f.cloth([(1.66,.15),(1.58,.115),(1.46,.15)],th=.016,sz=.95,gap=[(1.66,1.0),(1.46,.7)]),.03)
    # a climber's harness
    for s in S:f.add('belt',f.chain([(s*.15,1.45,.06),(s*.08,1.2,.145),(s*.03,1.04,.13)],[.02]*3,.02,flat=(1,1,1.4)),.01);f.add('belt',f.chain([(s*.15,1.45,-.02),(s*.02,1.25,-.15)],[.02]*2,.02),.01)
    belt(f,r=.178,pouch=0);f.add('brass',f.tor((-.15,.94,.1),.036,.009,rot=(1.3,0,.4)),.003)
    # coils of rope and copper on the hip, joined to the belt
    for i,(c,y) in enumerate((('rope',.88),('copper',.86),('rope',.845))):f.add(c,f.tor((.185+.012*i,y,.03+.012*i),.085,.017,rot=(0,0,1.45)),.006)
    # the rod on his back
    f.add('copper',f.cone((0,.95,-.22),(0,2.62,-.24),.02,.017),.004)
    for y in(1.08,1.38):f.add('belt',f.ell((0,y,-.21),(.04,.03,.05)),.01)
    Q=np.array([0,2.62,-.24])
    f.add('gildd',f.cone(Q+[-.36,-.2,0],Q+[.36,-.2,0],.017,.017),.004);f.add('gildd',f.chain([Q+[.3,-.2,0],Q+[.45,-.2,0]],[.07,.006],.01,flat=(1,1,2)),.006);f.add('gildd',f.box(Q+[-.38,-.2,0],(.06,.06,.018),rot=(0,0,.785),rd=.008),.006);f.add('gild',f.ell(Q+[0,-.2,0],(.045,.045,.045)),.005)
    fl=(1,1,1.7);f.add('gild',f.chain([Q+[-.13,.1,0],Q+[.02,.06,0],Q+[.13,.15,0],Q+[.17,.29,0]],[.075,.115,.085,.052],.05,flat=fl),.02);f.add('gild',f.cone(Q+[0,.0,0],Q+[0,-.1,0],.03,.02),.02)
    for i,(x,y) in enumerate(((-.31,.36),(-.38,.25),(-.36,.12))):f.add('gild' if i%2==0 else 'gildd',f.chain([Q+[-.12,.1,0],Q+[(x-.1)*.6,y*.85+.03,0],Q+[x,y,0]],[.045,.05,.018],.04,flat=fl),.012)
    f.add('comb',f.chain([Q+[.12,.35,0],Q+[.17,.385,0],Q+[.225,.35,0]],[.026,.034,.018],.02,flat=fl),.006);f.add('comb',f.ell(Q+[.215,.23,0],(.022,.036,.022)),.005);f.add('gildd',f.cone(Q+[.21,.3,0],Q+[.285,.28,0],.026,.005),.005)
    f.paint('gildd',f.chain([Q+[-.06,.1,0],Q+[.04,.04,0],Q+[.07,.1,0]],[.012]*3,.01),['gild'])
    neck(f,hi=1.68);return f
def leg(): f=Leg();boot(f,top=-.34,r=.072,cuff=.016,point=.02,straps=(-.72,-.6,-.48),thigh=.092);return f
def arm():
    f=Arm();sleeve(f,r=(.085,.07,.074),to=-.44,wrap=None);f.paint('lining',np.abs(f.y+.45)-.018,['sleeve']);f.add('wrap',f.chain([(0,-.42,0),(0,-.62,0)],[.05,.046],.01),.01)
    for i in range(4):f.add('copper',f.tor((0,-.5-.026*i,0),.05,.0085,rot=(.12,0,0)),.002)
    return f
def cloak(): f=Cloak(L=1.0);cape(f,L=.78,w=.29,gap=(1.3,1.7,1.9),folds=.05,hem=.14,nf=8);return f
def head():
    f=Head(lo=(-.2,-.3,-.24),hi=(.2,.24,.26));face(f,w=.88,jaw=(.076,.095,.094),jy=-.065,chin=1,cheek=.032,nose=((.05,.118),(.008,.162),(-.03,.172)),nr=(.013,.019,.017),nw=.014,bt=(.066,.09,.07),bw=(.008,.01,.005),eye=(.023,.018),mouth=(-.092,.028,.005),ears=1.1,bags=1)
    # where it went in, and how it left
    for P in([(.04,.17,.11),(.075,.1,.12),(.06,.05,.13),(.095,.0,.1),(.07,-.05,.11),(.09,-.12,.08),(.06,-.19,.06)],[(.095,.0,.1),(.125,-.04,.04)],[(.07,-.05,.11),(.03,-.075,.14)],[(.075,.1,.12),(.12,.09,.06)]):f.paint('burn',f.chain(P,[.011]*len(P),.004),['skin','brow'])
    f.paint('white',f.ell((.051,.024,.13),(.015,.015,.02)),['iris'])
    crop(f,front=.02);return f
def hair():
    f=Hair(lo=(-.32,-.16,-.34),hi=(.32,.62,.26));d=f.ell((0,.06,-.035),(.142,.148,.152));d=np.maximum(d,(f.z-.05)+(f.y-.1)*-.5);f.add('hair',d,.01);rng=np.random.RandomState(2)
    # every hair of it straight up
    for i in range(21):
        a=i*2.4;r=.12*np.sqrt((i+.5)/21);p=np.array([np.sin(a)*r,.18-r*.55,-.03+np.cos(a)*r*.9]);q=p+[np.sin(a)*r*.75,.2+.12*rng.rand()-r*.5,np.cos(a)*r*.6-.01];f.add('hair',f.chain([p,(p+q)/2+[np.cos(a)*.012,0,.01],q],[.033,.02,.004],.015),.015)
    f.paint('haird',.33-f.y+.05*np.sin(f.x*70)*np.sin(f.z*60),['hair'])
    f.add('strapg',f.tor((0,.105,-.02),.137,.013,rot=(-.1,0,0),sc=(1,1.07)),.004)
    for s in S:f.add('brass',f.tor((s*.05,.115,.125),.034,.012,rot=(1.35,0,0)),.004);f.add('lens',f.ell((s*.05,.115,.125),(.03,.028,.018)),.002)
    return f
