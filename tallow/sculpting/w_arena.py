# What stands round the big fights. One unit is about four metres, feet at 0.
from com import *
from kit import *
from w_giant import drip,TAU_
COL=dict(bark='#6a4a34',barkd='#3e2a22',moss='#7f8c3c',bell='#d8982e',bone='#e4dccc',boned='#b0a08a',wood='#5a4638',iron='#3a3848',rope='#a08a60',brick='#7a4a40',brickd='#4a2c2c',glow='#ff9a34',hot='#ffe27a',petal='#8a3a5a',petall='#c86a80',stem='#4a5a3a',white='#efe6d8',iris='#e8b03a',ink='#1e1420',stone='#b0a890',stoned='#7c7466',red='#a83040',page='#e8dcc0',cover='#6a3040',cover2='#3a4a6a',gold='#d8982e',cap='#4a5a9a',capl='#8ab8d8',gill='#c8e8d8',lamp='#fff0a8',skull='#e4dccc')
T=dict(arch=2600,antler=1700,wreck=2200,stack=1900,eye=1900,crook=1700,bust=2600,books=1700,shroom=1900,wheel=2600,vat=2600)
def arch():
    # two trees that have grown into a church window
    f=F((-1.25,-.03,-.5),(1.25,2.95,.5),.0235)
    for s in S:
        f.add('bark',f.chain([(s*1.0,0,0),(s*.86,.6,.02),(s*.84,1.3,0),(s*.62,2.0,0),(s*.24,2.5,.0),(-s*.05,2.75,.0)],[.3,.19,.15,.13,.1,.05],.08),.08)
        f.add('bark',f.chain([(s*.84,1.2,0),(s*.52,1.55,.03),(s*.24,1.75,.02),(0,2.1,.0)],[.07,.055,.05,.04],.05),.06)
        for a,l in((.4,.5),(2.2,.42),(4.0,.5)):f.add('bark',f.chain([(s*.98,.3,0),(s*1.0+np.sin(a)*l*.55,.02,np.cos(a)*l*.8)],[.13,.05],.05),.1)
        for x,y,z,k in((.98,1.5,.1,.5),(.7,2.2,.05,.45),(1.02,.9,.1,.4)):f.add('barkd',f.chain([(s*x,y,z),(s*(x+.2*k),y+.35*k,z),(s*(x+.3*k),y+.7*k,z-.05)],[.05,.03,.012],.03),.04)
    for x in(-.5,-.2,.16,.46):f.add('barkd',f.chain([(x,2.3-abs(x)*.6,0),(x*1.05,1.95-abs(x)*.7,.02)],[.022,.012],.01),.02)
    f.add('rope',f.cone((0,2.1,0),(0,1.5,0),.018,.018),.004);f.add('bell',f.cloth([(1.52,.03),(1.46,.12),(1.3,.16),(1.12,.25)],solid=True),.01);f.add('barkd',f.ell((0,1.09,0),(.05,.06,.05)),.004)
    n=np.sin(f.x*17+f.y*3)*np.sin(f.z*21+f.y*2);f.shade(1-.3*ss(.2,.9,n),['bark']);f.paint('moss',.22-(f.z*.5+np.sin(f.x*9)*np.sin(f.y*7)*.14+(f.y<1.4)*.02),['bark']);return f
def antler():
    f=F((-.9,-.03,-.55),(.9,2.7,.55),.0215);f.add('bone',f.chain([(-.35,-.05,0),(-.42,.5,.02),(-.25,1.15,.05),(.1,1.75,.02),(.42,2.5,-.08)],[.2,.15,.125,.095,.02],.08),.08)
    for a,b,c,r in(((-.4,.55,.02),(-.72,.85,.14),(-.72,1.35,.2),.085),((-.25,1.15,.05),(-.5,1.55,-.02),(-.45,2.15,-.12),.08),((-.1,1.4,.05),(.3,1.45,.25),(.55,1.85,.3),.07),((.1,1.75,.02),(-.1,2.15,.05),(-.05,2.55,.0),.06),((.25,2.1,-.03),(.6,2.15,-.05),(.75,2.5,-.1),.045)):f.add('bone',f.chain([a,b,c],[r,r*.75,.015],.05),.07)
    for a in range(5):q=a*1.3;f.add('boned',f.chain([(-.36,.1,0),(-.36+np.sin(q)*.4,.0,np.cos(q)*.38)],[.13,.05],.04),.09)
    f.paint('moss',np.sin(f.x*13)*np.sin(f.y*9+1)*np.sin(f.z*15)-.0*f.x-.35+ss(.1,1.6,f.y)*1.0,['bone']);f.paint('boned',f.y-.25,['bone']);return f
def wreck():
    # the ribs of something that came in too close
    f=F((-1.25,-.03,-.95),(1.25,2.3,.95),.0225);f.add('wood',f.chain([(-1.1,.16,0),(-.3,.08,0),(.6,.12,0),(1.1,.5,0)],[.1,.12,.12,.09],.05),.05)
    for i,x in enumerate((-.85,-.48,-.1,.28,.66)):
        for s in S:h=(1.35+.6*np.sin(i*1.2+.6))*(1 if s<0 else .75-.12*(i%2));f.add('wood',f.chain([(x,.1,0),(x+.02,.25,s*.5),(x+.04,.7*h/1.4,s*.78),(x+.06,h,s*.66)],[.085,.08,.07,.045],.05),.05)
    f.add('wood',f.chain([(1.05,.4,0),(1.1,1.3,.02),(1.0,2.2,0)],[.1,.09,.06],.05),.05)
    for y,z in((.42,-.66),(.72,-.78)):f.add('barkd',f.box((-.15,y,z),(.78,.085,.03),(0,0,.04),.02),.02)
    f.add('rope',f.chain([(1.03,1.9,0),(.4,1.25,-.2),(-.1,1.2,-.7)],[.018]*3,.02),.01)
    f.paint('moss',np.sin(f.x*11)*np.sin(f.y*13)*np.sin(f.z*9)*.4+f.y-.42,['wood']);return f
def stack():
    f=F((-.62,-.03,-.62),(.62,2.75,.62),.0215);f.add('brick',f.cloth([(2.5,.26),(1.6,.3),(.8,.37),(0,.5)],solid=True),.03);f.add('brick',f.tor((0,2.5,0),.27,.075),.03);f.add('brick',f.tor((0,1.62,0),.31,.05),.03);f.cut('brick',f.cone((0,2.3,0),(0,2.9,0),.19,.19),.02)
    f.add('hot',f.ell((0,2.36,0),(.2,.12,.2)),.004);f.cut('brick',f.ell((0,.36,.46),(.21,.27,.2)),.02);f.add('glow',f.ell((0,.32,.28),(.2,.24,.1)),.004);f.add('hot',f.ell((0,.24,.33),(.12,.12,.08)),.004)
    for i in range(3):f.add('iron',f.cone((-.12+i*.12,.1,.45),(-.12+i*.12,.6,.42),.018,.018),.004)
    for y in(.95,2.05):f.add('iron',f.tor((0,y,0),np.interp(y,[0,.8,1.6,2.5],[.5,.37,.3,.26])+.012,.026),.004)
    t=np.arctan2(f.x,f.z);r=np.floor(f.y/.13);b=np.minimum(np.abs((f.y/.13)%1-.5)*-1+.5,np.abs(((t*2.9+r*.5)%1)-.5)*-1+.5);f.paint('brickd',b-.09,['brick']);return f
def eye():
    f=F((-.95,-.03,-.75),(.95,2.75,.85),.0215);f.add('stem',f.chain([(.05,0,0),(-.18,.6,-.05),(-.1,1.25,-.12),(.02,1.75,-.1)],[.14,.1,.085,.09],.06),.06)
    for a,l,y in((.6,.75,.35),(2.4,.65,.5),(4.4,.8,.3),(5.4,.6,.62)):d=np.array([np.sin(a),0,np.cos(a)]);f.add('stem',f.chain([(-.1,y,0),tuple(np.array([-.1,y+.22,0])+d*l*.5),tuple(np.array([-.1,y+.02,0])+d*l)],[.05,.075,.012],.04,(1,1.6,1)),.04)
    c=np.array([0,2.0,.02])
    for i in range(11):a=i*TAU_/11;r=.62+.07*np.sin(i*2.3);p=c+np.array([np.sin(a)*.26,np.cos(a)*.26,-.08]);q=c+np.array([np.sin(a)*r,np.cos(a)*r,-.02+.1*np.sin(i*3)]);f.add('petal' if i%2 else 'petall',f.chain([p,(p+q)/2,q],[.1,.12,.035],.05,(1,1,1.7)),.03)
    f.add('petal',f.ell(c+[0,0,-.08],(.34,.34,.2)),.05);f.add('white',f.ell(c+[0,0,.06],(.27,.27,.24)),.006);f.add('iris',f.ell(c+[.02,-.03,.235],(.14,.14,.09)),.004);f.add('ink',f.ell(c+[.025,-.035,.305],(.045,.1,.03)),.003)
    f.add('petal',f.chain([c+[-.27,.02,.18],c+[0,.17,.27],c+[.27,.02,.18]],[.045,.055,.045],.05),.03);return f
def crook():
    # a shepherd's crook as tall as a house, and what he hangs from it
    f=F((-.75,-.03,-.6),(1.1,2.95,.6),.0225);f.add('wood',f.chain([(0,0,0),(.02,1.0,.02),(-.02,2.0,0),(.05,2.45,0),(.3,2.75,0),(.65,2.68,0),(.8,2.35,0),(.62,2.12,0)],[.13,.1,.085,.08,.075,.07,.06,.035],.05),.04)
    for y in(.8,1.6):f.add('rope',f.tor((0,y,.01),.115,.03),.01)
    f.add('rope',f.cone((.79,2.32,0),(.79,1.6,0),.014,.014),.004);f.add('iron',f.cloth([(1.62,.03),(1.52,.15),(1.48,.16)],c=(.79,0),solid=True),.01);f.add('iron',f.cloth([(1.15,.14),(1.08,.16)],c=(.79,0),solid=True),.01);f.add('hot',f.ell((.79,1.31,0),(.1,.16,.1)),.004)
    for i in range(4):a=i*1.57+.78;f.add('iron',f.cone((.79+np.sin(a)*.13,1.12,np.cos(a)*.13),(.79+np.sin(a)*.13,1.5,np.cos(a)*.13),.014,.014),.004)
    for x,z,y,k,a in((.3,.25,.12,1,.5),(-.3,.28,.12,1.05,-.4),(.05,.42,.1,.9,.1),(-.05,.1,.3,1,.9),(-.42,-.12,.11,1,-1.4),(.42,-.12,.11,1,1.5),(.16,.3,.33,.85,.3)):
        d=np.array([np.sin(a),0,np.cos(a)]);t=np.array([np.cos(a),0,-np.sin(a)]);c=np.array([x,y,z]);f.add('skull',f.ell(c,(.13*k,.12*k,.13*k)),.02);f.add('skull',f.cone(c+d*.08,c+d*.24*k-[0,.05,0],.075*k,.05*k),.03)
        for s in S:f.add('ink',f.ell(c+d*.1*k+t*s*.06*k+[0,.03,0],(.03*k,.034*k,.03*k)),.003);f.add('boned',f.chain([c+t*s*.1*k+[0,.06,0],c+t*s*.2*k+[0,.08,0]-d*.08,c+t*s*.24*k-[0,.02,0]+d*.0],[.04*k,.034*k,.012*k],.02),.01)
    return f
def bust():
    # himself, in stone, a little larger than life
    f=F((-.95,-.03,-.7),(.95,2.95,.75),.0235);f.add('stoned',f.box((0,.22,0),(.62,.24,.5),rd=.03),.02);f.add('stoned',f.box((0,.5,0),(.52,.08,.42),rd=.02),.02);f.add('gold',f.box((0,.26,.5),(.3,.11,.02),rd=.01),.004)
    f.add('stone',f.ell((0,1.0,.0),(.42,.42,.36)),.08);f.add('stone',f.cone((-.38,1.3,-.03),(.38,1.3,-.03),.15,.15),.12);f.add('stone',f.cone((0,1.3,0),(0,1.55,.03),.16,.14),.05)
    f.add('stone',f.chain([(.42,1.3,0),(.66,1.6,.16),(.62,2.1,.3),(.6,2.4,.34)],[.13,.11,.09,.06],.05),.05);f.add('stone',f.chain([(-.42,1.3,0),(-.6,.98,.12),(-.3,.92,.36)],[.13,.11,.08],.05),.05)
    f.add('stone',f.ell((0,1.78,.04),(.23,.26,.24)),.05);f.add('stone',f.ell((0,1.76,.28),(.055,.07,.07)),.03)
    for s in S:f.add('stone',f.chain([(s*.02,1.66,.27),(s*.14,1.64,.25),(s*.22,1.72,.18)],[.045,.045,.015],.03),.02);f.cut('stone',f.ell((s*.09,1.84,.25),(.045,.03,.04)),.01);f.add('ink',f.ell((s*.09,1.84,.22),(.045,.028,.035)),.003)
    f.add('stone',f.cloth([(1.98,.36),(1.95,.36)],solid=True,c=(0,.02)),.02);f.add('stone',f.cloth([(2.5,.25),(2.2,.23),(1.96,.235)],solid=True,c=(0,.02)),.02);f.add('red',f.cloth([(2.09,.25),(2.0,.25)],solid=True,c=(0,.02)),.004)
    f.add('red',f.chain([(-.36,1.28,.18),(0,1.02,.37),(.3,.74,.32)],[.05]*3,.02),.004);n=np.sin(f.x*23+np.sin(f.y*11)*2)*np.sin(f.y*19+f.z*9);f.paint('stoned',np.abs(n)-.05,['stone']);return f
def books():
    f=F((-.7,-.03,-.62),(.7,2.75,.62),.0225);y=0;C=['cover','cover2','red','cover2','cover','red','cover2','cover','cover2','red','cover']
    for i,c in enumerate(C):
        h=.13+.05*np.sin(i*2.7)**2;w=.5-.02*i+.06*np.sin(i*3.1);d=.38-.01*i;r=(0,np.sin(i*1.9)*.45,0);o=(np.sin(i*2.3)*.07,y+h,np.cos(i*1.7)*.05);f.add('page',f.box(o,(w-.03,h*.72,d-.03),r,.01),.002);f.add(c,f.box((o[0],y+h*.16,o[2]),(w,h*.17,d),r,.012),.002);f.add(c,f.box((o[0],y+h*1.84,o[2]),(w,h*.17,d),r,.012),.002)
        a=r[1];q=np.array([-np.cos(a)*w,0,np.sin(a)*w]);f.add(c,f.box((o[0]+q[0],o[1],o[2]+q[2]),(.035,h,d),r,.03),.002);y+=2*h
    f.shade(1-.0*f.x);return f
def vat():
    # a cauldron taller than a man, with a hook over it and somebody's sack on the hook
    f=F((-.95,-.03,-.85),(.95,2.95,.85),.0225);f.add('brick',f.cloth([(.5,.6),(.3,.66),(0,.72)],solid=True),.03);f.cut('brick',f.ell((0,.24,.7),(.24,.24,.24)),.02);f.add('glow',f.ell((0,.22,.52),(.22,.2,.08)),.004);f.add('hot',f.ell((0,.15,.57),(.14,.1,.06)),.004)
    for i in range(3):f.add('iron',f.cone((-.13+i*.13,.05,.68),(-.13+i*.13,.44,.67),.018,.018),.004)
    f.add('iron',f.cloth([(1.42,.68),(1.3,.62),(1.0,.68),(.7,.66),(.48,.5)],solid=True),.04);f.add('iron',f.tor((0,1.42,0),.67,.055),.03);f.cut('iron',f.cone((0,1.36,0),(0,1.6,0),.58,.58),.02);f.add('page',f.ell((0,1.34,0),(.6,.06,.6)),.01)
    for a,r,k in((.4,.3,.09),(2.2,.38,.12),(4.0,.25,.08),(5.2,.44,.07)):f.add('page',f.ell((np.sin(a)*r,1.38,np.cos(a)*r),(k,k*.7,k)),.03)
    for a in(.5,1.4,-.4):f.add('page',f.chain([(np.sin(a)*.68,1.44,np.cos(a)*.68),(np.sin(a)*.73,1.2,np.cos(a)*.73),(np.sin(a)*.72,.95+.15*np.sin(a*5),np.cos(a)*.72)],[.05,.045,.055],.03),.03)
    for s in S:f.add('wood',f.chain([(s*.84,0,-.2),(s*.8,1.5,-.2),(s*.74,2.75,-.2)],[.085,.075,.07],.03),.03);f.add('wood',f.cone((s*.76,2.2,-.2),(s*.36,2.7,-.2),.045,.045),.03)
    f.add('wood',f.cone((-.9,2.74,-.2),(.9,2.74,-.2),.075,.075),.03);f.add('iron',f.cone((.1,2.72,-.05),(.1,2.5,.02),.02,.02),.004);f.add('iron',f.tor((.1,2.44,.02),.065,.022),.01)
    f.add('rope',f.chain([(.1,2.34,.02),(.1,2.12,.02),(.11,1.85,.02),(.1,1.62,.02)],[.05,.12,.17,.1],.05),.04)
    for y,r in((2.2,.115),(1.98,.16),(1.76,.17)):f.add('barkd',f.tor((.1,y,.02),r,.018),.006)
    t=np.arctan2(f.x,f.z);r=np.floor(f.y/.13);b=np.minimum(np.abs((f.y/.13)%1-.5)*-1+.5,np.abs(((t*4.1+r*.5)%1)-.5)*-1+.5);f.paint('brickd',b-.09,['brick']);return f
def shroom():
    f=F((-.95,-.03,-.95),(.95,2.55,.95),.0235);f.add('gill',f.chain([(.1,0,0),(-.05,.6,.03),(.02,1.3,0),(0,1.75,0)],[.24,.15,.13,.17],.06),.06);d=f.ell((0,1.72,0),(.86,.62,.86));d=np.maximum(d,1.68+.05*np.sin(np.arctan2(f.x,f.z)*7)-f.y);f.add('cap',d,.02);f.add('gill',f.ell((0,1.7,0),(.78,.06,.78)),.01)
    for a,r,y in((.3,.4,2.2),(1.6,.55,2.05),(2.8,.35,2.24),(4.0,.58,2.03),(5.2,.48,2.13),(.9,.72,1.87),(3.4,.74,1.86)):f.add('lamp',f.ell((np.sin(a)*r,y,np.cos(a)*r),(.1,.055,.1)),.004)
    for i in range(9):a=i*.7;f.add('gill',f.cone((np.sin(a)*.6,1.68,np.cos(a)*.6),(np.sin(a)*.62,1.36-.1*(i%3),np.cos(a)*.62),.018,.01),.01);f.add('lamp',f.ell((np.sin(a)*.62,1.34-.1*(i%3),np.cos(a)*.62),(.035,.045,.035)),.003)
    for x,z,h,r in((.5,.3,.5,.22),(-.45,.4,.38,.18),(-.3,-.5,.6,.24)):f.add('gill',f.cone((x*.8,0,z*.8),(x,h,z),.07,.05),.04);e=np.maximum(f.ell((x,h,z),(r,r*.8,r)),h-f.y);f.add('capl',e,.01)
    return f
def wheel():
    f=F((-1.3,-.03,-.4),(1.3,2.95,.4),.0235);c=(0,1.62,0)
    for z in(-.16,.16):
        f.add('red',f.tor((0,1.62,z),1.05,.045,(np.pi/2,0,0)),.01);f.add('gold',f.tor((0,1.62,z),.62,.03,(np.pi/2,0,0)),.01)
        for i in range(8):a=i*TAU_/8;f.add('wood',f.cone((0,1.62,z),(np.sin(a)*1.05,1.62+np.cos(a)*1.05,z),.032,.028),.01)
        for s in S:f.add('wood',f.cone((0,1.62,z*2),(s*.62,0,z*2.1),.06,.075),.02)
    f.add('iron',f.cone((0,1.62,-.36),(0,1.62,.36),.07,.07),.01)
    for i in range(8):a=i*TAU_/8+.39;x,y=np.sin(a)*1.05,1.62+np.cos(a)*1.05;f.add('iron',f.cone((x,y,-.17),(x,y,.17),.02,.02),.004);f.add('cover2' if i%2 else 'gold',f.box((x,y-.17,0),(.11,.075,.14),rd=.04),.006);f.add('lamp',f.ell((np.sin(a+.39)*1.05,1.62+np.cos(a+.39)*1.05,.2),(.04,.04,.03)),.003)
    return f
P=['arch','antler','wreck','stack','eye','crook','bust','books','shroom','wheel','vat']
