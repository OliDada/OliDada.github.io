# people among the creatures get real faces, coats with folds, and hands. (name, part number): which loose shapes to
# leave out, and what to put there instead
from kit import *
class At:
    # the same grid, but measured from somewhere else and in another size
    def __init__(s,f,c=(0,0,0),k=1.):
        s.f=f;s.k=k;s.g=F.__new__(F);g=s.g;g.x,g.y,g.z=(f.x-c[0])/k,(f.y-c[1])/k,(f.z-c[2])/k;g.h=f.h/k;g.g={};g.order=[];g.pt=[];g.sh=[];g.n=f.n;g.lo=f.lo
    def __enter__(s): return s.g
    def __exit__(s,*a):
        if a[0]:return
        for n in s.g.order:
            d=s.g.g[n]*s.k;s.f.x_[n]=np.minimum(s.f.x_[n],d) if n in s.f.x_ else d
        s.f.pt+=s.g.pt;s.f.sh+=s.g.sh
def grin(f,y=-.075,w=.07,up=.03,n=6,z=.13,t=.012,teeth='teeth'):
    P=[(-w,y+up,z-.028),(-w*.5,y+.004,z-.006),(0,y,z),(w*.5,y+.004,z-.006),(w,y+up,z-.028)];f.add('mouth',f.chain(P,[t*.6,t,t*1.15,t,t*.6],.01),.003)
    if teeth:
        for i in range(n):
            u=(i+.5)/n*2-1;x=u*w*.86;f.add(teeth,f.box((x,y+up*u*u*.8+.002,z+.008-.022*u*u),(w*.86/n*.86,t*.72,.007),rd=.003),.001)
def coat(f,c='coat',bot=.14,r=.46,shoulder=(.23,.2,.155),waist=(.2,.22,.15),rt=.2,folds=.05,nf=9,front=True,belly=0,buttons=3,collar='shirt',hem=.03,yoke=0,yr=.095):
    torso(f,c,shoulder,waist,belly)
    if yoke:f.add(c,f.chain([(-yoke,1.415,-.01),(-yoke*.5,1.45,-.01),(yoke*.5,1.45,-.01),(yoke,1.415,-.01)],[yr,yr*1.05,yr*1.05,yr],.04),.07)
    skirt(f,c,bot=bot,r=r,rt=rt,folds=folds,nf=nf,hem=hem,sz=.92)
    if front:
        for s in S:f.add(c,f.chain([(s*.025,.95,.15+belly*1.2),(s*.05,1.2,.165+belly*.6),(s*.11,1.42,.11)],[.02,.03,.03],.02,flat=(1,1,1.5)),.015)
    if collar:f.paint(collar,np.maximum(np.abs(f.x)-.07*ss(1.05,1.4,f.y)-.004,np.maximum(1.08-f.y,-f.z)),[c])
    for i in range(buttons):f.add('button',f.ell((.03,.92-i*.085,.17+belly*1.3+i*.012),(.015,.015,.012)),.003)
    f.add(c,f.tor((0,1.5,-.01),.1,.032,sc=(1,.95)),.04)
def arm_(f,s,c='coat',hand='skin',to=(.05,-.36,.16),r=(.085,.072,.07),cuff=None,elbow=.04,big=1,inn=.09):
    x,y,z=s*to[0],to[1],to[2];m=(x*.5+s*elbow,y*.52,z*.22);f.add(c,f.chain([(-s*inn,.0,0),(s*.01,-.01,0),m,(x*.95,y*.86,z*.8)],(r[0],)+tuple(r),.04),.03);f.shade(1-.2*ss(.2,.8,np.sin(f.y*48+f.x*18)*.5+.5)*np.clip(1-abs(f.y-m[1])/.13,0,1),[c])
    if cuff:f.add(cuff,f.ell((x*.95,y*.87,z*.8),(r[2]*1.08,.022,r[2]*1.08)),.01)
    f.add(hand,f.ell((x,y,z),(.052*big,.052*big,.06*big)),.02)
    for i in range(4):q=(-.04+i*.027)*big;f.add(hand,f.chain([(x+s*.03*big,y-.01,z+q),(x+s*.045*big,y-.045*big,z+q),(x,y-.055*big,z+q)],[.017*big,.017*big,.013*big],.01),.008)
    f.add(hand,f.chain([(x-s*.03*big,y+.02,z+.03*big),(x-s*.045*big,y-.02,z+.045*big)],[.018*big,.014*big],.01),.01)
W='#efe6d2'
PEOPLE={}
def P(name,i,drop,col=None,h=None):
    def d(fn):PEOPLE[(name,i)]=(set(drop),fn,col or {},h);return fn
    return d
def arms(name,L,R,drop,col,**k):
    P(name,L,drop,col)(lambda f:_a(f,-1,k));P(name,R,drop,col)(lambda f:_a(f,1,k))
def _a(f,s,k):
    with At(f) as g:arm_(g,s,**k)
# ---------- the neighbours: all smile, no blinking ----------
nc=dict(coat='#8f5442',shirt='#d8ccb4',button='#3a2420',skin='#d8b494',white=W,iris='#2a2230',brow='#6a4a34',mouth='#3a1018',teeth='#f4ecdc',hair='#6a4a34',tie='#3a5a6c',lapel='#6a3a30')
@P('neigh',0,range(9),nc)
def _(f):
    with At(f,k=.735) as g:
        coat(g,bot=.15,r=.47,folds=.055,yoke=.31);g.add('tie',g.chain([(0,1.42,.14),(0,1.25,.178),(0,1.1,.172)],[.022,.03,.012],.02,flat=(1,1,1.7)),.006)
        for s in S:g.add('lapel',g.chain([(s*.1,1.44,.11),(s*.085,1.3,.158),(s*.03,1.08,.165)],[.026,.032,.01],.02,flat=(1,1,2)),.006)
@P('neigh',1,range(4),nc,.0095)
def _(f):
    with At(f,(0,.125,0),1.28) as g:face(g,w=.98,jaw=(.092,.1,.1),chin=1,nose=((.05,.12),(.0,.158),(-.024,.162)),nr=(.013,.018,.02),nw=.016,bt=(.085,.1,.085),bw=(.008,.01,.005),eye=(.024,.02),mouth=None);grin(g,w=.08,up=.035);crop(g,front=.0);g.add('skin',g.cone((0,-.1,-.01),(0,-.2,-.01),.06,.06),.03)
arms('neigh',2,3,(0,1),nc,to=(.05,-.4,.16))
# ---------- the baker ----------
bc=dict(coat='#dcd4c4',apron='#f0eadc',shirt='#dcd4c4',button='#a89c88',skin='#deb090',blush='#d88a78',white=W,iris='#2a2230',brow='#5a3a2a',mouth='#3a1018',teeth='#f4ecdc',hair='#5a3a2a',stache='#5a3a2a',jam='#a8283a',tie='#a8283a')
@P('baker',0,range(9),bc)
def _(f):
    with At(f,k=.665) as g:
        coat(g,bot=.12,r=.62,rt=.3,yoke=.44,yr=.12,shoulder=(.27,.2,.2),waist=(.28,.25,.24),belly=.06,front=False,collar=None,buttons=0,folds=.05,hem=.02)
        g.add('apron',g.chain([(0,1.32,.2),(0,1.0,.33),(0,.6,.42),(0,.3,.52)],[.13,.19,.24,.25],.06,flat=(1,1,6)),.02)
        g.paint('jam',np.maximum(np.abs(g.x-.05)-.13,g.y-.8+.12*np.sin(g.x*26)+.5*np.abs(g.x-.03)),['apron']);g.paint('apron',np.where(g.y<.42,-1.,1.),['apron'])
        g.add('tie',g.tor((0,1.49,.02),.13,.034,rot=(.15,0,0)),.02);g.add('tie',g.cone((0,1.46,.15),(0,1.36,.2),.035,.012),.02)
@P('baker',1,range(6),bc,.0105)
def _(f):
    with At(f,(0,.115,0),1.42) as g:
        face(g,w=1.08,jaw=(.128,.095,.115),jy=-.065,cheek=.052,nose=((.045,.125),(.0,.155),(-.018,.162)),nr=(.014,.022,.028),nw=.02,bt=(.075,.09,.06),bw=(.01,.014,.006),eye=(.021,.014),mouth=None);grin(g,y=-.1,w=.066,up=.03,z=.14)
        for s in S:g.paint('blush',g.ell((s*.085,-.03,.11),(.032,.028,.06)),['skin']);g.add('stache',g.chain([(s*.004,-.05,.158),(s*.05,-.055,.15),(s*.09,-.03,.125),(s*.1,.0,.115)],[.013,.017,.01,.004],.01),.008)
        g.add('skin',g.ell((0,-.13,.04),(.105,.05,.09)),.05);crop(g,front=.0)
arms('baker',2,3,(0,1),bc,to=(.05,-.36,.16),r=(.1,.088,.075),cuff='apron')
# ---------- the pickers: straw under the hat ----------
pc=dict(coat='#6a6a34',coatd='#4a4a26',button='#2a2218',sack='#c0a068',line='#1a1418',straw='#d8b050',rope='#a8844c',gash='#3a1a18',patch='#7a4a34')
@P('picker',0,range(9),pc)
def _(f):
    with At(f,k=.735) as g:
        coat(g,bot=.12,r=.5,folds=.06,nf=7,yoke=.34,collar=None,buttons=2,hem=.05);g.add('rope',g.cloth([(1.04,.215),(1.0,.22)],th=.02,sz=.85),.008);g.add('rope',g.chain([(.05,1.0,.19),(.07,.85,.235)],[.018,.022],.01),.008)
        g.paint('patch',g.box((-.17,.6,.3),(.07,.08,.2),rot=(0,0,.2)),['coat']);g.paint('coatd',g.box((.2,1.25,.1),(.06,.06,.1)),['coat'])
        for i in range(14):a=i/14*6.283;g.add('straw',g.cone((np.sin(a)*.1,1.5,np.cos(a)*.09),(np.sin(a)*.2,1.42-.03*(i%3),np.cos(a)*.18),.016,.004),.006)
@P('picker',2,range(8),pc,.0125)
def _(f):
    with At(f,(0,.1,0),1.25) as g:
        g.add('sack',g.ell((0,.03,0),(.14,.16,.14)),.03);g.add('sack',g.ell((0,-.07,.02),(.11,.09,.11)),.05);g.add('sack',g.cone((0,-.13,0),(0,-.2,0),.07,.08),.03);g.add('rope',g.tor((0,-.145,0),.075,.018),.01)
        for s in S:g.cut('sack',g.ell((s*.058,.035,.14),(.036,.03,.035),rot=(0,0,s*.3)),.02);g.add('line',g.ell((s*.058,.035,.108),(.034,.027,.02),rot=(0,0,s*.3)),.002)
        X=[(-.085,-.045,.105),(-.04,-.08,.125),(0,-.07,.13),(.045,-.085,.124),(.085,-.04,.105)];g.add('gash',g.chain(X,[.008,.014,.012,.015,.008],.01),.004)
        for i in range(6):x=-.075+i*.03;g.add('line',g.cone((x,-.035,.128-abs(x)*.25),(x,-.105,.12-abs(x)*.25),.006,.006),.002)
        g.shade(1-.3*ss(.3,.9,np.sin(np.arctan2(g.x,g.z)*12))*ss(-.06,-.14,g.y),['sack'])
arms('picker',3,4,(0,1),pc,hand='sack',to=(.05,-.36,.16),cuff='rope')
# ---------- the clerks ----------
cc=dict(coat='#34303e',shirt='#d8d0bc',button='#8a6a2a',lapel='#24202c',skin='#cfc4ae',white='#cfc4ae',iris='#cfc4ae',brow='#8a8278',mouth='#2a1a20',hair='#a8a094',tie='#5e1628',visor='#2f4a3c')
@P('clerk',0,range(9),cc)
def _(f):
    with At(f,k=.75) as g:
        coat(g,bot=.12,r=.43,yoke=.27,yr=.085,shoulder=(.2,.2,.14),waist=(.165,.22,.125),rt=.175,folds=.04,nf=10);g.add('tie',g.ell((0,1.44,.15),(.05,.022,.02)),.006)
        for s in S:g.add('lapel',g.chain([(s*.1,1.44,.1),(s*.08,1.28,.15),(s*.025,1.0,.15)],[.024,.03,.01],.02,flat=(1,1,2)),.006)
@P('clerk',1,(0,6),cc,.0085)
def _(f):
    with At(f,(0,.125,.02),1.18) as g:
        face(g,w=.9,jaw=(.074,.1,.092),jy=-.07,chin=1,cheek=.03,nose=((.05,.118),(.0,.168),(-.036,.172)),nr=(.012,.017,.015),nw=.012,bt=(.095,.11,.08),bw=(.008,.01,.005),eye=(.02,.012),mouth=(-.1,.03,.0045),bags=1,ears=1.1)
        for s in S:g.add('hair',g.chain([(s*.12,.06,-.02),(s*.128,.0,-.01),(s*.12,-.03,.01)],[.026,.024,.008],.02),.01)
arms('clerk',2,3,(0,1),cc,to=(.05,-.36,.16),r=(.072,.06,.058),cuff='shirt',big=.92)
# ---------- the hooded ones ----------
hc=dict(robe='#4a5a96',robed='#38447c',rope='#bf8d5c',bone='#d8ccae',dark='#14121f')
@P('hood',0,range(12),hc)
def _(f):
    with At(f,k=.76) as g:
        torso(g,'robe',(.235,.2,.16),(.21,.22,.16));skirt(g,'robe',bot=.05,r=.56,rt=.215,folds=.07,nf=10,hem=.03,sz=.95);g.add('rope',g.cloth([(1.03,.235),(.99,.24)],th=.024,sz=.9),.01);g.add('rope',g.chain([(.1,1.0,.22),(.14,.8,.3),(.13,.58,.38)],[.022,.018,.024],.01),.01);g.add('rope',g.chain([(.08,1.0,.22),(.06,.86,.29),(.05,.72,.33)],[.02,.018,.024],.01),.01)
        g.add('robed',g.cloth([(1.56,.1),(1.48,.19),(1.34,.275),(1.22,.3)],th=.022,folds=.04,nf=8,sz=.85,hem=.06),.03)
@P('hood',1,(0,1,2),hc,.011)
def _(f):
    with At(f,(0,.13,0),1.32) as g:
        g.add('robed',g.ell((0,.04,-.03),(.19,.215,.2)),.02);g.add('robed',g.chain([(0,.14,-.08),(0,.27,-.13),(0,.33,-.25)],[.13,.075,.015],.05),.07);g.add('robed',g.cone((0,-.12,-.02),(0,-.2,-.01),.17,.185),.06)
        g.cut('robed',g.ell((0,.0,.12),(.125,.165,.2)),.025);g.add('robe',g.chain([(np.sin(a)*.14,.0+np.cos(a)*.18,.125+.05*np.cos(a)-.03*abs(np.sin(a))) for a in np.linspace(-2.5,2.5,17)],[.021]*17,.02),.012)
        g.add('dark',g.ell((0,.015,.02),(.128,.16,.158)),.004)
        # only the jaw catches any light
        g.add('bone',g.ell((0,-.1,.125),(.05,.034,.045)),.01);[g.add('dark',g.box((-.03+i*.015,-.09,.166),(.0028,.014,.012)),.001) for i in range(5)]
@P('hood',2,(0,1),hc)
def _(f):
    with At(f) as g:arm_(g,-1,'robe','bone',(.05,-.45,.17),(.085,.09,.115),big=.95)
@P('hood',3,(0,1),hc)
def _(f):
    with At(f) as g:arm_(g,1,'robe','bone',(.05,-.45,.17),(.085,.09,.115),big=.95)
# ---------- the bell ringers: choir robes, singing ----------
rc=dict(robe='#7a2c38',linen='#e0d8c8',skin='#e0d0ba',dark='#14121f',lid='#b8a48c',collar='#7a2c38')
@P('ringer',0,range(2),rc)
def _(f):
    with At(f,k=.715) as g:
        skirt(g,'robe',bot=.13,r=.56,rt=.2,folds=.06,nf=11,hem=.02,sz=.95);torso(g,'linen',(.21,.19,.15),(.19,.2,.15));g.add('linen',g.cloth([(1.4,.17),(1.1,.26),(.8,.44)],folds=.055,nf=11,ph=.6,sz=.93,solid=True,hem=.03),.05)
        r=np.sqrt(g.x**2+g.z**2);a=np.arctan2(g.x,g.z);g.add('collar',np.maximum(np.abs(g.y-1.52-.025*np.sin(a*10)*np.clip((r-.08)/.1,0,1))*.6-.014,r-.2),.01)
@P('ringer',1,range(4),rc,.009)
def _(f):
    with At(f,(0,.13,0),1.26) as g:
        g.add('skin',g.ell((0,.035,-.005),(.128,.15,.138)),.03);g.add('skin',g.ell((0,-.07,.03),(.09,.115,.1)),.05)
        for s in S:g.add('skin',g.ell((s*.075,-.02,.08),(.04,.034,.036)),.03);g.cut('skin',g.ell((s*.055,.03,.14),(.036,.034,.036)),.02);g.add('dark',g.ell((s*.055,.03,.103),(.033,.03,.02)),.002);g.add('lid',g.chain([(s*.025,.05,.128),(s*.058,.066,.122),(s*.09,.045,.1)],[.007,.011,.006],.01),.006)
        g.add('skin',g.chain([(0,.05,.125),(0,.005,.15)],[.012,.018],.02),.02);g.cut('skin',g.ell((0,-.098,.125),(.036,.06,.04)),.012);g.add('dark',g.ell((0,-.098,.092),(.036,.06,.03)),.002)
        for i in range(5):a=i*1.3;g.add('skin',g.chain([(np.sin(a)*.09,.15,np.cos(a)*.09),(np.sin(a)*.125,.04-.02*i,np.cos(a)*.125)],[.02,.016],.02),.015)
arms('ringer',2,3,(0,1),rc,c='linen',to=(.05,-.28,.25),r=(.08,.085,.1),big=.85)
# ---------- the gardener ----------
gc=dict(coat='#4a5a38',coatd='#38462c',shirt='#6a7a54',button='#2a2a1c',apron='#8a5a48',apr2='#6e4438',skin='#8a7862',vein='#6a7a4a',white='#d8d8b8',iris='#1a1420',brow='#4a5a38',mouth='#1a1018',teeth='#c8b890',rope='#b8985a')
@P('gard',0,(0,1),gc)
def _(f):
    with At(f,k=1.1) as g:
        coat(g,bot=.26,r=.47,shoulder=(.25,.2,.17),waist=(.225,.22,.165),rt=.225,folds=.055,nf=9,collar=None,buttons=0,hem=.05)
        g.add('apron',g.chain([(0,1.15,.18),(0,.9,.235),(0,.5,.345)],[.17,.21,.2],.05,flat=(1,1,6)),.02);g.add('apr2',g.box((0,.94,.262),(.2,.06,.014),rot=(-.13,0,0),rd=.01),.006)
        for s in S:g.add('apron',g.chain([(s*.13,1.2,.16),(s*.15,1.45,.06)],[.024,.024],.02),.01)
@P('gard',1,(0,14,15,16,17,18),gc,.0135)
def _(f):
    with At(f,(0,.06,.02),1.42) as g:
        face(g,w=.95,jaw=(.085,.11,.1),jy=-.07,chin=1,cheek=.04,nose=((.05,.12),(-.01,.175),(-.055,.185)),nr=(.016,.024,.02),nw=.016,bt=(.055,.075,.06),bw=(.014,.018,.01),eye=(.024,.016),mouth=None,bags=1,ears=1.2);grin(g,y=-.105,w=.075,up=.025,n=7,z=.125)
        for a,b in((-.09,.11),(.08,.06)):g.paint('vein',g.chain([(a,b,.09),(a*.8,b-.08,.11),(a*1.05,b-.15,.07)],[.008,.007,.004],.01),['skin'])
arms('gard',2,3,(0,1),gc,to=(.08,-.58,.13),r=(.115,.1,.09),cuff='coatd',big=1.25)
# ---------- the shorn man ----------
sc=dict(skin='#c8a49a',cut='#8a5058',cloth='#463640',fur='#d8ccb4',hoof='#1e1a22',rope='#8a7450')
@P('shorn',0,(0,1,*range(2,7)),sc,.0125)
def _(f):
    with At(f,k=1.0) as g:
        g.add('skin',g.ell((0,1.32,0),(.195,.17,.12)),.04);g.add('skin',g.ell((0,1.05,.0),(.14,.22,.1)),.08);g.add('skin',g.ell((0,.88,.0),(.155,.09,.12)),.05)
        for i in range(5):
            for s in S:g.add('skin',g.chain([(s*.02,1.24-i*.055,.118-.004*i),(s*.1,1.265-i*.058,.1),(s*.155,1.29-i*.06,.03)],[.009,.012,.009],.01),.014)
        for s in S:g.add('skin',g.chain([(s*.02,1.42,.1),(s*.17,1.45,.04)],[.016,.02],.02),.02)
        g.cut('skin',g.ell((0,1.0,.16),(.07,.09,.06)),.05);skirt(g,'cloth',bot=.42,r=.29,top=.9,rt=.165,folds=.05,nf=8,hem=.07);g.add('rope',g.cloth([(.88,.175),(.845,.18)],th=.018,sz=.82),.008)
        for x,y,q in((-.1,1.2,.5),(.07,1.12,.6),(-.04,.98,.4),(.11,1.3,.6)):g.paint('cut',g.box((x,y,.1),(.008,.055,.1),rot=(0,0,q)),['skin'])
@P('shorn',2,(0,1),sc)
def _(f):
    with At(f) as g:arm_(g,-1,'skin','skin',(.06,-.58,.13),(.066,.05,.045),elbow=.02)
@P('shorn',3,(0,1),sc)
def _(f):
    with At(f) as g:arm_(g,1,'skin','skin',(.06,-.58,.13),(.066,.05,.045),elbow=.02)
for i in(4,5):
    @P('shorn',i,(0,1),sc)
    def _(f):
        with At(f) as g:g.add('skin',g.chain([(0,.02,0),(0,-.24,.03),(0,-.34,.025),(0,-.6,-.02)],[.08,.062,.05,.036],.03),.02);g.add('hoof',g.chain([(0,-.6,-.01),(0,-.675,.04)],[.045,.055],.03),.02);g.cut('hoof',g.box((0,-.68,.1),(.006,.06,.05)),.006)
# ---------- the mayor ----------
mc=dict(coat='#8c2c3c',waist='#f0eadc',skin='#e4bc9c',blush='#d8807a',white=W,iris='#1a1420',brow='#d8d0c0',mouth='#2a0c14',teeth='#f4ecdc',stache='#ece4d4',glove='#ece4d4',lapel='#6a1c2c')
@P('mayor',0,(0,1),mc,.0165)
def _(f):
    with At(f) as g:
        g.add('coat',g.ell((0,.6,0),(.7,.64,.62)),.05);g.add('coat',g.ell((0,1.05,-.02),(.52,.26,.4)),.12);g.add('coat',g.cloth([(.55,.66),(.1,.7),(-.1,.74)],th=.03,folds=.05,nf=9,sz=.9,gap=[(.55,1.0),(-.1,1.5)],hem=.06),.05)
        g.add('waist',g.ell((0,.58,.2),(.42,.56,.5)),.04);g.cut('waist',g.box((0,.0,.6),(.1,.06,.4),rot=(0,0,.785)),.02)
        for s in S:g.add('lapel',g.chain([(s*.18,1.24,.33),(s*.38,1.0,.48),(s*.4,.55,.55),(s*.26,.2,.56)],[.05,.075,.06,.03],.05,flat=(1,1,1.4)),.02)
@P('mayor',1,(0,1,2,3,4,5,6,7),mc,.0135)
def _(f):
    with At(f,(0,.09,0),2.1) as g:
        face(g,w=1.05,jaw=(.13,.1,.118),jy=-.06,cheek=.056,nose=((.045,.125),(.0,.155),(-.016,.166)),nr=(.014,.024,.03),nw=.022,bt=(.075,.085,.05),bw=(.014,.018,.008),eye=(.022,.014),mouth=None);g.add('skin',g.ell((0,-.125,.03),(.12,.055,.1)),.05)
        for s in S:g.paint('blush',g.ell((s*.088,-.026,.11),(.034,.03,.06)),['skin']);g.add('stache',g.chain([(s*.004,-.046,.16),(s*.06,-.052,.152),(s*.115,-.02,.12),(s*.13,.02,.1)],[.014,.022,.013,.004],.02),.01);g.add('stache',g.chain([(s*.137,.05,.0),(s*.14,-.03,.02),(s*.125,-.09,.05)],[.02,.034,.014],.02),.012)
        g.add('mouth',g.chain([(-.08,-.075,.12),(0,-.1,.143),(.08,-.075,.12)],[.01,.017,.01],.02),.003)
arms('mayor',2,3,(0,1),mc,hand='glove',to=(.1,-.62,.16),r=(.16,.14,.12),cuff='waist',big=1.75,elbow=.06)
# ---------- the smith: the one friendly face, so worth the most work ----------
S_=dict(boot='#33261f',sole='#17110f',strap='#6a5038',legs='#3c3844',shirt='#56616e',apron='#8c5e3c',aprond='#6a4430',belt='#2a1c16',brass='#c8923a',skin='#b07e5e',neck='#9c6c50',soot='#5a443a',white=W,iris='#4a6a7a',brow='#3a2a24',beard='#3c3230',beardd='#54484a',mouth='#3a1a18',glove='#6e4c34',band='#8c3a2c',scar='#d8a088')
@P('p_smith',0,range(21),S_,.0135)
def _(f):
    for s in S:
        with At(f,(s*.15,.88,0)) as g:
            if s<0:g.x=-g.x
            boot(g,top=-.44,r=.1,cuff=.032,foot=.18,toe=.082,straps=(-.62,),thigh=.135,w=1.05)
    with At(f,(0,.03,0),1.09) as g:
        torso(g,'shirt',(.27,.22,.18),(.22,.22,.165),.0);g.add('shirt',g.ell((0,1.4,-.03),(.26,.13,.15)),.06);skirt(g,'shirt',bot=.68,r=.27,rt=.21,folds=.03,nf=7)
        g.add('apron',g.chain([(0,1.38,.155),(0,1.12,.19),(0,.88,.215),(0,.66,.245)],[.14,.2,.2,.18],.05,flat=(1,1,6)),.02);belt(g,r=.23,pouch=0);g.add('aprond',g.box((.0,.8,.24),(.12,.075,.014),rot=(-.13,0,0),rd=.01),.006)
        for s in S:g.add('aprond',g.chain([(s*.11,1.38,.155),(s*.15,1.52,.02),(s*.08,1.36,-.17)],[.026]*3,.03),.015)
        for x,y,r in((.09,.68,.05),(-.12,.95,.045),(.04,1.2,.04),(-.08,.62,.035)):g.paint('aprond',g.ell((x,y,.25),(r,r,.2)),['apron'])
        g.add('neck',g.cone((0,1.45,-.01),(0,1.68,0),.1,.09),.03)
        for s in S:
            # rolled sleeves over big arms, and gloves up to the elbow
            g.add('shirt',g.chain([(s*.25,1.42,-.01),(s*.345,1.24,-.01)],[.125,.112],.04),.05);g.add('shirt',g.tor((s*.352,1.215,.0),.09,.028,rot=(0,0,s*.4)),.02)
            g.add('skin',g.chain([(s*.35,1.24,.0),(s*.39,1.05,.03),(s*.385,.95,.16)],[.095,.092,.078],.05),.02);g.add('glove',g.chain([(s*.388,.96,.14),(s*.37,.875,.31)],[.082,.07],.02),.012);g.add('glove',g.tor((s*.388,.965,.135),.072,.02,rot=(1.05,0,0)),.012)
            c=(s*.368,.84,.352);g.add('glove',g.ell(c,(.07,.066,.066)),.03)
            for i in range(4):g.add('glove',g.chain([(c[0]+s*.03,c[1]-.05+i*.03,c[2]+.04),(c[0],c[1]-.05+i*.03,c[2]+.082),(c[0]-s*.045,c[1]-.05+i*.03,c[2]+.06)],[.021,.021,.017],.01),.008)
    with At(f,(0,1.885,.015),1.13) as g:
        face(g,w=1.04,jaw=(.11,.1,.11),jy=-.06,cheek=.046,nose=((.05,.125),(.005,.165),(-.022,.17)),nr=(.018,.026,.028),nw=.022,bt=(.055,.072,.05),bw=(.015,.019,.01),lid=.008,ears=1.15,mouth=(-.078,.026,.008))
        g.add('beard',g.ell((0,-.125,.055),(.108,.085,.09)),.03)
        for s in S:g.add('beard',g.chain([(s*.128,.03,.02),(s*.122,-.05,.045),(s*.085,-.11,.08)],[.02,.036,.045],.03),.03);g.add('beardd',g.chain([(s*.005,-.05,.168),(s*.05,-.066,.155),(s*.09,-.11,.115)],[.017,.022,.01],.02),.01)
        for i,x in enumerate((-.06,-.02,.02,.06)):g.add('beard',g.chain([(x,-.16,.08),(x*1.05,-.23,.1),(x*.7,-.29+abs(x),.09)],[.045,.034,.012],.03),.02)
        for y in(-.215,):g.add('brass',g.tor((0,y,.095),.038,.013),.004)
        g.add('band',g.tor((0,.105,-.015),.132,.02,rot=(-.1,0,0),sc=(1.0,1.06)),.008);g.add('band',g.chain([(.02,.1,-.155),(.05,.02,-.175),(.03,-.06,-.17)],[.024,.022,.008],.02),.01)
        g.paint('soot',g.ell((.085,-.02,.1),(.03,.025,.06)),['skin']);g.paint('scar',g.chain([(-.09,.07,.1),(-.07,.0,.13),(-.075,-.04,.12)],[.006,.006,.004],.01),['skin'])
# ---------- the ferryman ----------
fc=dict(robe='#38504a',robed='#263630',weed='#5a7a4c',skin='#9aa694',dark='#14121f',beard='#7a8a78',rope='#7a6a4a')
def ragged(g,c,cd,bot=0.,r=.56,top=1.1,rt=.24,sh=(.28,.24,.2),y=1.42,yoke=.24,yr=.13):
    g.add(c,g.ell((0,1.36,0),sh),.05);g.add(c,g.chain([(-yoke,y,0),(-yoke*.4,y+.07,0),(yoke*.4,y+.07,0),(yoke,y,0)],[yr]*4,.05),.08);g.add(c,g.ell((0,1.08,0),(.24,.25,.2)),.1)
    g.add(c,g.cloth([(top,rt),(.75,rt+.1),(bot,r)],th=.02,folds=.075,nf=11,sz=.95,solid=True,hem=.16),.05);g.add(cd,g.cloth([(top-.1,rt+.02),(bot-.02,r*.9)],th=.02,folds=.06,nf=9,ph=2,sz=.95,solid=True,hem=.1),.01);g.shade(1-.3*ss(bot+.45,bot,g.y),[c])
@P('ferry',0,(0,*range(1,18)),fc,.019)
def _(f):
    with At(f,k=1.12) as g:
        ragged(g,'robe','robed',bot=-.02,r=.55);g.add('rope',g.cloth([(1.06,.27),(1.02,.275)],th=.024,sz=.9),.01)
        for a,y,l in((.1,1.25,.5),(.9,1.1,.4),(-.8,1.3,.6),(2.4,1.2,.55),(-2.2,1.15,.5)):s_=np.array([np.sin(a),0,np.cos(a)*.9]);g.add('weed',g.chain([tuple(s_*.27+[0,y,0]),tuple(s_*.35+[.02,y-l*.5,0]),tuple(s_*.44+[0,y-l,0])],[.022,.034,.01],.02),.015)
        g.add('robed',g.cloth([(1.62,.13),(1.52,.24),(1.32,.37)],th=.026,folds=.045,nf=8,sz=.88,hem=.09),.03)
@P('ferry',1,(0,1,2,4,6),fc,.0135)
def _(f):
    with At(f,(0,.06,.03),1.55) as g:
        g.add('robed',g.ell((0,.05,-.05),(.17,.19,.17)),.02);g.add('robed',g.cone((0,-.1,-.04),(0,-.22,-.03),.15,.18),.05);g.cut('robed',g.ell((0,-.01,.12),(.115,.17,.18)),.02)
        g.add('skin',g.ell((0,.02,.0),(.108,.14,.12)),.02);g.add('skin',g.ell((0,-.07,.04),(.07,.08,.08)),.04)
        for s in S:g.add('skin',g.ell((s*.06,-.022,.085),(.03,.026,.03)),.03);g.cut('skin',g.ell((s*.052,.025,.13),(.034,.034,.04)),.02);g.add('dark',g.ell((s*.05,.025,.09),(.032,.034,.045)),.002)
        g.add('skin',g.chain([(0,.05,.105),(0,-.03,.15)],[.013,.018],.02),.02)
        for i,x in enumerate((-.07,-.035,0,.035,.07)):g.add('beard',g.chain([(x*.9,-.07,.09-abs(x)*.3),(x*1.1,-.2,.11),(x*.8+.01*(-1)**i,-.3-.05*(i==2),.1)],[.035,.03,.008],.03),.02)
arms('ferry',2,3,(0,1),fc,c='robe',to=(.12,-.45,.34),r=(.11,.1,.115),cuff='robed',big=1.2,elbow=.06)
# ---------- the man with the ledger ----------
kc=dict(coat='#2e2632',coatd='#1e1822',lining='#8c2030',shirt='#c8bca4',skin='#c8b8a0',dark='#14121f',brow='#8a7a70',hair='#9a8c80',chain='#c8902e',mouth='#1a1018',white='#c8b8a0',iris='#c8b8a0')
@P('keeper',0,range(14),kc,.018)
def _(f):
    with At(f,k=1.16) as g:
        ragged(g,'coat','coatd',bot=.0,r=.54,sh=(.25,.24,.17),yoke=.25,yr=.105);g.paint('shirt',np.maximum(np.abs(g.x)-.08*ss(1.0,1.45,g.y)-.008,np.maximum(1.05-g.y,-g.z)),['coat'])
        for s in S:g.add('lining',g.chain([(s*.12,1.52,.13),(s*.1,1.3,.2),(s*.03,1.02,.2)],[.036,.045,.012],.02,flat=(1,1,2)),.008)
        g.add('coat',g.cloth([(1.76,.2),(1.62,.15),(1.5,.19)],th=.022,sz=.95,gap=[(1.76,1.0),(1.5,.6)]),.04);g.add('chain',g.chain([(-.13,1.1,.19),(0,1.03,.235),(.14,1.1,.19)],[.011]*3,.01),.003)
        for a in range(6):b=1.0+a*1.05;g.add('chain',g.ell((np.sin(b)*.29,.93,np.cos(b)*.27),(.02,.02,.02)),.004)
@P('keeper',1,(0,1,4,5),kc,.0125)
def _(f):
    with At(f,(0,.04,.02),1.5) as g:
        face(g,w=.88,jaw=(.07,.11,.09),jy=-.08,chin=1,cheek=.03,nose=((.05,.12),(-.005,.19),(-.055,.21)),nr=(.014,.02,.012),nw=.012,bt=(.055,.085,.075),bw=(.011,.013,.006),eye=(.02,.01),mouth=(-.11,.042,.005),bags=1,ears=1.2)
        for s in S:g.add('dark',g.ell((s*.053,.026,.112),(.03,.018,.016)),.002);g.add('hair',g.chain([(s*.12,.08,-.02),(s*.135,.0,-.03),(s*.15,-.1,-.05)],[.03,.03,.008],.02),.012)
arms('keeper',2,3,(0,1),dict(kc,coat='#2e2632'),to=(.08,-.41,.42),r=(.105,.09,.085),cuff='shirt',big=1.15,elbow=.07)
# ---------- the last shepherd ----------
dc=dict(robe='#312a48',robed='#1a1628',rope='#8a7450',bone='#e0d8c8',boned='#a89c8a',dark='#14121f')
@P('herd',0,range(14),dc,.019)
def _(f):
    with At(f,k=1.1) as g:ragged(g,'robe','robed',bot=-.04,r=.6,rt=.26,yoke=.3,yr=.14);g.add('rope',g.cloth([(1.08,.29),(1.03,.295)],th=.028,sz=.92),.01);g.add('rope',g.chain([(.12,1.05,.27),(.17,.85,.33),(.15,.6,.41)],[.026,.022,.03],.01),.01)
@P('herd',1,(0,1,2,*range(4,18),*range(19,35)),dc,.017)
def _(f):
    with At(f,(0,.06,.0),2.05) as g:
        # a ram's skull with everything in it gone
        g.add('bone',g.ell((0,.05,-.01),(.115,.12,.135)),.03);g.add('bone',g.chain([(0,.05,.06),(0,.0,.17),(0,-.065,.27)],[.09,.062,.042],.04),.05);g.add('bone',g.chain([(0,.08,.09),(0,.05,.17),(0,-.015,.26)],[.04,.03,.022],.03),.03)
        for s in S:
            g.add('bone',g.chain([(s*.045,.115,.085),(s*.105,.09,.06)],[.032,.034],.02),.03);g.add('bone',g.chain([(s*.095,-.01,.06),(s*.06,-.04,.17)],[.03,.02],.02),.025)
            g.cut('bone',g.ell((s*.085,.047,.115),(.036,.036,.05)),.012);g.add('dark',g.ell((s*.076,.047,.088),(.036,.036,.05)),.002);g.cut('bone',g.ell((s*.022,-.03,.285),(.012,.016,.05),rot=(.35,0,0)),.006)
            # horns that go round twice
            Q=[];R=[]
            for i,t in enumerate(np.linspace(0,1,30)):a=.2+t*7.4;r=.17-.1*t;Q.append((s*(.075+.33*t+.04*np.sin(t*3)),.07+np.sin(a+.8)*r-.04*t,-.05-np.cos(a+.8)*r));R.append(.056-.048*t+.004*(-1)**i)
            g.add('boned',g.chain(Q,R,.008),.02)
        g.add('dark',g.ell((0,-.028,.25),(.02,.02,.04)),.001)
        for i in range(6):
            for s in S:g.add('bone',g.cone((s*(.03-.002*i),-.08+.004*i,.16+i*.018),(s*(.028-.002*i),-.108,.16+i*.018),.008,.006),.002)
arms('herd',2,3,(0,1),dc,c='robe',hand='bone',to=(.2,-.52,.28),r=(.13,.125,.155),big=1.5,elbow=.08,inn=.05)
# ---------- the bone archers ----------
ac=dict(bone='#d8ccae',boned='#a89c80',dark='#14121f',cloth='#8c2030',strap='#5a3a2a')
@P('arch',0,range(6),ac,.0115)
def _(f):
    with At(f) as g:
        g.add('bone',g.chain([(0,.62,-.01),(0,.9,.015),(0,1.2,-.045),(0,1.42,-.01)],[.045,.034,.036,.034],.02),.01)
        for i in range(9):g.add('boned',g.ell((0,.68+i*.08,-.0-.03*np.sin(i*.4)),(.05,.016,.05)),.008)
        for i in range(5):
            y=1.27-i*.075;w=(.135,.16,.165,.15,.12)[i]
            for s in S:g.add('bone',g.chain([(0,y+.03,-.09),(s*w*.8,y+.035,-.06),(s*w,y,.03),(s*w*.55,y-.045,.12),(s*.015,y-.03,.135)],[.018,.02,.021,.019,.016],.01),.012)
        g.add('bone',g.chain([(0,1.27,.135),(0,1.02,.145)],[.024,.014],.02),.012)
        for s in S:g.add('bone',g.chain([(s*.02,1.32,.1),(s*.13,1.36,.03),(s*.22,1.31,-.01)],[.02,.022,.036],.02),.015);g.add('bone',g.ell((s*.13,1.24,-.12),(.055,.085,.02)),.015);g.add('bone',g.ell((s*.075,.6,.0),(.075,.07,.06)),.03)
        skirt(g,'cloth',bot=.36,r=.24,top=.66,rt=.15,folds=.045,nf=7,hem=.09,sz=.9,solid=False,th=.015);g.add('strap',g.chain([(.18,1.36,.03),(.05,1.15,.155),(-.13,.95,.12),(-.12,.95,-.12),(.12,1.33,-.13)],[.02]*5,.02),.006)
@P('arch',1,range(4),ac,.0088)
def _(f):
    with At(f,(0,.125,0),1.2) as g:
        g.add('bone',g.ell((0,.045,-.015),(.13,.135,.15)),.03);g.add('bone',g.ell((0,-.045,.055),(.085,.07,.085)),.04)
        for s in S:g.add('bone',g.ell((s*.078,-.018,.08),(.036,.024,.034)),.02);g.cut('bone',g.ell((s*.055,.028,.142),(.04,.038,.04),rot=(0,0,-s*.25)),.012);g.add('dark',g.ell((s*.055,.028,.1),(.038,.036,.035)),.002)
        g.cut('bone',g.ell((0,-.03,.15),(.016,.024,.03)),.005);g.add('dark',g.ell((0,-.03,.122),(.016,.024,.015)),.001);g.add('bone',g.chain([(-.075,-.11,.03),(0,-.135,.1),(.075,-.11,.03)],[.026,.03,.026],.03),.012);g.cut('bone',g.box((0,-.088,.13),(.05,.004,.03)),.003)
        for i in range(6):g.paint('dark',g.box((-.0425+i*.017,-.088,.13),(.0022,.022,.04)),['bone'])
def bony(f,P_,R=(.034,.022,.03)):
    f.add('bone',f.chain(P_[:2],[R[0],R[1]],.01),.01);f.add('bone',f.ell(P_[1],(.034,.034,.034)),.015);f.add('bone',f.chain(P_[1:],[R[1],R[1]*.9],.01),.01)
@P('arch',2,(0,),ac)
def _(f):
    with At(f) as g:
        bony(g,[(-.01,.0,0),(-.05,-.13,.19),(.02,-.09,.4)]);g.add('bone',g.ell((.02,-.08,.41),(.03,.05,.032)),.01);[g.add('bone',g.chain([(.045,-.11+i*.022,.42),(.06,-.11+i*.022,.445),(.03,-.11+i*.022,.46)],[.012]*3,.01),.005) for i in range(4)]
@P('arch',3,(0,),ac)
def _(f):
    with At(f) as g:
        bony(g,[(.01,.0,0),(.05,-.17,.12),(-.08,-.08,.3)]);g.add('bone',g.ell((-.085,-.08,.31),(.032,.045,.03)),.01);[g.add('bone',g.chain([(-.1,-.105+i*.02,.31),(-.125,-.105+i*.02,.32),(-.12,-.105+i*.02,.345)],[.012]*3,.01),.005) for i in range(4)]
for i in(4,5):
    @P('arch',i,(0,1),ac)
    def _(f):
        with At(f) as g:bony(g,[(0,.02,0),(0,-.22,.025),(0,-.44,-.01)],(.04,.026,.03));g.add('bone',g.chain([(0,-.46,-.02),(0,-.48,.06),(0,-.485,.13)],[.032,.03,.018],.02),.015)
# ---------- nobody ----------
oc=dict(robe='#cfc6b0',robed='#b0a68e',page='#f4eee0',ink='#1a1820')
@P('nobody',0,range(12),oc)
def _(f):
    with At(f,k=.725) as g:coat(g,'robe',bot=.1,r=.54,folds=.065,nf=10,collar=None,buttons=0,yoke=.33,hem=.05);g.paint('ink',np.maximum(np.abs(((g.y*7+.12*np.sin(g.x*17))%1)-.5)-.1,np.maximum(np.sin(g.x*31+np.floor(g.y*7)*2.3)-.55,np.maximum(g.y-.95,.2-g.y))),['robe'])
@P('nobody',1,range(4),oc,.0105)
def _(f):
    with At(f,(0,.15,0),1.42) as g:
        # a head like a sheet of paper somebody crumpled and smoothed out again. The face was crossed out
        g.add('page',g.ell((0,.03,-.01),(.13,.155,.14)),.03);g.add('page',g.ell((0,-.07,.03),(.09,.1,.1)),.05)
        for s in S:g.cut('page',g.ell((s*.053,.028,.155),(.034,.022,.034)),.02);g.add('page',g.ell((s*.068,-.018,.09),(.036,.03,.032)),.03)
        g.add('page',g.chain([(0,.05,.122),(0,-.015,.158)],[.014,.02],.02),.02)
        g.paint('ink',np.minimum.reduce([g.cone((-.1,.055,.11),(.095,.015,.12),.012,.01),g.cone((-.095,.01,.12),(.1,.05,.11),.01,.012),g.cone((-.08,.033,.12),(.09,.036,.12),.011,.009),g.cone((-.05,-.085,.12),(.05,-.095,.12),.009,.006)]),['page'])
arms('nobody',2,3,(0,1),oc,c='robe',hand='ink',to=(.05,-.36,.16),cuff='robed')
