from kit import *
HS=1.14
COL=dict(boot='#3a2c22',sole='#1c1512',strap='#c8a050',legs='#4c4438',tunic='#94784c',patch='#8a4a34',patchb='#48586a',stitch='#e0c890',sleeve='#7c6444',straw='#d8b050',strawd='#a87c34',belt='#c8a25c',cloak='#56503a',sack='#b8985e',sackd='#7c6038',line='#1a1418',button='#3a6a8a',buttond='#1c3a50',gash='#4a1e1c',hat='#54402e',band='#8c3a2c',hatd='#3a2c24')
def tuft(f,c,at,n=9,r=.03,l=.11,out=.05,down=1):
    for i in range(n):
        a=i/n*6.283;p=np.array(at)+[np.sin(a)*r,0,np.cos(a)*r];q=p+[np.sin(a)*out,-l*(.75+.35*((i*7)%3)/2)*down,np.cos(a)*out];f.add('straw' if i%3 else 'strawd',f.cone(p,q,.016,.005),.008)
def trunk():
    f=Trunk();torso(f,chest=(.205,.19,.15),waist=(.19,.2,.15),belly=.02)
    skirt(f,bot=.4,r=.33,rt=.19,folds=.05,nf=7,hem=.06,gap=[(1.06,.0),(.95,.12),(.4,.42)],solid=False,th=.018)
    skirt(f,c='legs',bot=.62,r=.2,rt=.17,folds=.0,hem=0)
    for i in range(3):f.add('belt',f.cloth([(1.06-i*.034,.206),(1.03-i*.034,.206)],th=.016,sz=.82),.008)
    f.add('belt',f.chain([(.05,1.0,.185),(.07,.88,.2),(.06,.76,.215)],[.017,.015,.02],.01),.01);f.add('belt',f.chain([(.04,1.0,.185),(.02,.9,.2),(.015,.82,.21)],[.017,.014,.018],.01),.01)
    f.paint('patch',f.box((-.12,1.27,.13),(.06,.06,.09),rot=(0,0,.2)),['tunic']);f.paint('patchb',f.box((.17,.7,.2),(.06,.07,.14),rot=(0,0,-.15)),['tunic']);f.paint('patch',f.box((-.05,.75,-.25),(.075,.075,.12),rot=(0,0,.3)),['tunic'])
    for y in(1.18,1.3):f.add('stitch',f.ell((.03,y,.158),(.018,.018,.012)),.004)
    # the neck of the sack, and straw coming out everywhere
    f.add('sack',f.cone((0,1.44,0),(0,1.66,0),.1,.07),.02);f.add('belt',f.tor((0,1.565,0),.08,.017),.01)
    tuft(f,'straw',(0,1.5,.0),n=16,r=.12,l=.13,out=.09)
    return f
def leg(): f=Leg();boot(f,top=-.44,r=.086,cuff=.026,foot=.17,toe=.075,thigh=.11);tuft(f,'straw',(0,-.38,0),n=9,r=.075,l=.1,out=.05,down=.9);f.add('strap',f.tor((0,-.4,0),.092,.014),.005);return f
def arm(): f=Arm();sleeve(f,r=(.1,.088,.1),wrap='sack');tuft(f,'straw',(0,-.53,0),n=10,r=.06,l=.12,out=.06);f.paint('patch',f.box((.05,-.27,.06),(.07,.055,.09)),['sleeve']);return f
def cloak(): f=Cloak(L=.95);cape(f,L=.74,w=.33,gap=(1.0,1.5,1.7),folds=.05,hem=.12,nf=8);return f
def head():
    f=Head();f.add('sack',f.ell((0,.03,-.005),(.142,.165,.145)),.03);f.add('sack',f.ell((.0,-.07,.02),(.118,.09,.115)),.05);f.add('sack',f.cone((0,-.12,0),(0,-.22,0),.085,.07),.04)
    f.add('sack',f.ell((0,-.015,.135),(.028,.03,.028)),.03);f.add('sack',f.chain([(-.09,.068,.105),(0,.06,.135),(.09,.075,.1)],[.024,.018,.026],.02),.03)
    f.cut('sack',f.ell((.06,.026,.15),(.036,.03,.03)),.02)
    # folds where it is tied and a seam over the head
    f.shade(1-.3*ss(.3,.9,np.sin(np.arctan2(f.x,f.z)*13))*ss(-.08,-.17,f.y),['sack'])
    # a button, and a hole crossed out
    f.add('button',f.box((-.06,.03,.142),(.036,.036,.012),rot=(.0,0,.1),rd=.03),.003);f.add('button',f.tor((-.06,.03,.15),.031,.008,rot=(1.57,0,0)),.003)
    for x,y in((-.01,-.01),(.01,.01),(-.01,.01),(.01,-.01)):f.add('buttond',f.ell((-.06+x,.03+y,.154),(.0055,.0055,.01)),.001)
    for q in S:f.add('line',f.cone((.036,.03-q*.024,.13),(.086,.03+q*.024,.118),.008,.008),.003)
    # a crooked mouth, sewn shut badly
    P=[(-.095,-.052,.1),(-.05,-.088,.125),(0,-.095,.134),(.05,-.082,.127),(.1,-.035,.098)];f.add('gash',f.chain(P,[.007,.012,.013,.012,.007],.01),.004)
    for t in np.linspace(.06,.94,9):
        i=min(3,int(t*4));u=t*4-i;p=np.array(P[i])*(1-u)+np.array(P[i+1])*u;f.add('line',f.cone(p+[-.004,.024,.0],p+[.004,-.024,.0],.0055,.0055),.002)
    for i in range(3):f.add('stitch',f.cone((.078+i*.018,-.005+i*.006,.118-i*.012),(.084+i*.018,-.03+i*.006,.118-i*.012),.005,.005),.002)
    f.paint('sackd',f.box((.0,.13,0),(.007,.09,.2)),['sack']);f.paint('patchb',f.box((.1,.1,.09),(.035,.03,.06),rot=(0,.6,.3)),['sack'])
    return f
def hair():
    f=Hair(h=.009);tl=(-.2,0,.06)
    # a wide hat that has been rained on
    X=f.x;Z=f.z+.05;r=np.sqrt(X*X+Z*Z);a=np.arctan2(X,Z);y0=.125+.42*f.z-.05*np.clip((r-.16)/.17,0,1)**1.6+.022*np.sin(3*a+1)*np.clip((r-.17)/.15,0,1)
    d=np.maximum(np.abs(f.y-y0)-.013,r-(.27+.016*np.sin(5*a)+.012*np.sin(8*a+2)));f.add('hat',d*.8,.01)
    f.add('hat',f.cone((0,.12,-.03),(.012,.24,-.1),.155,.115),.03);f.add('hat',f.cone((.012,.26,-.11),(.045,.32,-.2),.1,.045),.05);f.cut('hat',f.ell((0,.03,-.01),(.143,.15,.145)),.01)
    f.add('band',f.tor((.004,.175,-.055),.148,.02,rot=(-.38,0,0)),.004)
    for i in range(5):f.add('straw',f.cone((-.14,.17,.0),(-.21-.02*i,.25+.03*i,.0-.03*i),.012,.004),.005)
    f.paint('hatd',f.box((.05,.29,.05),(.05,.035,.12),rot=(0,.3,.4)),['hat']);return f
