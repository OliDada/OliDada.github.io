from kit import *
HS=1.08
COL=dict(boot='#33262a',sole='#17131a',strap='#6a4a34',legs='#38344a',tunic='#46566e',leather='#5a3a2a',sleeve='#586a84',wrap='#8a7a68',skin='#b98468',neck='#a5745c',belt='#3c281f',brass='#c8923a',steel='#a8b2be',steeld='#6f7b8c',cloak='#2c3648',scarf='#8a3030',white='#efe6d2',iris='#4a8a5a',blind='#c8d0d4',brow='#241c22',hair='#2c2028',tie='#8a3030',mouth='#5c2c2c',lips='#b0584e',scar='#dc9c86')
def trunk():
    f=Trunk();torso(f,chest=(.2,.2,.14),waist=(.165,.2,.125))
    skirt(f,bot=.52,r=.29,rt=.17,folds=.03,nf=8,gap=None)
    # a leather cuirass with a ridge down the middle
    f.add('leather',f.ell((0,1.27,.0),(.215,.19,.16)),.03);f.add('leather',f.ell((0,1.1,.0),(.182,.14,.14)),.06)
    f.cut('leather',f.box((0,1.5,0),(.3,.06,.3)),.03)
    for s in S:f.add('leather',f.chain([(s*.13,1.45,.09),(s*.15,1.5,0),(s*.12,1.44,-.1)],[.03]*3,.02),.02)
    f.add('leather',f.chain([(0,1.38,.158),(0,1.05,.142)],[.014,.012],.02),.03)
    for i in range(3):
        for s in S:f.add('brass',f.ell((s*(.1+.012*i),1.33-i*.1,.137-.006*i),(.013,.013,.01)),.004)
    # tassets
    for s in S:
        for j,x in enumerate((.075,.175)):f.add('leather',f.box((s*x,.86-.01*j,.19-.06*j),(.052,.095,.014),rot=(-.12,s*(.15+.5*j),0),rd=.012),.006)
    belt(f,r=.186);f.add('belt',f.chain([(-.2,1.03,.08),(-.02,.96,.17),(.2,.93,.09)],[.02]*3,.03),.02)
    # one steel shoulder, three plates
    for i,(y,r) in enumerate(((1.455,.105),(1.40,.112),(1.345,.105))):f.add('steel' if i%2==0 else 'steeld',f.ell((-.235-.012*i,y,-.005),(r,.05,r*1.05)),.006)
    f.add('steel',f.chain([(-.2,1.5,.0),(-.17,1.57,-.02)],[.03,.012],.02),.02)
    # scarf
    f.add('scarf',f.tor((0,1.52,.005),.115,.047,sc=(1,.95)),.05);f.add('scarf',f.tor((0,1.565,.015),.095,.04,rot=(.18,0,.1)),.03)
    f.add('scarf',f.chain([(.09,1.5,.1),(.13,1.4,.16),(.12,1.24,.17)],[.035,.034,.03],.02,flat=(1,1,1.8)),.02)
    neck(f);return f
def leg():
    f=Leg();boot(f,top=-.36,straps=(-.7,-.5),r=.083,cuff=.02,thigh=.105)
    f.add('leather',f.ell((0,-.36,.075),(.065,.075,.04)),.02);return f
def arm():
    f=Arm();sleeve(f,r=(.088,.076,.06),wrap='wrap',to=-.36)
    f.add('leather',f.chain([(0,-.37,0),(0,-.58,0)],[.075,.06],.02),.01)
    for y in(-.41,-.48,-.55):f.add('strap',f.tor((0,y,0),.068-.006*(y<-.5),.009),.004)
    return f
def cloak():
    f=Cloak(L=1.2);cape(f,L=1.0,w=.34,gap=(1.1,1.5,1.7),folds=.055,hem=.1,nf=9);return f
def head():
    f=Head();face(f,w=.95,jaw=(.084,.09,.098),chin=0,cheek=.036,brow=.014,nose=((.05,.12),(.005,.148),(-.018,.153)),nr=(.013,.016,.019),nw=.016,bt=(.06,.074,.062),bw=(.0065,.0085,.004),mouth=(-.08,.018,.0035),lips='lips',lid=.012,skip=(1,),ears=.9)
    f.add('blind',f.ell((.051,.024,.1235),(.0105,.0115,.0085)),.003)
    f.add('scar',f.chain([(.075,.1,.108),(.056,.04,.136),(.066,-.02,.126),(.05,-.06,.118)],[.008,.007,.009,.006],.01),.004)
    f.add('scar',f.chain([(-.045,-.06,.122),(-.03,-.105,.118)],[.006,.006],.01),.004)
    crop(f,front=.05);return f
def hair():
    f=Hair();d=f.ell((0,.05,-.025),(.16,.152,.168));d=np.maximum(d,(f.z-.07)+(f.y-.1)*-.55);f.add('hair',d,.01)
    # swept back from a parting, a few strands loose, and a long braid
    for i in range(7):
        a=(i-3)*.33;f.add('hair',f.chain([(np.sin(a)*.09+.02,.17,.07),(np.sin(a)*.15,.17,-.03),(np.sin(a)*.12,.07,-.16)],[.022,.03,.026],.02),.02)
    f.add('hair',f.chain([(.05,.155,.09),(.115,.08,.115),(.128,-.02,.09),(.118,-.1,.07)],[.02,.02,.014,.006],.02),.015)
    f.add('hair',f.chain([(-.05,.16,.09),(-.118,.08,.09),(-.135,-.01,.05)],[.018,.016,.006],.02),.015)
    f.add('hair',f.ell((0,.03,-.185),(.055,.05,.045)),.03)
    for i in range(8):
        k=1-i*.07;f.add('hair',f.ell((.012*(-1)**i,-.03-i*.052,-.205-.012*np.sin(i*.6)),(.045*k,.037,.04*k)),.008)
    f.add('tie',f.tor((0,-.005,-.195),.036,.013),.005);f.add('tie',f.tor((0,-.42,-.2),.02,.011),.005);return f
