from kit import *
HS=1.12
COL=dict(lleg='#cfc4aa',nosep='#c88a80',leye='#e8c860',hoof='#1e1a1c',lear='#5a4648',lface='#4a3c42',woold='#b8ae98',wool='#e6dfcc',boot='#46301f',sole='#1e1614',strap='#2a1c16',legs='#343040',tunic='#6e6250',sleeve='#5e5444',wrap='#b0a080',skin='#c08a6a',belt='#4a2a1c',brass='#d8a038',cloak='#7a2028',mantle='#8c2830',trim='#6a1c24',neck='#a87458',white='#efe6d2',iris='#3c6a8c',brow='#a8a094',beard='#aca498',stache='#c4bcb0',mouth='#4a2420')
T=dict(trunk=2300)
def lamb(f):
    for i,a in enumerate(np.linspace(-1.9,1.7,17)):
        b=a+np.pi;q=1.12-.3*abs(a)/1.8;p=(np.sin(b)*.32,1.57-.03*abs(a),np.cos(b)*.28-.01);f.add('wool',f.ell(p,(.105*q,.115*q,.105*q)),.03)
        for k in(0,1):f.add('wool',f.ell((p[0]*1.22,p[1]+(.06 if k else -.055)+.02*(i%2),p[2]*1.22),(.056,.052,.056)),.012)
    f.shade(1-.42*ss(.1,.9,np.sin(f.x*52+f.y*30)*np.sin(f.y*50+f.z*52)),['wool']);f.paint('woold',f.y-1.49+.02*np.sin(f.x*50+f.z*40),['wool'])
    # its face over one shoulder, awake, and the four legs held in front
    H=np.array([.35,1.66,.1]);f.add('lface',f.chain([H,H+[.01,-.02,.1],H+[.005,-.075,.2]],[.092,.082,.052],.03),.02);f.add('wool',f.ell(H+[0,.085,-.01],(.085,.055,.08)),.03);f.add('nosep',f.ell(H+[.005,-.06,.243],(.026,.018,.014)),.004)
    for s in S:f.add('lear',f.chain([H+[s*.075,.03,.0],H+[s*.15,.02,.01],H+[s*.2,-.025,.03]],[.026,.04,.015],.02,flat=(1,1,1.6)),.01);f.add('leye',f.ell(H+[s*.062,.012,.115],(.021,.021,.021)),.002)
    for x,x2,l in((-.2,-.1,.03),(-.27,-.16,.1),(.2,.1,.05),(.14,.045,-.01)):f.add('wool',f.chain([(x*1.35,1.53,.17),(x*1.1,1.42,.265)],[.056,.04],.02),.012);f.add('lleg',f.chain([(x*1.1,1.42,.265),((x+x2)/2,1.32-l*.5,.3),(x2,1.18-l,.285)],[.035,.034,.029],.02),.006);f.add('hoof',f.ell((x2,1.155-l,.287),(.034,.04,.034)),.004)
def trunk():
    f=Trunk(lo=(-.58,.05,-.5),hi=(.62,1.86,.42));lamb(f);torso(f);skirt(f);belt(f)
    f.add('belt',f.chain([(-.2,1.42,.07),(-.08,1.28,.152),(.07,1.12,.165),(.17,1.0,.13)],[.026]*4,.03,flat=(1,1,1.6)),.02)
    f.add('mantle',f.cloth([(1.60,.10),(1.53,.16),(1.45,.24),(1.33,.285),(1.19,.30)],th=.02,folds=.045,nf=9,ph=1,sz=.8,hem=.09,c=(0,-.005)),.03)
    f.add('mantle',f.tor((0,1.555,.0),.115,.04,sc=(1,.9)),.05);f.add('brass',f.ell((.0,1.47,.17),(.034,.034,.018)),.01);neck(f)
    return f
def leg(): f=Leg();boot(f,straps=(-.66,-.56));return f
def arm(): f=Arm();sleeve(f);return f
def cloak(): f=Cloak();cape(f);return f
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
    from wick import hood
    return hood()
