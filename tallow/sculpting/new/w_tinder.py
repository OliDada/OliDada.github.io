# Tinder: a struck match. Thin as one, burnt from the top down, and very pleased about it
from com import *
HS=1.12
T=dict(trunk=1500,head=2600,hair=1100)
COL=dict(boot='#d8b480',sole='#8a6a44',legs='#d8b480',tunic='#d8b480',wood='#d8b480',woodd='#a87c4c',char='#2e262a',chard='#1c161a',brown='#6e4630',sleeve='#2e262a',skin='#2e262a',skinl='#4e4046',neck='#2e262a',ember='#e8602a',emberl='#ffc858',white='#ffc858',iris='#fff4cc',mouth='#e8602a',tooth='#2e262a',ash='#a09494')
def burn(f,on,y0,s=.05):
    a=np.arctan2(f.x,f.z);e=s*np.sin(a*3+1)+s*.5*np.sin(a*8)+s*.3*np.sin(f.x*90);f.paint('brown',y0-.12-f.y+e,on);f.paint('char',y0-f.y+e,on+['brown'])
def grainy(f,on):f.shade(1-.2*ss(.3,.95,np.sin(f.x*95+2*np.sin(f.y*6))*np.sin(f.z*80+1)),on)
def trunk():
    f=Trunk(h=.0088,lo=(-.3,.6,-.28),hi=(.3,1.72,.28))
    # one square stick, split up the middle where the legs begin, bent a little by the heat
    y=f.y;bx=.03*np.sin(y*4.2+.4);x0=f.x;f.x=x0-bx*ss(.9,1.2,y);f.add('wood',f.box((0,1.2,0),(.125,.36,.105),rd=.02),.02);f.add('wood',f.box((0,1.46,0),(.15,.07,.105),rd=.03),.05);f.add('wood',f.box((0,.88,0),(.155,.1,.105),rd=.03),.05);f.cut('wood',f.chain([(0,.76,0),(0,.9,0)],[.03,.004],.01)+.0,.01);f.cut('wood',f.chain([(.05,1.02,.12),(.03,1.2,.12),(.07,1.36,.12)],[.012,.009,.003],.01),.008)
    burn(f,['wood'],1.18,.05);f.paint('ember',f.chain([(-.05,1.46,.11),(-.02,1.36,.11),(-.07,1.28,.11),(-.05,1.2,.11)],[.011,.009,.01,.003],.01),['char']);f.paint('ember',f.chain([(.05,1.44,-.11),(.08,1.32,-.11),(.03,1.24,-.11)],[.011,.009,.003],.01),['char']);f.x=x0;f.add('char',f.box((.0,1.58,0),(.062,.12,.06),rd=.02),.03);grainy(f,['wood','brown']);return f
def leg():
    f=Leg(h=.0085);f.add('legs',f.chain([(0,.02,0),(0,-.4,.008),(0,-.78,0)],[.062,.052,.046],.01,flat=(1.08,1,1.08)),.02);f.add('legs',f.ell((0,-.43,.005),(.062,.05,.062)),.03);f.add('legs',f.chain([(0,-.8,-.03),(0,-.81,.06),(0,-.81,.16)],[.046,.044,.034],.02),.02);f.paint('woodd',f.y+.72+.02*np.sin(f.x*90),['legs']);grainy(f,['legs']);return f
def arm():
    f=Arm(h=.0082);f.add('sleeve',f.chain([(0,-.0,0),(0,-.3,.0),(0,-.62,0)],[.06,.045,.04],.02),.02);f.add('sleeve',f.ell((0,-.3,0),(.054,.048,.054)),.03);f.paint('ember',f.chain([(.04,-.1,.03),(.05,-.2,.02),(.03,-.28,.04)],[.01,.008,.002],.01),['sleeve']);f.paint('ember',f.chain([(.0,-.4,.05),(.02,-.5,.04)],[.009,.002],.01),['sleeve']);return f
def head():
    # the head of a match: too big for the stick, blistered, and grinning
    f=Head(lo=(-.24,-.28,-.24),hi=(.24,.3,.27));f.add('skin',f.ell((0,.02,-.005),(.178,.205,.175)),.03);f.add('skin',f.ell((0,-.1,.02),(.135,.11,.13)),.06);f.g['skin']+=.007*np.sin(f.x*34+1)*np.sin(f.y*31)*np.sin(f.z*33)
    rng=np.random.RandomState(3)
    for i in range(26):
        b=i*2.4;u=1-1.7*(i+.5)/26;q=np.sqrt(1-u*u);d=np.array([np.sin(b)*q,u,np.cos(b)*q])
        if d[2]>.45 and u<.62:continue
        f.add('skin',f.ell(np.array([0,.02,-.005])+d*[.172,.198,.168],(.026+.02*rng.rand(),)*3),.02)
    for s in S:f.cut('skin',f.ell((s*.07,.035,.17),(.052,.046,.05),(0,0,s*.4)),.012);f.add('white',f.ell((s*.07,.034,.118),(.054,.046,.04),(0,0,s*.4)),.003);f.add('iris',f.ell((s*.062,.03,.152),(.017,.021,.012)),.002);f.add('skin',f.chain([(s*.015,.07,.17),(s*.075,.105,.158),(s*.13,.1,.115)],[.022,.024,.012],.02),.02)
    P=[(-.12,-.045,.115),(-.065,-.1,.145),(0,-.115,.155),(.065,-.1,.145),(.12,-.045,.115)];f.cut('skin',f.chain(P,[.012,.034,.042,.034,.012],.01),.01);f.add('mouth',f.chain([(x*.92,y,z-.035) for x,y,z in P],[.018,.038,.046,.038,.018],.01),.003);f.paint('emberl',f.chain([(-.05,-.115,.14),(0,-.125,.15),(.05,-.115,.14)],[.016,.022,.016],.01),['mouth'])
    for i in range(8):u=(i-3.5)/3.7;z=.158-.04*u*u;y=-.105+.055*u*u;f.add('tooth',f.cone((u*.1,y+.045,z),(u*.098,y+.002,z+.003),.0125,.003),.003);f.add('tooth',f.cone((u*.1+.012,y-.045,z-.004),(u*.098+.012,y-.004,z),.0115,.003),.003)
    for P in([(.13,.15,.08),(.09,.1,.14),(.13,.03,.12)],[(-.03,.19,.08),(-.05,.13,.14),(-.02,.1,.165)],[(-.15,.04,.08),(-.13,-.04,.11)],[(.02,.16,-.12),(-.04,.06,-.17),(.03,-.04,-.16),(-.01,-.12,-.12)],[(-.12,.12,-.1),(-.15,.02,-.08)]):f.paint('ember',f.chain(P,[.0105]*(len(P)-1)+[.003],.01),['skin'])
    f.paint('ash',.2-f.y+.02*np.sin(f.x*50),['skin']);return f
def hair():
    # smoke-thin crooked splinters where the flame was
    f=Hair(h=.0078,lo=(-.24,.06,-.24),hi=(.24,.46,.2))
    for x,z,dx,dz,l in((0,0,.02,-.02,.2),(-.06,.02,-.06,.0,.13),(.065,-.01,.06,-.03,.15),(.02,-.08,.03,-.07,.12),(-.04,-.07,-.05,-.06,.1)):f.add('skin',f.chain([(x,.18,z),(x+dx*.6,.2+l*.6,z+dz*.5),(x+dx*.5,.2+l,z+dz*1.1)],[.034,.021,.004],.01),.02)
    f.paint('ember',.31-f.y+.02*np.sin(f.x*60),['skin']);f.paint('emberl',.355-f.y,['ember','skin']);return f
