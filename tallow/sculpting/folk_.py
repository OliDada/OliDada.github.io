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
def Q(*a,**k): # like P, for something that is built straight onto the part
    def d(fn):
        def w(f):
            with At(f) as g:fn(g)
        P(*a,**k)(w);return fn
    return d
# ---------- the gander: long neck, bad temper, teeth ----------
gz=dict(white='#e4dccc',grey='#8d8478',dark='#4a4348',beak='#d07a28',knob='#a84e24',mouth='#4a1420',tongue='#c8647a',teeth='#f0e6cc',eye='#14121f',ring='#b8503c',collar='#5e1628',brass='#c8902e',leg='#c06a2a',claw='#3a2a24')
def scales(f,u,v,n,m,a=.02): # rows of feathers lying over each other. u runs towards the tail
    r=u*n;k=np.floor(r);q=np.abs(((v*m+.5*(k%2))%1)-.5)*2;return -a*np.clip((r-k)+.35*(1-q*q)-.25,0,1)
@Q('gander',0,range(16),gz,.0125)
def _(f):
    b=np.minimum(f.ell((0,.33,-.08),(.45,.41,.62)),f.ell((0,.4,.34),(.35,.38,.34)));t=np.arctan2(f.x,f.y-.3)
    d=f.ell((0,.34,-.08),(.45,.41,.64));e=f.ell((0,.38,.32),(.36,.4,.34));k=np.clip(.5+.5*(d-e)/.16,0,1);d=d*(1-k)+e*k-.16*k*(1-k)
    e=f.cone((0,.44,-.5),(0,.6,-.86),.27,.12);k=np.clip(.5+.5*(d-e)/.16,0,1);d=d*(1-k)+e*k-.16*k*(1-k)
    back=ss(.38,.52,f.y+.05*np.sin(f.x*9))
    f.add('white',d+scales(f,-f.z,t*.5,6.5,5,.045)*ss(.1,.35,f.y));f.add('white',f.cone((0,.55,.36),(0,.78,.5),.25,.185),.1)
    f.paint('grey',np.maximum(.5+.05*np.sin(f.x*14)-f.y,f.z-.2+.6*np.abs(f.x)),['white'])
    for i in range(-3,4):
        a=i*.17;f.add('dark' if i%2 else 'grey',f.cone((i*.045,.6-.012*abs(i),-.8),(np.sin(a)*.42,.8-.035*abs(i),-1.13+.05*abs(i)),.06,.075,flat=(1,2.6,1)),.006)
    for s in S:f.add('white',f.ell((s*.25,.1,.0),(.17,.2,.22)),.08)
    for i in range(9):a=(i-4)*.3;f.add('white',f.cone((np.sin(a)*.24,.42,.42+np.cos(a)*.16),(np.sin(a)*.3,.2,.46+np.cos(a)*.2),.075,.02),.03)
@Q('gander',1,range(25),gz,.0115)
def _(f):
    N=[(0,-.16,-.04),(0,.12,.09),(0,.36,.12),(0,.6,.03),(0,.84,-.04),(0,1.08,.05)]
    f.add('white',f.chain(N,[.225,.175,.14,.122,.118,.135],.08)+.007*np.sin(f.y*30+np.abs(f.x)*34+f.z*16)*ss(1.0,.7,f.y),.03)
    f.add('white',f.ell((0,1.13,.08),(.165,.155,.23)),.07)
    for s in S:
        f.add('white',f.chain([(s*.05,1.225,.27),(s*.155,1.265,.13),(s*.15,1.25,-.02)],[.03,.045,.03],.03),.02);f.add('ring',f.ell((s*.137,1.18,.175),(.055,.056,.06)),.01);f.add('eye',f.ell((s*.158,1.178,.19),(.043,.04,.043)),.004)
        for i in range(4):f.add('teeth',f.cone((s*(.088-.012*i),1.055-.012*i,.32+.075*i),(s*(.09-.012*i),.985-.012*i,.335+.075*i),.021,.004),.002)
        for i in range(3):f.add('teeth',f.cone((s*(.072-.012*i),.945-.045*i,.32+.07*i),(s*(.074-.012*i),1.0-.04*i,.33+.07*i),.017,.004),.002)
        f.add('mouth',f.ell((s*.055,1.135,.44),(.02,.012,.035)),.002)
    f.add('beak',f.chain([(0,1.12,.24),(0,1.1,.42),(0,1.04,.68)],[.105,.085,.052],.05,flat=(1,1.35,1)),.02);f.add('beak',f.chain([(0,.985,.2),(0,.93,.4),(0,.845,.56)],[.085,.066,.04],.05,flat=(1,1.8,1)),.015)
    f.add('knob',f.ell((0,1.215,.27),(.066,.075,.075)),.03);f.add('mouth',f.ell((0,1.03,.27),(.075,.055,.1)),.004);f.add('tongue',f.chain([(0,1.0,.28),(0,.985,.42),(0,1.0,.53)],[.036,.032,.012],.02,flat=(1,1.6,1)),.003)
    f.add('collar',f.tor((0,.3,.12),.148,.032,(.12,0,0)),.004);f.add('brass',f.ell((0,.235,.29),(.05,.06,.026)),.004)
    for i in range(4):f.add('white',f.cone((0,1.2-.05*i,-.1-.02*i),(0,1.27-.06*i,-.24-.02*i),.04,.008),.02)
def gwing(f,s):
    A=[(0,-.05,.05),(s*.34,-.04,.17),(s*.66,-.12,.1)]
    f.add('white',f.chain(A,[.13,.1,.075],.06),.03)
    L=lambda q:np.array([s*(.02+.64*q),-.08-.06*q,.06+.1*np.sin(q*3.1)])
    for i in range(9):
        q=i/8;a=.02+q*1.12;r=L(q);l=.62-.06*np.cos(q*6);t=r+np.array([s*np.sin(a)*l*.72,-.12-.03*(i%2),-np.cos(a)*l*1.1]);m=r+(t-r)*.62
        f.add('grey',f.cone(r,m,.07,.078,flat=(1,2.4,1)),.006);f.add('dark',f.cone(m,t,.07,.034,flat=(1,2.4,1)),.004)
    for i in range(8):
        q=(i+.3)/8;a=.05+q*1.0;r=L(q)+[0,.045,.02];t=r+np.array([s*np.sin(a)*.26,-.05,-np.cos(a)*.33]);f.add('white',f.cone(r,t,.075,.05,flat=(1,2.2,1)),.008)
Q('gander',2,range(6),gz,.0125)(lambda f:gwing(f,-1));Q('gander',4,range(6),gz,.0125)(lambda f:gwing(f,1))
def gleg(f):
    f.add('white',f.ell((0,.0,0),(.12,.1,.13)),.03);f.add('leg',f.chain([(0,-.02,0),(0,-.2,-.035),(0,-.4,.0)],[.062,.052,.045],.03),.02);f.add('leg',f.ell((0,-.2,-.035),(.06,.05,.06)),.02)
    T_=[(-.17,.3),(0,.39),(.17,.3)]
    for x,z in T_:f.add('leg',f.chain([(0,-.4,.0),(x*.6,-.4,z*.6),(x,-.425,z)],[.045,.034,.026],.02),.02);f.add('claw',f.cone((x,-.42,z),(x*1.12,-.44,z+.06),.022,.006),.003)
    f.add('knob',np.maximum(np.abs(f.y+.425)-.014,np.maximum(np.maximum(np.abs(f.x)*1.0-.03-f.z*.52,f.z-.33+.05*np.cos(f.x*36)),-f.z)),.01);f.add('leg',f.cone((0,-.4,0),(0,-.42,-.12),.032,.014),.02)
Q('gander',3,range(2),gz,.011)(gleg);Q('gander',5,range(2),gz,.011)(gleg)
# ---------- the strongest man ----------
sm=dict(flush='#c4705a',gum='#c8606a',skin='#d6aa8a',red='#a82c38',cream='#e4d2a4',strap='#4a3024',brass='#c8902e',white=W,iris='#14121f',brow='#2e2020',stache='#2e2020',mouth='#3a1018',boot='#3a2822',lace='#c8b890',ink='#5a5668',nail='#8a5a48',wood='#7d4e3a',wrap='#d8ccb0',iron='#5a5e68')
@Q('strong',0,range(16),sm,.015)
def _(f):
    sk='skin'
    f.add(sk,f.ell((0,.62,-.02),(.5,.36,.31)),.05);f.add(sk,f.cone((-.44,.82,-.04),(.44,.82,-.04),.23,.23),.12);f.add(sk,f.cone((0,.8,-.02),(0,1.02,.03),.24,.17),.1);f.add(sk,f.ell((0,.24,.04),(.4,.34,.34)),.14)
    for s in S:
        f.add(sk,f.ell((s*.235,.69,.2),(.25,.165,.14),(0,0,s*.12)),.035);f.add(sk,f.ell((s*.6,.82,0),(.215,.215,.21)),.05);f.add(sk,f.cone((s*.12,1.02,-.04),(s*.5,.92,-.05),.12,.13),.07);f.add(sk,f.ell((s*.42,.5,-.05),(.15,.27,.22)),.06)
        f.add('nail',f.ell((s*.3,.62,.335),(.03,.026,.02)),.004);f.paint('red',np.maximum(np.abs(f.x-s*(.2+.05*ss(.4,.95,f.y)))-.052,.3-f.y),['skin'])
    # tights, striped, held up by two straps
    st=f.ell((0,.16,.035),(.425,.33,.365));f.add('red',np.maximum(st,f.y-.37-.05*np.cos(f.x*7)),.01)
    f.paint('cream',np.sin(np.arctan2(f.x,f.z)*7)-.1,['red']);f.shade(1-.28*ss(.03,.0,np.abs(f.x))*ss(.95,.8,f.y)*ss(.42,.55,f.y)*(f.z>0),[sk])
    f.add('strap',f.tor((0,-.07,.02),.375,.075,sc=(1.08,.98)),.008);f.add('brass',f.ell((0,-.07,.41),(.17,.125,.05)),.004);f.add('red',f.ell((0,-.07,.45),(.075,.06,.03)),.003)
    # an anchor on the chest, done by somebody who was not looking
    f.paint('ink',np.minimum.reduce([np.maximum(np.abs(f.x-.25)-.016,np.abs(f.y-.75)-.075),np.maximum(np.abs(f.x-.25)-.05,np.abs(f.y-.79)-.014),np.abs(np.hypot(f.x-.25,f.y-.73)-.055)-.014+np.clip(f.y-.71,0,1)*9])*1+(f.z<.05)*9,[sk])
# 0 sure of himself, 1 giving it everything, 2 seeing stars
def shead(f,q=0):
    with At(f,(0,.19,.03),1.62) as g:
        face(g,w=.98,jaw=(.112,.1,.108),jy=-.07,chin=1,cheek=.046,brow=.034,eye=((.022,.014),(.021,.011),(.025,.021))[q],iris='iris' if q!=2 else None,nose=((.045,.122),(.0,.16),(-.026,.165)),nr=(.02,.026,.031),nw=.026,ears=1.15,browc='brow',bt=((.056,.08,.062),(.04,.066,.086),(.1,.094,.06))[q],bw=(.012,.017,.009),mouth=(-.105,.036,.01) if q==0 else None)
        g.add('skin',g.cone((0,-.08,-.03),(0,-.26,-.06),.1,.13),.05);g.add('skin',g.chain([(-.09,-.1,-.09),(0,-.09,-.11),(.09,-.1,-.09)],[.045,.05,.045],.02),.02)
        for s in S:g.add('stache',g.chain([(s*.004,-.056,.162),(s*.055,-.072,.152),(s*.115,-.06,.115),(s*.165,-.01,.09),(s*.17,.04,.09),(s*.145,.055,.1)],[.016,.026,.02,.012,.009,.005],.015),.01);g.add('stache',g.cone((s*.132,.03,-.01),(s*.122,-.06,.03),.02,.012),.01)
        g.add('stache',g.chain([(0,.17,.02),(.01,.2,.05),(.045,.185,.09),(.03,.165,.115)],[.03,.022,.014,.006],.02),.01)
        if q==1:
            g.add('mouth',g.box((0,-.112,.118),(.062,.036,.045),rd=.02),.005);g.paint('flush',np.maximum(g.ell((0,.0,.08),(.16,.16,.14)),-1),['skin'])
            for i in range(6):x=-.045+i*.018;g.add('cream',g.box((x,-.1,.16-3*x*x),(.0082,.012,.008),rd=.003),.001);g.add('cream',g.box((x,-.127,.157-3*x*x),(.0082,.012,.008),rd=.003),.001)
        if q==2:
            g.add('mouth',g.ell((.012,-.116,.132),(.034,.026,.03)),.005);g.add('gum',g.chain([(.02,-.125,.15),(.032,-.155,.158)],[.017,.015],.01),.004)
            for s in S:g.add('ink',g.ell((s*.052+.012,.03+s*.007,.126),(.008,.008,.007)),.002)
for n,i in enumerate((1,6,7)):P('strong',i,range(23) if n==0 else (0,),sm,.0098)(lambda f,n=n:shead(f,n))
def sarm(f,s,ham):
    f.add('skin',f.ell((s*.03,-.02,0),(.2,.19,.19)),.06);f.add('skin',f.chain([(s*.05,-.05,0),(s*.11,-.24,.02),(s*.12,-.45,.05)],[.15,.165,.115],.08),.06);f.add('skin',f.ell((s*.11,-.25,.09),(.125,.17,.1)),.05)
    f.add('skin',f.chain([(s*.12,-.45,.05),(s*.13,-.56,.12),(s*.12,-.72,.19)],[.115,.135,.085],.06),.05);f.add('strap',f.cone((s*.125,-.62,.155),(s*.12,-.71,.185),.122,.105),.006)
    f.add('brass',f.ell((s*.235,-.66,.18),(.02,.03,.03)),.003)
    h=(s*.12,-.82,.2);f.add('skin',f.ell(h,(.1,.09,.105)),.03)
    for i in range(4):z=.125+i*.052;f.add('skin',f.chain([(h[0]+s*.07,-.79,z),(h[0]+s*.1,-.86,z),(h[0]+s*.02,-.905,z)],[.033,.034,.028],.015),.012)
    f.add('skin',f.chain([(h[0]-s*.07,-.78,.25),(h[0]-s*.085,-.85,.29),(h[0],-.88,.31)],[.034,.032,.026],.015),.015)
    if ham:
        f.add('wood',f.cone((.12,-.82,-.3),(.12,-.82,1.05),.042,.048),.004)
        for z in(-.02,.36,.42,.48):f.add('wrap',f.tor((.12,-.82,z),.046,.018,(1.57,0,0)),.003)
        c=np.maximum(np.hypot(f.y+.81,f.z-1.2)-.245-.02*np.cos((f.x-.12)*9),np.abs(f.x-.12)-.3);f.add('wood',c,.004)
        for x in(-.2,.2):f.add('iron',np.maximum(np.abs(np.hypot(f.y+.81,f.z-1.2)-.255)-.022,np.abs(f.x-.12-x)-.04),.004)
        f.paint('red',.0-np.minimum(np.abs(f.x-.12)-.285,0)-.0+(np.abs(f.x-.12)<.285)*9,['wood'])
Q('strong',2,range(4),sm,.0125)(lambda f:sarm(f,-1,0));Q('strong',3,range(8),sm,.013)(lambda f:sarm(f,1,1))
def sleg(f):
    f.add('red',f.chain([(0,-.02,0),(0,-.24,.03),(0,-.46,0)],[.19,.175,.125],.06),.03);f.paint('cream',np.sin(np.arctan2(f.x,f.z)*3+.8)-.1,['red'])
    f.add('boot',f.cone((0,-.4,-.01),(0,-.63,-.0),.15,.135),.02);f.add('boot',f.cone((0,-.66,.0),(0,-.665,.22),.125,.115),.05);f.add('strap',np.maximum(np.maximum(np.abs(f.y+.755)-.022,np.abs(f.x)-.125),np.abs(f.z-.1)-.25),.01)
    f.add('strap',f.tor((0,-.4,-.01),.142,.03),.004)
    for i in range(4):f.add('lace',f.chain([(-.05,-.45-i*.055,.14+i*.012),(.05,-.45-i*.055,.14+i*.012)],[.013,.013],.01),.002)
Q('strong',4,range(2),sm,.0125)(sleg);Q('strong',5,range(2),sm,.0125)(sleg)
# ---------- the bone whale: hide on top, ribs at the sides, nobody home ----------
wh=dict(hide='#3e4c60',pale='#6f7f90',bone='#ece0c8',old='#b8a488',dark='#1c1826',barn='#d0c4a8',gum='#6e3e4e',wood='#6a4430',steel='#a8b0bc',rope='#b89a68')
RZ=[-3.3,-2.9,-2.4,-1.7,-.9,-.1,.35,.6];RR=[.1,.15,.25,.48,.68,.7,.6,.5];RY=[.62,.5,.36,.24,.2,.22,.3,.36]
@Q('whale',0,range(153),wh,.021)
def _(f):
    R=np.interp(f.z,RZ,RR);Y=np.interp(f.z,RZ,RY);th=np.arctan2(f.x,f.y-Y);r=np.hypot(f.x,(f.y-Y)*1.02);d=(r-R)*.85;end=np.maximum(f.z-.45,-3.2-f.z)
    f.add('dark',np.maximum(d+.13,end),.01)
    a=np.abs(th);rag=1.02+.3*np.sin(f.z*4.3+1)+.16*np.sin(f.z*11+f.x*3)+1.6*ss(-1.9,-2.6,f.z)
    for z0,a0,q in((-.55,.95,.2),(-1.35,-.75,.17)):rag=np.where(np.hypot((f.z-z0),(th-a0)*.6)<q,-1,rag)
    f.add('hide',np.maximum(np.maximum(np.abs(d)-.045,(a-rag)*np.maximum(r,.1)),end),.01)
    f.shade(1-.25*np.clip(np.sin(a*9+f.z*.7)*2-1.2,0,1),['hide']);f.paint('pale',np.minimum(np.abs(f.x+.2-.25*np.sin(f.z*2))-.03,np.abs(f.x-.32+.2*np.sin(f.z*1.7+2))-.022)+(np.sin(f.z*3+1)<-.2)*9,['hide'])
    for i in range(9): # ribs, one bend each, thick where they leave the spine
        z=.3-i*.245;R_=np.interp(z,RZ,RR);Y_=np.interp(z,RZ,RY)
        for s in S:
            P=[(s*np.sin(t)*R_*(1.02 if t<2.2 else .95),max(Y_+np.cos(t)*R_,-.5),z-.16*(t-.3)) for t in np.linspace(.15,2.55,9)];f.add('bone' if (i+s)%3 else 'old',f.chain(P,[.075,.07,.062,.058,.056,.054,.05,.044,.03],.02),.012)
    for i in range(13):
        z=.32-i*.27;y=np.interp(z,RZ,RY)+np.interp(z,RZ,RR);f.add('bone',f.cone((0,y-.05,z),(0,y+.15-.007*i,z-.12),.075-.003*i,.03),.015)
    for s in S:
        f.add('hide',f.chain([(0,.6,-2.95),(s*.38,.7,-3.12),(s*.76,.62,-3.27)],[.13,.17,.05],.05,flat=(1,2.6,1)),.04);f.add('bone',f.chain([(0,.62,-2.9),(s*.3,.75,-3.05),(s*.6,.72,-3.2)],[.05,.04,.02],.02),.01)
    for x,z,q in((.22,-.2,1.),(.34,-.32,.8),(.18,-.42,.7),(-.3,-1.1,1.),(-.2,-1.24,.75),(-.4,-.98,.7),(.1,-1.9,.8),(.2,-2.05,.6)):
        y=np.interp(z,RZ,RY)+np.sqrt(max(.01,np.interp(z,RZ,RR)**2-x*x));f.add('barn',f.cone((x*.95,y-.02,z),(x*1.12,y+.075*q,z),.085*q,.05*q),.01);f.add('dark',f.ell((x*1.14,y+.115*q,z),(.03*q,.02,.03*q)),.002)
    for a_,b_,s in(((.2,.6,-.55),(.6,1.58,-.95),1),((-.22,.5,-1.45),(-.62,1.3,-1.2),-1)):
        f.add('wood',f.cone(a_,b_,.032,.032),.004);f.add('steel',f.cone(np.array(b_),np.array(b_)+(np.array(b_)-np.array(a_))*.06,.045,.02),.004)
        for k in range(3):q=np.array(b_)+(np.array(a_)-np.array(b_))*(.05+.05*k);f.add('rope',f.ell(q,(.05,.03,.05)),.003)
@Q('whale',1,range(54),wh,.018)
def _(f):
    P=[(0,.08,-.35),(0,.12,.25),(0,.1,.85),(0,.0,1.3),(0,-.06,1.68)];up=f.chain(P,[.47,.45,.31,.2,.13],.1,flat=(1,1.12,1))
    f.add('bone',np.maximum(up,-.1-.05*ss(.3,1.6,f.z)*0-f.y-.0),.01)
    t=np.arctan2(f.x,f.y);rag=.98+.14*np.sin(t*5)+.09*np.sin(t*11+1)-.3*np.exp(-((t-.5)/.35)**2)
    f.add('hide',np.maximum(np.maximum(np.abs(up)-.05,f.z-rag),-.2-f.y),.01);f.paint('pale',np.minimum(np.abs(f.x-.12-.2*f.z)-.028,np.abs(f.x+.25-.12*np.sin(f.z*5))-.024)+(f.z>.75)*9,['hide'])
    f.cut('bone',f.chain([(0,.3,1.05),(0,.16,1.4)],[.035,.03],.02),.03);f.add('dark',f.ell((0,-.13,.4),(.3,.13,.95)),.01);f.add('gum',f.cone((0,-.17,.2),(0,-.16,1.1),.13,.05),.01)
    for s in S:
        f.add('old',f.chain([(s*.4,-.13,-.2),(s*.36,-.27,.35),(s*.22,-.31,1.0),(s*.05,-.25,1.6)],[.1,.085,.07,.06],.05),.04);f.add('hide',f.chain([(s*.42,-.05,-.3),(s*.42,-.22,.05),(s*.36,-.3,.42)],[.13,.09,.03],.04),.03)
        for i in range(9):
            q=i/8;z=.5+q*1.12;x=s*np.interp(z,[.4,1.0,1.65],[.31,.225,.075]);f.add('bone',f.cone((x,-.09,z),(x*1.04,-.21+.02*(i%2),z+.02),.036-.008*q,.008),.004)
            z=.46+q*1.08;x=s*np.interp(z,[.4,1.0,1.6],[.33,.22,.06]);f.add('bone',f.cone((x,-.27,z),(x*.97,-.15+.015*(i%2),z+.025),.034-.008*q,.008),.004)
        f.add('dark',f.ell((s*.455,.06,.3),(.1,.1,.13)),.004);f.add('hide',f.chain([(s*.42,.15,.46),(s*.485,.19,.28),(s*.46,.12,.1)],[.035,.055,.04],.03),.02)
    for x,z in((-.2,.1),(-.3,.0),(-.14,-.02),(.24,-.2)):f.add('barn',f.cone((x,.45,z),(x*1.1,.54,z),.075,.045),.01);f.add('dark',f.ell((x*1.12,.585,z),(.028,.02,.028)),.002)
def wfin(f,s):
    f.add('hide',f.chain([(0,0,0),(s*.3,-.02,.03),(s*.55,-.09,-.06)],[.15,.17,.1],.06,flat=(1,1.9,1)),.03)
    for i in range(4):z=.1-i*.075;f.add('bone',f.chain([(s*.42,-.05,z),(s*.6,-.11,z*1.3-.07),(s*(.75-.03*abs(i-1)),-.17,z*1.6-.16)],[.045,.036,.022],.02),.012)
    f.paint('pale',np.abs(f.z-.05-.1*np.sin(f.x*9))-.02,['hide'])
Q('whale',2,range(5),wh,.0125)(lambda f:wfin(f,-1));Q('whale',3,range(5),wh,.0125)(lambda f:wfin(f,1))
# ---------- the dancing master: went through the ice in his good coat ----------
dm=dict(coat='#74283e',lining='#c8902e',vest='#d8ccae',trou='#343044',boot='#1c1a2b',glove='#e8e0d0',shirt='#e8e4dc',skin='#bccfd8',white='#e8f4f8',iris='#1a2338',brow='#5c6c80',stache='#dce8ee',hair='#dce8ee',mouth='#23304a',hat='#24202e',band='#a82c44',steel='#c0cacc',ice='#b4e4ec',brass='#c8902e',cane='#1c1a2b')
@P('skate',0,range(9),dm,.0125)
def _(f):
    with At(f,k=1.115) as g:
        torso(g,'coat',(.225,.2,.145),(.155,.2,.12));g.add('coat',g.chain([(-.24,1.4,-.01),(-.1,1.46,-.01),(.1,1.46,-.01),(.24,1.4,-.01)],[.085,.08,.08,.085],.04),.05)
        g.add('coat',g.cloth([(1.06,.165),(.86,.2),(.4,.33)],th=.017,folds=.05,nf=8,ph=.4,sz=.85,gap=[(1.06,.55),(.86,1.25),(.4,2.05)],hem=.07),.03);g.paint('lining',np.maximum(np.hypot(g.x,g.z/.85)-np.interp(g.y,[.4,.86,1.06],[.33,.2,.165])+.004,g.y-.98),['coat'])
        g.add('trou',g.cone((-.06,.84,0),(.06,.84,0),.12,.12),.02);g.add('trou',g.cone((0,.8,0),(0,1.0,0),.13,.14),.03)
        g.paint('vest',np.maximum(np.maximum(np.abs(g.x)-.03-.12*ss(.95,1.42,g.y),-g.z),.9-g.y),['coat']);g.paint('shirt',np.maximum(np.maximum(np.abs(g.x)-.05*ss(1.22,1.44,g.y),-g.z),1.25-g.y),['coat'])
        for s in S:
            g.add('lining',g.chain([(s*.055,.95,.132),(s*.1,1.2,.15),(s*.135,1.42,.105)],[.012,.026,.022],.02,flat=(1,1,1.7)),.006);g.add('ice',g.cone((s*.0,1.42,.12),(s*.055,1.4,.165),.03,.04),.01)
            g.add('coat',g.cone((s*.1,1.5,-.03),(s*.14,1.6,-.06),.05,.03),.02)
        for i in range(4):g.add('brass',g.ell((.0,.98+i*.075,.138+.012*i),(.014,.014,.012)),.003)
        g.add('shirt',g.chain([(0,1.44,.125),(-.03,1.35,.16),(.0,1.26,.165)],[.04,.045,.02],.02,flat=(1,1,1.6)),.01)
        for x,y,z,l,w in((-.27,1.47,-.04,.2,.05),(-.2,1.5,-.07,.15,.04),(-.32,1.42,.0,.14,.035),(-.24,1.46,.05,.1,.03)):g.add('ice',g.cone((x,y,z),(x-.35*l,y+l,z-.2*l),w,.006),.006)
        for i in range(7):a=2.2+i*.3;g.add('ice',g.cone((np.sin(a)*.31,.45,np.cos(a)*.27),(np.sin(a)*.32,.35,np.cos(a)*.28),.025,.005),.006)
@P('skate',1,range(13),dm,.0092)
def _(f):
    with At(f,(0,.1,.02),1.32) as g:
        face(g,w=.9,jaw=(.08,.1,.098),jy=-.07,chin=1,cheek=.03,brow=.022,eye=(.024,.017),nose=((.045,.12),(-.0,.17),(-.035,.168)),nr=(.013,.019,.018),nw=.014,ears=.95,bt=(.055,.088,.066),bw=(.008,.012,.005),mouth=(-.095,.02,.007),bags=0);g.add('skin',g.cone((0,-.08,-.01),(0,-.26,-.02),.06,.065),.03)
        for s in S:
            g.shade(1-.35*np.clip(1-np.hypot((np.abs(g.x)-.08)/.03,(g.y+.06)/.045),0,1)*(g.z>0),['skin']);g.add('stache',g.chain([(s*.004,-.06,.163),(s*.05,-.066,.152),(s*.1,-.045,.125),(s*.125,-.0,.115),(s*.105,.018,.12)],[.01,.015,.009,.006,.004],.012),.008)
            g.add('hair',g.chain([(s*.12,.09,-.02),(s*.142,-.01,-.03),(s*.15,-.09,-.03),(s*.17,-.13,-.02)],[.03,.032,.022,.01],.02),.02)
        for i in range(3):g.add('ice',g.cone(((i-1)*.028,-.145,.1),((i-1)*.034,-.235-.03*(i==1),.1),.02,.004),.006)
        g.add('hair',g.ell((0,.05,-.06),(.13,.12,.11)),.02)
        # a tall hat that has been under water
        q=ss(.13,.52,g.y);X=g.x-.045*q-.02*np.sin(q*6);r=np.hypot(X,g.z+.01+.03*q);g.add('hat',np.maximum(r-(.142+.03*q-.018*np.sin(q*3.1)),np.maximum(.12-g.y,g.y-.5-.03*np.sin(g.x*14)))*.9,.01);g.add('hat',np.maximum(np.hypot(g.x,g.z+.03)-.222,np.abs(g.y-.15-.9*g.x*g.x-.12*g.z)-.014)*.9,.02);g.paint('band',np.maximum(np.abs(g.y-.215)-.04,np.hypot(g.x,g.z+.02)-.185),['hat'])
        for x,z,l in((.05,.02,.13),(-.02,-.03,.1),(.11,-.02,.08)):g.add('ice',g.cone((x,.49,z),(x+.03,.49+l*.5,z),.045,.008),.01)
        for a in(-.9,-.5,.2,.75,2.4):g.add('ice',g.cone((np.sin(a)*.222,.14,np.cos(a)*.222),(np.sin(a)*.226,.05-.03*(a>0),np.cos(a)*.226),.016,.003),.006)
def darm(f,s):
    with At(f) as g:
        arm_(g,s,c='coat',hand='glove',to=(.09,-.7,.05),r=(.075,.058,.056),cuff='shirt',elbow=.05,big=.95,inn=.04);g.add('lining',g.cone((s*.082,-.55,.036),(s*.086,-.62,.042),.066,.076),.006)
        if s<0:
            for y,l in((-.2,.12),(-.3,.1),(-.12,.1)):g.add('ice',g.cone((s*.07,y,-.02),(s*(.07+l*.6),y+l*.5,-.04),.03,.005),.008)
P('skate',2,range(2),dm,.0105)(lambda f:darm(f,-1));P('skate',3,range(2),dm,.0105)(lambda f:darm(f,1))
def dleg(f):
    f.add('trou',f.chain([(0,-.0,0),(0,-.33,.03),(0,-.66,-.015)],[.092,.07,.052],.05),.03);f.shade(1-.35*(np.sin(np.arctan2(f.x,f.z)*4)>.3),['trou'])
    f.add('boot',f.cone((0,-.58,-.01),(0,-.72,-.01),.062,.056),.02);f.add('boot',f.chain([(0,-.735,-.05),(0,-.74,.08),(0,-.745,.17)],[.052,.05,.036],.03),.03);f.add('glove',f.tor((0,-.57,-.01),.06,.014),.003)
    for z in(-.05,.11):f.add('steel',f.cone((0,-.77,z),(0,-.82,z),.018,.018),.004)
    f.add('steel',f.chain([(0,-.832,-.2),(0,-.835,.24),(0,-.8,.37),(0,-.71,.44),(0,-.63,.4),(0,-.65,.34)],[.018,.02,.019,.017,.015,.012],.01,flat=(1.1,1,1)),.004)
Q('skate',4,range(4),dm,.011)(dleg);Q('skate',5,range(4),dm,.011)(dleg)

A_=(0,) # (the room a part is made in is its first shape, and is always left out)
def drip(f,c,x,y,z,l,r,out=0): # wax that has run: thin, then a drop at the end
    f.add(c,f.chain([(x,y,z),(x*(1+out*.4),y-l*.55,z*(1+out*.4)),(x*(1+out*.5),y-l,z*(1+out*.5))],[r*.75,r*.72,r*1.25],.02),.035)
# ---------- the tallow king: the whole town, melted into one ----------
KC=[(-.42,1.44,-.06,.3),(-.27,1.5,-.2,.34),(.32,1.47,-.17,.32),(.46,1.38,-.03,.26),(.08,1.52,-.3,.3),(-.5,.56,.16,.2),(.44,.5,.3,.2)]
kg=dict(wax='#ffd588',wax2='#fff0c0',old='#e0a858',robe='#5c2a78',fur='#efe6d2',spot='#2b2230',gold='#d8982e',gem='#c8323c',hollow='#3a1a1e',wick='#2a2024',iris='#e87a24',brow='#c89a5c',mouth='#3a1a1e',skin='#ffd588')
def candle(f,x,y,z,s,l):
    f.add('wax2',f.cone((x,y-l,z),(x,y-.03*s,z),.085*(.6+s),.075*(.6+s)),.02);f.add('wick',f.cone((x,y-.05,z),(x,y+.04,z),.014,.012),.002)
    for a in(.4,2.3,4.4):drip(f,'wax2',x+np.sin(a)*.07,y-.03,z+np.cos(a)*.07,l*(.5+.3*np.sin(a*3)),.02)
@Q('king',0,A_,kg,.0165)
def _(f):
    f.add('wax',f.cloth([(1.1,.27),(.8,.32),(.45,.39),(.16,.47),(.0,.6)],folds=.05,nf=11,ph=.5,sz=.94,solid=True,hem=0),.04);f.add('wax',f.ell((0,-.0,0),(.63,.075,.58)),.1)
    f.add('wax',f.ell((0,1.02,.0),(.35,.28,.28)),.1);f.add('wax',f.cone((-.36,1.2,-.05),(.36,1.2,-.05),.17,.17),.12);f.add('wax',f.cone((0,1.18,.02),(0,1.38,.1),.2,.15),.08)
    f.shade(1.45-.2*ss(.5,.05,f.y),['wax','wax2']);f.shade(1.5+0*f.y,['robe','fur'])
    # the robe has slid down his back. What is left of the fur is stuck to him
    f.add('robe',f.cloth([(1.24,.34),(.9,.42),(.45,.53),(.06,.63)],th=.026,folds=.055,nf=9,ph=1.3,sz=.95,gap=[(1.24,.95),(.7,1.3),(.06,1.75)],hem=.09),.02)
    f.add('fur',f.chain([(.3,1.04,.27),(.44,1.2,.08),(.38,1.27,-.2),(0,1.3,-.33),(-.38,1.27,-.2),(-.44,1.2,.08),(-.3,1.04,.27)],[.06,.1,.105,.11,.105,.1,.06],.05)+.012*np.sin(f.x*34)*np.sin(f.z*34),.02)
    for k in range(11):a=np.pi-2.3+k*.46;f.add('spot',f.ell((np.sin(a)*.49,1.22,np.cos(a)*.4-.04),(.022,.045,.022)),.003)
    for s in S:f.add('fur',f.chain([(s*.3,1.04,.27),(s*.37,.7,.32),(s*.47,.3,.33)],[.055,.045,.035],.03),.02)
    # everybody who voted for him is still in there
    for x,y,k,m in((-.1,.72,1.,.05),(.17,.5,1.1,.065),(-.2,.36,1.15,.045),(.02,.24,1.,.06),(.27,.8,.8,.04)):
        R_=np.interp(y,[0,.16,.45,.8,1.1],[.6,.47,.39,.32,.27])*.93;z=np.sqrt(max(.01,R_*R_-x*x));f.add('wax2',f.ell((x,y,z-.03),(.105*k,.135*k,.075)),.04)
        for s in S:f.add('hollow',f.ell((x+s*.038*k,y+.025*k,z+.036),(.021*k,.028*k,.022)),.003);
        f.add('hollow',f.ell((x+.005,y-.055*k,z+.03),(.024*k,m*.75,.022)),.003)
    f.add('gold',f.chain([(-.3,1.18,.17),(-.18,1.0,.29),(0,.92,.32),(.18,1.0,.29),(.3,1.18,.17)],[.024]*5,.01)+.006*np.sin(f.x*70),.004);f.add('gold',f.ell((0,.87,.325),(.075,.08,.03)),.004);f.add('gem',f.ell((0,.87,.35),(.035,.04,.02)),.002)
    for x,y,z,s in KC:candle(f,x,y,z,s,.2 if y>1 else .3)
    for x,y,z,l in((-.28,1.12,.2,.3),(.3,1.1,.18,.42),(.12,1.0,.29,.2),(-.1,1.06,.28,.24),(-.42,.9,.14,.3),(.44,.95,.1,.4)):drip(f,'wax2',x,y,z,l,.034)
@P('king',1,A_,kg,.0098)
def _(f):
    with At(f,(0,.05,.03),1.62) as g:
        face(g,w=.98,jaw=(.1,.13,.1),jy=-.1,cheek=.04,brow=.034,eye=(.001,.001),ears=1.2,nose=((.04,.125),(-.01,.17),(-.055,.18)),nr=(.018,.026,.032),nw=.02,browc=None,mouth=None);g.add('skin',g.cone((0,-.08,-.03),(0,-.27,-.04),.09,.12),.05)
        for s in S:
            g.add('hollow',g.ell((s*.054,.022,.118),(.034,.03,.03)),.004);g.add('iris',g.ell((s*.05,.018,.14),(.011,.012,.01)),.002);g.add('old',g.chain([(s*.012,.055,.15),(s*.055,.075,.142),(s*.105,.045,.105),(s*.115,-.02,.09)],[.014,.019,.015,.008],.02),.012)
            drip(g,'wax2',s*.075,-.0,.128,.12,.014);drip(g,'wax2',s*.108,-.05,.07,.17,.018)
        g.shade(1.4+0*g.y,['skin','wax','wax2','gold']);g.add('hollow',g.ell((0,-.135,.105),(.045,.058,.045)),.004)
        for i in range(5):x=-.07+i*.035;drip(g,'wax2',x,-.18+.4*x*x,.105-abs(x)*.4,.12+.05*(i%2)+.05*(i==2),.019)
        # the crown went on while he was still soft
        t=np.arctan2(g.x,g.z);r=np.hypot(g.x,g.z+.012);g.add('gold',np.maximum(np.abs(r-.148)-.013,np.abs(g.y-.135-.02*np.sin(t+.6))-.034),.004);g.add('gold',g.tor((0,.105,-.012),.152,.012),.004)
        for k in range(8):
            a=k*TAU_/8+.2;h=.15+.05*(k%2)-.05*(k==5);b=(np.sin(a)*.15,.15,np.cos(a)*.15-.012);q=(np.sin(a)*.172+.02*np.sin(k*4),.15+h,np.cos(a)*.172-.012);g.add('gold',g.cone(b,q,.034,.008,),.01);g.add('gold',g.ell(q,(.016,.016,.016)),.004);g.add('gem',g.ell((np.sin(a)*.163,.135,np.cos(a)*.163-.012),(.014,.017,.014)),.002)
        g.add('wax',g.ell((0,.15,-.02),(.128,.09,.125)),.02);g.add('wax2',g.tor((0,.215,-.03),.055,.024),.03);g.add('wick',g.cone((0,.18,-.03),(.006,.27,-.03),.012,.01),.002)
        for a,l in((.5,.16),(-.7,.21),(1.9,.2),(-2.2,.24),(3.1,.2)):drip(g,'wax2',np.sin(a)*.152,.185,np.cos(a)*.152-.01,l,.017,.12)
TAU_=np.pi*2
def karm(f,s):
    f.shade(1.4+0*f.y,['wax','wax2','robe']);m=(s*.17,-.34,.05);h=(s*.13,-.66,.22);f.add('wax',f.ell((s*.02,-.0,0),(.17,.16,.16)),.05);f.add('wax',f.chain([(0,-.02,0),m,h],[.13,.095,.075],.05),.05);f.add('robe',f.cloth([(.12,.17),(-.1,.19),(-.32,.24)],th=.022,folds=.03,nf=7,c=(s*.08,.01),hem=.06),.02);f.add('wax',f.ell(h,(.095,.085,.1)),.04)
    for i in range(4):z=.14+i*.055;l=.13+.05*(i%2);f.add('wax',f.chain([(h[0]+s*.03,-.69,z),(h[0]+s*.05,-.76,z+.02),(h[0]+s*.01,-.78-l*.7,z+.02)],[.036,.031,.018],.02),.02)
    f.add('wax',f.chain([(h[0]-s*.06,-.65,.27),(h[0]-s*.09,-.74,.32)],[.034,.022],.02),.02)
    for x,y,l in((.18,-.4,.2),(.1,-.5,.15),(.22,-.2,.24)):drip(f,'wax2',s*x,y,.07,l,.026)
    if s>0: # his sceptre is the thing you put candles out with
        x=h[0];f.add('gold',f.cone((x,-.98,.25),(x,.3,.25),.03,.03),.004)
        for y in(-.98,-.5,-.1,.18):f.add('gold',f.ell((x,y,.25),(.052,.03,.052)),.004)
        f.add('gold',f.chain([(x,.28,.25),(x,.42,.26),(x,.43,.38),(x,.34,.43)],[.028,.028,.028,.028],.02),.01);f.add('old',np.maximum(np.hypot(f.x-x,f.z-.43)-(.03+(.34-f.y)*.42),np.maximum(.1-f.y,f.y-.35))*.85,.006);f.add('hollow',f.ell((x,.1,.43),(.09,.014,.09)),.002)
Q('king',2,A_,kg,.0135)(lambda f:karm(f,-1));Q('king',3,A_,kg,.0135)(lambda f:karm(f,1))
def kleg(f):f.add('wax',f.ell((0,-.16,.12),(.14,.1,.19)),.03);f.add('wax',f.cone((0,.0,0),(0,-.18,.03),.12,.12),.05)
Q('king',4,A_,kg,.013)(kleg);Q('king',5,A_,kg,.013)(kleg)
# ---------- the oven ----------
ov=dict(iron='#5a6478',dark='#2c3040',brass='#c8902e',rust='#9a5a34',soot='#1c1a26',brick='#9e5a44',mort='#c8a48c',crust='#c88a48')
def rivets(f,y,r,n,c='brass',a0=0,skip=None,k=.036):
    for i in range(n):
        a=a0+i*TAU_/n
        if skip and abs((a+np.pi)%TAU_-np.pi)<skip:continue
        f.add(c,f.ell((np.sin(a)*r,y,np.cos(a)*r),(k,k,k)),.004)
@Q('stove',0,A_,ov,.021)
def _(f):
    r=np.hypot(f.x,f.z);d=(r-np.interp(f.y,[.36,.46,.68,1.0,1.3,1.52,1.7,1.8],[.4,.62,.79,.84,.8,.62,.36,.0]))*.72;d=np.maximum(d,.38-f.y);f.add('iron',d,.02)
    f.shade(1-.2*(np.abs((np.arctan2(f.x,f.z)*4/np.pi+.5)%1-.5)>.47),['iron'])
    # the mouth: an arch of brick, black inside
    arch=np.where(f.y<1.02,np.maximum(np.abs(f.x)-.4,.62-f.y),np.hypot(f.x,(f.y-1.02))-.4);hole=np.maximum(arch,.12-f.z);f.cut('iron',hole,.01)
    ring=np.maximum(np.maximum(arch-.115,-arch),np.maximum(np.abs(f.z-.76)-.13,.56-f.y));f.add('brick',ring,.008);t=np.arctan2(f.x,f.y-1.0);f.paint('mort',np.minimum(np.abs((t*3.4+.5)%1-.5)-.085+(f.y<.98)*9,np.abs((f.y*6.2)%1-.5)-.1+(f.y>=.98)*9),['brick'])
    f.add('soot',np.maximum(np.maximum(arch-.03,np.abs(f.z-.16)-.05),0*f.x-9),.004);f.add('dark',f.box((0,.58,.78),(.54,.045,.2)),.006)
    for y,R in((.6,.755),(1.42,.735)):f.add('brass',np.maximum(np.maximum(np.abs(r-R)-.045,np.abs(f.y-y)-.045),np.where(f.z>0,.54-np.abs(f.x),-9) if y<1 else np.where((f.z>0)&(f.y<1.5),.0-9,-9)),.006);rivets(f,y,R+.045,14,'brass',.22,.75 if y<1 else None)
    for i in range(3):f.add('dark',f.box((0,.95+i*.13,-.84),(.26,.028,.05)),.006)
    f.add('rust',f.box((0,1.08,-.8),(.4,.3,.045),rd=.03),.02);
    for x in S:
        for y in S:f.add('brass',f.ell((x*.34,1.08+y*.23,-.85),(.03,.03,.03)),.003)
@Q('stove',1,A_,ov,.0145)
def _(f):
    # chimney, and a brow that has settled over the two holes he looks out of
    f.add('iron',f.cone((0,-.05,-.22),(0,.62,-.26),.17,.155),.02);f.add('dark',f.cone((0,.1,-.225),(0,.14,-.23),.19,.19),.01);f.add('dark',f.cone((0,.42,-.245),(0,.45,-.247),.18,.18),.01)
    f.add('dark',np.maximum(np.hypot(f.x,f.z+.26)-np.interp(f.y,[.6,.66,.72,.9],[.17,.3,.29,.04]),np.maximum(.6-f.y,f.y-.9))*.8,.01)
    for a in range(4):f.add('brass',f.cone((np.sin(a*1.57+.8)*.14,.55,-.26+np.cos(a*1.57+.8)*.14),(np.sin(a*1.57+.8)*.2,.66,-.26+np.cos(a*1.57+.8)*.2),.022,.022),.004)
    f.add('iron',f.ell((0,.02,.14),(.36,.2,.27)),.04)
    for s in S:f.cut('iron',f.ell((s*.17,.1,.42),(.12,.065,.12),(0,0,-s*.35)),.02);f.add('soot',f.ell((s*.17,.1,.33),(.13,.075,.06),(0,0,-s*.35)),.004)
    f.add('brass',f.chain([(-.29,.2,.31),(-.16,.2,.385),(0,.12,.43),(.16,.2,.385),(.29,.2,.31)],[.035,.05,.055,.05,.035],.03),.01)
    for x,y,z in((-.24,.22,.39),(-.08,.17,.45),(.08,.17,.45),(.24,.22,.39)):f.add('dark',f.ell((x,y,z),(.022,.022,.022)),.003)
@Q('stove',2,A_,ov,.015)
def _(f): # the door, hung on its left
    x=f.x-.46;arch=np.where(f.y<.02,np.maximum(np.abs(x)-.43,-.41-f.y),np.hypot(x,f.y-.02)-.43);z=f.z-.08-.06*(1-(x/.45)**2);p=np.maximum(arch,np.abs(z)-.035);f.add('iron',p,.006);f.add('dark',np.maximum(np.maximum(arch,-arch-.075),np.abs(z)-.06),.006)
    for i in range(3):f.cut('iron',np.maximum(np.abs(x+.0)-.24+.05*i,np.abs(f.y+.1-i*.14)-.027),.008)
    for y in(-.25,.2):f.add('brass',f.chain([(-.02,y,.06),(.22,y,.16),(.4,y,.19)],[.04,.036,.02],.02,flat=(1,1,1)),.006);f.add('brass',f.cone((-.03,y-.07,.05),(-.03,y+.07,.05),.045,.045),.006)
    f.add('brass',f.chain([(.76,-.13,.16),(.78,-.1,.24),(.78,.08,.24),(.76,.11,.16)],[.026,.03,.03,.026],.02),.008)
    for a in range(7):t=-1.35+a*.45;f.add('brass',f.ell((.46+np.sin(t)*.39,.02+np.cos(t)*.39,.14),(.022,.022,.022)),.003)
def oarm(f,s):
    f.add('brass',f.ell((0,0,0),(.23,.23,.23)),.01);f.add('dark',f.tor((0,0,0),.225,.035,(0,0,1.57)),.006);f.add('dark',f.chain([(s*.05,-.1,0),(s*.13,-.36,.03)],[.12,.11],.03),.02);f.add('brass',f.ell((s*.13,-.38,.03),(.15,.09,.15)),.01)
    f.add('iron',f.cone((s*.13,-.46,.04),(s*.12,-.72,.1),.17,.24),.02);f.add('dark',np.maximum(f.cone((s*.12,-.73,.1),(s*.12,-.76,.11),.255,.255),-9+0*f.x),.008);f.add('iron',f.box((s*.12,-.87,.13),(.2,.11,.19),rd=.06),.02)
    for i in range(4):f.add('dark',f.box((s*.12-.15+i*.1,-.95,.29),(.045,.09,.075),rd=.035),.01)
    f.add('dark',f.box((s*(.12-.22),-.85,.2),(.05,.1,.07),rd=.03),.01)
    for a in range(5):t=a*1.257;f.add('brass',f.ell((s*.12+np.sin(t)*.25,-.72,.1+np.cos(t)*.25),(.028,.028,.028)),.003)
Q('stove',3,A_,ov,.0155)(lambda f:oarm(f,-1));Q('stove',4,A_,ov,.0155)(lambda f:oarm(f,1))
def oleg(f):
    f.add('dark',f.cone((0,.02,0),(0,-.24,.0),.15,.13),.02);f.add('iron',f.chain([(0,-.22,-.03),(0,-.36,.03),(0,-.44,.16)],[.17,.17,.12],.05),.03);f.add('brass',f.cone((0,-.18,0),(0,-.21,0),.18,.18),.008)
    for i in(-1,0,1):f.add('brass',f.chain([(i*.11,-.4,.2),(i*.13,-.42,.32),(i*.13,-.49,.38)],[.055,.05,.02],.02),.02)
Q('stove',5,A_,ov,.014)(oleg);Q('stove',6,A_,ov,.014)(oleg)
# ---------- the mayor: so pleased to see you ----------
my=dict(coat='#3a3468',lining='#a82c44',waist='#f0e2bc',shirt='#f4ecdc',gold='#d8982e',sash='#b82c3c',trou='#8a8090',stripe='#4a4458',boot='#1c1826',skin='#ecb898',blush='#e08a74',white='#fbf6ea',iris='#1a1420',brow='#f0e8d8',mouth='#3a0c18',teeth='#fbf4dc',stache='#f0e8d8',glove='#f0e8d8',hat='#262238',band='#b82c3c',steel='#c0cacc',edge='#8a96a8',gum='#a83c4c')
@Q('mayor',0,A_,my,.0175)
def _(f):
    B_=f.ell((0,.78,.13),(.53,.5,.53));f.add('waist',B_,.02);f.add('waist',f.ell((0,1.18,.06),(.36,.28,.33)),.12);f.add('trou',f.ell((0,.42,.02),(.4,.2,.36)),.05)
    # the coat has not closed for years
    d=np.minimum(f.ell((0,.8,.06),(.6,.56,.56)),f.cone((-.36,1.26,-.02),(.36,1.26,-.02),.2,.2));d2=f.ell((0,1.08,.0),(.5,.42,.42));k=np.clip(.5+.5*(d-d2)/.15,0,1);d=d*(1-k)+d2*k-.15*k*(1-k)
    th=np.abs(np.arctan2(f.x,f.z+.1));op=np.interp(f.y,[.35,.7,1.1,1.4],[1.35,1.12,.72,.3]);f.add('coat',np.maximum(d,(op-th)*np.maximum(np.hypot(f.x,f.z),.05)),.012)
    f.add('coat',f.cloth([(.72,.55),(.45,.6),(.16,.62)],th=.028,folds=.045,nf=8,ph=.7,sz=.95,gap=[(.72,1.3),(.16,1.95)],hem=.07),.05);f.paint('lining',np.maximum(np.hypot(f.x,f.z/.95)-np.interp(f.y,[.16,.45,.72],[.62,.6,.55])+.004,f.y-.6),['coat'])
    for s in S:
        f.add('lining',f.chain([(s*.13,1.42,.26),(s*.3,1.24,.36),(s*.47,.95,.4),(s*.53,.68,.3)],[.05,.085,.07,.03],.05,flat=(1,1,1.2)),.012);f.add('gold',f.chain([(s*.17,1.38,.31),(s*.35,1.2,.42),(s*.52,.95,.44)],[.014,.016,.014],.02),.004)
        f.add('shirt',f.chain([(s*.02,1.42,.24),(s*.13,1.46,.2),(s*.2,1.48,.02)],[.05,.07,.06],.03),.01);f.add('gold',f.ell((s*.4,1.44,.0),(.13,.04,.12)),.006)
        for i in range(5):a=i*.7-1.4;f.add('gold',f.cone((s*(.4+.1*np.cos(a)),1.43,.1*np.sin(a)),(s*(.4+.14*np.cos(a)),1.33,.13*np.sin(a)),.018,.014),.006)
    f.paint('sash',np.maximum(np.abs((f.x*.62+(f.y-.98)*.78))-.1,.0-f.z),['waist']);0
    for i in range(4):y=.5+i*.17;z=.13+.53*np.sqrt(max(0,1-((y-.78)/.5)**2));f.add('gold',f.ell((-.0,y,z),(.036,.036,.026)),.003);f.shade(1-.3*(np.abs(f.y-y-.0)<.018)*(np.abs(f.x)<.17)*(f.z>.3),['waist'])
    f.add('gold',f.chain([(-.31,1.34,.24),(-.27,1.1,.42),(0,.94,.63),(.27,1.1,.42),(.31,1.34,.24)],[.03]*5,.03)+.008*np.sin(f.x*60),.004);f.add('gold',f.ell((0,.88,.675),(.105,.11,.035)),.004);f.add('sash',f.ell((0,.88,.7),(.05,.055,.02)),.002)
    f.add('sash',f.ell((.3,1.2,.36),(.09,.09,.05)),.004);f.add('white',f.ell((.3,1.2,.4),(.045,.045,.025)),.002)
    for x in(.27,.34):f.add('sash',f.cone((x,1.15,.4),(x+(x-.305)*1.2,.99,.46),.03,.034,flat=(1,1,1.8)),.004)
# five faces for one head: 0 pleased, 1 talking, 2 furious, 3 lost for words, 4 far too pleased
def mhead(f,q=0):
    with At(f,(0,.12,.01),2.15) as g:
        face(g,w=1.04,jaw=(.135,.1,.118),jy=-.065,cheek=.056,brow=.024,eye=((.033,.031),(.034,.034),(.034,.021),(.034,.035),(.037,.037))[q],ex=.056,ey=.034,iris=None,nose=((.035,.13),(.005,.165),(-.012,.172)),nr=(.014,.024,.031),nw=.022,browc=None,mouth=None,skip=S);g.add('skin',g.ell((0,-.15,.02),(.135,.05,.11)),.03);g.add('skin',g.cone((0,-.1,-.02),(0,-.2,-.02),.1,.1),.03)
        for s in S:
            p=((.052,.032),(.052,.034),(.046,.03),(.05,.052),(.05,.034))[q];w=(.0095,.0095,.0075,.0085,.0065)[q];g.add('iris',g.ell((s*p[0],p[1],.1295-(.004 if q==3 else 0)),(w,w*1.1,.006)),.002);b=((.085,.118,.105),(.11,.142,.118),(.055,.095,.128),(.135,.118,.072),(.1,.15,.112))[q];g.add('brow',g.chain([(s*(.02 if q!=2 else .012),b[0],.146),(s*.06,b[1],.134),(s*.108,b[2],.095)],[.014,.018,.009] if q!=2 else [.019,.02,.01],.015),.008);
            if q==2:g.add('skin',g.chain([(s*.012,.066,.148),(s*.06,.075,.142)],[.016,.012],.02),.012);g.paint('blush',g.ell((s*.06,.0,.1),(.12,.1,.12)),['skin'])
            if q==3:g.paint('blush',np.maximum(g.ell((s*.1,-.03,.1),(.02,.02,.05)),-1),['skin'])
            g.paint('blush',g.ell((s*.098,-.022,.1),(.036,.032,.06)),['skin'])
            g.add('stache',g.chain([(s*.138,.06,-.01),(s*.155,-.02,.01),(s*.155,-.1,.045),(s*.115,-.15,.075)],[.026,.042,.04,.016],.02)+.004*np.sin(g.y*110),.012);g.add('stache',g.chain([(s*.006,-.036,.172),(s*.05,-.034,.16),(s*.09,-.008,.135),(s*.112,.026,.118)],[.012,.018,.012,.004],.012),.006)
        if q in(0,4):
            # all of his teeth, and some more
            P_=[(-.108-.014*(q>3),-.028+.03*(q>3),.1-.012*(q>3)),(-.06,-.078,.132),(0,-.094-.02*(q>3),.142),(.06,-.078,.132),(.108+.014*(q>3),-.028+.03*(q>3),.1-.012*(q>3))];g.add('mouth',g.chain(P_,[.013,.036+.01*(q>3),.043+.014*(q>3),.036+.01*(q>3),.013],.02),.004)
            for i in range(8):
                u=(i+.5)/8*2-1;x=u*.092;y=-.092+.056*u*u*1.1;z=.19+.014*(q>3)-.044*u*u
                g.add('teeth',g.box((x,y+.02+.012*(q>3)-.007*abs(u),z),(.0108,.018-.007*abs(u),.009),rd=.003),.001);g.add('teeth',g.box((x,y-.019-.022*(q>3)+.006*abs(u),z-.002),(.0108,.0165-.007*abs(u),.009),rd=.003),.001)
        elif q==1:
            g.add('skin',g.ell((0,-.13,.05),(.09,.07,.09)),.04);g.add('mouth',g.ell((0,-.112,.13),(.062,.056,.05)),.006);g.add('gum',g.ell((0,-.142,.15),(.036,.02,.035)),.005)
            for i in range(6):x=-.041+i*.0164;g.add('teeth',g.box((x,-.073-.1*x*x*30*.2,.187-abs(x)*.35),(.0076,.012,.009),rd=.003),.001)
        elif q==2:
            g.add('skin',g.ell((0,-.13,.05),(.11,.07,.09)),.04);g.add('mouth',g.box((0,-.108,.122),(.096,.056,.055),rd=.035),.006)
            for i in range(8):
                u=(i+.5)/8*2-1;x=u*.082;z=.19-.036*u*u
                g.add('teeth',g.box((x,-.073,z),(.0096,.02,.01),rd=.003),.001);g.add('teeth',g.box((x,-.146,z-.003),(.0096,.018,.01),rd=.003),.001)
        else:
            g.add('mouth',g.chain([(-.056,-.118,.12),(-.028,-.09,.14),(0,-.082,.146),(.028,-.092,.14),(.056,-.124,.12)],[.01,.018,.021,.018,.01],.01),.004);g.add('teeth',g.box((0,-.074,.162),(.026,.006,.008),rd=.003),.002)
            g.add('edge',g.ell((-.115,.09,.11),(.012,.02,.012)),.003);g.add('edge',g.ell((.075,.135,.125),(.01,.016,.01)),.003)
        if q!=3:
            g.add('gold',g.tor((.056,.03,.142),.037,.006,(1.57,0,0)),.002);g.add('gold',g.chain([(.09,.02,.135),(.12,-.05,.1),(.13,-.14,.09)],[.004,.004,.004],.01),.002)
        else:g.add('gold',g.tor((.12,-.12,.12),.034,.006,(1.2,0,.4)),.002)
        # the hat sits well back
        A=(.42,.5,.24,.72,.42)[q];c=np.cos(A);v=np.sin(A);Y=(g.y-.165)*c-(g.z+.045)*v;Z=(g.z+.045)*c+(g.y-.165)*v;r=np.hypot(g.x-.02,Z)
        g.add('hat',np.maximum(r-(.108+.02*ss(.0,.26,Y)),np.maximum(-Y-.03,Y-.2))*.95,.006);g.add('hat',np.maximum(r-.168,np.abs(Y-.0-.9*g.x*g.x)-.012)*.95,.015);g.paint('band',np.maximum(np.abs(Y-.05)-.03,r-.14),['hat'])
        g.add('stache',g.ell((0,.05,-.07),(.13,.11,.1)),.02)
for n,i in enumerate((1,6,7,8,9)):P('mayor',i,A_,my,.0125)(lambda f,n=n:mhead(f,n))
def marm(f,s):
    with At(f) as g:arm_(g,s,c='coat',hand='glove',to=(.1,-.68,.15),r=(.15,.125,.1),cuff='gold',big=1.55,elbow=.09,inn=.06);g.add('shirt',g.cone((s*.1,-.6,.13),(s*.1,-.65,.143),.115,.115),.004)
    if s>0: # the scissors for opening things
        with At(f) as g:
            for q in S:
                g.add('gold',g.tor((.1+q*.105,-.72,.1),.085,.024,sc=(1,1.25)),.004);g.add('gold',g.cone((.1+q*.07,-.72,.2),(.1-q*.0,-.72,.42),.03,.035),.01)
                g.add('steel',np.maximum(g.chain([(.1,-.72+q*.014,.4),(.1-q*.13,-.72+q*.014,.95),(.1-q*.16,-.72+q*.014,1.6)],[.06,.075,.012],.03,flat=(1,3.2,1)),0*g.x-9),.002)
            g.paint('edge',np.abs(np.abs(g.x-.1)-.045-.12*ss(.4,1.0,g.z))-.02+(g.z<.5)*9,['steel']);g.add('gold',g.ell((.1,-.72,.42),(.04,.06,.04)),.003)
P('mayor',2,A_,my,.014)(lambda f:marm(f,-1));P('mayor',3,A_,my,.0155)(lambda f:marm(f,1))
def mleg(f):
    f.add('trou',f.chain([(0,.0,0),(0,-.16,.02),(0,-.32,0)],[.165,.135,.105],.05),.03);f.paint('stripe',np.sin(np.arctan2(f.x,f.z)*5)-.35,['trou']);f.add('boot',f.chain([(0,-.36,-.02),(0,-.375,.13),(0,-.38,.26)],[.085,.09,.055],.05),.02);f.add('white',f.cone((0,-.27,0),(0,-.33,.02),.1,.105),.008);f.add('gold',f.box((0,-.33,.19),(.045,.03,.03)),.004)
Q('mayor',4,A_,my,.0125)(mleg);Q('mayor',5,A_,my,.0125)(mleg)
# ---------- the captain: went down with it ----------
cp=dict(coat='#1f4a5a',lining='#9a3a2c',vest='#4a5a4c',shirt='#b8b89c',gold='#d8982e',strap='#4a3024',trou='#3a3444',boot='#241c26',skin='#9cb8a4',white='#e8f0e0',iris='#1a2a2a',brow='#4c6a58',mouth='#1c2a30',beard='#b05a62',suck='#ecb4a4',hat='#1c2434',weed='#4c7a4c',barn='#dccfb4',dark='#141a24',claw='#c8502e',claw2='#ec8a4a',iron='#5a5e6c',rope='#b89a68',wood='#8a6040',glove='#9cb8a4')
def barns(f,L):
    for x,y,z,q in L:
        n=np.array([x,.25,z]);n/=np.linalg.norm(n);p=np.array([x,y,z]);f.add('barn',f.cone(p-n*.02,p+n*.075*q,.075*q,.045*q),.008);f.add('dark',f.ell(p+n*.108*q,(.028*q,)*3),.002)
@P('captain',0,A_,cp,.0145)
def _(f):
    with At(f,k=1.17) as g:
        torso(g,'coat',(.28,.22,.18),(.21,.22,.15));g.add('coat',g.chain([(-.3,1.36,-.02),(-.12,1.47,-.02),(.12,1.47,-.02),(.3,1.36,-.02)],[.12,.1,.1,.12],.05),.06)
        g.add('coat',g.cloth([(1.04,.215),(.75,.29),(.3,.42)],th=.022,folds=.06,nf=8,ph=.9,sz=.9,gap=[(1.04,.45),(.75,.8),(.3,1.15)],hem=.11),.03);g.paint('lining',np.maximum(np.hypot(g.x,g.z/.9)-np.interp(g.y,[.3,.75,1.04],[.42,.29,.215])+.004,g.y-.98),['coat'])
        g.add('trou',g.cone((-.09,.8,0),(.09,.8,0),.135,.135),.02);g.add('trou',g.cone((0,.78,0),(0,1.0,0),.15,.16),.03)
        w=.045+.1*ss(.92,1.4,g.y);g.paint('vest',np.maximum(np.maximum(np.abs(g.x)-w,-g.z),.92-g.y),['coat']);g.paint('shirt',np.maximum(np.maximum(np.abs(g.x)-.055*ss(1.2,1.42,g.y),-g.z),1.22-g.y),['coat'])
        for s in S:
            g.add('lining',g.chain([(s*.07,.96,.16),(s*.14,1.2,.185),(s*.19,1.4,.12)],[.022,.046,.036],.02,flat=(1,1,1.6)),.006);g.add('gold',g.chain([(s*.1,.94,.165),(s*.185,1.2,.17),(s*.225,1.38,.1)],[.011,.012,.011],.02),.003)
            for i in range(4):g.add('gold',g.ell((s*(.115+.022*i),1.0+i*.1,.178-.008*i),(.018,.018,.014)),.002)
            g.add('gold',g.ell((s*.33,1.455,-.02),(.13,.045,.115)),.006)
            for i in range(7):a=i*.6-1.8;g.add('gold',g.cone((s*(.33+.1*np.cos(a)),1.45,-.02+.09*np.sin(a)),(s*(.33+.135*np.cos(a)),1.34,-.02+.12*np.sin(a)),.015,.013),.005)
        g.add('strap',g.tor((0,.985,0),.205,.034,sc=(1.0,.82)),.006);g.add('gold',g.box((0,.985,.185),(.06,.05,.02)),.003);g.add('strap',g.chain([(.25,1.4,.1),(.1,1.2,.2),(-.1,1.03,.19),(-.2,.98,.1)],[.028]*4,.02),.006)
        # weed, and what else has moved in
        for x,z,y,l in((-.33,.1,1.42,.55),(-.24,.16,1.44,.4),(.36,.04,1.4,.62),(.2,-.18,1.42,.7),(-.12,-.2,1.42,.85),(-.36,-.08,1.4,.7)):g.add('weed',g.chain([(x,y,z),(x*1.1+.02,y-l*.35,z*1.15),(x*1.14-.02,y-l*.7,z*1.25),(x*1.2,y-l,z*1.35)],[.026,.032,.026,.01],.03),.006)
        barns(g,[(-.27,1.2,.12,.8),(-.31,1.11,.08,.6),(-.23,1.12,.15,.55),(.2,1.0,-.2,.8),(.12,1.08,-.2,.6),(.33,.62,.12,.9),(.38,.5,.05,.7),(-.34,.55,-.1,.9),(-.3,.68,-.14,.7),(.0,.7,-.3,.8)])
@P('captain',1,A_,cp,.0105)
def _(f):
    with At(f,(0,.1,.03),1.42) as g:
        face(g,w=.98,jaw=(.1,.09,.1),jy=-.05,cheek=.036,brow=.03,eye=(.026,.019),nose=((.045,.122),(.0,.172),(-.026,.176)),nr=(.017,.024,.028),nw=.02,ears=0,bt=(.05,.074,.07),bw=(.013,.018,.01),mouth=None,bags=1)
        # a beard with a mind of its own
        T_=[(-.1,-.03,.08,-.17,-.2,.1,-.24,-.24),(-.07,-.06,.115,-.12,-.26,.17,-.07,-.36),(-.035,-.07,.135,-.05,-.27,.2,-.13,-.41),(0,-.07,.142,.01,-.3,.2,.03,-.43),(.035,-.07,.135,.06,-.25,.2,.02,-.35),(.07,-.06,.115,.12,-.24,.17,.15,-.38),(.1,-.03,.08,.17,-.18,.11,.25,-.2)]
        for i,(x,y,z,a,b,c,d,e) in enumerate(T_):
            sx=1 if d>a else -1;g.add('beard',g.chain([(x,y,z),((x+a)*.5,(y+b)*.5,(z+c)*.5+.02),(a,b,c),(d,e,c+.0),(d+sx*.035,e+.02,c+.02),(d+sx*.025,e+.05,c+.03)],[.036,.034,.029,.02,.014,.009],.02),.012)
            for k in range(3):u=.35+.25*k;g.add('suck',g.ell((x+(a-x)*u+(.012 if i%2 else -.012),y+(b-y)*u,z+(c-z)*u+.034),(.01,.01,.008)),.002)
        for s in S:g.add('beard',g.chain([(s*.01,-.05,.16),(s*.06,-.06,.15),(s*.12,-.045,.12),(s*.17,-.0,.12),(s*.165,.03,.13)],[.016,.022,.017,.01,.006],.015),.01);g.add('beard',g.chain([(s*.12,.07,.0),(s*.135,-.02,.02),(s*.16,-.12,.01)],[.026,.034,.02],.02),.015)
        # the hat, turned up front and back
        g.add('hat',g.ell((0,.135,-.015),(.148,.1,.15)),.02);t=g.x/.34
        for z0,n,h in((.085,1,.17),(-.13,-1,.21)):
            top=.13+h*np.sqrt(np.clip(1-t*t,0,1));sh=np.maximum(np.maximum(np.abs(g.z-z0-n*.05*(1-t*t)-n*.16*(g.y-.13)*0+0)-.017,g.y-top-.0),.095+.03*t*t-g.y);sh=np.maximum(sh,np.abs(g.x)-.34)*.8;g.add('hat',sh,.012);g.add('gold',np.maximum(np.maximum(np.abs(g.z-z0-n*.05*(1-t*t))-.023,np.abs(g.y-top)-.014),np.abs(g.x)-.335)*.8,.003)
        for s in S:g.add('hat',g.cone((s*.27,.14,-.02),(s*.355,.115,-.02),.06,.025),.03);g.add('gold',g.ell((s*.36,.112,-.02),(.022,.022,.022)),.003)
        g.add('barn',g.ell((0,.235,.148),(.034,.034,.014)),.003);g.add('barn',g.box((0,.2,.148),(.018,.016,.01)),.004)
        for s in S:g.add('dark',g.ell((s*.0125,.236,.16),(.0085,.01,.006)),.002);g.add('barn',g.cone((-.055,.2+s*.022,.146),(.055,.2-s*.022,.146),.008,.008),.002)
        barns(g,[(-.17,.21,.11,.42),(-.21,.185,.1,.33),(.2,.24,-.17,.45)]);g.add('weed',g.chain([(.22,.2,.12),(.25,.1,.13),(.23,.0,.13)],[.014,.018,.006],.02),.004)
def claw_(f):
    with At(f) as g:
        g.add('coat',g.chain([(.05,-.02,0),(-.07,-.2,.0),(-.12,-.38,.06)],[.155,.13,.12],.05),.04);g.add('gold',g.cone((-.12,-.4,.065),(-.125,-.46,.085),.14,.14),.006);g.add('claw',g.cone((-.13,-.46,.08),(-.15,-.58,.13),.075,.09),.03)
        g.add('claw',g.ell((-.17,-.72,.2),(.18,.2,.13),(.35,0,0)),.05);g.add('claw',g.chain([(-.28,-.76,.24),(-.36,-.9,.3),(-.32,-1.04,.38),(-.22,-1.07,.42)],[.1,.095,.065,.02],.04),.04);g.add('claw2',g.chain([(-.08,-.78,.24),(-.02,-.9,.31),(-.06,-1.02,.38),(-.15,-1.05,.42)],[.075,.07,.045,.016],.04),.02)
        for i in range(3):g.add('barn',g.cone((-.3+.02*i,-.86-.06*i,.35+.02*i),(-.23+.012*i,-.87-.055*i,.37+.02*i),.026,.006),.004)
        for x,y,z in((-.3,-.6,.17),(-.35,-.72,.2),(-.4,-.86,.27),(-.16,-.56,.28)):g.add('claw2',g.cone((x,y,z),(x*1.15,y+.02,z+.02),.04,.006),.01)
        g.paint('claw2',g.ell((-.17,-.7,.33),(.1,.12,.06)),['claw']);barns(g,[(-.24,-.62,-.0+.09,.55),(.02,-.12,.13,.6)])
P('captain',2,A_,cp,.0145)(claw_)
@P('captain',3,A_,cp,.0165)
def _(f):
    with At(f) as g:
        arm_(g,1,c='coat',hand='glove',to=(.12,-.7,.16),r=(.15,.12,.11),cuff='gold',big=1.5,elbow=.08,inn=.05)
@P('captain',6,A_,cp,.0165)
def _(f): # what he throws
    with At(f) as g:
        x=.12;y=-.74;g.add('iron',g.cone((x,y,-.14),(x,y,1.2),.045,.055),.004);g.add('iron',g.tor((x,y,-.17),.055,.018,(0,0,1.57)),.004)
        g.add('wood',g.cone((x-.27,y,.42),(x+.27,y,.42),.035,.035),.006)
        for s in S:
            g.add('iron',g.ell((x+s*.28,y,.42),(.04,.05,.05)),.004);g.add('iron',g.chain([(x,y,1.22),(x+s*.2,y,1.17),(x+s*.36,y,1.02),(x+s*.45,y,.8)],[.075,.07,.06,.03],.05),.02);g.add('iron',g.cone((x+s*.4,y,.92),(x+s*.3,y,.78),.075,.012,flat=(1,1.6,1)),.02);g.add('iron',g.cone((x+s*.4,y,.92),(x+s*.5,y,.86),.06,.02,flat=(1,1.6,1)),.02)
        for i in range(5):g.add('rope',g.tor((x,y,.5+i*.045),.058,.018,(1.57,0,0)),.003)
        g.add('weed',g.chain([(x+.1,y+.0,1.16),(x+.12,y-.1,1.12),(x+.1,y-.2,1.1)],[.03,.034,.01],.02),.006);barns(g,[(x-.2,y+.05,1.16,.5),(x-.28,y+.04,1.08,.4)])
@Q('captain',4,A_,cp,.0125)
def _(f): # what is left of a leg
    f.add('trou',f.chain([(0,.0,0),(0,-.3,.02)],[.125,.115],.03),.03);f.add('strap',f.cone((0,-.36,.02),(0,-.4,.02),.13,.12),.01);f.add('wood',f.cone((0,-.4,.02),(0,-.86,.0),.075,.05),.02);f.add('iron',f.cone((0,-.86,0),(0,-.89,0),.058,.058),.004);f.shade(1-.25*(np.sin(np.arctan2(f.x,f.z)*5)>.5),['wood'])
@Q('captain',5,A_,cp,.0125)
def _(f):
    f.add('trou',f.chain([(0,.0,0),(0,-.32,.03)],[.125,.1],.03),.03);f.add('boot',f.chain([(0,-.42,.02),(0,-.66,.0),(0,-.8,-.01)],[.105,.09,.09],.04),.02);f.add('boot',f.chain([(0,-.82,-.02),(0,-.825,.14),(0,-.835,.24)],[.085,.085,.055],.04),.04);f.add('boot',f.cloth([(-.3,.165),(-.36,.15),(-.44,.115)],th=.022),.02);f.add('gold',f.box((0,-.76,.13),(.045,.035,.03)),.004)
# ---------- the Owl Bishop: a barn owl that has worn the robes for too long ----------
ob=dict(cream='#e4d8bc',spot='#6a5644',tan='#b08a58',tand='#7c5c3e',robe='#44305e',robed='#2c2042',gold='#d8a038',disc='#f0e8d6',rim='#8c6238',dark='#16121e',beak='#c8a878',claw='#2a2228',mitre='#e8dcc0',red='#9c2c40')
A40=range(60)
def quill_(f,c,p,q,w,k=.008,sag=0): p=np.array(p,float);q=np.array(q,float);f.add(c,f.chain([p,p*.5+q*.5+[0,sag,0],q],[w*.6,w,w*.22],.02),k)
@Q('owl',0,A40,ob,.0135)
def _(f):
    f.add('cream',f.ell((0,.78,.03),(.33,.5,.27)),.03);f.add('cream',f.ell((0,1.14,.02),(.27,.22,.24)),.08)
    # breast feathers, laid like slates
    for j in range(8):
        y=1.2-j*.115
        for i in range(7):
            a=(i-3+.5*(j%2))*.27;r=np.interp(y,[.35,.8,1.25],[.27,.335,.27]);p=np.array([np.sin(a)*r,y,.03+np.cos(a)*r*.83]);f.add('cream',f.chain([p,p+[np.sin(a)*.025,-.1,.028]],[.045,.022],.01),.012);f.paint('spot',f.ell(p+[np.sin(a)*.03,-.085,.04],(.016,.026,.05)),['cream'])
    # the cope, stiff with gold, and too long for him
    f.add('robe',f.cloth([(1.3,.24),(1.16,.36),(.8,.42),(.4,.47),(.06,.54)],th=.024,folds=.045,nf=9,ph=.4,sz=.92,gap=[(1.3,.55),(.8,.85),(.06,1.05)],hem=.07),.02)
    A=np.abs(np.arctan2(f.x,f.z/.92));g=np.interp(f.y,[.06,.8,1.3],[1.05,.85,.55]);f.paint('gold',np.maximum(A-g-.13,-1),['robe']);f.paint('robed',np.maximum(A-g-.17,-1)+(A-g<.13)*9,['robe']);f.paint('gold',np.abs(f.y-.2-.03*np.sin(A*9))-.022,['robe'])
    for i in range(9):a=1.35+i*.45;f.paint('gold',np.minimum(np.maximum(np.abs(((np.arctan2(f.x,f.z/.92)%6.283)-a))*.45-.014,np.abs(f.y-.42)-.075),np.maximum(np.abs(((np.arctan2(f.x,f.z/.92)%6.283)-a))*.45-.045,np.abs(f.y-.445)-.014)),['robe'])
    f.add('robe',f.cloth([(1.42,.22),(1.32,.3),(1.2,.4)],th=.03,folds=.02,nf=12,sz=.9,hem=.03,gap=[(1.42,.3),(1.2,.45)]),.02);f.add('gold',f.box((0,1.27,.33),(.1,.05,.025),rd=.015),.005);f.add('red',f.ell((0,1.27,.355),(.03,.03,.018)),.003)
    for s in S: # a stole, and feet that would close round a head
        f.add('red',f.chain([(s*.1,1.2,.29),(s*.12,.8,.335),(s*.115,.36,.3)],[.045,.05,.055],.02,flat=(1,1,2.4)),.006);f.paint('gold',np.minimum(np.abs(f.y-.42)-.014,np.maximum(np.minimum(np.maximum(np.abs(f.x-s*.118)-.009,np.abs(f.y-.62)-.05),np.maximum(np.abs(f.x-s*.118)-.03,np.abs(f.y-.635)-.01)),-1)),['red'])
        f.add('cream',f.chain([(s*.17,.4,.05),(s*.19,.14,.07)],[.13,.07],.03),.04);f.add('beak',f.chain([(s*.19,.14,.07),(s*.2,.07,.12)],[.05,.045],.02),.01)
        for i,(x,z) in enumerate(((-.13,.34),(0,.42),(.13,.34),(0,-.12))):f.add('beak',f.chain([(s*.2,.075,.12),(s*.2+x*.6,.095,.12+(z-.12)*.6),(s*.2+x,.06,z)],[.04,.036,.03],.02),.012);f.add('claw',f.chain([(s*.2+x,.075,z),(s*.2+x*1.2,.07,z+np.sign(z)*.07),(s*.2+x*1.25,.015,z+np.sign(z)*.1)],[.028,.022,.004],.01),.004)
@Q('owl',1,A40,ob,.0108)
def _(f):
    f.add('tan',f.ell((0,.2,-.03),(.35,.35,.32)),.03);f.add('tan',f.cone((0,-.05,0),(0,-.2,0),.26,.24),.08)
    for i in range(46): # the ruffled back of the head
        a=2.4*i;y=.46-.62*(i/46);r=np.sqrt(max(.02,1-((y-.2)/.38)**2))*.34
        if np.cos(a)>.35 and y>-.1:continue
        p=np.array([np.sin(a)*r,y,-.03+np.cos(a)*r*.92]);f.add('tan' if i%3 else 'tand',f.chain([p,p+[np.sin(a)*.045,-.09,np.cos(a)*.045]],[.05,.016],.01),.012)
    # one heart for a face
    d=f.ell((-.145,.2,.2),(.235,.3,.17),(0,0,-.22));e=f.ell((.145,.2,.2),(.235,.3,.17),(0,0,.22));m=np.minimum(d,e);f.add('disc',m,.02);f.cut('disc',f.cone((0,.52,.36),(0,.3,.42),.055,.02),.03)
    f.paint('rim',-np.minimum(np.hypot((f.x+.145)/.235,(f.y-.2)/.3),np.hypot((f.x-.145)/.235,(f.y-.2)/.3))*.2+.176,['disc']);ang=np.arctan2(np.abs(f.x)-.16,f.y-.2);f.shade(1-.2*ss(.2,.9,np.sin(ang*17)),['disc'])
    for s in S:f.cut('disc',f.ell((s*.17,.2,.42),(.092,.1,.085)),.02);f.add('dark',f.ell((s*.17,.2,.3),(.098,.106,.06)),.004);f.add('dark',f.ell((s*.165,.195,.46),(.036,.05,.03)),.002);f.add('disc',f.chain([(s*.035,.24,.4),(s*.13,.325,.4),(s*.27,.34,.31)],[.025,.034,.012],.02),.02);f.paint('rim',f.chain([(s*.09,.16,.38),(s*.05,.02,.38)],[.03,.012],.02),['disc'])
    f.add('disc',f.chain([(0,.34,.33),(0,.16,.4)],[.04,.045],.02),.03);f.add('beak',f.chain([(0,.17,.41),(0,.05,.475),(0,-.07,.46),(0,-.12,.425)],[.036,.045,.028,.005],.02),.006)
    for s in S:f.add('tand',f.chain([(s*.2,.44,.1),(s*.34,.55,.04),(s*.42,.7,-.06)],[.07,.045,.006],.03),.02)
    # the mitre: two stiff points and a gap between, gone at the edge
    for z,t in((.1,-.1),(-.14,.12)):
        Y=f.y-.44;w=.235*np.clip(1-((Y-.2)/.5)*(Y>.2),0,1)*(1+.12*np.clip(Y/.2,0,1));q=np.maximum(np.maximum((np.abs(f.x)-w)*.7,np.abs(f.z-z-t*.9*(Y)*-.0-(.05*(1-(f.x/.25)**2) if z>0 else -.05*(1-(f.x/.25)**2)))-.024),-Y);f.add('mitre',q,.01)
    f.add('gold',f.tor((0,.47,-.02),.225,.032,sc=(1,.78)),.006)
    f.cut('mitre',f.ell((.2,.86,.1),(.07,.06,.2)),.01);f.paint('gold',np.maximum(np.minimum(np.maximum(np.abs(f.x)-.02,np.abs(f.y-.7)-.17),np.maximum(np.abs(f.x)-.075,np.abs(f.y-.75)-.022)),-np.abs(f.z)+.03),['mitre'])
    for x in(-.09,.09):f.add('red',f.chain([(x,.46,-.24),(x*1.3,.2,-.4),(x*1.4,-.08,-.4)],[.028,.034,.04],.02,flat=(1,1,2)),.004)
def owing(f,s):
    f.add('tan',f.chain([(0,0,-.03),(s*.3,.06,-.06),(s*.62,.05,-.09),(s*.86,-.06,-.1)],[.1,.085,.06,.025],.03),.02)
    for i in range(9):
        u=i/8;p=(s*(.1+.72*u),.03-.03*u,-.08);q=(s*(.12+.76*u+.03*u),-.36-.14*np.sin(u*2.4)+.26*u**4,-.12);quill_(f,'tan' if i%2 else 'cream',p,q,.055,.004)
    for i in range(8):
        u=i/7;p=(s*(.04+.68*u),.05,-.05);q=(s*(.05+.72*u),-.17+.06*u,-.05);quill_(f,'tand' if i%2 else 'tan',p,q,.058,.005)
    f.paint('spot',np.maximum(np.abs(((f.y*11+np.abs(f.x)*3)%1)-.5)-.13,f.y+.17),['cream','tan'])
Q('owl',2,A40,ob,.0115)(lambda f:owing(f,-1));Q('owl',3,A40,ob,.0115)(lambda f:owing(f,1))
# ---------- the last tree in the orchard ----------
tb=dict(bark='#6b4a36',barkd='#3c2822',barkl='#8e6a4a',gum='#8c2430',mouth='#1c0e14',teeth='#dccfa8',dark='#140e16',leaf='#7c8a30',leafl='#a8a83c',leafd='#4c5a28',gold='#c88c2c',apple='#c02c38',appled='#7c1c2c',white='#f0e8d0',iris='#141018',moss='#6c7c34')
@Q('tree',0,A40,tb,.0215)
def _(f):
    a=np.arctan2(f.x,f.z);tw=a+f.y*.9
    f.add('bark',f.cloth([(1.95,.62),(1.6,.5),(1.2,.47),(.7,.56),(.25,.78),(.0,1.0)],solid=True,folds=0,sz=1),.02);f.g['bark']+=(.045*np.sin(tw*8)+.022*np.sin(tw*17+2))*np.clip(1.2-f.y*.2,0,1)
    f.paint('barkd',np.sin(tw*8)-.72+.3*np.sin(f.y*9),['bark'])
    for i in range(9): # roots that have come up to walk on
        b=i/9*6.283+.2;d=np.array([np.sin(b),0,np.cos(b)]);n=np.array([d[2],0,-d[0]]);f.add('bark',f.chain([d*.55+[0,.45,0],d*.85+[0,.24,0]+n*.06,d*1.12+[0,.12,0]-n*.05,d*1.38+[0,-.06,0]+n*.12*(-1)**i],[.2,.15,.1,.03],.06),.08)
        f.add('bark',f.chain([d*.95+[0,.15,0],d*1.12+n*.24*(-1)**i+[0,.02,0]],[.08,.02],.03),.04)
    f.paint('moss',f.ell((-.55,.55,-.1),(.3,.4,.4))+.05*np.sin(f.y*30)*np.sin(a*20),['bark'])
    # a mouth split across the trunk, much too far
    P_=[(-.44,.78,.34),(-.27,.62,.54),(0,.55,.62),(.27,.62,.54),(.44,.8,.34)];f.add('bark',f.chain([(x*1.02,y+.16,z-.04) for x,y,z in P_],[.06,.09,.1,.09,.06],.03),.05);f.add('bark',f.chain([(x,y-.2,z-.02) for x,y,z in P_],[.06,.1,.11,.1,.06],.03),.05)
    f.cut('bark',f.chain(P_,[.05,.13,.16,.13,.05],.03),.03);f.add('mouth',f.chain([(x*.9,y,z-.17) for x,y,z in P_],[.07,.14,.17,.14,.07],.03),.004);f.add('gum',f.chain([(0,.5,.36),(.03,.47,.56),(.05,.36,.68),(.04,.2,.7)],[.1,.1,.085,.03],.03,flat=(.75,1.2,1)),.01)
    for i in range(11):
        u=(i+.5)/11*2-1;x=u*.4;z=.63-.3*u*u;y=.56+.2*u*u;h=.17*(1-.5*u*u)*(1 if i%3 else .65);f.add('teeth',f.cone((x,y+.15,z-.02),(x*.97,y+.15-h,z+.02),.036,.006),.004)
        if abs(u)>.15:f.add('teeth',f.cone((x*1.02,y-.15,z-.03),(x,y-.15+h*.9,z+.02),.034,.006),.004)
    for s in S: # knotholes, with something in them
        f.add('bark',f.tor((s*.24,1.19,.45),.13,.055,(1.45,0,s*.2)),.04);f.cut('bark',f.ell((s*.24,1.19,.5),(.11,.12,.1)),.02);f.add('dark',f.ell((s*.24,1.19,.42),(.12,.125,.08)),.004);f.add('bark',f.chain([(s*.06,1.27,.56),(s*.25,1.38,.52),(s*.42,1.44,.36)],[.055,.075,.03],.03),.04)
        for i in range(3):f.add('barkd',f.chain([(s*(.2+.05*i),1.06,.53),(s*(.21+.05*i),.95-.03*i,.555)],[.014,.004],.01),.004)
    f.add('bark',f.chain([(0,1.2,.5),(.02,1.02,.6),(-.02,.93,.66)],[.07,.075,.045],.03),.05)
    for x,y,z,r in((.5,1.0,.05,.15),(.52,.86,.1,.12),(-.45,1.35,-.15,.13)):f.add('gold',np.maximum(f.ell((x,y,z),(r,r*.4,r)),y-f.y-.01),.006)
@Q('tree',1,A40,tb,.0225)
def _(f):
    for x,y,z in((.75,.45,.2),(-.75,.5,.15),(.1,.55,.7),(0,.5,-.65),(-.2,1.2,0),(.45,1.0,-.2)):f.add('bark',f.chain([(0,-.15,0),(x*.45,y*.35,z*.45),(x*.9,y*.8,z*.9)],[.32,.17,.07],.08),.08)
    L=[(0,.8,0,.72),(.8,.5,.2,.52),(-.8,.55,.15,.53),(.1,.5,.72,.44),(0,.45,-.7,.52),(-.22,1.3,0,.44),(.47,1.12,-.2,.4)]
    for x,y,z,r in L:f.add('leafd',f.ell((x,y,z),(r*.8,r*.55,r*.8)),.02)
    rng=np.random.RandomState(5);n=0
    for x,y,z,r in L:
        for i in range(int(46*r)+4): # every leaf hangs off a round clump and points down and out
            u=1-1.45*(i+.5)/(46*r+4);b=i*2.4+x*7;q=np.sqrt(max(0,1-u*u));d=np.array([np.sin(b)*q,u*.72,np.cos(b)*q]);p=np.array([x,y,z])+d*r*.86
            if any(np.linalg.norm((p-[X,Y,Z])/[1,.75,1])<R*.72 for X,Y,Z,R in L if (X,Y,Z)!=(x,y,z)):continue
            t=np.array([d[0],.1-.55*(1-u*.5),d[2]]);t/=np.linalg.norm(t);l=.24+.1*rng.rand();c='gold' if rng.rand()<.1 else ('leafl' if u>.35 and rng.rand()<.75 else 'leaf' if u>-.25 or rng.rand()<.4 else 'leafd')
            o=np.cross(t,[0,1,0]);o/=np.linalg.norm(o)+1e-6;n+=1;f.add(c,f.chain([p-t*.06,p+t*l*.45,p+t*l],[.06,.105,.012],.03),.008)
    # the fruit. Some of it is looking
    for i in range(14):
        b=i*2.4;y=.22+(i%5)*.24;R=1.16-.2*y;p=np.array([np.sin(b)*R,y,np.cos(b)*R]);d=np.array([np.sin(b),0,np.cos(b)]);f.add('apple',f.ell(p,(.165,.155,.165)),.005);f.cut('apple',f.ell(p+[0,.16,0],(.05,.05,.05)),.03);f.add('barkd',f.cone(p+[0,.1,0],p+[.02,.22,0],.014,.012),.004)
        if i%2:f.add('white',f.ell(p+d*.1,(.092,.085,.092)),.004);f.add('iris',f.ell(p+d*.175-[0,.01,0],(.036,.045,.036)),.003);f.add('appled',f.chain([p+d*.15+np.array([d[2],0,-d[0]])*k*.085+[0,.055-.05*abs(k),0] for k in(-1,0,1)],[.022,.032,.022],.01),.006)
        else:f.paint('appled',f.ell(p+d*.13+[.03,-.05,0],(.07,.05,.07)),['apple'])
def tarm(f,s):
    P_=[(0,.02,0),(s*.28,.16,.02),(s*.55,.06,.1),(s*.85,.2,.16),(s*1.1,.12,.24)];f.add('bark',f.chain(P_,[.19,.15,.125,.1,.09],.05),.03);f.shade(1-.3*ss(.4,.95,np.sin(np.arctan2(f.y-.1,f.z)*5+f.x*11)),['bark'])
    f.add('bark',f.ell((s*.56,.07,.1),(.13,.13,.12)),.05);f.add('bark',f.cone((s*.6,.1,.08),(s*.72,.34,.0),.05,.008),.03);f.add('leafl',f.chain([(s*.72,.33,.0),(s*.8,.36,.03),(s*.86,.27,.04)],[.02,.06,.006],.02),.006)
    for i in range(4):y=.17-i*.09;f.add('bark',f.chain([(s*1.1,.12,.24),(s*(1.27+.03*(i%2)),y+.03,.32),(s*1.32,y-.03,.46),(s*1.26,y-.09,.64)],[.07,.055,.04,.006],.02),.025)
    f.add('bark',f.chain([(s*1.05,.1,.24),(s*1.0,-.1,.32),(s*1.04,-.16,.45)],[.06,.045,.006],.02),.025)
Q('tree',2,A40,tb,.0135)(lambda f:tarm(f,-1));Q('tree',3,A40,tb,.0135)(lambda f:tarm(f,1))
# ---------- the snowman: they rolled up whatever was lying there ----------
yb=dict(snow='#e8f0f2',snowb='#b8d0e0',dirt='#8c8474',coal='#22242c',wood='#4e3a2e',carrot='#d8742c',scarf='#8c2436',scarfd='#5e1628',bone='#d8ccac',dark='#1c2234',mouth='#241420',teeth='#e4d8b8',coat='#3c4c64',skin='#7894a8',hat='#2a2630',band='#8c2436',ice='#a0d4e4',hair='#4a4038')
@Q('yeti',0,A40,yb,.0195)
def _(f):
    f.add('snow',f.ell((0,.68,0),(.93,.8,.92)),.05);f.add('snow',f.ell((0,1.72,.0),(.62,.62,.58)),.07);n=.03*np.sin(f.x*7+1)*np.sin(f.y*8)*np.sin(f.z*7+2)+.014*np.sin(f.x*19)*np.sin(f.y*17+f.z*15);f.g['snow']+=n
    for i in range(16):b=i*.4+.1;f.add('snow',f.ell((np.sin(b)*.86,.0+.04*(i%3),np.cos(b)*.85),(.2,.14,.2)),.08)
    # the seam where it was rolled, and everything it picked up
    f.shade(1-.2*ss(.08,.0,np.abs(f.y-1.24)),['snow']);f.paint('dirt',np.abs(f.y-.42-.16*np.sin(np.arctan2(f.x,f.z)*2+1))-.035-.03*np.sin(f.x*26)*np.sin(f.z*24),['snow']);f.paint('snowb',f.y-.14-.04*np.sin(np.arctan2(f.x,f.z)*9),['snow'])
    rng=np.random.RandomState(6)
    for i in range(12):
        b=rng.rand()*6.28;y=.25+rng.rand()*.85;r=.93*np.sqrt(max(.05,1-((y-.68)/.8)**2));p=np.array([np.sin(b)*r,y,np.cos(b)*r])
        if np.cos(b)>.55 and .3<y<1.1:continue
        if i%3==0:f.add('wood',f.chain([p*[.9,1,.9],p*[1.2,1.04,1.2],p*[1.32,1.16,1.32]],[.032,.024,.008],.02),.01)
        elif i%3==1:f.add('coal',f.ell(p,(.07,.055,.07)),.01)
        else:f.add('bone',f.cone(p+[-.09,.03,0],p+[.09,-.03,.02],.026,.026),.005);[f.add('bone',f.ell(p+[k*.1,-k*.035,.01],(.045,.045,.04)),.01) for k in S]
    # the belly has split, and there he is
    X0,Y0,Z0=f.x,f.y,f.z;f.x=(X0-.02)/1.42+.02;f.y=(Y0-.98)/1.42+.7;f.z=(Z0-.84)/1.25+.9
    f.cut('snow',f.chain([(-.16,1.02,.86),(.02,.8,.95),(-.04,.5,.95),(.1,.3,.86)],[.09,.25,.23,.07],.05)+.025*np.sin(f.x*31)*np.sin(f.y*27),.03);f.add('dark',f.ell((0,.68,.56),(.34,.44,.18)),.004)
    f.add('coat',f.ell((.02,.42,.66),(.22,.16,.12)),.02)
    for i in range(3):f.add('bone',f.chain([(-.2,.6-i*.075,.68),(-.06,.55-i*.075,.79),(.02,.56-i*.075,.8)],[.02,.024,.02],.01),.006);f.add('bone',f.chain([(.24,.6-i*.075,.68),(.12,.55-i*.075,.79),(.04,.56-i*.075,.8)],[.02,.024,.02],.01),.006)
    h=(.02,.84,.72);f.add('skin',f.ell(h,(.125,.145,.12)),.02);f.add('skin',f.ell((.02,.74,.76),(.085,.08,.08)),.04);f.add('skin',f.chain([(.02,.86,.84),(.02,.82,.87)],[.02,.024],.01),.015)
    for s in S:f.cut('skin',f.ell((.02+s*.05,.865,.845),(.034,.03,.04)),.01);f.add('mouth',f.ell((.02+s*.05,.865,.805),(.034,.032,.02)),.003)
    f.add('mouth',f.ell((.02,.745,.835),(.04,.034,.02)),.004);f.add('hair',f.ell((.02,.935,.68),(.13,.07,.12)),.02)
    f.add('coat',f.chain([(.2,.5,.7),(.32,.62,.86),(.28,.72,.95)],[.06,.05,.045],.02),.02);f.add('skin',f.ell((.27,.77,.985),(.045,.05,.03)),.01);[f.add('skin',f.cone((.24+i*.022,.8,.99),(.225+i*.03,.88,1.0),.013,.01),.004) for i in range(4)]
    f.x,f.y,f.z=X0,Y0,Z0
    for i,y in enumerate((1.98,1.8,1.62)):f.add('coal',f.ell((.02*(-1)**i,y,.575-.04*abs(i-1)),(.07,.065,.05)),.006)
    f.add('scarf',f.tor((0,2.24,.0),.4,.12,sc=(1,.96)),.03);f.add('scarf',f.chain([(.2,2.2,.4),(.27,1.9,.6),(.25,1.5,.66)],[.11,.12,.13],.03,flat=(1,1,2.4)),.03);f.paint('scarfd',np.abs(((f.y*5.5+np.abs(f.x)*1.2)%1)-.5)-.14,['scarf'])
@Q('yeti',1,A40,yb,.013)
def _(f):
    f.add('snow',f.ell((0,.32,0),(.43,.42,.41)),.03);f.g['snow']+=.018*np.sin(f.x*11+1)*np.sin(f.y*12)*np.sin(f.z*11)
    # whoever put the face on did not stop at two
    Y0=f.y;f.y=Y0-.1
    for x,y,r in((-.17,.44,.085),(.15,.41,.07),(.29,.52,.045),(-.04,.58,.04)):z=.41*np.sqrt(max(0,1-(x/.43)**2-((y-.32)/.42)**2));f.cut('snow',f.ell((x,y,z+.02),(r*1.25,r*1.2,r)),.03);f.add('coal',f.ell((x,y,z-.02),(r,r*.95,r*.7)),.004);f.add('bone',f.ell((x+.012,y-.006,z+r*.55-.02),(.013,.013,.01)),.002)
    f.add('carrot',f.chain([(0,.33,.36),(.03,.3,.56),(.0,.24,.72),(.03,.14,.8)],[.068,.052,.034,.008],.02),.006);f.shade(1-.3*ss(.5,.9,np.sin(f.z*60)),['carrot'])
    P_=[(-.32,.27,.27),(-.2,.13,.37),(0,.06,.4),(.2,.13,.37),(.33,.3,.25)];f.cut('snow',f.chain(P_,[.03,.075,.095,.075,.03],.02),.015);f.add('mouth',f.chain([(x*.94,y,z-.075) for x,y,z in P_],[.04,.08,.1,.08,.04],.02),.003)
    for i in range(12):
        u=(i+.5)/12*2-1;x=u*.27;z=.405-.12*u*u;y=.06+.2*u*u;w=1-.4*abs(u);f.add('teeth',f.box((x,y+.055*w,z),(.019,.034*w,.02),rot=(0,0,u*.2),rd=.008),.002);f.add('teeth',f.box((x,y-.05*w,z-.008),(.018,.03*w,.02),rot=(0,0,.12*(-1)**i),rd=.008),.002)
    f.y=Y0
    for s in S:
        f.add('wood',f.chain([(s*.2,.62,-.02),(s*.3,.82,-.05),(s*.4,1.02,-.0)],[.034,.026,.008],.02),.015);f.add('wood',f.chain([(s*.29,.8,-.05),(s*.22,.98,.04)],[.022,.006],.01),.01);f.add('wood',f.chain([(s*.33,.88,-.04),(s*.5,.92,-.1)],[.018,.005],.01),.01)
    for i in range(7):b=i*.75-2.2;f.add('ice',f.cone((np.sin(b)*.34,.08,np.cos(b)*.3-.02),(np.sin(b)*.36,-.1-.03*(i%3),np.cos(b)*.32-.02),.035,.004),.015)
def yarm(f,s):
    P_=[(0,0,0),(s*.24,-.28,.03),(s*.3,-.55,.1),(s*.33,-.74,.2)];f.add('snow',f.chain(P_,[.2,.17,.15,.2],.06),.04);f.g['snow']+=.015*np.sin(f.x*17)*np.sin(f.y*15)*np.sin(f.z*16)
    for i in range(4):f.add('wood',f.chain([(s*(.2+.08*i),-.78,.28),(s*(.17+.1*i),-.9,.37),(s*(.18+.095*i),-1.0,.47)],[.034,.028,.006],.02),.01)
    f.add('wood',f.chain([(s*.18,-.7,.3),(s*.08,-.76,.42),(s*.12,-.86,.5)],[.032,.026,.006],.02),.01)
    for i in range(4):f.add('ice',f.cone((s*(.12+.06*i),-.32-.09*i,.02),(s*(.13+.06*i),-.5-.08*i,.01),.032,.003),.015)
    f.add('coal',f.ell((s*.4,-.45,.16),(.04,.04,.04)),.006)
Q('yeti',2,A40,yb,.012)(lambda f:yarm(f,-1));Q('yeti',3,A40,yb,.012)(lambda f:yarm(f,1))
# ---------- the stag: it has been dead since the summer and it is still walking ----------
gb=dict(hide='#6c4c34',hided='#40291f',mane='#4c3226',bone='#dccfaa',boned='#a08c68',dark='#1a1014',antler='#c4b08a',antlerd='#8a7452',leaf='#c05a24',leafg='#d8962c',moss='#5c6a34',hoof='#1e181a',flesh='#6c2430')
@Q('stag',0,A40,gb,.0145)
def _(f):
    f.add('hide',f.ell((0,.24,.42),(.31,.4,.36)),.05);f.add('hide',f.ell((0,.2,-.58),(.3,.34,.32)),.05);f.add('hide',f.chain([(0,.4,.45),(0,.4,.0),(0,.38,-.55)],[.23,.2,.22],.05),.08);f.add('hide',f.ell((0,.06,-.1),(.24,.2,.5)),.08)
    for s in S:f.add('hide',f.ell((s*.2,.08,.42),(.15,.28,.18)),.06);f.add('hide',f.ell((s*.2,.08,-.6),(.16,.29,.2)),.06)
    f.add('hide',f.chain([(0,.4,.6),(0,.62,.72)],[.24,.19],.05),.08)
    # the flanks have gone. What is lit inside is not a heart
    for s in S:f.cut('hide',f.ell((s*.32,.14,-.06),(.24,.23,.32))+.02*np.sin(f.z*29)*np.sin(f.y*25),.02)
    f.cut('hide',f.ell((0,.13,.05),(.24,.23,.25)),.02);f.paint('flesh',f.ell((0,.14,-.04),(.36,.262,.355)),['hide'])
    for i in range(6):
        z=.2-i*.095
        for s in S:f.add('bone',f.chain([(s*.05,.43,z-.02),(s*.22,.35,z),(s*.285,.15,z+.02),(s*.2,-.06,z+.05)],[.026,.026,.024,.014],.02),.008)
    for i in range(13):z=.55-i*.1;f.add('bone',f.cone((0,.58+.02*np.sin(i*.6),z),(0,.68-.004*i,z-.035),.032,.012),.012)
    rng=np.random.RandomState(3)
    for i in range(34): # the mane
        b=rng.rand()*6.28;t=rng.rand();p=np.array([np.sin(b)*(.27-.06*t),.2+.45*t+.1*np.cos(b)*-1*.2,.46+.24*t+np.cos(b)*.2]);d=np.array([np.sin(b)*.09,-.2-.08*rng.rand(),.03+np.cos(b)*.09]);f.add('mane' if i%3 else 'hided',f.chain([p,p+d*.5+[np.sin(b)*.02,0,0],p+d],[.05,.042,.005],.02),.012)
    for i in range(12):b=i*.52;p=np.array([np.sin(b)*.22,.05,-.1+np.cos(b)*.45]);f.add('mane',f.chain([p+[0,-.08,0],p+[0,-.25-.05*(i%3),.02]],[.04,.005],.02),.02)
    f.add('mane',f.chain([(0,.34,-.85),(0,.22,-.95),(0,.04,-.93)],[.06,.06,.01],.03),.03)
    for i in range(15):b=i*2.4;p=np.array([np.sin(b)*.2,.56-.04*(i%3),.05-.62*(i/15)+.1]);f.add('leaf' if i%3 else 'leafg',f.chain([p,p+[np.sin(b)*.08,.03,np.cos(b)*.08],p+[np.sin(b)*.16,-.03,np.cos(b)*.15]],[.02,.05,.006],.02,flat=(1,1.6,1)),.005)
    f.paint('moss',.52-f.y+.06*np.sin(f.x*23)*np.sin(f.z*19)+(f.z>.3)*9,['hide'])
@Q('stag',1,A40,gb,.0135)
def _(f):
    f.add('hide',f.chain([(0,-.4,-.3),(0,-.2,-.18),(0,.04,-.03)],[.21,.17,.125],.05),.03);rng=np.random.RandomState(9)
    for i in range(20):b=rng.rand()*6.28;t=rng.rand();p=np.array([np.sin(b)*(.18-.05*t),-.34+.34*t,-.26+.2*t+np.cos(b)*.15]);f.add('mane' if i%3 else 'hided',f.chain([p,p+[np.sin(b)*.05,-.09,np.cos(b)*.05],p+[np.sin(b)*.06,-.2,np.cos(b)*.07]],[.045,.038,.005],.02),.012)
    # a real skull: brain case, long nose, sockets, teeth, and the jaw hanging a little
    f.add('bone',f.ell((0,.2,.05),(.155,.145,.17)),.02);f.add('bone',f.chain([(0,.2,.15),(0,.13,.36),(0,.06,.56)],[.125,.082,.062],.04),.05);f.add('bone',f.ell((0,.05,.57),(.066,.04,.055)),.02)
    for s in S:
        f.add('bone',f.chain([(s*.06,.3,.18),(s*.14,.28,.2),(s*.16,.2,.27)],[.035,.034,.026],.02),.02);f.add('bone',f.chain([(s*.14,.14,.12),(s*.13,.12,.26),(s*.085,.09,.36)],[.026,.028,.03],.02),.02);f.cut('bone',f.ell((s*.14,.225,.255),(.062,.06,.075)),.015);f.add('dark',f.ell((s*.095,.225,.23),(.066,.062,.07)),.003)
        f.cut('bone',f.ell((s*.028,.095,.6),(.02,.028,.05)),.008);f.paint('dark',f.chain([(s*.04,.12,.42),(s*.03,.1,.56)],[.007,.012],.01),['bone'])
        f.add('boned',f.chain([(s*.115,.06,.08),(s*.1,-.045,.18),(s*.055,-.06,.38),(s*.02,-.05,.54)],[.032,.036,.026,.024],.02),.01)
        for i in range(6):z=.24+i*.045;f.add('bone',f.box((s*(.078-.006*i),.038-.006*i,z),(.012,.022,.016),rd=.005),.002);f.add('boned',f.box((s*(.074-.007*i),-.02+.0*i,z),(.011,.02,.015),rd=.005),.002)
        f.add('hided',f.chain([(s*.13,.24,.02),(s*.27,.27,-.03),(s*.36,.2,-.02)],[.04,.055,.008],.03,flat=(1,1,1.8)),.012)
        # antlers
        M=[(s*.08,.3,.04),(s*.26,.46,-.08),(s*.5,.68,-.16),(s*.64,1.0,-.14),(s*.62,1.34,-.04),(s*.7,1.62,.04)];f.add('antler',f.chain(M,[.055,.05,.046,.04,.03,.006],.02),.02);f.add('antlerd',f.tor((s*.095,.315,.03),.05,.022,(0,0,s*-.7)),.01)
        for b,m,q,r in(((s*.14,.36,.0),(s*.2,.46,.16),(s*.16,.62,.3),.036),((s*.36,.55,-.12),(s*.42,.62,.08),(s*.4,.82,.22),.034),((s*.52,.7,-.16),(s*.8,.78,-.2),(s*.98,1.02,-.14),.036),((s*.63,.95,-.14),(s*.86,1.12,-.1),(s*1.0,1.4,-.0),.032),((s*.62,1.2,-.09),(s*.5,1.36,-.0),(s*.44,1.58,.06),.026),((s*.8,.79,-.2),(s*1.0,.76,-.1),(s*1.12,.86,.02),.026)):f.add('antler',f.chain([b,m,q],[r,r*.8,.005],.02),.014)
        for i,p in enumerate(((s*.98,1.0,-.14),(s*.44,1.52,.05),(s*.98,1.34,-.02),(s*.66,1.1,-.12),(s*.4,.8,.2),(s*1.08,.85,-.0),(s*.52,.72,-.18))):
            for k in(0,1):b=i*2.1+k*2.6;p=np.array(p);f.add('leaf' if (i+k)%3 else 'leafg',f.chain([p,p+[np.sin(b)*.05,-.04,np.cos(b)*.05],p+[np.sin(b)*.09,-.15,np.cos(b)*.09]],[.014,.045,.005],.02),.005)
        f.add('moss',f.chain([(s*.5,.66,-.16),(s*.5,.5,-.15),(s*.52,.36,-.13)],[.03,.018,.004],.01),.008)
    f.shade(1-.25*ss(.3,.9,np.sin(f.x*45)*np.sin(f.y*38)),['antler'])
def slegs(f,b):
    k=-1 if b else 1;f.add('hide',f.chain([(0,.0,0),(0,-.2,.03*k),(0,-.38,-.045 if b else .02)],[.13,.105,.055],.04),.03);f.add('hided',f.chain([(0,-.36,-.045 if b else .02),(0,-.54,.0),(0,-.72,.01)],[.052,.04,.04],.02),.02);f.add('hided',f.ell((0,-.4,-.045 if b else .025),(.055,.06,.06)),.02)
    for s in S:f.add('hoof',f.cone((s*.026,-.72,.02),(s*.034,-.785,.06),.036,.036),.004)
    f.add('hided',f.ell((0,-.69,-.02),(.045,.03,.04)),.01);f.paint('bone',f.ell((.05,-.5,.03),(.045,.09,.05)),['hided'])
for i in(2,3):Q('stag',i,A40,gb,.0085)(lambda f:slegs(f,0))
for i in(4,5):Q('stag',i,A40,gb,.0085)(lambda f:slegs(f,1))
# ---------- the crab: they say the faces on their backs are the drowned ----------
cb=dict(shell='#7c4a40',shelld='#4c2a2a',shelll='#a06c54',pale='#c8a888',barn='#d8ccb4',barnd='#6a5c50',weed='#4c6a3c',ink='#120e14',tip='#2a1c20',red='#a03a34',eye='#e8d8b0')
@Q('crab',0,A40,cb,.0165)
def _(f):
    f.add('shell',f.ell((0,.24,-.02),(.98,.44,.7)),.03);f.add('shell',f.ell((0,.3,.22),(.8,.34,.5)),.1);f.add('pale',f.ell((0,.05,.06),(.82,.3,.62)),.03);f.paint('red',np.abs(f.y-.1-.02*np.sin(np.arctan2(f.x,f.z)*14))-.03,['shell'])
    for i in range(17): # a crown of spines along the edge
        b=-2.6+i*.325;p=np.array([np.sin(b)*.93,.24,-.02+np.cos(b)*.66]);f.add('shell',f.cone(p,p+[np.sin(b)*.13,.05+.03*(i%2),np.cos(b)*.13],.075,.008),.05)
    # a face in the shell, looking up at whoever is above it: brow, shut eyes, nose, a mouth pulled down
    T=lambda x,z:np.array([x,.24+.44*np.sqrt(max(.02,1-(x/.98)**2-((z+.02)/.72)**2))+.02,z])
    c=lambda P,r,k=.02:f.chain([T(*p) for p in P],r,k)
    for s in S:
        f.add('shelll',c([(s*.06,-.12),(s*.26,-.24),(s*.5,-.16)],[.055,.075,.03]),.05);f.add('shell',f.ell(T(s*.27,-.02)-[0,.01,0],(.16,.06,.1)),.03);f.cut('shell',c([(s*.13,-.0),(s*.27,.04),(s*.42,-.02)],[.018,.026,.014]),.015);f.paint('shelld',c([(s*.13,-.0),(s*.27,.04),(s*.42,-.02)],[.03,.04,.026]),['shell','shelll'])
        f.add('shelll',f.ell(T(s*.36,.18)-[0,.02,0],(.13,.06,.1)),.05);f.paint('shelld',c([(s*.16,.16),(s*.25,.3)],[.012,.01]),['shell','shelll'])
    f.add('shelll',c([(0,-.12),(0,.06),(0,.16)],[.045,.055,.08]),.04);f.cut('shell',c([(-.2,.42),(-.1,.33),(0,.31),(.1,.33),(.2,.42)],[.02,.04,.045,.04,.02]),.02);f.paint('ink',c([(-.2,.42),(-.1,.33),(0,.31),(.1,.33),(.2,.42)],[.026,.045,.05,.045,.026]),['shell','shelll'])
    rng=np.random.RandomState(7)
    for i in range(26): # barnacles
        b=i*2.4;r=.5+.42*rng.rand();x,z=np.sin(b)*r*.92,np.cos(b)*r*.66-.08
        if abs(x)<.45 and z>-.3:continue
        p=T(x,z);r=.04+.035*rng.rand();f.add('barn',f.cone(p-[0,.03,0],p+[0,.035,0],r,r*.7),.012);f.cut('barn',f.ell(p+[0,.05+r*.7,0],(r*.45,r*.6,r*.45)),.008);f.paint('barnd',f.ell(p+[0,.04+r*.6,0],(r*.5,r*.5,r*.5)),['barn'])
    for x,z,l in((-.62,-.42,.5),(.55,-.48,.42),(.8,-.05,.4),(-.85,.05,.44)):p=T(x,z);d=np.array([x,0,z])/np.hypot(x,z);[f.add('weed',f.chain([p,p+d*.18+[k*.05,.02,0],p+d*l*.8+[k*.09,-.3,.02]],[.035,.04,.008],.02,flat=(1,1.4,1)),.01) for k in(-1,0,1)]
    for s in S: # eyes on stalks, and what it chews with
        f.add('shell',f.chain([(s*.18,.34,.62),(s*.22,.56,.72),(s*.24,.7,.74)],[.06,.042,.045],.02),.03);f.add('eye',f.ell((s*.24,.76,.75),(.078,.085,.078)),.006);f.add('ink',f.ell((s*.24,.765,.805),(.028,.062,.034)),.003);f.add('shelld',f.ell((s*.24,.815,.74),(.085,.05,.082)),.01)
        for i in range(3):f.add('pale',f.chain([(s*(.07+.09*i),.2,.68),(s*(.08+.1*i),.06,.79),(s*(.03+.07*i),-.08,.76)],[.05,.045,.012],.02),.01)
    f.add('ink',f.ell((0,.1,.64),(.24,.12,.08)),.01)
def cclaw(f,s):
    big=1.12 if s>0 else .95
    f.add('shell',f.chain([(0,0,0),(s*.16,.04,.2),(s*.22,.02,.42)],[.12,.11,.12],.04),.03);c=(s*.24,.05,.68);f.add('shell',f.ell(c,(.23*big,.2*big,.3)),.05)
    f.add('shell',f.chain([(s*.33,.05,.8),(s*.4,.07,1.05),(s*.3,.06,1.32)],[.15*big,.11*big,.02],.04),.05);f.add('shelll',f.chain([(s*.12,.08,.84),(s*.04,.1,1.06),(s*.14,.08,1.27)],[.1*big,.08*big,.016],.04),.03)
    f.paint('tip',1.12-f.z,['shell','shelll'])
    for i in range(5):z=.9+i*.075;f.add('pale',f.cone((s*(.33-.012*i),.06,z),(s*(.255-.0*i),.06,z+.01),.035,.01),.008);f.add('pale',f.cone((s*(.1+.0*i),.09,z),(s*(.165),.09,z+.01),.03,.01),.008)
    for i in range(7):b=i*.9;p=np.array(c)+[np.sin(b)*.15,.17,np.cos(b)*.2];f.add('shelll',f.cone(p-[0,.05,0],p+[0,.05,0],.04,.008),.02)
    f.add('barn',f.cone((s*.3,.22,.6),(s*.31,.28,.6),.05,.035),.01);f.paint('pale',f.y+.04,['shell'])
Q('crab',1,A40,cb,.0115)(lambda f:cclaw(f,-1));Q('crab',2,A40,cb,.0115)(lambda f:cclaw(f,1))
def cleg(f,s):
    f.add('shell',f.chain([(0,0,0),(s*.24,.17,0),(s*.4,.08,0)],[.085,.075,.055],.02),.02);f.add('shell',f.chain([(s*.4,.08,0),(s*.52,-.2,0),(s*.56,-.44,0)],[.052,.045,.008],.02),.012);f.paint('tip',f.y+.26,['shell']);f.add('shelll',f.ell((s*.4,.09,0),(.06,.06,.06)),.02);[f.add('shelll',f.cone((s*(.1+.09*i),.12+.03*i,0),(s*(.09+.09*i),.21+.02*i,0),.03,.005),.012) for i in range(3)]
for i in(3,4,5):Q('crab',i,A40,cb,.0095)(lambda f:cleg(f,-1))
for i in(6,7,8):Q('crab',i,A40,cb,.0095)(lambda f:cleg(f,1))
# ---------- the big cap: the oldest thing in the wood ----------
bg=dict(stem='#c4ccc0',stemd='#8a9c94',cap='#2c6468',capd='#1c4450',capl='#4c8c84',gill='#a8bcb0',gilld='#5c746e',wart='#dce8d8',ink='#141c22',eye='#e8f0c8',mouth='#26303a',teeth='#c8b890',moss='#5c7a4c',root='#6a5a4c',small='#b05a3c')
@Q('bigcap',0,A40,bg,.0165)
def _(f):
    a=np.arctan2(f.x,f.z);f.add('stem',f.cloth([(1.65,.42),(1.3,.5),(.8,.64),(.3,.8),(0,.76)],solid=True),.02);f.g['stem']+=(.022*np.sin(a*13+f.y*2)+.012*np.sin(a*29))*np.clip(f.z*-1+1.05,.3,1);f.shade(1-.25*ss(.2,1,np.sin(a*13+f.y*2)),['stem'])
    # skin hanging in a collar, and roots for toes
    for i in range(22):b=i/22*6.283;f.add('stemd',f.chain([(np.sin(b)*.5,1.4,np.cos(b)*.5),(np.sin(b)*.68,1.24,np.cos(b)*.68),(np.sin(b)*.72,1.06-.08*(i%3),np.cos(b)*.72)],[.07,.075,.02],.03),.03) if np.cos(b)<.72 else None
    for i in range(15):b=i/15*6.283;f.add('root',f.chain([(np.sin(b)*.7,.1,np.cos(b)*.7),(np.sin(b)*.82,.02,np.cos(b)*.82)],[.08,.03],.03),.04)
    # the face: a very old man who has been woken
    for s in S:
        f.cut('stem',f.ell((s*.21,.98,.6),(.15,.11,.14)),.05);f.add('ink',f.ell((s*.21,.97,.47),(.13,.09,.09)),.006);f.add('eye',f.ell((s*.2,.965,.53),(.052,.042,.045)),.004);f.add('ink',f.ell((s*.19,.965,.575),(.017,.026,.012)),.002)
        f.add('stem',f.chain([(s*.05,1.08,.6),(s*.22,1.15,.6),(s*.42,1.05,.46)],[.07,.095,.05],.03),.05);f.add('moss',f.chain([(s*.07,1.12,.665),(s*.22,1.19,.665),(s*.42,1.1,.52),(s*.5,.98,.5)],[.03,.05,.035,.01],.02),.012)
        for i in range(2):f.add('stem',f.chain([(s*.1,.86-.05*i,.62),(s*.24,.82-.07*i,.64),(s*.38,.86-.05*i,.55)],[.03,.04,.02],.02),.03)
        f.add('stem',f.chain([(s*.18,.78,.62),(s*.36,.6,.6),(s*.32,.38,.66)],[.08,.1,.05],.04),.06)
    f.add('stem',f.chain([(0,1.08,.6),(.01,.9,.72),(-.01,.76,.76)],[.07,.09,.12],.03),.04)
    f.cut('stem',f.chain([(-.26,.46,.68),(0,.56,.76),(.26,.44,.68)],[.05,.095,.05],.04),.03);f.add('mouth',f.chain([(-.25,.46,.6),(0,.555,.66),(.25,.44,.6)],[.05,.1,.05],.04),.004)
    for x,h in((-.15,.1),(-.05,.07),(.07,.11),(.17,.06)):f.add('teeth',f.box((x,.5-.02*abs(x)*10*.3,.72-abs(x)*.25),(.032,h*.55,.022),rot=(0,0,x*.6),rd=.012),.004)
    for i in range(13):x=-.3+i*.05;f.add('moss' if i%3 else 'stemd',f.chain([(x,.36-.05*np.cos(x*5),.72-abs(x)*.2),(x*1.1,.2,.8-abs(x)*.2),(x*.9,.02+.12*abs(x),.82-abs(x)*.25)],[.045,.04,.006],.02),.012)
    for x,y,z,r in((.62,.45,-.25,.16),(.68,.62,-.1,.12),(-.6,.7,-.25,.14)):f.add('small',np.maximum(f.ell((x,y,z),(r,r*.45,r)),y-f.y-.01),.006);f.add('gill',f.ell((x,y-.01,z),(r*.9,r*.2,r*.9)),.004)
@Q('bigcap',1,A40,bg,.0195)
def _(f):
    # lifted at the front, so the face can see and be seen
    a=np.arctan2(f.x,f.z);r=np.hypot(f.x,f.z);R=1.36+.05*np.sin(a*5+1)+.03*np.sin(a*11);fr=np.exp(-(a/.75)**2);lift=.5*fr*ss(.35,1.35,r)-.1*(1-fr)*ss(.7,1.4,r)+.03*np.sin(a*7)*ss(.8,1.3,r)
    Y=f.y-lift;top=.9*np.sqrt(np.clip(1-(r/R)**2,0,1))**1.1-.02;f.add('cap',np.maximum(np.maximum(Y-top,-(Y+.02))*.62,(r-R)*.7),.02);f.g['cap']+=.012*np.sin(f.x*14)*np.sin(f.z*15)
    g=np.maximum(np.abs(Y+.09)-.1*np.clip(1.4-r,0.25,1),r-R+.07)*.6;f.add('gill',g,.01);f.g['gill']+=.022*np.sin(a*46)*np.clip(r,.2,1);f.paint('gilld',np.sin(a*46)-.45,['gill']);f.paint('gilld',r-.5,['gill'])
    f.paint('capd',np.maximum(Y-.16+.05*np.sin(a*9),-1),['cap']);f.paint('capl',np.maximum(.72+.05*np.sin(a*6)-Y,-1),['cap'])
    rng=np.random.RandomState(4)
    for i in range(34):
        b=i*2.4;q=.16+1.02*np.sqrt((i+.5)/34);fq=np.exp(-((((b+np.pi)%(2*np.pi))-np.pi)/.75)**2);l=.5*fq*float(ss(.35,1.35,np.array(q)))-.1*(1-fq)*float(ss(.7,1.4,np.array(q)));y=.9*np.sqrt(max(.02,1-(q/1.36)**2))**1.1+l;k=.05+.07*rng.rand();f.add('wart',f.ell((np.sin(b)*q,y-.005,np.cos(b)*q),(k*1.15,k*.6,k)),.02)
    # what runs off the edge
    for i in range(20):
        b=.75+i*.25;q=1.3
        if b>5.5:continue
        f.add('capd',f.chain([(np.sin(b)*q,-.02,np.cos(b)*q),(np.sin(b)*q*1.0,-.1-.05*(i%3),np.cos(b)*q)],[.055,.018],.02),.03)
    for x,z,h in((.75,-.55,.3),(-.85,-.35,.34),(-.62,-.72,.2),(.95,.0,.22)): # younger ones growing on it
        y=.9*np.sqrt(max(.02,1-(np.hypot(x,z)/1.36)**2));f.add('gill',f.chain([(x,y-.08,z),(x*1.04,y+h*.7,z*1.04)],[.05,.036],.02),.02);f.add('small',np.maximum(f.ell((x*1.05,y+h*.7,z*1.05),(.17,.15,.17)),y+h*.7-.02-f.y),.01);f.add('wart',f.ell((x*1.05+.04,y+h*.7+.12,z*1.05+.05),(.035,.02,.035)),.006)
def bcarm(f,s):
    f.add('stem',f.chain([(0,0,0),(s*.14,-.22,.04),(s*.16,-.44,.08)],[.15,.12,.13],.04),.03);f.shade(1-.3*ss(.2,.9,np.sin(f.y*48)),['stem']);f.add('stemd',f.ell((s*.17,-.52,.1),(.17,.14,.16)),.04)
    for i in range(4):f.add('stem',f.chain([(s*(.07+.07*i),-.58,.13),(s*(.05+.09*i),-.68,.2),(s*(.07+.08*i),-.78,.2)],[.055,.05,.03],.02),.015)
    f.add('small',np.maximum(f.ell((s*.12,.05,-.02),(.17,.08,.15)),.03-f.y),.01)
Q('bigcap',2,A40,bg,.0115)(lambda f:bcarm(f,-1));Q('bigcap',3,A40,bg,.0115)(lambda f:bcarm(f,1))
# ---------- the eel that ate the meadow ----------
eb=dict(skin='#3c5a52',skind='#22383a',skinl='#6a8a68',belly='#c4c89c',fin='#7a3c3c',finr='#4c2428',mouth='#5a1828',gum='#a84c50',teeth='#ece4c8',ink='#0e1014',gill='#2a1a20')
def spine(t):return np.array([np.sin(t*5)*.22+.0*t,.0+t*1.95,np.cos(t*5)*.16-.1])
@Q('eel',0,A40,eb,.0155)
def _(f):
    T=np.linspace(0,1,15);P_=[spine(t) for t in T];f.add('skin',f.chain(P_,[.46-.2*t+.03*np.sin(t*12) for t in T],.05),.03);f.g['skin']+=.012*np.sin(f.y*34)
    f.add('belly',f.chain([p+[0,0,.12] for p in P_[1:]],[.36-.16*t for t in T[1:]],.05),.02);f.g['belly']+=.014*np.sin(f.y*46);f.shade(1-.25*ss(.2,.9,np.sin(f.y*46)),['belly'])
    f.paint('skind',np.sin(f.y*9+2*np.sin(f.x*6)+f.z*4)-.35,['skin']);n=np.sin(f.x*21+1)*np.sin(f.y*19)*np.sin(f.z*20);f.paint('skinl',.52-n,['skin'])
    # a torn fin all down the back
    for i in range(13):
        t=.06+i*.072;p=spine(t);q=p+[0,.14,-.52+.12*t+.06*(i%2)];f.add('fin',f.chain([p+[0,-.06,-.25],p+[0,.06,-.38],q],[.06,.045,.01],.02,flat=(2,1,1)),.05);f.add('finr',f.cone(p+[0,0,-.25],q+[0,.03,-.02],.022,.008),.004)
    for i in range(6):b=i*1.05;f.add('skind',f.chain([(np.sin(b)*.36,.0,np.cos(b)*.3-.05),(np.sin(b)*.5,-.12,np.cos(b)*.45-.05)],[.16,.08],.04),.06)
    for s in S:
        for i in range(4):y=1.5-i*.1;p=spine(y/1.95);f.cut('skin',f.chain([p+[s*.2,.05,.16],p+[s*.31,-.02,.02]],[.02,.02],.01),.01);f.paint('gill',f.chain([p+[s*.2,.05,.16],p+[s*.31,-.02,.02]],[.034,.034],.01),['skin'])
    # it did not chew
    p=spine(.42);f.add('belly',f.ell(p+[0,0,.2],(.3,.24,.22)),.08)
@Q('eel',1,A40,eb,.0115)
def _(f):
    f.add('skin',f.chain([(0,-.12,-.18),(0,.06,.0),(0,.14,.3),(0,.12,.66)],[.29,.33,.255,.12],.06),.04);f.add('skin',f.ell((0,.1,.76),(.15,.1,.1)),.04)
    f.add('skind',f.chain([(0,-.13,-.05),(0,-.2,.24),(0,-.24,.56),(0,-.2,.74)],[.24,.2,.13,.07],.05),.02)
    # jaws that go back too far
    f.cut('skin',f.box((0,-.05,.5),(.4,.055,.42),rot=(.06,0,0),rd=.04),.03);f.cut('skind',f.box((0,-.05,.5),(.4,.055,.42),rot=(.06,0,0),rd=.04),.03);f.add('mouth',f.chain([(0,-.06,.0),(0,-.06,.3),(0,-.06,.62)],[.2,.175,.09],.04),.004);f.add('gum',f.chain([(0,-.12,.12),(0,-.12,.4),(.02,-.09,.62)],[.09,.075,.04],.03),.01)
    for s in S:
        for i in range(9):
            u=i/8;x=s*(.23-.13*u);z=.12+.6*u;l=.12+.07*(i%3==1);f.add('teeth',f.cone((x,.03,z),(x*1.04,.03-l,z+.025),.024,.003),.004);f.add('teeth',f.cone((x*.93,-.15,z-.02),(x*.98,-.15+l*.9,z+.02),.022,.003),.004)
        f.add('skin',f.chain([(s*.12,.32,.22),(s*.25,.35,.36),(s*.28,.27,.52)],[.05,.07,.02],.02),.04);f.add('ink',f.ell((s*.27,.2,.42),(.095,.095,.095)),.006);f.add('ink',f.ell((s*.335,.2,.485),(.02,.05,.022)),.002)
        f.add('skinl',f.chain([(s*.09,.15,.78),(s*.17,.24,.84),(s*.22,.12,.88)],[.026,.02,.004],.02),.01);f.add('skinl',f.chain([(s*.08,-.27,.6),(s*.12,-.37,.68),(s*.18,-.39,.62)],[.03,.02,.004],.02),.012);f.paint('gill',f.ell((s*.06,.14,.85),(.02,.018,.03)),['skin'])
        for i in range(4):f.add('fin',f.chain([(s*.26,.08-.07*i,-.05),(s*.4,.14-.1*i,-.2),(s*.5,.16-.13*i,-.34)],[.05,.035,.005],.02),.03)
    f.paint('skind',np.sin(f.z*12+2*np.sin(f.x*8))-.45,['skin']);f.paint('skinl',.5-np.sin(f.x*24+1)*np.sin(f.y*22)*np.sin(f.z*23),['skin'])
    for i in range(6):f.add('fin',f.chain([(0,.36-.03*i,.1-.08*i),(0,.5-.02*i,-.02-.09*i)],[.04,.006],.02,flat=(1.8,1,1)),.03)
def efin(f,s):
    f.add('skin',f.chain([(0,0,0),(s*.12,.02,-.02)],[.12,.08],.03),.02)
    for i in range(6):
        b=1.0-i*.42;q=np.array([s*(.14+.42*np.cos(b)),.3*np.sin(b),-.05]);f.add('finr',f.chain([(s*.06,0,-.02),(q*.5+[s*.04,.02,0]),q*1.06],[.032,.022,.005],.02),.006)
        if i<5:b2=b-.21;q2=np.array([s*(.12+.33*np.cos(b2)),.235*np.sin(b2),-.05]);f.add('fin',f.chain([(s*.05,0,-.03),q2],[.05,.075],.02,flat=(1,1,4)),.01)
Q('eel',2,A40,eb,.0095)(lambda f:efin(f,-1));Q('eel',3,A40,eb,.0095)(lambda f:efin(f,1))
# ---------- the eye in the garden ----------
lb=dict(petal='#a8485c',petald='#6c2840',petall='#d8788a',leaf='#4c6638',leafd='#2e4430',vein='#8ca458',stem='#54603c',white='#ecdcd0',red='#b8303c',ink='#0e0a12',thorn='#dccba4',lid='#8c3a4c',lash='#2a1420',pod='#6c2840')
@Q('bloom',0,A40,lb,.0175)
def _(f):
    for i in range(9): # leaves with saw edges, folded along the middle
        b=i/9*6.283+.15;d=np.array([np.sin(b),0,np.cos(b)]);n=np.array([d[2],0,-d[0]]);L=1.02 if i%2 else .86;P_=[d*.12+[0,.12,0],d*L*.5+[0,.24,0],d*L*.8+[0,.13,0],d*L+[0,-.04,0]]
        u=f.x*d[0]+f.z*d[2];v=f.x*n[0]+f.z*n[2];w=.25*np.sqrt(np.clip((u-.05)/(L-.05),0,1))*np.clip((L+.05-u)/(L*.55),0,1)**.8+.012;h=np.interp(u,[.12,L*.5,L*.8,L],[.12,.24,.13,-.04]);w=w*(1+.16*np.abs(((u*13)%1)-.5)*2)
        f.add('leaf' if i%2 else 'leafd',np.maximum(np.maximum((np.abs(v)-w)*.7,np.abs(f.y-h-.35*np.abs(v))*.8-.022),np.maximum(.1-u,u-L)),.01)
        f.add('vein',f.chain(P_[1:],[.022,.018,.006],.02),.012)
        for k in(-1,1):
            for q in(.38,.56,.72):p=d*L*q;f.add('vein',f.chain([p+[0,np.interp(L*q,[.12,L*.5,L*.8],[.12,.24,.13]),0],p+d*.08+n*k*.1+[0,np.interp(L*q,[.12,L*.5,L*.8],[.12,.24,.13])+.03,0]],[.012,.005],.01),.006)
    T=np.linspace(0,1,9);P_=[np.array([np.sin(t*4.4)*.13,.05+t*1.32,.03*np.sin(t*7)]) for t in T];f.add('stem',f.chain(P_,[.27-.1*t for t in T],.05),.04);a=np.arctan2(f.x,f.z);f.g['stem']+=.022*np.sin(a*3+f.y*11);f.shade(1-.3*ss(.2,.9,np.sin(a*3+f.y*11)),['stem'])
    for i in range(16):t=.1+i*.055;p=np.array([np.sin(t*4.4)*.13,.05+t*1.32,0]);b=i*2.4;r=.25-.09*t;f.add('thorn',f.chain([p+[np.sin(b)*r,0,np.cos(b)*r],p+[np.sin(b)*(r+.07),.02,np.cos(b)*(r+.07)],p+[np.sin(b)*(r+.13),.08,np.cos(b)*(r+.13)]],[.04,.026,.003],.01),.012)
    for b,y in((1.2,.62),(-1.9,.85)):d=np.array([np.sin(b),0,np.cos(b)]);f.add('stem',f.chain([d*.15+[0,y-.1,0],d*.36+[0,y+.06,0]],[.05,.035],.02),.03);f.add('white',f.ell(d*.44+[0,y+.1,0],(.1,.1,.1)),.005);f.add('ink',f.ell(d*.53+[0,y+.1,0],(.032,.045,.032)),.003);f.add('lid',f.ell(d*.42+[0,y+.15,0],(.108,.075,.108)),.01)
@Q('bloom',1,A40,lb,.0155)
def _(f):
    c=np.array([0,.2,0]);a=np.arctan2(f.x,f.y-.2)
    for ring,(n,R0,R1,z0,z1,m) in enumerate(((11,.34,.98,-.1,.02,'petald'),(10,.32,.8,-.02,.16,'petal'))):
        for i in range(n):
            b=(i+.5*ring)/n*6.283;d=np.array([np.sin(b),np.cos(b),0]);v=np.array([d[1],-d[0],0]);X=f.x*d[0]+(f.y-.2)*d[1];Yv=f.x*v[0]+(f.y-.2)*v[1];q=np.clip((X-R0)/(R1-R0),0,1);w=(.13+.12*np.sin(np.clip(q*1.25,0,1)*2.7))*np.clip((1.04-q)*5,0,1)**.5+.0;Z=z0+(z1-z0)*q**2+.1*np.sin(q*3)-.9*Yv*Yv*(1-q)
            f.add(m,np.maximum(np.maximum((np.abs(Yv)-w)*.75,np.abs(f.z-Z)*.8-.03),np.maximum(R0-.1-X,X-R1)),.012);f.paint('petall' if ring else 'petal',np.maximum(np.maximum(np.abs(Yv)-.018*(1.1-q),np.abs(f.z-Z)-.07),np.maximum(R0-X,X-R1*.86)),[m])
    f.add('lid',f.ell((0,.2,-.04),(.5,.5,.2)),.02);f.add('stem',f.chain([(0,-.3,-.05),(0,-.02,-.14),(0,.2,-.16)],[.17,.23,.26],.05),.05)
    f.add('white',f.ell((0,.2,.12),(.425,.425,.4)),.004)
    for i in range(13): # veins, all heading for the middle
        b=i/13*6.283+.2;P_=[]
        for k in range(4):r=(.4-.06*k);z=.12+.4*np.sqrt(max(0,1-(r/.425)**2));b2=b+.13*np.sin(i*3+k*2.2);P_.append((np.sin(b2)*r,.2+np.cos(b2)*r,z))
        f.paint('red',f.chain(P_,[.016,.012,.009,.004],.01),['white'])
    f.add('ink',f.ell((0,.2,.535),(.058,.165,.05)),.003)
    # lids, not quite shut, and lashes that bite
    for up in(1,-1):
        P_=[(np.sin(k)*.45,.2+up*(.17+.27*np.cos(k)),.16+.25*np.cos(k)) for k in np.linspace(-1.5,1.5,9)];f.add('lid',f.chain(P_,[.05,.075,.09,.1,.105,.1,.09,.075,.05],.03),.02)
        for i,k in enumerate(np.linspace(-1.25,1.25,11)):p=np.array([np.sin(k)*.45,.2+up*(.17+.27*np.cos(k)),.2+.25*np.cos(k)]);f.add('thorn' if up<0 else 'lash',f.chain([p,p+[np.sin(k)*.03,-up*.06,.1],p+[np.sin(k)*.06,(-up*.13 if up<0 else .06),.17]],[.026,.02,.003],.01),.008)
def barm(f,s):
    P_=[(0,0,0),(s*.3,.16,.03),(s*.62,.1,.1),(s*.92,.22,.18),(s*1.12,.12,.28)];f.add('stem',f.chain(P_,[.1,.085,.075,.065,.06],.04),.03)
    for i in range(8):x=.12+i*.125;f.add('thorn',f.chain([(s*x,.12+.03*np.sin(i),.05+.1*x),(s*(x+.03),.22*(1 if i%2 else -.35)+.06,.05+.12*x)],[.032,.004],.01),.012)
    h=np.array([s*1.17,.08,.33]) # a trap at the end
    for up in(1,-1):
        f.add('pod',f.ell(h+[s*.04,up*.07,.03],(.17,.07,.17),(up*-.35,0,0)),.012);[f.add('thorn',f.chain([h+[np.sin(k)*.15+s*.04,up*.05,.03+np.cos(k)*.15],h+[np.sin(k)*.18+s*.04,-up*.03,.05+np.cos(k)*.19]],[.018,.003],.01),.005) for k in np.linspace(-1.5,1.5,7)]
    f.add('red',f.ell(h+[s*.04,0,.03],(.13,.05,.13)),.004);f.add('leaf',f.chain([(s*.5,.14,.08),(s*.52,.02,.2),(s*.56,-.1,.26)],[.03,.09,.008],.02,flat=(1,1.5,1)),.01)
Q('bloom',2,A40,lb,.0125)(lambda f:barm(f,-1));Q('bloom',3,A40,lb,.0125)(lambda f:barm(f,1))
# ---------- people with legs: a jacket, trousers and boots where there used to be a bell of cloth ----------
def leg_(f,c='legs',b='boot',L=.62,r=.085,top=-.3,bag=0):
    f.add(c,f.chain([(0,.06,0),(0,-L*.5,.025),(0,-L+.1,0)],[r*1.2,r*(1+bag),r*.85],.05),.04);f.add(b,f.chain([(0,top,0),(0,-L+.07,0)],[r*1.02,r*.92],.03),.02);f.add(b,f.tor((0,top,0),r*.96,.022),.01);f.add(b,f.ell((0,-L+.055,.075),(.078,.06,.15)),.04)
def legs_(name,i,j,col,**k):
    for q in(i,j):P(name,q,range(9),col)(lambda f:_l(f,k))
def _l(f,k):
    with At(f) as g:leg_(g,**k)
def jacket(g,c='coat',bot=.66,r=.29,rt=.205,**k):
    o=dict(bot=bot,r=r,rt=rt,folds=.02,nf=8,hem=.02,yoke=.3);o.update(k);coat(g,c,**o);g.add('legs',g.cone((-.07,.86,0),(.07,.86,0),.16,.16),.03)
def hat_(g,y=.11,R=.3,c='straw',b='band',h=.1,rc=.15):
    r=np.sqrt(g.x**2+(g.z+.01)**2);a=np.arctan2(g.x,g.z);e=y-.05*(r/R)**2+.012*np.sin(a*3+1);g.add(c,np.maximum(np.abs(g.y-e)*.8-.014,r-R),.01);g.add(c,g.chain([(0,y+.02,-.01),(0,y+h,-.01)],[rc,rc*.84],.04),.03)
    if b:g.add(b,g.tor((0,y+.035,-.01),rc+.003,.02),.006)
nc.update(legs='#4a4250',boot='#33262a',straw='#dcb45a',band='#3a6a84')
@P('neigh',0,range(9),nc)
def _(f):
    with At(f,k=.735) as g:
        jacket(g,buttons=3);g.add('tie',g.chain([(0,1.42,.14),(0,1.25,.178),(0,1.1,.172)],[.022,.03,.012],.02,flat=(1,1,1.7)),.006)
        for s in S:g.add('lapel',g.chain([(s*.1,1.44,.11),(s*.085,1.3,.158),(s*.03,1.08,.165)],[.026,.032,.01],.02,flat=(1,1,2)),.006);g.add('lapel',g.box((s*.14,.86,.17),(.05,.012,.02),rot=(0,s*.3,0)),.004)
legs_('neigh',4,5,nc)
bc.update(legs='#5a5666',boot='#3a2a24')
@P('baker',0,range(9),bc)
def _(f):
    with At(f,k=.665) as g:
        jacket(g,bot=.72,r=.38,rt=.3,yoke=.44,yr=.12,shoulder=(.27,.2,.2),waist=(.29,.25,.25),belly=.08,front=False,collar=None,buttons=0)
        g.add('apron',g.chain([(0,1.32,.2),(0,1.05,.34),(0,.75,.34),(0,.46,.3)],[.13,.19,.23,.23],.06,flat=(1,1,6)),.02)
        g.paint('jam',np.maximum(np.abs(g.x-.05)-.12,g.y-.92+.12*np.sin(g.x*26)+.5*np.abs(g.x-.03)),['apron']);g.paint('apron',np.where(g.y<.62,-1.,1.),['apron'])
        g.add('tie',g.tor((0,1.49,.02),.13,.034,rot=(.15,0,0)),.02);g.add('tie',g.cone((0,1.46,.15),(0,1.36,.2),.035,.012),.02)
legs_('baker',4,5,bc,r=.095)
pc.update(legs='#5a4a3a',boot='#3a2c20')
@P('picker',0,range(9),pc)
def _(f):
    with At(f,k=.735) as g:
        jacket(g,bot=.62,r=.33,folds=.04,nf=7,yoke=.34,collar=None,buttons=2,hem=.06);g.add('rope',g.cloth([(1.04,.215),(1.0,.22)],th=.02,sz=.85),.008);g.add('rope',g.chain([(.05,1.0,.19),(.07,.85,.235)],[.018,.022],.01),.008)
        g.paint('patch',g.box((-.15,.8,.2),(.06,.07,.2),rot=(0,0,.2)),['coat']);g.paint('coatd',g.box((.2,1.25,.1),(.06,.06,.1)),['coat'])
        for i in range(14):a=i/14*6.283;g.add('straw',g.cone((np.sin(a)*.1,1.5,np.cos(a)*.09),(np.sin(a)*.2,1.42-.03*(i%3),np.cos(a)*.18),.016,.004),.006)
legs_('picker',5,6,pc,bag=.15)
# ---------- the shearers ----------
sc_=dict(coat='#5e7a8a',shirt='#d8ccb4',button='#3a2c24',apron='#eae0ca',blood='#8c2030',wool='#f0e8d8',legs='#6a5238',boot='#3a2a20',skin='#cf9c7a',blush='#c07a5c',white='#241c20',iris='#241c20',brow='#5a3420',mouth='#5a2422',beard='#8a4a26',straw='#dcb050',band='#8c2030',belt='#4a3020')
@P('shearer',0,range(20),sc_)
def _(f):
    with At(f,k=.76) as g:
        jacket(g,shoulder=(.25,.2,.165),waist=(.22,.22,.16),front=False,buttons=0,collar='shirt',yoke=.32)
        g.add('apron',g.chain([(0,1.3,.13),(0,1.05,.19),(0,.8,.22),(0,.5,.23)],[.12,.18,.2,.2],.05,flat=(1,1,5)),.02)
        for x,y,r in((-.08,.72,.06),(.09,.9,.045),(.05,.6,.07),(-.12,.95,.03)):g.paint('blood',g.ell((x,y,.25),(r,r*1.3,.12)),['apron'])
        g.add('belt',g.cloth([(1.02,.235),(.97,.24)],th=.02,sz=.86),.01)
        for i in range(8):a=i*.8;g.add('wool',g.ell((np.sin(a)*.2,1.47+.02*(i%2),np.cos(a)*.15-.01),(.085,.065,.08)),.03)
@P('shearer',2,range(20),sc_,.0095)
def _(f):
    with At(f,(0,.14,0),1.3) as g:
        face(g,w=1.04,jaw=(.11,.1,.108),chin=1,cheek=.048,nose=((.045,.122),(.0,.162),(-.026,.17)),nr=(.014,.024,.028),nw=.018,bt=(.064,.088,.08),bw=(.014,.014,.007),eye=(.016,.017),mouth=None,ears=1.1)
        for s in S:g.paint('blush',g.ell((s*.085,-.03,.11),(.028,.022,.05)),['skin']);g.add('beard',g.chain([(s*.125,.04,.01),(s*.12,-.06,.05),(s*.07,-.14,.09)],[.026,.036,.03],.02),.02)
        g.add('mouth',g.chain([(-.04,-.088,.125),(0,-.08,.14),(.04,-.088,.125)],[.006,.009,.006],.01),.004);g.add('skin',g.cone((0,-.1,-.01),(0,-.2,-.01),.07,.07),.03);g.add('beard',np.maximum(g.ell((0,.03,-.03),(.138,.13,.145)),g.z-.0),.01);hat_(g,y=.115,R=.29)
arms('shearer',3,4,(0,1),sc_,to=(.05,-.36,.16),r=(.095,.085,.08),cuff='shirt')
legs_('shearer',5,6,sc_,r=.092)
P('shearer',1,range(40),sc_)(lambda f:_hid(f))
def _hid(f):
    # a tuft in the back pocket, so that the part is not empty
    with At(f,k=.76) as g:g.add('wool',g.ell((.16,.9,-.2),(.075,.07,.06)),.01)
# ---------- the fiddlers ----------
fc_=dict(coat='#3e5c8c',shirt='#efe4cc',button='#d8a040',trim='#d8a040',legs='#c8b48c',boot='#3a2c2c',skin='#dcb496',blush='#c8705c',white='#241c28',iris='#241c28',brow='#2c2024',mouth='#5a1c24',teeth='#f4ecdc',stache='#2c2024',hair='#2c2024',hat='#9c2434',feather='#e8b040',belt='#5a3424')
@P('fiddler',0,range(20),fc_)
def _(f):
    with At(f,k=.735) as g:
        jacket(g,bot=.6,r=.3,rt=.175,shoulder=(.205,.2,.14),waist=(.165,.22,.125),yoke=.27,yr=.085,buttons=3,folds=.03);g.add('belt',g.cloth([(1.04,.185),(.99,.19)],th=.02,sz=.82),.01);g.add('trim',g.box((0,1.015,.165),(.035,.035,.015),rd=.01),.004);g.paint('trim',np.abs(g.y-.64)-.018,['coat'])
        for i in range(9):a=i*.7;g.add('shirt',g.ell((np.sin(a)*.1,1.52,np.cos(a)*.1),(.05,.035,.05)),.012)
@P('fiddler',1,range(20),fc_,.009)
def _(f):
    with At(f,(0,.13,0),1.24) as g:
        face(g,w=.9,jaw=(.078,.108,.094),jy=-.065,chin=1,cheek=.034,nose=((.045,.12),(.0,.172),(-.034,.184)),nr=(.012,.019,.02),nw=.013,bt=(.088,.108,.07),bw=(.007,.01,.004),eye=(.017,.014),mouth=None);grin(g,y=-.1,w=.058,up=.03,z=.125)
        for s in S:g.add('stache',g.chain([(s*.006,-.052,.16),(s*.05,-.062,.145),(s*.1,-.03,.125),(s*.115,.01,.12)],[.009,.012,.007,.003],.01),.006);g.paint('blush',g.ell((s*.08,-.03,.11),(.026,.02,.05)),['skin']);g.add('hair',g.chain([(s*.115,.07,-.01),(s*.13,-.03,-.02),(s*.13,-.12,.0)],[.035,.035,.02],.03),.02)
        g.add('hair',np.maximum(g.ell((0,.02,-.04),(.135,.16,.14)),g.z+.02),.02);g.add('skin',g.cone((0,-.1,-.01),(0,-.2,-.01),.055,.055),.03)
        # a soft pointed hat that has fallen to one side
        g.add('hat',g.chain([(0,.15,-.02),(.02,.28,-.05),(.1,.38,-.09),(.21,.36,-.1)],[.145,.1,.055,.018],.05),.05);g.add('hat',g.tor((0,.105,-.015),.14,.034),.02);P_=[(-.13,.13,.03),(-.19,.25,-.04),(-.17,.37,-.14)];g.add('feather',g.chain(P_,[.014,.036,.008],.03,flat=(2.2,1,1)),.01)
@P('fiddler',2,(0,),fc_)
def _(f):
    with At(f) as g:g.add('coat',g.chain([(.06,.0,0),(-.01,-.02,0),(-.1,-.16,.16),(.03,-.06,.4)],[.08,.078,.07,.06],.04),.03);g.add('shirt',g.ell((.03,-.055,.41),(.062,.05,.035)),.01);g.add('skin',g.ell((.08,-.02,.5),(.05,.052,.055)),.02);[g.add('skin',g.chain([(.08+q*.02,.0,.52+q*.016),(.1+q*.01,.07,.56+q*.02)],[.016,.013],.01),.008) for q in(-1,0,1)]
@P('fiddler',3,(0,1),fc_)
def _(f):_a(f,1,dict(to=(.05,-.36,.16),r=(.078,.066,.062),cuff='shirt',big=.95))
legs_('fiddler',4,5,fc_,r=.074,top=-.28)
# ---------- the flushers: sewer men in waders ----------
lc=dict(coat='#6e6e3c',shirt='#4a4a2c',button='#c8a050',legs='#3c4a44',boot='#2c3834',skin='#b8a088',mask='#3c342c',steel='#8a94a0',brass='#c89c40',brow='#3a3026',white='#22201c',iris='#22201c',hat='#8a7434',band='#4a3a22',rope='#a89060',strap='#3c342c',bristle='#c8a868')
@P('lampman',0,range(20),lc)
def _(f):
    with At(f,k=.76) as g:
        jacket(g,bot=.72,r=.3,rt=.22,shoulder=(.24,.2,.165),waist=(.215,.22,.16),yoke=.32,collar=None,buttons=0,folds=.03)
        g.add('legs',g.cloth([(1.16,.235),(.95,.25),(.72,.255)],th=.022,sz=.84,solid=False),.02);g.add('boot',g.tor((0,1.16,0),.235,.02,sc=(1,.84)),.01)
        for s in S:g.add('strap',g.chain([(s*.13,1.16,.18),(s*.15,1.35,.155),(s*.14,1.48,.02)],[.022]*3,.02,flat=(1,1,1.6)),.01);g.add('brass',g.ell((s*.13,1.17,.205),(.022,.022,.014)),.003)
        g.add('coat',g.tor((0,1.5,0),.125,.05),.03)
@P('lampman',1,(0,),lc)
def _(f):
    # a coil of rope over the shoulder and a flue brush down the back
    with At(f,k=.76) as g:
        g.add('rope',g.chain([(.2,1.49,.03),(.05,1.25,.19),(-.16,1.03,.2),(-.26,.95,.02),(-.1,1.15,-.2),(.14,1.45,-.14)],[.034]*6,.02),.01);g.add('strap',g.cone((-.14,.85,-.24),(.12,1.75,-.22),.02,.02),.005);g.add('bristle',g.ell((.14,1.84,-.22),(.13,.1,.13)),.01);g.shade(1-.3*(np.sin(np.arctan2(g.x-.14,g.z+.22)*14)>0),['bristle'])
@P('lampman',2,(0,1,2,5,6,7),lc,.0095)
def _(f):
    with At(f,(0,.12,0),1.28) as g:
        g.add('skin',g.ell((0,.03,-.01),(.13,.145,.14)),.03);g.add('mask',g.ell((0,-.06,.04),(.112,.095,.11)),.03);g.add('mask',g.chain([(0,-.06,.1),(0,-.075,.18)],[.06,.052],.02),.02);g.add('steel',g.cone((0,-.075,.18),(0,-.08,.225),.05,.05),.006)
        g.add('strap',g.tor((0,.045,0),.137,.016),.006)
        for s in S:g.add('skin',g.ell((s*.13,-.0,-.01),(.022,.04,.03)),.015)
        g.add('coat',g.cone((0,-.12,-.01),(0,-.2,-.01),.085,.1),.03);hat_(g,y=.11,R=.255,c='hat',b='band',h=.09,rc=.155)
arms('lampman',4,3,(0,1),lc,to=(.05,-.36,.16),r=(.095,.09,.085),hand='mask',cuff='shirt',big=1.1)
legs_('lampman',5,6,lc,r=.1,top=-.16)
# ---------- the cuttings: half a gardener, half what he was growing ----------
ct=dict(coat='#8a9a5a',shirt='#e0d8bc',bib='#5a4a6a',button='#d8a040',legs='#5a4a6a',boot='#4a3626',skin='#c8b890',bark='#7a5a40',leaf='#4f8a3c',leafl='#7fb04a',petal='#e0648c',mid='#f0d060',white='#241c20',iris='#241c20',brow='#5a4630',mouth='#4a2420',wrap='#e8dcc4',pot='#b8623c')
@P('graftm',0,range(20),ct)
def _(f):
    with At(f,k=.75) as g:
        jacket(g,'shirt',bot=.78,r=.24,rt=.185,shoulder=(.21,.2,.145),waist=(.175,.22,.13),yoke=.28,front=False,collar=None,buttons=0)
        g.add('bib',g.cloth([(1.06,.205),(.9,.225),(.76,.235)],th=.025,sz=.84,solid=True),.01);g.add('bib',g.chain([(0,1.06,.16),(0,1.28,.16)],[.11,.1],.03,flat=(1,1,4)),.02)
        for s in S:g.add('bib',g.chain([(s*.09,1.3,.16),(s*.13,1.47,.05),(s*.1,1.3,-.14)],[.024]*3,.02),.01);g.add('button',g.ell((s*.085,1.29,.19),(.02,.02,.014)),.003)
        # a vine that has come up through him
        g.add('leaf',g.chain([(-.2,.8,.14),(.02,1.0,.235),(.2,1.18,.13),(.14,1.38,-.1),(-.1,1.5,-.08)],[.022,.024,.024,.02,.016],.02),.01)
        for x,y,z in((-.1,.93,.24),(.12,1.06,.24),(.22,1.26,.06),(-.02,1.5,.1),(-.18,1.46,.06)):g.add('leafl',g.ell((x,y,z),(.07,.035,.045),(.3,x*3,x*4)),.01)
        for i in range(8):a=i*.785;g.add('leafl' if i%2 else 'leaf',g.chain([(np.sin(a)*.08,1.5,np.cos(a)*.08),(np.sin(a)*.2,1.47,np.cos(a)*.17)],[.045,.01],.01,flat=(1,2,1)),.01)
@P('graftm',1,range(20),ct,.0095)
def _(f):
    with At(f,(0,.13,0),1.26) as g:
        face(g,w=.94,jaw=(.084,.105,.098),jy=-.062,chin=1,cheek=.036,nose=((.045,.12),(.0,.16),(-.026,.168)),nr=(.013,.019,.022),nw=.013,bt=(.1,.1,.07),bw=(.008,.011,.005),eye=(.017,.021),mouth=None);g.add('mouth',g.ell((-.01,-.1,.13),(.026,.02,.012)),.003);g.add('skin',g.cone((0,-.1,-.01),(0,-.2,-.01),.055,.055),.03)
        g.paint('bark',g.x*-1+.045+.02*np.sin(g.y*40),['skin'])
        for i in range(7):a=i/7*6.283;g.add('petal',g.ell((.062+np.sin(a)*.056,.03+np.cos(a)*.056,.135),(.036,.036,.018)),.006)
        g.add('mid',g.ell((.062,.03,.155),(.032,.032,.018)),.003)
        for (x,z,X,Y,Z) in((-.05,0,-.17,.42,-.02),(.03,-.03,.03,.5,-.05),(.07,.02,.22,.38,.0)):
            g.add('bark',g.chain([(x,.12,z),((x+X)/2+.02,(.12+Y)/2,(z+Z)/2),(X,Y,Z)],[.04,.026,.012],.03),.03)
            for q in range(5):b=q*1.256;g.add('leaf' if q%2 else 'leafl',g.ell((X+np.sin(b)*.06,Y+.02*np.cos(q*2),Z+np.cos(b)*.05),(.058,.032,.052)),.012)
        for i in range(6):a=2.4+i*.45;g.add('leaf',g.chain([(np.sin(a)*.1,.13,np.cos(a)*.1),(np.sin(a)*.155,.02,np.cos(a)*.15)],[.045,.012],.01,flat=(1,1,1.4)),.012)
arms('graftm',2,9,(0,1),ct,c='shirt',to=(.05,-.36,.16),r=(.08,.068,.06),cuff='wrap',big=.95)
@P('graftm',3,(0,),ct)
def _(f):
    with At(f) as g:g.add('shirt',g.chain([(-.07,.0,0),(.01,-.02,0),(.05,-.2,.04),(.05,-.29,.09)],[.08,.075,.066,.07],.03),.03)
legs_('graftm',4,5,ct,r=.078)
