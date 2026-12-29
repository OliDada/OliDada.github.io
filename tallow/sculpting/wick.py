import numpy as np,sys
from sdf import F
S=[-1,1]
def body(h=.0105):
    f=F((-.66,-.03,-.52),(.66,2.12,.56),h)
    AR={-1:[(-.2,1.4,-.01),(-.38,1.2,.08),(-.4,1.2,.32)],1:[(.2,1.4,-.01),(.32,1.15,-.02),(.36,.93,.07)]}
    # boots: big, folded over at the top
    for s in S:
        x=s*.125
        f.add('boot',f.chain([(x,.08,.0),(x,.30,-.01),(x,.44,-.005)],[.088,.088,.105],.03),.03)
        f.add('boot',f.ell((x*1.08,.065,.085),(.088,.07,.165)),.05)
        f.add('boot',f.tor((x,.44,-.005),.1,.032),.02)
        f.add('sole',f.box((x*1.08,.012,.06),(.09,.018,.185),rd=.015),.02)
        f.add('legs',f.chain([(x,.42,0),(x*.95,.62,.012),(x*.85,.9,0)],[.082,.092,.12],.04),.04)
        for y in(.2,.3): f.add('strap',f.tor((x,y,-.008),.092,.013),.01)
    # tunic: chest, waist and a skirt that hangs in folds
    f.add('tunic',f.ell((0,1.28,-.005),(.215,.2,.148)),.05)
    f.add('tunic',f.ell((0,1.05,.0),(.185,.2,.14)),.09)
    f.add('tunic',f.cloth([(1.06,.185),(.92,.21),(.5,.30)],folds=.04,nf=9,ph=.6,sz=.8,solid=True,hem=.03),.05)
    # sleeves, wide at the cuff, bound at the wrist, and big working hands
    for s in S:
        a,b,c=[np.array(p) for p in AR[s]];d=(c-b)/np.linalg.norm(c-b)
        f.add('sleeve',f.chain([a,b,c],[.1,.09,.085],.05),.04)
        w=c+d*.05;f.add('wrap',f.cone(c-d*.01,w+d*.03,.06,.052),.015)
        hd=w+d*.085;f.add('skin',f.ell(hd,(.055,.06,.06)),.02)
        if s>0:
            f.add('skin',f.cone(hd+[-.02,.0,.035],hd+[-.03,-.05,.055],.022,.017),.02)
            for i in range(4): f.add('skin',f.chain([hd+[-.03+i*.02,-.03,0],hd+[-.03+i*.02,-.075,.012],hd+[-.03+i*.019,-.09,.035]],[.02,.018,.014],.01),.012)
        else:
            X=hd[0];Z=hd[2]+.045
            f.add('wood',f.chain([(X,.0,Z+.06),(X,.9,Z+.015),(X,1.72,Z-.03)],[.027,.029,.026],.02),.01)
            t=np.linspace(0,4.3,15);f.add('wood',f.chain([(X+.13-.13*np.cos(q),1.72+.17*np.sin(q)*1.1,Z-.03) for q in t],[.028-.0007*i for i in range(15)],.02),.02)
            for y in(1.5,1.64):f.add('brass',f.tor((X,y,Z-.018),.026,.014),.005)
            for i in range(4): f.add('skin',f.chain([hd+[-.035,-.035+i*.024,.01],(X-.01,hd[1]-.035+i*.024,Z+.036),(X+.034,hd[1]-.035+i*.024,Z+.012)],[.018,.018,.014],.01),.008)
    # belt, buckle, pouch, strap
    f.add('belt',f.cloth([(1.055,.2),(.985,.203)],th=.022,sz=.8),.01)
    f.add('brass',f.box((0,1.02,.178),(.04,.036,.016),rd=.012),.01); f.cut('brass',f.box((0,1.02,.19),(.02,.018,.03),rd=.004),.004)
    f.add('belt',f.ell((.17,.93,.115),(.062,.072,.05)),.02); f.add('belt',f.box((.17,.965,.135),(.06,.028,.045),rd=.02),.02)
    f.add('belt',f.chain([(-.2,1.42,.07),(-.08,1.28,.152),(.07,1.12,.165),(.17,1.0,.13)],[.026,.026,.026,.026],.03,flat=(1,1,1.6)),.02)
    # the cloak: down the back in deep folds, closed over the shoulders by a mantle
    f.add('cloak',f.cloth([(1.5,.13),(1.42,.23),(1.2,.27),(.8,.33),(.16,.43)],th=.017,folds=.075,nf=11,ph=.4,sz=.82,c=(0,-.02),gap=[(1.5,.8),(1.2,1.15),(.2,1.35)],hem=.13),.02)
    f.add('mantle',f.cloth([(1.60,.10),(1.53,.16),(1.45,.24),(1.33,.29),(1.18,.31)],th=.02,folds=.045,nf=9,ph=1,sz=.8,hem=.09,c=(0,-.005)),.03)
    f.add('mantle',f.tor((0,1.555,.0),.115,.04,sc=(1,.9)),.05)
    f.add('brass',f.ell((.0,1.47,.17),(.034,.034,.018)),.01)
    f.add('neck',f.cone((0,1.45,-.01),(0,1.62,.0),.07,.065),.02)
    return f
# the head is kept about its own middle, as the game turns it by itself
def head(h=.0065):
    f=F((-.2,-.46,-.2),(.2,.22,.26),h)
    f.add('skin',f.ell((0,.03,-.01),(.128,.148,.142)),.03)
    f.add('skin',f.ell((0,-.055,.03),(.098,.095,.105)),.05)
    for s in S:
        f.add('skin',f.ell((s*.068,-.018,.088),(.042,.032,.036)),.035)          # cheekbones
        f.add('skin',f.chain([(s*.02,.062,.125),(s*.085,.058,.095)],[.024,.02],.02),.025) # brow ridge
        f.cut('skin',f.ell((s*.053,.026,.142),(.034,.021,.034)),.02)              # eye sockets
        f.add('skin',f.ell((s*.13,.005,.0),(.022,.04,.03)),.015)
    f.add('skin',f.chain([(0,.05,.122),(0,.0,.165),(0,-.022,.168)],[.017,.022,.026],.02),.02) # a broken, heavy nose
    for s in S: f.add('skin',f.ell((s*.021,-.026,.15),(.017,.014,.018)),.012)
    for s in S:
        f.add('white',f.ell((s*.053,.024,.112),(.022,.0135,.017)),.004)
        f.add('iris',f.ell((s*.051,.024,.1235),(.0105,.0115,.0085)),.003)
        f.add('brow',f.chain([(s*.014,.058,.146),(s*.055,.075,.134),(s*.098,.052,.098)],[.012,.0155,.008],.01),.008)
    # beard: one mass that breaks into locks at the end
    f.add('beard',f.ell((0,-.115,.06),(.1,.075,.085)),.03)
    for s in S: f.add('beard',f.chain([(s*.112,.0,.035),(s*.105,-.07,.055),(s*.07,-.12,.085)],[.022,.036,.045],.03),.03)
    for i,(x,l,z) in enumerate([(-.075,.13,.05),(-.04,.2,.075),(0,.27,.09),(.04,.21,.078),(.078,.135,.05)]):
        f.add('beard',f.chain([(x*.8,-.13,.075),(x*.95+.006*(i%2),-.15-l*.45,z+.012),(x*.7,-.15-l,z-.0)],[.045,.034,.009],.03),.018)
    for s in S: f.add('stache',f.chain([(s*.006,-.052,.166),(s*.045,-.07,.152),(s*.085,-.112,.115)],[.017,.023,.008],.02),.01)
    f.add('mouth',f.ell((0,-.082,.142),(.026,.008,.012)),.004)
    return f
def hood(h=.0085):
    f=F((-.3,-.3,-.36),(.3,.38,.26),h)
    o=f.ell((0,.03,-.03),(.192,.215,.205));o=np.minimum(o,1e9);f.add('cloak',o)
    f.add('cloak',f.chain([(0,.1,-.1),(0,.1,-.2),(0,.0,-.27)],[.13,.085,.03],.05),.08)  # the point falls back
    f.add('cloak',f.cone((0,-.12,-.04),(0,-.2,-.02),.17,.165,flat=(1,1,1.1)),.07)
    f.cut('cloak',f.ell((0,-.0,.09),(.142,.182,.2)),.02)
    f.cut('cloak',f.ell((0,.02,-.02),(.158,.18,.165)),.02)
    f.cut('cloak',f.cone((0,-.1,-.02),(0,-.4,-.0),.135,.14),.02)
    # the rolled edge round the face
    t=np.linspace(-2.5,2.5,17);P=[(np.sin(a)*.16,-.01+np.cos(a)*.2,.12+.055*np.cos(a)-.03*abs(np.sin(a))) for a in t]
    f.add('trim',f.chain(P,[.021]*17,.02),.01)
    for x,q in((-.06,.4),(.07,-.3)): f.add('cloak',f.chain([(x,.19,.02),(x*1.7,.12,-.13),(x*1.5,-.05,-.19)],[.012,.02,.012],.02),.03)
    return f
COL=dict(boot='#46301f',sole='#1e1614',strap='#2a1c16',legs='#343040',tunic='#6e6250',sleeve='#5e5444',wrap='#b0a080',skin='#c08a6a',belt='#4a2a1c',brass='#d8a038',cloak='#7a2028',mantle='#8c2830',trim='#6a1c24',neck='#a87458',white='#efe6d2',iris='#3c6a8c',brow='#a8a094',beard='#aca498',stache='#c4bcb0',mouth='#4a2420',wood='#7a5236')
