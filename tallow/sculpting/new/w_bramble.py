# Bramble: a stump that walked out of the wood, with the girl it kept still looking out
from com import *
HS=1.12
T=dict(trunk=3000,head=1800,hair=2300)
COL=dict(boot='#54402f',sole='#2c2019',legs='#54402f',tunic='#6a523c',bark='#6a523c',barkl='#8c7050',barkd='#392a21',moss='#6e8c3a',mossl='#94ac4c',ring='#c8a470',ringd='#94703f',hole='#1c1412',sleeve='#6a523c',skin='#e4d8c0',skind='#b4a488',neck='#1c1412',white='#f4f2e4',iris='#3c6a38',brow='#6a5a40',mouth='#6a3a38',hair='#392a21',shroom='#c4642c',gill='#ecd8b0')
def barky(f,on,n=13,y=None,a0=0):
    a=np.arctan2(f.x,f.z)+a0;t=a*n+2.2*np.sin(f.y*7+a*2)+f.y*4;f.shade(1-.38*ss(.35,.95,np.sin(t)),on);return a,t
def mossy(f,rng,P,k=.03):
    for (x,y,z,r) in P:
        for i in range(7):b=i*.9;f.add('moss' if i%3 else 'mossl',f.ell((x+np.sin(b)*r*.7,y+.012*(i%2),z+np.cos(b)*r*.7),(r*.5,r*.34,r*.5)),.02)
        f.add('moss',f.ell((x,y,z),(r*.8,r*.4,r*.8)),k)
def trunk():
    f=Trunk(h=.0115,lo=(-.66,.04,-.62),hi=(.66,1.74,.62));y=f.y;a=np.arctan2(f.x,f.z)
    f.add('bark',f.cloth([(1.66,.31),(1.4,.35),(1.05,.34),(.75,.37),(.45,.47),(.2,.56)],solid=True,sz=.94),.04);f.g['bark']+=(.034*np.sin(a*7+1+y*2)+.016*np.sin(a*15+y*5));f.cut('bark',f.cloth([(.5,.36),(.0,.46)],solid=True,sz=.94),.03)
    for i in range(9):b=i/9*6.283+.2;o=np.array([np.sin(b),0,np.cos(b)*.94]);f.add('bark',f.chain([o*.36+[0,.72,0],o*.47+[0,.42,0],o*.57+[0,.16,0]],[.09,.085,.045],.04),.05)
    f.cut('bark',f.ell((0,1.72,.12),(.21,.24,.4)),.05);barky(f,['bark']);f.paint('barkl',np.sin(a*7+1+y*2)*-1-.78,['bark'])
    # a knot, a scar where a branch was
    f.add('bark',f.tor((-.2,.98,.31),.075,.032,(1.4,0,.5)),.03);f.paint('barkd',f.ell((-.2,.98,.32),(.06,.06,.08)),['bark']);f.add('bark',f.chain([(.3,1.12,-.12),(.46,1.24,-.16)],[.09,.075],.03),.05);f.add('ring',f.ell((.485,1.26,-.17),(.03,.062,.062),(0,.3,.6)),.004)
    mossy(f,None,[(.3,1.5,-.12,.17),(-.3,1.52,-.1,.18),(-.38,.62,.2,.13),(.02,1.5,-.34,.17),(.4,.5,-.24,.13)])
    for x,h,z,r in((.36,.94,.16,.12),(.4,.8,.1,.095),(.33,.7,.24,.075)):f.add('shroom',np.maximum(f.ell((x,h,z),(r,r*.5,r)),h-f.y),.004);f.add('gill',f.ell((x,h-.004,z),(r*.88,r*.2,r*.88)),.003)
    return f
def leg():
    f=Leg();f.add('legs',f.chain([(0,.0,0),(0,-.4,0),(0,-.76,0)],[.13,.11,.1],.03),.03);f.g['legs']+=.012*np.sin(np.arctan2(f.x,f.z)*7+f.y*9)
    for i in range(5):b=(i-2)*.62;f.add('boot',f.chain([(0,-.76,0),(np.sin(b)*.09,-.81,np.cos(b)*.11),(np.sin(b)*.14,-.835,np.cos(b)*.21)],[.08,.048,.016],.03),.03)
    barky(f,['legs','boot'],9);return f
def arm():
    f=Arm(h=.0092);f.add('sleeve',f.chain([(0,.02,0),(.02,-.28,0),(0,-.6,0)],[.125,.1,.085],.05),.04);f.g['sleeve']+=.014*np.sin(np.arctan2(f.x,f.z)*6+f.y*10);f.add('sleeve',f.cone((.06,-.22,.03),(.17,-.16,.05),.04,.022),.03);barky(f,['sleeve'],8);f.add('moss',f.ell((0,.05,0),(.13,.07,.13)),.03);return f
def head():
    # small, pale, and a long way in
    f=Head(lo=(-.2,-.28,-.2),hi=(.2,.24,.32));f.z=f.z-.05;face(f,w=.88,jaw=(.076,.08,.09),jy=-.055,cheek=.038,brow=.014,nose=((.04,.116),(.0,.138),(-.014,.144)),nr=(.009,.012,.014),nw=.011,bt=(.078,.084,.066),bw=(.005,.007,.004),eye=(.03,.024),ey=.018,mouth=(-.08,.018,.0055),ears=0,bags=1);f.paint('skind',f.ell((0,.02,.13),(.1,.036,.06))+.02,['skin'])
    for s in S:f.add('hair',f.chain([(0,.16,.09),(s*.08,.12,.1),(s*.12,.0,.07),(s*.115,-.15,.05)],[.04,.045,.036,.016],.02),.012)
    f.z=f.z+.05;f.add('hair',f.ell((0,.06,-.03),(.13,.13,.13)),.01);return f
def hair():
    f=Hair(h=.0105,lo=(-.42,-.36,-.4),hi=(.42,.52,.36));a=np.arctan2(f.x,f.z+.04);r=np.hypot(f.x,f.z+.04);y=f.y
    # the top of the stump: broken on one side, sawn on the other
    top=.33+.1*np.clip(-f.x*3,-.4,1)+.05*np.sin(a*5)*(f.x<.05)+.035*np.sin(a*13)*(f.x<.05);d=np.maximum(np.maximum(r-(.3+.018*np.sin(a*7+1)+.01*np.sin(a*15)),y-top),-.34-y)*.8;f.add('bark',d,.015);f.cut('bark',np.maximum(r-.1,.2-y)+9,.01)
    f.paint('ring',np.maximum(r-.255,top-.03-y),['bark']);f.paint('ringd',np.maximum(np.abs(((r*17)%1)-.5)-.16,top-.03-y+np.where(r<.25,0,9)),['ring'])
    h=f.ell((0,-.01,.24),(.175,.225,.32));f.add('bark',f.chain([(np.sin(t)*.175,-.02+np.cos(t)*.225,.225-.02*abs(np.sin(t))) for t in np.linspace(0,6.283,17)],[.046]*17,.02),.03);f.cut('bark',h,.02);f.paint('hole',f.ell((0,-.02,.2),(.172,.222,.33)),['bark']);barky(f,['bark'])
    mossy(f,None,[(.2,.33,-.12,.12),(-.17,.4,-.14,.11),(.12,.3,.12,.075)])
    for s,q in((1,[(.2,.26,-.08),(.34,.36,-.12),(.37,.48,-.1)]),(-1,[(-.24,.2,-.05),(-.38,.24,-.08)])):f.add('bark',f.chain(q,[.055,.034,.01][:len(q)],.03),.03)
    return f
