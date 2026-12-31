# What some of them ride, and the boats people sleep under in the Drowned Meadow. One unit is one metre, feet at 0, front is +z.
from com import *
from kit import *
COL=dict(wood='#7c5a3c',woodd='#553b29',woodl='#a27a50',iron='#4a4854',ironl='#7c7a88',soil='#4a3626',soill='#6a4e36',bone='#dccfae',sack='#a08a62',ice='#a4d8ea',icel='#e2f6fa',iced='#6aaccc',fish='#d8784a',rope='#c8b080',wick='#b8884a',wickd='#83592c',wickl='#d8ac68',cloth='#efe6d2',red='#a83240',plank='#8a6a4e',plankd='#5c4434',plankl='#a98662',paint='#3c6a78',dark='#33262a',net='#6a7a6c',lamp='#ffd978',snow='#f2f8fa')
T=dict(barrow=2000,bwheel=700,sledge=2600,linen=900,boat=3600)
def tray(f,h,off=0): # wide at the top, higher in front
    u=np.clip((f.y-.36)/.4,-.2,1.3);w=.27+.15*u-off;a=-.42-.14*u+off;b=.36+.3*u-off;top=.74+.1*ss(-.2,.6,f.z)
    return np.maximum.reduce([np.abs(f.x)-w,a-f.z,f.z-b,(.36+off)-f.y,f.y-(top if off==0 else 9)])*.86
def barrow():
    f=F((-.62,-.03,-1.45),(.62,1.12,.98),.0165);f.add('wood',tray(f,0),.01);f.cut('wood',tray(f,0,.055),.01)
    for s in S:
        f.add('woodd',f.chain([(s*.14,.27,.66),(s*.24,.34,.1),(s*.33,.44,-.62),(s*.36,.56,-1.3)],[.032,.036,.036,.03],.02),.01);f.add('woodl',f.cone((s*.355,.535,-1.13),(s*.365,.565,-1.36),.042,.038),.01)
        f.add('woodd',f.chain([(s*.31,.4,-.36),(s*.35,.02,-.44)],[.036,.03],.01),.02);f.add('iron',f.cone((s*.12,.25,.68),(s*.17,.3,.45),.026,.026),.008)
        for z in(-.34,.32):f.add('iron',f.box((s*.36,.56,z),(.09,.24,.03),(0,0,-s*.36),.01),.004)
        for z in(-.34,.32):
            for y in(.45,.66):f.add('ironl',f.ell((s*(.33+.36*(y-.45)+.04),y,z),(.022,.022,.022)),.003)
    f.add('iron',f.cone((-.17,.27,.68),(.17,.27,.68),.022,.022),.004)
    f.add('soil',np.maximum(f.ell((0,.52,.0),(.4,.2,.56)),tray(f,0,.05)),.02);f.shade(1-.3*ss(.0,.8,np.sin(f.x*37)*np.sin(f.z*31+f.x*9)),['soil'])
    # what he picked up on the way
    f.add('bone',f.chain([(.2,.72,.38),(.3,.9,.56)],[.03,.026],.01),.01)
    for q in(-1,1):f.add('bone',f.ell((.31+q*.022,.92,.58-q*.02),(.032,.034,.032)),.012)
    f.add('bone',f.ell((-.17,.75,.42),(.1,.095,.115)),.02);f.add('bone',f.box((-.165,.69,.5),(.055,.04,.05),rd=.02),.03)
    for q in S:f.add('dark',f.ell((-.165+q*.042,.75,.523),(.024,.028,.024)),.003)
    f.add('sack',f.ell((0,.66,-.24),(.29,.085,.24)),.03);f.shade(1-.22*ss(.2,.9,np.sin(f.x*60)*np.sin(f.z*60)),['sack'])
    p=np.abs(((f.y-.36)/.13)%1-.5);f.paint('woodd',np.maximum(p-.055,-(f.y-.4)),['wood']);f.shade(1-.2*ss(.2,.9,np.sin(f.z*24+f.y*50+f.x*4)*np.sin(f.y*31)),['wood','woodd']);return f
def bwheel():
    f=F((-.1,-.33,-.33),(.1,.33,.33),.0125);r=(0,0,np.pi/2);f.add('woodl',f.tor((0,0,0),.235,.04,r),.01);f.add('iron',f.tor((0,0,0),.285,.024,r),.004)
    for i in range(6):a=i*np.pi/3;f.add('wood',f.cone((0,0,0),(0,np.cos(a)*.23,np.sin(a)*.23),.03,.024),.02)
    f.add('ironl',f.cone((-.075,0,0),(.075,0,0),.055,.055),.01);return f
def sledge():
    f=F((-.62,-.03,-1.12),(.62,1.42,1.42),.0185)
    for s in S:
        f.add('woodd',f.chain([(s*.4,.05,-1.0),(s*.4,.045,.2),(s*.4,.07,.85),(s*.39,.26,1.18),(s*.37,.52,1.24),(s*.34,.6,1.12)],[.04,.042,.042,.04,.036,.03],.04),.01);f.add('ironl',f.chain([(s*.4,.012,-1.0),(s*.4,.01,.3),(s*.4,.035,.86)],[.024,.024,.02],.02),.006)
        for z in(-.8,-.2,.42):f.add('wood',f.chain([(s*.4,.07,z),(s*.36,.3,z)],[.034,.032],.01),.015)
        f.add('wood',f.chain([(s*.35,.31,-.95),(s*.35,.31,.95),(s*.34,.5,1.14)],[.036,.036,.03],.03),.012)
        f.add('woodl',f.chain([(s*.34,.3,-.86),(s*.34,.8,-.94),(s*.31,1.2,-1.02)],[.034,.032,.03],.03),.02)
    f.add('woodl',f.cone((-.34,1.21,-1.02),(.34,1.21,-1.02),.036,.036),.03);f.add('wood',f.cone((-.34,.56,1.15),(.34,.56,1.15),.03,.03),.02)
    for i in range(9):z=-.9+i*.215;f.add('wood' if i%2 else 'woodl',f.box((0,.345,z),(.41,.022,.09),(0,.02*np.sin(i*3),.02*np.sin(i*5)),.01),.004)
    # the last block he cut. There is something in it
    b=f.box((0,.7,.42),(.31,.33,.4),(.0,.08,.0),.05);n=.022*np.sin(f.x*9+f.y*5)*np.sin(f.z*8-f.y*7);f.add('ice',b+n,.01);f.cut('ice',f.box((.33,1.05,.8),(.12,.12,.12),(.6,.5,.3),.01),.01);f.cut('ice',f.box((-.34,1.04,.05),(.1,.09,.12),(.4,-.5,.6),.01),.01)
    f.paint('iced',np.minimum(f.y-.52,9),['ice']);f.paint('icel',.985-f.y,['ice'])
    for z in(.2,.64):f.add('rope',np.maximum(np.abs(f.box((0,.7,.42),(.345,.365,.44),(0,.08,0),.05))-.018,np.abs(f.z-z)-.026),.004);
    f.add('rope',f.ell((.05,1.09,.42),(.07,.05,.06)),.02);f.add('rope',f.cone((.03,1.07,.2),(.06,1.07,.64),.022,.022),.02)
    f.add('snow',f.ell((.24,.4,-.28),(.15,.05,.18)),.04);f.add('snow',f.ell((-.2,.39,-.62),(.17,.04,.15)),.04)
    f.shade(1-.2*ss(.2,.9,np.sin(f.z*18+f.y*43)*np.sin(f.x*35)),['wood','woodl','woodd']);return f
def linen():
    # the washing, pushed up against the side all round so there is room for somebody in the middle
    f=F((-.78,.1,-.78),(.84,.92,.78),.0185);a=np.arctan2(f.x,f.z)
    for i in range(11):q=i*TAU/11;r=.5+.03*np.sin(i*4);f.add('red' if i in(3,8) else 'cloth',f.ell((np.sin(q)*r,.63+.045*np.sin(i*2.7),np.cos(q)*r),(.17,.1,.17)),.03)
    f.add('cloth',f.cloth([(.6,.46),(.3,.42)],solid=True),.02);f.add('cloth',f.chain([(.4,.7,.42),(.55,.735,.52),(.6,.5,.565)],[.08,.06,.075],.05),.04)
    f.shade(1-.2*ss(.1,.9,np.sin(a*19+f.y*12)),['cloth','red']);return f
TAU=np.pi*2
def boat():
    # tipped up on its side and held there with its own oars. Somebody sleeps in it: the open side is the front
    f=F((-1.82,-.03,-1.0),(1.82,1.7,1.12),.0245);c,s=np.cos(1.02),np.sin(1.02);Y=f.y-.44;Z=f.z+.1;u=-(Y*(-s)+Z*c);v=Y*c+Z*s  # u: out through the bottom of the boat, v: across it
    x=f.x/1.66;R=np.power(np.clip(1-np.abs(x)**2.3,0,1),.62)+1e-3;b=.72*R;h=.6*np.power(R,.8);an=np.arctan2(u/h,v/b);rr=np.sqrt((v/b)**2+(u/h)**2);st=(an/np.pi*8)%1
    d=(rr-1-.045*st)*np.minimum(b,h);sh=np.maximum(np.abs(d+.028)-.036,-u-.02);sh=np.maximum(sh,np.abs(f.x)-1.64)*.72;f.add('plank',sh,.01)
    f.paint('plankd',st-.2,['plank']);f.paint('paint',np.maximum(u-.17,np.maximum(-(d+.02),-(u+.03)))-0,['plank'])
    def P(X,U,Vv):return (X,.44+(U*s+Vv*c),-.1+(-U*c+Vv*s))
    pts=[];
    for i in range(13):
        q=-1.62+i*.27;r=max(1-abs(q/1.66)**2.3,0)**.62;pts.append((q,r))
    for w in S:f.add('plankl',f.chain([P(q,.0,w*.72*r) for q,r in pts],[.045]*13,.02),.012)
    f.add('plankd',f.chain([P(q,.6*max(r,.02)**.8+.03,0) for q,r in pts],[.04]*13,.03),.02)
    for q in(-1.62,1.62):f.add('plankd',f.chain([P(q,.05,0),P(q*1.04,-.16,0)],[.06,.045],.02),.02)
    for q in(-.75,0,.75):
        r=max(1-abs(q/1.66)**2.3,0)**.62;f.add('plankl',f.cone(P(q,.1,-.66*r),P(q,.1,.66*r),.05,.05,None),.01)
    # the oars
    for w in S:a=(w*1.0,.0,.92);e=(w*.66,1.0,.14);f.add('woodl',f.cone(a,e,.034,.03),.01);f.add('woodl',f.ell((w*.63,1.17,.0),(.1,.2,.04),(.35,0,w*.2)),.03)
    # what is in it
    f.add('sack',f.chain([(-.6,.13,.12),(.62,.13,.12)],[.12,.12],.03,(1,1,.62)),.03);f.add('red',f.chain([(-.1,.17,.16),(.62,.17,.16)],[.125,.125],.03,(1,1,.6)),.02);f.add('cloth',f.ell((-.62,.24,.1),(.19,.09,.17)),.02)
    f.add('net',f.chain([(1.15,.75,.32),(1.22,.42,.42),(1.1,.1,.5),(1.35,.05,.6)],[.05,.09,.13,.07],.08),.06)
    f.shade(1-.24*ss(.1,.9,np.sin(f.x*9+st*5)*np.sin(f.x*31+an*7)),['plank','plankd','plankl','paint']);f.shade(1-.3*ss(.2,.8,np.sin(f.x*50+f.y*40)*np.sin(f.y*50-f.x*30)),['net']);f.shade(np.where(u<h*.0+.0,1,1),['plank']);return f
P=['barrow','bwheel','sledge','linen','boat']
