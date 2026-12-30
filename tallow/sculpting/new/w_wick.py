from kit import *
HS=1.14
T=dict(cloak=800,head=1700,hair=1000)
COL=dict(boot='#46301f',sole='#1e1614',strap='#2a1c16',legs='#343040',tunic='#6e6250',sleeve='#5e5444',wrap='#b0a080',skin='#c08a6a',belt='#4a2a1c',brass='#d8a038',cloak='#7a2028',mantle='#7a2028',trim='#6a1c24',neck='#a87458',white='#efe6d2',iris='#3c6a8c',brow='#a8a094',beard='#aca498',stache='#c4bcb0',mouth='#4a2420')
def trunk():
    f=Trunk();torso(f);skirt(f);belt(f)
    0 and f.add('belt',f.chain([(-.2,1.42,.07),(-.08,1.28,.152),(.07,1.12,.165),(.17,1.0,.13)],[.026]*4,.03,flat=(1,1,1.6)),.02)
    f.add('mantle',f.cloth([(1.60,.10),(1.53,.16),(1.45,.24),(1.33,.285),(1.19,.30)],th=.02,folds=.03,nf=7,ph=1,sz=.8,hem=.03,c=(0,-.005)),.03)
    f.add('mantle',f.tor((0,1.555,.0),.115,.04,sc=(1,.9)),.05);f.add('brass',f.ell((.0,1.47,.17),(.034,.034,.018)),.01);neck(f)
    return f
def leg(): f=Leg();boot(f,straps=(-.66,-.56));return f
def arm(): f=Arm();sleeve(f);return f
def cloak(): f=Cloak();cape(f,L=1.22,w=.42,folds=.05,nf=9,hem=.02,gap=(1.05,1.35,1.5));return f
def head():
    f=Head();face(f)
    f.add('beard',f.ell((0,-.115,.06),(.1,.075,.085)),.03)
    for s in S: f.add('beard',f.chain([(s*.112,.0,.035),(s*.105,-.07,.055),(s*.07,-.12,.085)],[.022,.036,.045],.03),.03)
    for i,(x,l,z) in enumerate([(-.075,.13,.05),(-.04,.2,.075),(0,.27,.09),(.04,.21,.078),(.078,.135,.05)]):
        f.add('beard',f.chain([(x*.8,-.13,.075),(x*.95+.006*(i%2),-.15-l*.45,z+.012),(x*.7,-.15-l,z)],[.045,.034,.009],.03),.018)
    for s in S: f.add('stache',f.chain([(s*.006,-.052,.166),(s*.045,-.07,.152),(s*.085,-.112,.115)],[.017,.023,.008],.02),.01)
    crop(f,'beard',front=.02)
    return f
def hair():
    f=Hair(h=.0088,lo=(-.3,-.26,-.52),hi=(.3,.4,.24));d=f.ell((0,.02,-.03),(.21,.225,.215));d=np.maximum(d,-f.ell((0,-.0,.08),(.155,.17,.22)));f.add('cloak',np.maximum(d,f.z-.12),.02);f.add('cloak',f.chain([(0,.12,-.08),(0,.17,-.17),(0,.13,-.25)],[.14,.1,.03],.04),.05);f.add('cloak',f.chain([(0,-.08,-.1),(0,-.22,-.06)],[.17,.14],.04),.04);f.cut('cloak',f.ell((0,-.02,.08),(.15,.18,.2)),.01);return f
