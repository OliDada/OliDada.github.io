# The people of the village: whole figures, feet at 0, about 2.1 high. Each one twice, standing (name) and cheering (name_up).
# c1 and c2 are the cloth that the game dyes again for the second of each (village.js)
from com import *
from kit import *
import folk_,numpy as np
class At(folk_.At):
    def __exit__(s,*a):
        if a[0]:return
        for n in s.g.order:
            d=s.g.g[n]*s.k
            if n in s.f.g:s.f.g[n]=np.minimum(s.f.g[n],d)
            else:s.f.g[n]=d;s.f.order.append(n)
        s.f.pt+=s.g.pt;s.f.sh+=s.g.sh
W='#f2ead8'
BASE=dict(skin='#e0ac88',neck='#cc9672',white=W,iris='#241c26',brow='#4a3226',mouth='#8a403c',lips='#b8625a',hair='#6a4430',boot='#4a3226',sole='#2a1e1a',c1='#8c2f38',c2='#e8dcc0',legs='#5a4a40',belt='#4a3020',brass='#d8a040',apron='#f0e6d0',wood='#8a5e38',straw='#e0b85a',band='#a83238',steel='#9aa4b0',basket='#a87a44',grey='#cfc8bc',leaf='#4f7a36',fa='#e8c040',fb='#d85a6a',fc='#f4f0e4',bread='#d09048',breadl='#eabf7c',wax='#f4e6bc',flame='#ffc040',dark='#33272c',blush='#dc8c74',shawl='#6a4a72',fur='#e6dccb',stripe='#c8506a')
COL=dict(BASE);T={}
def fld(x=.72,y=2.6,z=(-.55,.62),h=.0135):return F((-x,-.03,z[0]),(x,y,z[1]),h)
def limb(f,P,c='c1',r=(.095,.085,.07),cuff=None,hand='skin',big=1.15,bare=0,fist=1):
    a,b,h=[np.array(p,float) for p in P];w=b+(h-b)*.84
    if bare:m=b+(h-b)*.12;f.add('skin',f.chain([b,w],[.066,.056],.03),.02);f.add(c,f.chain([a,b,m],[r[0],r[1],r[1]*1.02],.05),.04);f.add(c,f.ell(m,(r[1]*1.12,)*3),.02)
    else:f.add(c,f.chain([a,b,w],r,.05),.04)
    if cuff:f.add(cuff,f.cone(b+(h-b)*.74,b+(h-b)*.86,r[2]*1.12,r[2]*1.16),.006)
    f.add(hand,f.ell(h,(.062*big,.066*big,.062*big)),.02);d=(h-b)/np.linalg.norm(h-b)
    if not fist:f.add(hand,f.chain([h,h+d*.1],[.045*big,.03*big],.02,),.02)
def legs(f,c='legs',sp=.105,hip=.92,r=.1,boot='boot',top=.42,z=0,knee=0):
    for s in S:
        f.add(c,f.chain([(s*sp*.8,hip,z*.5),(s*sp,.5,.02+knee),(s*(sp+.01),.2,0)],[r*1.15,r*.9,r*.78],.05),.05)
        f.add(boot,f.chain([(s*(sp+.01),top,.005),(s*(sp+.012),.1,0)],[r*.98,r*.86],.03),.02);f.add(boot,f.ell((s*(sp+.03),.065,.085),(.082,.07,.165)),.05);f.add(boot,f.tor((s*(sp+.01),top,.005),r*.92,.024),.01)
        f.add('sole',f.box((s*(sp+.03),.012,.075),(.08,.016,.17),rd=.014),.01)
def dress(f,c='c1',bot=.05,r=.42,rt=.18,folds=.05,nf=9,apron=None,top=1.08,sz=.9,hem='hem',aw=.19):
    skirt(f,c,bot=bot,r=r,rt=rt,folds=folds,nf=nf,sz=sz,top=top,hem=.02)
    if apron:f.add(apron,f.chain([(0,1.02,rt*sz+.0),(0,.7,(rt+r)*.5*sz+.01),(0,.3,r*sz-.01)],[aw*.72,aw,aw*1.05],.06,flat=(1,1,5.5)),.015)
    for s in S:f.add('boot',f.ell((s*.12,.05,r*sz-.06),(.07,.05,.13)),.01)
def headat(f,y=1.77,z=.02,k=1.55,x=0):return At(f,(x,y,z),k)
def plain(g,**k):
    o=dict(w=.98,eye=(.017,.021),iris='iris',white='iris',bt=(.1,.098,.078),bw=(.006,.009,.005),brow=.019,nose=((.04,.125),(.0,.15),(-.02,.158)),nr=(.014,.02,.025),nw=.014,cheek=.045);o.update(k);L=o.pop('lips',None);face(g,**o)
    if L:g.add('lips',g.chain([(-.03,-.078,.122),(0,-.088,.14),(.03,-.078,.122)],[.006,.0095,.006],.01),.004)
    for s in S:g.paint('blush',g.ell((s*.088,-.03,.1),(.024,.018,.05)),['skin'])
def smile(g,y=-.085,w=.045,open_=0):
    g.add('mouth',g.chain([(-w,y+.018,.118),(0,y-.002,.14),(w,y+.018,.118)],[.006,.009+open_*.016,.006],.01),.004)
def strawhat(g,y=.1,R=.34,c='straw',b='band',tilt=-.06):
    d=g.y-y-tilt*g.z*0;r=np.sqrt(g.x**2+(g.z+.01)**2);a=np.arctan2(g.x,g.z);e=y-.05*(r/R)**2+.012*np.sin(a*3+1);g.add(c,np.maximum(np.abs(g.y-e)*.8-.014,r-R-.01*np.sin(a*5)),.01)
    g.add(c,g.chain([(0,y+.02,-.01),(0,y+.1,-.01)],[.15,.125],.04),.03);g.add(b,g.tor((0,y+.035,-.01),.152,.02),.006)
    g.shade(1-.14*(np.sin(r*150)>.3),[c])
def loaf(f,c,rot,k=1):
    f.add('bread',f.ell(c,(.1*k,.085*k,.24*k),rot),.01);f.paint('breadl',np.abs(np.sin((f.z*np.cos(rot[1])+f.x*np.sin(rot[1])-c[2])*17))-.3+(c[1]+.03-f.y)*9,['bread'])
def cane(f,x,z,top,c='wood'):f.add(c,f.cone((x,.0,z+.05),(x,top,z),.026,.028),.01);f.add(c,f.chain([(x,top,z),(x-np.sign(x)*.05,top+.06,z),(x-np.sign(x)*.13,top+.03,z)],[.03,.034,.03],.02),.01)
def flowers(f,c,r,n=9,seed=0):
    f.add('leaf',f.ell(c,(r,r*.5,r)),.02)
    for i in range(n):a=i*2.4+seed;q=r*.95*np.sqrt((i+.5)/n);f.add(('fa','fb','fc')[i%3],f.ell((c[0]+np.sin(a)*q,c[1]+r*.5-.25*q*q/r,c[2]+np.cos(a)*q),(.045,.04,.045)),.004)
# ---- 0 the baker
def v0(up=0):
    f=fld(.78,2.75);legs(f,c='legs',sp=.13,r=.105);torso(f,'c2',(.25,.2,.18),(.27,.24,.22),belly=.09);skirt(f,'c2',bot=.72,r=.33,rt=.27,sz=.95,folds=.012)
    f.add('apron',f.chain([(0,1.32,.17),(0,1.05,.3),(0,.75,.3),(0,.48,.28)],[.13,.19,.22,.22],.06,flat=(1,1,5)),.02);f.add('band',f.cloth([(1.0,.3),(.965,.305)],th=.018,sz=.98),.01);f.add('band',f.tor((0,1.5,.02),.13,.036,rot=(.15,0,0)),.02);f.add('band',f.cone((.02,1.46,.16),(.03,1.33,.235),.04,.02),.01);neck(f)
    if up:limb(f,[(-.27,1.4,0),(-.5,1.55,.06),(-.5,1.95,.12)],'c2',bare=1);limb(f,[(.27,1.4,0),(.5,1.6,.06),(.46,2.1,.1)],'c2',bare=1);loaf(f,(.46,2.2,.12),(0,1.1,0),1.15)
    else:limb(f,[(-.27,1.4,0),(-.44,1.12,.02),(-.27,.98,.3)],'c2',bare=1);limb(f,[(.27,1.4,0),(.47,1.1,.03),(.3,1.04,.34)],'c2',bare=1);loaf(f,(.34,1.16,.28),(.25,.35,0),1.15)
    with headat(f) as g:
        plain(g,w=1.06,jaw=(.122,.1,.112),cheek=.055,mouth=None);g.add('hair',g.chain([(-.1,-.035,.125),(-.045,-.062,.155),(0,-.05,.158),(.045,-.062,.155),(.1,-.035,.125)],[.006,.022,.016,.022,.006],.01),.006);crop(g,front=.0)
        g.add('apron',g.cone((0,.12,-.015),(0,.18,-.015),.138,.14),.02)
        for i in range(7):a=i*.9;g.add('apron',g.ell((np.sin(a)*.1,.25+.02*(i%2),np.cos(a)*.1-.015),(.1,.085,.1)),.03)
    return f
# ---- 1 the old woman
def v1(up=0):
    f=fld(.62,2.35);dress(f,'c1',r=.4,rt=.2,apron='grey',nf=8);torso(f,'c1',(.2,.19,.16),(.19,.2,.15));f.add('c1',f.ell((0,1.28,-.08),(.19,.2,.14)),.06)
    f.add('shawl',f.cloth([(1.5,.12),(1.38,.24),(1.15,.33),(.95,.36)],th=.02,folds=.035,nf=9,hem=.1,sz=.92,c=(0,.01)),.03);f.add('shawl',f.chain([(.02,1.36,.22),(.0,1.2,.3)],[.05,.03],.02),.03);f.paint('c2',np.abs(f.y-1.06-.04*np.sin(4.5*np.arctan2(f.x,f.z)))-.022,['shawl'])
    limb(f,[(-.2,1.3,.03),(-.33,1.02,.14),(-.3,.98,.4)],'c1',r=(.085,.075,.062));cane(f,-.3,.42,.93)
    if up:limb(f,[(.2,1.32,.03),(.42,1.5,.12),(.42,1.86,.2)],'c1',r=(.085,.075,.062))
    else:limb(f,[(.2,1.3,.03),(.32,1.04,.12),(.1,1.0,.33)],'c1',r=(.085,.075,.062))
    with headat(f,1.6,.13,1.5) as g:
        plain(g,w=.96,jaw=(.1,.09,.105),chin=1,nose=((.045,.122),(.0,.165),(-.032,.175)),nr=(.013,.022,.024),mouth=None,bags=1,browc='grey');smile(g,w=.04);g.add('grey',g.chain([(-.1,.085,.09),(0,.125,.125),(.1,.085,.09)],[.02,.026,.02],.02),.01)
        d=g.ell((0,.04,-.03),(.158,.172,.17));d=np.maximum(d,(g.z-.07)+np.maximum(0,.06-g.y)*.25);g.add('band',d,.01);g.add('band',g.chain([(-.13,.02,.05),(-.085,-.1,.085),(0,-.145,.1),(.085,-.1,.085),(.13,.02,.05)],[.024,.022,.03,.022,.024],.02),.02);g.add('band',g.chain([(0,-.145,.11),(.04,-.2,.13)],[.025,.015],.01),.01);g.add('band',g.chain([(0,.02,-.17),(0,-.1,-.2)],[.07,.02],.03),.04)
        g.paint('fc',np.sin(g.x*62)*np.sin(g.y*62)*np.sin(g.z*62)*-1+.5,['band'])
    return f
# ---- 2 the farmer, tall and thin
def v2(up=0):
    f=fld(.72,2.95);legs(f,c='legs',sp=.1,r=.088,hip=1.02);torso(f,'c2',(.2,.22,.135),(.16,.22,.115));f.add('c1',f.cloth([(1.45,.2),(1.3,.215),(1.05,.19),(.92,.2)],th=.02,sz=.74,gap=[(1.45,.5),(1.2,.35),(.92,.55)],solid=False),.02);skirt(f,'legs',bot=.86,r=.19,rt=.17,folds=0,sz=.8);belt(f,y=1.0,r=.178,pouch=0);f.add('band',f.chain([(-.07,1.5,.1),(.0,1.45,.13),(.07,1.5,.1)],[.03,.04,.03],.02),.02);neck(f,lo=1.45,hi=1.75,r=.062)
    if up:limb(f,[(-.21,1.44,0),(-.44,1.62,.04),(-.46,2.05,.08)],'c2',r=(.08,.07,.062),bare=1);limb(f,[(.21,1.44,0),(.44,1.66,.04),(.44,2.14,.08)],'c2',r=(.08,.07,.062),bare=1)
    else:
        limb(f,[(-.21,1.44,0),(-.34,1.16,-.03),(-.22,.98,.17)],'c2',r=(.08,.07,.062),bare=1);limb(f,[(.21,1.44,0),(.4,1.2,.08),(.42,1.3,.34)],'c2',r=(.08,.07,.062),bare=1)
        f.add('wood',f.cone((.44,.02,.36),(.42,2.0,.34),.022,.022),.004);f.add('steel',f.chain([(.3,2.05,.34),(.42,1.99,.34),(.54,2.05,.34)],[.02]*3,.01),.004)
        for x in(.3,.42,.54):f.add('steel',f.cone((x,2.04,.34),(x,2.34,.36),.018,.008),.004)
    with headat(f,1.86,.02,1.45) as g:
        plain(g,w=.9,jaw=(.076,.11,.092),jy=-.07,chin=1,cheek=.032,nose=((.045,.12),(.0,.165),(-.03,.172)),nr=(.013,.02,.022),mouth=None);smile(g,y=-.1,w=.04,open_=up);crop(g,front=.01)
        for s in S:g.add('hair',g.chain([(s*.118,.06,.02),(s*.114,-.05,.035)],[.022,.014],.01),.01)
        if not up:strawhat(g,y=.14,R=.235)
    if up:
        with At(f,(.47,2.28,.12),1.35) as g:
            g.y,g.z=g.y*.8-g.z*.6,g.z*.8+g.y*.6;strawhat(g,y=0)
    return f
# ---- 3 a mother and her baby
def v3(up=0):
    f=fld(.66,2.6);dress(f,'c1',r=.44,rt=.175,apron='apron',nf=10);torso(f,'c1',(.195,.19,.145),(.165,.2,.125));f.add('c2',f.cloth([(1.47,.13),(1.38,.215),(1.28,.235)],th=.018,sz=.8,folds=.015,nf=10),.02);belt(f,y=1.05,r=.18,c='apron',buckle=None,pouch=0);neck(f)
    b=(.0,1.18,.3);f.add('fc',f.ell(b,(.2,.115,.12),(0,0,.25)),.01);f.add('skin',f.ell((.13,1.24,.345),(.078,.078,.07)),.01);f.add('fc',f.chain([(.17,1.32,.3),(.2,1.25,.31),(.17,1.16,.32)],[.04,.045,.04],.02),.015);f.paint('fb',np.abs(f.x+f.y*.5-.52)-.02,['fc'])
    for s in(-.026,.026):f.add('iris',f.ell((.125+s,1.245,.412),(.012,.012,.008)),.001)
    limb(f,[(-.2,1.38,0),(-.37,1.1,.1),(-.12,1.08,.37)],'c1',r=(.095,.085,.065),cuff='c2')
    if up:limb(f,[(.2,1.4,0),(.44,1.56,.05),(.47,1.98,.1)],'c1',r=(.095,.085,.065),cuff='c2',fist=0)
    else:limb(f,[(.2,1.38,0),(.38,1.08,.1),(.16,1.06,.38)],'c1',r=(.095,.085,.065),cuff='c2')
    with headat(f) as g:
        plain(g,w=.94,jaw=(.09,.092,.1),bw=(.007,.009,.005),nr=(.011,.015,.02),nw=.01,mouth=None,lips='lips');d=g.ell((0,.055,-.025),(.15,.15,.158));d=np.maximum(d,(g.z-.06)-(g.y-.02)*.42);g.add('hair',d,.01);g.add('hair',g.ell((0,.17,-.13),(.085,.08,.085)),.02);g.add('band',g.tor((0,.145,-.105),.066,.014,rot=(-.7,0,0)),.004)
        for s in S:g.add('hair',g.chain([(s*.12,.07,.06),(s*.132,-.02,.04),(s*.12,-.08,.03)],[.025,.022,.008],.02),.015)
    return f
# ---- 4 the flower girl
def v4(up=0):
    f=fld(.6,2.05,h=.0125);k=.66
    with At(f,(0,0,0),k) as g:
        for s in S:g.add('fc',g.cone((s*.11,.6,0),(s*.11,.14,0),.075,.07),.01);g.add('boot',g.ell((s*.12,.07,.06),(.09,.08,.15)),.02)
        skirt(g,'c1',bot=.38,r=.46,rt=.2,folds=.05,nf=9,sz=.95,top=1.1);torso(g,'c1',(.2,.2,.16),(.19,.2,.15));g.add('fc',g.chain([(0,1.35,.1),(0,1.1,.16),(0,.8,.28),(0,.55,.36)],[.1,.12,.18,.2],.05,flat=(1,1,5)),.02);neck(g)
        for s in S:g.add('fc',g.ell((s*.25,1.42,0),(.12,.1,.11)),.03)
        if up:
            limb(g,[(-.24,1.4,0),(-.48,1.65,.05),(-.5,2.1,.1)],'c1',big=1.3,bare=1);limb(g,[(.24,1.4,0),(.48,1.65,.05),(.5,2.1,.1)],'c1',big=1.3,bare=1)
            for i in range(3):g.add('leaf',g.cone((.5,2.1,.1),(.42+i*.09,2.42,.1),.016,.016),.004);g.add(('fa','fb','fc')[i],g.ell((.42+i*.09,2.46+.05*(i%2),.1),(.075,.065,.075)),.004)
        else:
            limb(g,[(-.24,1.4,0),(-.4,1.1,.1),(-.14,.98,.38)],'c1',big=1.3,bare=1);limb(g,[(.24,1.4,0),(.4,1.1,.1),(.16,.98,.4)],'c1',big=1.3,bare=1)
            g.add('basket',g.cloth([(.95,.24),(.72,.18)],solid=True,c=(0,.5)),.01);g.add('basket',g.tor((0,.95,.5),.235,.028),.01);flowers(g,(0,.99,.5),.22,11);g.shade(1-.2*(np.sin(g.y*70)>0),['basket'])
    with headat(f,1.25,.02,1.5) as g:
        plain(g,w=1.02,jaw=(.1,.085,.105),eye=(.02,.026),bw=(.006,.008,.005),nr=(.01,.014,.018),nw=.008,mouth=None,lips=None);smile(g,w=.04,open_=up);d=g.ell((0,.055,-.02),(.152,.15,.16));d=np.maximum(d,(g.z-.07)-(g.y-.02)*.35);g.add('hair',d,.01)
        for s in S:
            for i in range(4):g.add('hair',g.ell((s*(.15+.03*i),.0-.055*i+(.05*i if up else 0),-.03),(.042-.004*i,.042,.042-.004*i)),.012)
            g.add('band',g.ell((s*(.25),-.2+(.18 if up else 0),-.03),(.035,.03,.035)),.006)
    return f
# ---- 5 the boy with the wooden sword
def v5(up=0):
    f=fld(.62,2.15,h=.0125)
    with At(f,(0,0,0),.66) as g:
        for s in S:g.add('skin',g.cone((s*.13,.6,0),(s*.14,.2,0),.07,.062),.01);g.add('boot',g.chain([(s*.14,.3,0),(s*.14,.1,0)],[.085,.085],.02),.01);g.add('boot',g.ell((s*.15,.07,.08),(.09,.075,.16)),.03);g.add('legs',g.chain([(s*.1,.98,0),(s*.14,.58,.01)],[.15,.125],.04),.04)
        torso(g,'c1',(.21,.2,.16),(.2,.2,.16));skirt(g,'c1',bot=.84,r=.26,rt=.2,folds=.01,sz=.85);belt(g,y=1.02,r=.208,pouch=0);neck(g)
        g.add('c2',g.tor((0,1.5,.01),.14,.058,rot=(.1,0,0)),.02);g.add('c2',g.chain([(.08,1.48,-.13),(.18,1.25,-.26),(.16,.95,-.3)],[.06,.055,.06],.03,flat=(1,1,1.8)),.03)
        if up:limb(g,[(-.23,1.4,0),(-.47,1.62,.05),(-.5,2.05,.1)],'c1',big=1.3);limb(g,[(.23,1.4,0),(.47,1.62,.05),(.48,2.05,.12)],'c1',big=1.3);a,b=np.array([.47,1.95,.14]),np.array([.62,2.85,.2])
        else:limb(g,[(-.23,1.4,0),(-.44,1.16,-.02),(-.24,1.0,.16)],'c1',big=1.3);limb(g,[(.23,1.4,0),(.4,1.12,.1),(.4,1.1,.4)],'c1',big=1.3);a,b=np.array([.4,1.0,.38]),np.array([.5,1.85,.6])
        d=(b-a);g.add('wood',g.cone(a,b,.035,.022),.01);m=a+d*.24;g.add('wood',g.cone(m-[.13,0,0],m+[.13,0,0],.028,.028),.01)
    with headat(f,1.25,.02,1.5) as g:
        plain(g,w=1.02,jaw=(.102,.085,.105),eye=(.02,.025),nr=(.01,.014,.02),nw=.01,mouth=None);smile(g,w=.045,open_=1);crop(g,front=.05)
        for x in(-.07,-.02,.04,.085):g.add('hair',g.chain([(x,.12,.1),(x*1.25,.06,.145)],[.03,.01],.02),.02)
        g.add('cap',g.ell((.0,.135,-.03),(.175,.085,.18)),.02);g.add('cap',g.ell((.0,.09,.12),(.11,.018,.1)),.02);g.add('cap',g.ell((0,.215,-.03),(.022,.018,.022)),.005)
    return f
COL['cap']='#4a5a6e'
# ---- 6 the smith's wife, who does the smithing
def v6(up=0):
    f=fld(.78,2.6);legs(f,c='legs',sp=.14,r=.11);torso(f,'c1',(.27,.21,.17),(.225,.21,.165));skirt(f,'c1',bot=.78,r=.28,rt=.225,sz=.85,folds=.01)
    f.add('belt',f.chain([(0,1.34,.12),(0,1.05,.19),(0,.75,.225),(0,.46,.23)],[.14,.2,.22,.21],.05,flat=(1,1,5)),.02);f.add('brass',f.ell((.12,1.38,.17),(.02,.02,.015)),.003);f.add('brass',f.ell((-.12,1.38,.17),(.02,.02,.015)),.003);f.add('belt',f.cloth([(1.02,.24),(.97,.245)],th=.02,sz=.85),.01);neck(f,r=.08)
    f.add('steel',f.box((.24,.84,.14),(.075,.045,.045),rot=(0,0,.1),rd=.01),.004);f.add('wood',f.cone((.24,.86,.14),(.23,.55,.15),.02,.022),.004)
    if up:limb(f,[(-.3,1.4,0),(-.54,1.56,.05),(-.5,1.98,.1)],'c1',r=(.12,.105,.07),bare=1,big=1.35);limb(f,[(.3,1.4,0),(.54,1.56,.05),(.5,1.98,.1)],'c1',r=(.12,.105,.07),bare=1,big=1.35)
    else:limb(f,[(-.3,1.4,0),(-.43,1.14,.08),(.12,1.17,.3)],'c1',r=(.12,.105,.07),bare=1,big=1.25);limb(f,[(.3,1.4,0),(.43,1.12,.08),(-.12,1.24,.33)],'c1',r=(.12,.105,.07),bare=1,big=1.25)
    with headat(f) as g:
        plain(g,w=1.02,jaw=(.108,.1,.105),chin=1,mouth=None,lips='lips');d=g.ell((0,.06,-.02),(.15,.15,.16));d=np.maximum(d,.085-g.y+g.z*.35);g.add('band',d,.01);g.add('band',g.chain([(0,.06,-.16),(.06,-.02,-.22)],[.05,.03],.02),.03);g.add('band',g.chain([(0,.06,-.16),(-.05,-.04,-.21)],[.05,.03],.02),.03);e=np.maximum(g.ell((0,.03,-.03),(.145,.15,.15)),g.z-.02);g.add('hair',e,.01);g.add('hair',g.chain([(0,-.03,-.13),(.1,-.16,-.1),(.17,-.3,.05)],[.06,.05,.02],.04),.03)
    return f
# ---- 7 the oldest man in the village
def v7(up=0):
    f=fld(.62,2.4);legs(f,c='legs',sp=.1,r=.085);skirt(f,'c1',bot=.3,r=.34,rt=.2,folds=.03,nf=7,sz=.9);torso(f,'c1',(.215,.2,.16),(.2,.2,.15));f.add('c1',f.ell((0,1.3,-.08),(.2,.2,.13)),.06);f.paint('c2',np.maximum(np.abs(f.x)-.02-.06*(.9-f.y),np.maximum(-f.z,f.y-1.2)),['c1'])
    for i in range(3):f.add('brass',f.ell((.075,1.1-i*.15,.17+.03*i),(.02,.02,.015)),.003)
    f.add('belt',f.chain([(-.2,1.44,.02),(.0,1.2,.17),(.2,.95,.17)],[.02]*3,.02,flat=(1,1,1.5)),.01);f.add('belt',f.box((.24,.86,.16),(.1,.09,.04),rot=(0,.3,0),rd=.03),.01)
    limb(f,[(.22,1.34,.02),(.36,1.06,.12),(.31,1.04,.42)],'c1',cuff='c2');cane(f,.31,.44,.99)
    if up:limb(f,[(-.22,1.36,.02),(-.44,1.52,.1),(-.46,1.92,.16)],'c1',cuff='c2',fist=0)
    else:limb(f,[(-.22,1.34,.02),(-.38,1.06,.0),(-.28,.84,.16)],'c1',cuff='c2')
    with headat(f,1.64,.12,1.5) as g:
        plain(g,w=.98,jaw=(.095,.09,.1),nose=((.045,.122),(.0,.165),(-.028,.178)),nr=(.014,.024,.03),mouth=None,bags=1,browc='grey',bw=(.014,.02,.012),ears=1.3);g.paint('blush',g.ell((0,-.03,.18),(.03,.025,.04)),['skin'])
        g.add('grey',g.chain([(0,-.095,.1),(0,-.18,.13),(0,-.3,.14),(.01,-.42,.12)],[.08,.085,.062,.012],.05,flat=(1,1,1.3)),.02);g.shade(1-.2*(np.sin(g.x*95+np.sin(g.y*20))>.2),['grey'])
        for s in S:g.add('grey',g.chain([(0,-.052,.155),(s*.06,-.068,.145),(s*.11,-.05,.1)],[.016,.02,.008],.01),.01);g.add('grey',g.chain([(s*.125,.05,-.04),(s*.125,-.05,.02),(s*.09,-.12,.06)],[.035,.035,.03],.03),.02)
    return f
# ---- 8 a young lady in her best
def v8(up=0):
    f=fld(.68,2.65);dress(f,'c1',r=.5,rt=.16,nf=12,folds=.05,sz=.95,apron=None);torso(f,'c1',(.185,.19,.14),(.145,.2,.115));t=np.arctan2(f.x,f.z/.95);f.paint('c2',np.maximum(np.cos(t*12+.6)*-1+.72,f.y-.98),['c1']);f.paint('fc',np.abs(f.y-.1)-.05,['c1','c2'])
    f.add('band',f.cloth([(1.06,.165),(.99,.175)],th=.018,sz=.8),.01)
    for s in S:f.add('band',f.ell((s*.07,1.03,-.16),(.085,.055,.04),(0,0,s*.3)),.01);f.add('band',f.chain([(s*.03,1.0,-.17),(s*.08,.7,-.33)],[.03,.035],.01,flat=(1,1,1.6)),.01);f.add('c2',f.ell((s*.27,1.36,0),(.145,.14,.135)),.02)
    f.add('fc',f.tor((0,1.49,.01),.1,.032),.01);neck(f,r=.058)
    if up:
        limb(f,[(-.27,1.36,0),(-.47,1.58,.06),(-.48,1.98,.1)],'skin',r=(.07,.06,.052));limb(f,[(.27,1.36,0),(.47,1.6,.06),(.46,2.04,.1)],'skin',r=(.07,.06,.052));f.add('fc',f.chain([(.46,2.06,.1),(.55,2.2,.08),(.5,2.34,.06),(.6,2.42,.02)],[.03,.07,.06,.02],.02,flat=(1,1,2)),.01)
    else:limb(f,[(-.27,1.36,0),(-.35,1.1,.1),(-.04,1.08,.27)],'skin',r=(.07,.06,.052));limb(f,[(.27,1.36,0),(.35,1.1,.1),(.05,1.06,.28)],'skin',r=(.07,.06,.052));flowers(f,(.0,1.22,.32),.11,7,1)
    with headat(f,1.77,.02,1.5) as g:
        plain(g,w=.92,jaw=(.084,.092,.096),eye=(.018,.023),bw=(.006,.008,.004),nr=(.009,.013,.017),nw=.008,mouth=None,lips='lips');d=g.ell((0,.05,-.03),(.15,.15,.155));d=np.maximum(d,(g.z-.065)-(g.y-.02)*.4);g.add('hair',d,.01)
        for s in S:
            for i in range(3):g.add('hair',g.ell((s*(.135+.01*(i%2)),-.02-.055*i,.05),(.03,.034,.03)),.01)
        r=np.sqrt(g.x**2+(g.y-.03)**2);e=np.maximum(np.abs(g.z-.03+r*.15-.06*(g.y>0)*g.y)-.016,np.maximum(r-.245,.15-r));g.add('straw',np.maximum(e,-.1-g.y),.01);g.add('straw',np.maximum(g.ell((0,.05,-.05),(.17,.17,.16)),g.z+.0),.03);g.add('band',g.tor((0,.045,-.01),.172,.016,rot=(np.pi/2,0,0)),.006);flowers(g,(.14,.17,.02),.05,5)
    return f
# ---- 9 the merchant
def v9(up=0):
    f=fld(.82,2.65);legs(f,c='legs',sp=.14,r=.1,boot='dark');torso(f,'c1',(.27,.21,.19),(.3,.25,.25),belly=.1);skirt(f,'c1',bot=.52,r=.42,rt=.31,folds=.03,nf=8,sz=.95)
    f.paint('c2',np.maximum(np.maximum(np.abs(f.x)-.075,-f.z),f.y-1.5),['c1']);f.add('fur',f.cloth([(.58,.405),(.5,.42)],th=.035,sz=.95,folds=.03,nf=8),.02)
    for s in S:f.add('fur',f.chain([(s*.09,1.5,.02),(s*.15,1.38,.19),(s*.115,1.1,.345),(s*.11,.8,.36),(s*.12,.55,.37)],[.07,.06,.045,.042,.045],.03),.03)
    f.add('fur',f.tor((0,1.49,-.02),.16,.07),.03);f.add('belt',f.cloth([(.96,.35),(.9,.355)],th=.018,sz=.97),.01);f.add('brass',f.box((0,.93,.37),(.06,.05,.02),rd=.01),.005);f.add('brass',f.chain([(-.15,1.42,.19),(-.07,1.26,.33),(0,1.2,.36),(.07,1.26,.33),(.15,1.42,.19)],[.018]*5,.005),.004);f.add('brass',f.ell((0,1.165,.37),(.05,.05,.02)),.004);f.add('belt',f.ell((.33,.8,.18),(.085,.1,.07)),.01)
    if up:limb(f,[(.3,1.38,0),(.56,1.5,.05),(.56,1.95,.1)],'c1',r=(.12,.12,.11),cuff='fur')
    else:limb(f,[(.3,1.36,0),(.52,1.06,.06),(.2,1.0,.4)],'c1',r=(.12,.12,.1),cuff='fur')
    limb(f,[(-.3,1.36,0),(-.52,1.06,.06),(-.2,1.02,.4)],'c1',r=(.12,.12,.1),cuff='fur')
    with headat(f) as g:
        plain(g,w=1.1,jaw=(.135,.11,.118),jy=-.07,cheek=.058,nose=((.04,.125),(.0,.155),(-.02,.168)),nr=(.014,.024,.032),mouth=None);smile(g,y=-.1,w=.04);g.add('skin',g.ell((0,-.15,.05),(.11,.05,.09)),.05);crop(g,front=.02);g.add('hair',g.chain([(0,-.165,.13),(0,-.205,.14)],[.028,.01],.01),.01)
        for s in S:g.add('hair',g.chain([(s*.008,-.055,.16),(s*.055,-.066,.15),(s*.1,-.03,.128)],[.01,.011,.004],.01),.005)
        g.add('c1',g.ell((.035,.155,-.02),(.215,.07,.2),(0,0,-.22)),.02);g.add('fur',g.tor((0,.095,-.01),.14,.032),.01);g.add('fc',g.chain([(-.1,.16,.05),(-.17,.3,.0),(-.13,.4,-.1),(-.04,.42,-.2)],[.015,.04,.045,.01],.03,flat=(1.8,1,1)),.01)
    return f
# ---- 10 a lanky lad with a hood
def v10(up=0):
    f=fld(.66,2.75);legs(f,c='c2',sp=.085,r=.078,hip=1.0,top=.34);torso(f,'c1',(.19,.2,.135),(.155,.2,.115));skirt(f,'c1',bot=.68,r=.25,rt=.165,folds=.025,nf=8,sz=.85,hem=.03);belt(f,y=1.02,r=.175);neck(f,r=.058)
    f.add('hood',f.cloth([(1.6,.11),(1.5,.2),(1.36,.28),(1.27,.3)],th=.022,folds=.035,nf=9,sz=.85,hem=.09),.03)
    if up:limb(f,[(-.2,1.42,0),(-.43,1.6,.04),(-.46,2.02,.08)],'c1',r=(.08,.07,.06),fist=0);limb(f,[(.2,1.42,0),(.43,1.6,.04),(.44,2.02,.1)],'c1',r=(.08,.07,.06));p=(.44,2.08,.1)
    else:limb(f,[(-.2,1.42,0),(-.33,1.14,-.02),(-.2,.96,.14)],'c1',r=(.08,.07,.06));limb(f,[(.2,1.42,0),(.36,1.14,.08),(.3,1.2,.38)],'c1',r=(.08,.07,.06));p=(.3,1.26,.39)
    f.add('wax',f.cone((p[0],p[1]-.1,p[2]),(p[0],p[1]+.16,p[2]),.045,.043),.006);f.add('flame',f.chain([(p[0],p[1]+.24,p[2]),(p[0],p[1]+.34,p[2])],[.036,.008],.01),.003)
    with headat(f,1.8,.03,1.45) as g:
        plain(g,w=.9,jaw=(.08,.1,.094),jy=-.06,nose=((.045,.12),(.0,.16),(-.026,.17)),nr=(.012,.018,.022),mouth=None);smile(g,w=.045,open_=up)
        d=g.ell((0,.04,-.04),(.172,.19,.185));g.add('hood',d,.01);g.cut('hood',g.ell((0,.005,.13),(.115,.135,.17)),.02);g.add('hood',g.chain([(0,.17,-.1),(.02,.2,-.24),(.08,.05,-.33),(.1,-.2,-.3)],[.1,.06,.045,.02],.05),.05);g.add('hair',g.chain([(-.08,.11,.11),(0,.13,.125),(.07,.1,.118)],[.025,.03,.022],.02),.01)
    return f
COL['hood']='#4f7a36'
# ---- 11 the milkmaid
def v11(up=0):
    f=fld(.7,2.6);dress(f,'c1',r=.43,rt=.175,nf=9,apron='fb',aw=.17);torso(f,'fc',(.205,.19,.155),(.165,.2,.125));f.add('c1',f.cloth([(1.3,.205),(1.12,.178),(1.0,.185)],th=.02,sz=.8),.02);f.add('belt',f.chain([(-.04,1.27,.17),(.04,1.2,.168),(-.04,1.13,.165),(.04,1.06,.165)],[.009]*4,.004),.003)
    for s in S:f.add('c1',f.chain([(s*.12,1.28,.13),(s*.15,1.46,.0),(s*.12,1.28,-.13)],[.028]*3,.02),.02)
    neck(f,r=.06);limb(f,[(-.22,1.4,0),(-.4,1.14,.0),(-.2,.98,.18)],'fc',bare=1)
    if up:limb(f,[(.22,1.4,0),(.46,1.58,.05),(.46,2.0,.1)],'fc',bare=1,fist=0)
    else:limb(f,[(.22,1.4,0),(.44,1.16,.06),(.4,.86,.16)],'fc',bare=1)
    x=.42
    if not up:f.add('steel',f.cloth([(.66,.1),(.56,.13),(.3,.15),(.22,.13)],solid=True,c=(x,.18)),.01);f.add('steel',f.tor((x,.67,.18),.1,.02),.01);f.add('steel',f.chain([(x-.1,.66,.18),(x,.86,.18),(x+.1,.66,.18)],[.014]*3,.01),.004);f.add('fc',f.ell((x,.665,.18),(.085,.03,.085)),.004)
    with headat(f) as g:
        plain(g,w=.96,jaw=(.092,.092,.1),eye=(.018,.022),bw=(.007,.009,.005),nr=(.01,.015,.02),nw=.01,mouth=None,lips='lips');d=g.ell((0,.05,-.025),(.15,.148,.158));d=np.maximum(d,(g.z-.065)-(g.y-.02)*.4);g.add('hair',d,.01)
        P=[(-.06,.0,-.14),(-.15,-.1,-.06),(-.17,-.2,.06),(-.15,-.32,.13)]
        for i in range(7):
            u=i/6*3;j=min(int(u),2);a=np.array(P[j]);b=np.array(P[j+1]);q=a+(b-a)*(u-j);g.add('hair',g.ell(q,(.05-.003*i,.042,.05-.003*i)),.012)
        g.add('band',g.ell((-.15,-.36,.14),(.032,.025,.032)),.005);e=np.maximum(g.ell((0,.075,-.035),(.165,.15,.165)),np.maximum(.075-g.y+g.z*.15,g.z-.09));g.add('fc',e,.01);g.add('fc',g.tor((0,.085,-.03),.158,.02,rot=(.1,0,0)),.01)
    return f
for i in range(12):
    globals()[f'v{i}_up']=(lambda q:lambda:globals()[f'v{q}'](1))(i);T[f'v{i}']=T[f'v{i}_up']=1800 if i not in(4,5) else 1500
P=[f'v{i}{u}' for i in range(12) for u in('','_up')]
# ---- 12 the man with the ledger, who sells for life
COL.update(coat='#2c2634',coatd='#40344a',cover='#6a1a2c',page='#e6dcc4',pale='#cdbfa8',waist='#6a1a2c',inkl='#3a2c34')
def v12(up=0):
    f=fld(.66,3.05,(-.5,.72));legs(f,c='dark',sp=.085,r=.07,hip=1.0,boot='sole');torso(f,'coat',(.2,.24,.14),(.15,.24,.11));skirt(f,'coat',bot=.2,r=.36,rt=.155,folds=.05,nf=9,sz=.85,hem=.07,top=1.06,gap=[(1.06,.1),(.8,.32),(.2,.55)],solid=False,th=.022)
    f.paint('waist',np.maximum(np.abs(f.x)-.065*ss(.98,1.45,f.y)-.012,np.maximum(np.maximum(1.0-f.y,f.y-1.53),-f.z)),['coat'])
    for s in S:f.add('coatd',f.chain([(s*.11,1.56,-.02),(s*.13,1.44,.1),(s*.05,1.08,.145)],[.045,.04,.014],.02,flat=(1,1,1.6)),.012)
    for i in range(3):f.add('brass',f.ell((0,1.34-i*.1,.15-.01*i),(.014,.014,.01)),.002)
    f.add('pale',f.cone((0,1.45,-.01),(0,1.78,.03),.055,.055),.02);f.add('page',f.tor((0,1.56,.01),.075,.022),.005)
    for s in S:limb(f,[(s*.2,1.45,0),(s*.38,1.16,.1),(s*.2,1.14,.42)],'coat',r=(.075,.064,.056),cuff='page',hand='pale',big=.95)
    c=(0,1.2,.5);r=(.6,0,0)
    for s in S:f.add('cover',f.box((s*.14,1.18,.5),(.15,.018,.19),(.55,0,s*.12),.01),.004);f.add('page',f.box((s*.135,1.21,.495),(.135,.02,.17),(.55,0,s*.12),.01),.003)
    f.paint('inkl',np.maximum(np.abs(f.x)-.014,.3-f.z),['page'])
    with headat(f,1.9,.05,1.42) as g:
        face(g,skin='pale',w=.86,jaw=(.066,.115,.088),jy=-.078,chin=1,cheek=.03,nose=((.045,.118),(-.005,.178),(-.05,.192)),nr=(.012,.018,.013),nw=.01,bt=(.075,.1,.094),bw=(.009,.01,.004),eye=(.017,.013),white='iris',mouth=None,bags=1);g.add('mouth',g.chain([(-.055,-.085,.108),(0,-.112,.125),(.055,-.085,.108)],[.004,.008,.004],.01),.004)
        for s in S:g.add('grey',g.chain([(s*.108,.07,.0),(s*.112,-.03,.015),(s*.1,-.1,.02)],[.024,.022,.007],.02),.01)
        g.add('coat',g.cone((0,.13,-.01),(.015,.42,-.03),.125,.14),.01);g.cut('coat',g.box((0,.6,0),(.3,.1,.3)),.01);r=np.sqrt(g.x**2+(g.z+.01)**2);g.add('coat',np.maximum(np.abs(g.y-.125-.1*g.x*g.x*6)*.9-.014,r-.235),.01);g.add('waist',g.tor((0,.17,-.012),.128,.024),.005)
    return f
T['v12']=2200
