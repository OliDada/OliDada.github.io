# Isak: somewhere inside all that there is a man. Hide, shag, and a small cold face
from com import *
HS=1.14
T=dict(trunk=3400,hair=2700)
COL=dict(muzz='#9c7850',ink='#1a1418',tooth='#f0e4c4',boot='#3a2c28',sole='#161214',legs='#3a2c28',tunic='#4a3830',fur='#5c4232',furl='#74563e',furd='#4a342a',ruff='#a88a62',ruffd='#7e6244',sleeve='#5c4232',wrap='#dcd4c4',mitt='#8a5c3c',skin='#c08878',nose='#b8504c',neck='#a87064',white='#eef2f2',iris='#6ab4d0',brow='#eef0f0',beard='#eef0f0',beardd='#b4c8d4',mouth='#4a3038',belt='#8a5c3c')
def shag(f,cs,rows,rng,l,w,k=.012,skip=None):
    n=0
    for j,(y,r,m,sz) in enumerate(rows):
        for i in range(m):
            b=(i+.5*(j%2)+.3*rng.rand())/m*6.283
            if skip and skip(b,y):continue
            p=np.array([np.sin(b)*r,y,np.cos(b)*r*sz]);o=np.array([np.sin(b),0,np.cos(b)]);L=l*(.8+.45*rng.rand());n+=1;f.add(cs[(i*2+j)%len(cs)],f.chain([p-o*.02,p+o*.045+[0,-L*.5,0],p+o*.02+[.02*np.sin(i),-L,0]],[w,w*.85,.006],.02),k)
def trunk():
    f=Trunk(h=.0115,lo=(-.62,.05,-.6),hi=(.62,1.78,.6));rng=np.random.RandomState(3)
    f.add('fur',f.cloth([(1.6,.16),(1.46,.31),(1.2,.4),(.9,.45),(.6,.44),(.36,.36)],solid=True,sz=.95),.05);skirt(f,c='legs',bot=.5,r=.2,rt=.2,folds=0,hem=0)
    shag(f,['fur','furd','fur','furl'],[(1.5,.27,17,.95),(1.36,.35,24,.95),(1.2,.41,27,.95),(1.04,.44,29,.95),(.88,.46,30,.95),(.72,.46,30,.95),(.57,.445,28,.95),(.44,.41,25,.95)],rng,.34,.056,k=.03)
    f.add('furl',f.chain([(0,1.4,.3),(0,1.1,.43),(0,.7,.46),(0,.5,.42)],[.1,.15,.16,.08],.05,flat=(1,1,2.2)),.05)
    # toggles, and a belt lost in it
    for h in(1.24,1.02):f.add('belt',f.cone((-.06,h,.46+.02*(h<1.1)),(.06,h+.01,.46+.02*(h<1.1)),.022,.022),.004)
    neck(f);return f
def leg():
    f=Leg();rng=np.random.RandomState(5);f.add('boot',f.chain([(0,-.79,0),(0,-.6,0),(0,-.45,0)],[.1,.1,.105],.03),.03);f.add('boot',f.ell((0,-.79,.06),(.1,.075,.16)),.05);f.add('sole',f.box((0,-.848,.05),(.09,.016,.15),rd=.014),.01);f.add('legs',f.chain([(0,-.45,0),(0,.0,0)],[.1,.12],.03),.03)
    shag(f,['wrap','wrap'],[(-.42,.095,10,1)],rng,.13,.036);return f
def arm():
    f=Arm(h=.009,lo=(-.21,-.74,-.21)) if 0 else Arm(h=.009);rng=np.random.RandomState(6);f.add('sleeve',f.chain([(0,-.01,0),(0,-.28,0),(0,-.46,0)],[.12,.115,.1],.05),.04);shag(f,['sleeve','furl','furd'],[(-.04,.09,9,1),(-.18,.09,9,1),(-.32,.085,9,1)],rng,.16,.04);f.add('mitt',f.chain([(0,-.45,0),(0,-.62,0)],[.075,.07],.01),.01);shag(f,['wrap'],[(-.44,.075,10,1)],rng,.1,.034);return f
def head():
    f=Head(lo=(-.24,-.42,-.24),hi=(.24,.24,.36));f.z=f.z-.06;face(f,w=1.08,jaw=(.112,.092,.105),cheek=.054,brow=.034,nose=((.045,.122),(.0,.165),(-.018,.176)),nr=(.019,.03,.04),nw=.027,bt=(.064,.082,.052),bw=(.02,.027,.016),eye=(.024,.0155),bags=1,ears=0,mouth=None,lid=.008);f.paint('nose',f.ell((0,-.012,.19),(.05,.04,.05)),['skin'])
    for s in S:f.paint('nose',f.ell((s*.09,-.03,.12),(.034,.026,.06)),['skin']);f.add('beard',f.chain([(s*.008,-.054,.182),(s*.06,-.08,.172),(s*.105,-.17,.15),(s*.1,-.31,.13)],[.028,.046,.04,.006],.02),.012)
    f.add('beard',f.ell((0,-.13,.06),(.11,.07,.09)),.03);f.paint('beardd',f.y+.21+.02*np.sin(f.x*70),['beard']);f.z=f.z+.06;return f
def hair():
    # a bear, and he is looking out from under its teeth
    f=Hair(h=.0098,lo=(-.42,-.36,-.46),hi=(.42,.56,.46));rng=np.random.RandomState(7);f.add('fur',f.ell((0,.1,-.09),(.25,.27,.25)),.03);f.add('fur',f.chain([(0,.29,-.06),(0,.33,.07),(0,.315,.18)],[.2,.135,.1],.05,flat=(.92,1.1,1)),.06);f.add('muzz',f.chain([(0,.315,.12),(0,.31,.235)],[.1,.082],.03,flat=(.9,1.15,1)),.03)
    f.cut('fur',f.ell((0,-.03,.07),(.18,.225,.3)),.02);f.cut('muzz',f.ell((0,-.0,.1),(.16,.21,.36)),.02)
    f.add('ink',f.ell((0,.35,.31),(.045,.034,.028)),.006)
    for s in S:
        f.add('fur',f.ell((s*.19,.42,-.08),(.085,.09,.05)),.02);f.add('muzz',f.ell((s*.19,.415,-.045),(.05,.055,.03)),.01);f.add('ink',f.ell((s*.1,.4,.1),(.026,.024,.022)),.004);f.add('fur',f.chain([(s*.04,.43,.1),(s*.13,.44,.05)],[.03,.03],.02),.02)
        f.add('tooth',f.cone((s*.062,.26,.25),(s*.06,.15,.262),.024,.004),.006)
        for i in range(4):f.add('tooth',f.cone((s*(.085+.014*i),.245,.215-.045*i),(s*(.085+.014*i),.195,.22-.045*i),.014,.004),.004)
    for i in range(3):f.add('tooth',f.cone(((i-1)*.028,.25,.28),((i-1)*.028,.205,.285),.012,.005),.003)
    for j,(e,m) in enumerate(((.75,9),(.35,13),(-.05,15),(-.45,15))):
        for i in range(m):
            b=(i+.5*(j%2))/m*6.283;o=np.array([np.sin(b)*np.cos(e),np.sin(e),np.cos(b)*np.cos(e)])
            if o[2]>.12:continue
            p=np.array([0,.1,-.09])+o*[.24,.26,.24];f.add(['fur','furd','fur','furl'][(i+j)%4],f.chain([p-o*.02,p+o*.035+[0,-.06,-.03],p+o*.03+[0,-.19,-.045]],[.05,.043,.006],.02),.014)
    for i in range(16): # its cheeks, hanging beside his
        b=.95+i*.27
        if 2.2<b<4.1:pass
        o=np.array([np.sin(b),np.cos(b),0]);p=o*[.2,.24,1]+[0,-.03,.09];f.add('furl' if i%2 else 'fur',f.chain([p,p+o*.05+[0,-.03,.03],p+o*.08+[0,-.13,.01]],[.045,.04,.006],.02),.014)
    return f
