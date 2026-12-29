from kit import *
HS=1.14
COL=dict(boot='#6a5038',sole='#3a2a1e',strap='#6e8f42',legs='#7a6048',tunic='#5c6e34',leaf='#6e9a3e',leafd='#45662c',autumn='#c8782a',sleeve='#8a6c48',wrap='#a88a68',skin='#d8bc9a',neck='#c8a684',belt='#5a4028',brass='#c84a3c',cloak='#4e5a2c',white='#f0f0dc',iris='#6aa03c',brow='#6a5034',mouth='#5a3430',mark='#5a7a34',twig='#7a5c3a',twigd='#5a4028',moss='#7a9a4a',thorn='#d8c8a0')
def lf(f,c,p,d,l=.13,w=.045,k=.006):
    p=np.array(p,float);d=np.array(d,float);d/=np.linalg.norm(d);f.add(c,f.chain([p,p+d*l*.45,p+d*l],[w*.45,w,.006],.03,flat=None if w<.03 else (1,1,1)),k)
def trunk():
    f=Trunk();torso(f,chest=(.18,.19,.13),waist=(.15,.2,.115));skirt(f,c='leafd',bot=.66,r=.25,rt=.15,folds=.03,nf=9,hem=.05)
    # leaves laid over each other like shingles
    n=0
    for j,(y,r) in enumerate(((1.0,.17),(.9,.205),(.79,.235))):
        for i in range(13):
            a=(i+.5*(j%2))/13*6.283;p=(np.sin(a)*r,y,np.cos(a)*r*.82);n+=1;f.add('autumn' if n%7==3 else ('leaf' if (i+j)%2 else 'leafd'),f.chain([p,(p[0]*1.12,y-.07,p[2]*1.12),(p[0]*1.2,y-.17,p[2]*1.2)],[.02,.04,.005],.02),.004)
    for i in range(14):
        a=i/14*6.283;p=(np.sin(a)*.14,1.5-.0*(i%2),np.cos(a)*.115);f.add('leaf' if i%2 else 'moss',f.chain([p,(p[0]*1.45,1.47,p[2]*1.45),(p[0]*1.85,1.39,p[2]*1.8)],[.03,.045,.006],.02),.006)
    # vines round the body
    t=np.linspace(0,1,34);f.add('twig',f.chain([(np.sin(q*13)*(.175+.012*np.sin(q*9)),1.03+q*.4,np.cos(q*13)*.14) for q in t],[.013]*34,.01),.008)
    f.add('belt',f.cloth([(1.04,.172),(.995,.176)],th=.018,sz=.8),.01);f.add('brass',f.ell((.04,1.0,.16),(.02,.02,.018)),.004);f.add('brass',f.ell((.075,.985,.155),(.017,.017,.016)),.004);neck(f,r=.05);return f
def leg():
    f=Leg();f.add('legs',f.chain([(0,-.76,0),(0,-.45,.005),(0,-.2,.01),(-.01,.03,0)],[.05,.064,.074,.095],.04),.03);f.add('boot',f.chain([(0,-.8,-.03),(0,-.8,.06),(0,-.815,.15)],[.05,.055,.035],.03),.03)
    # bark for shins and toes like roots
    for i in range(4):f.add('boot',f.cone((-.03+i*.021,-.815,.13),(-.05+i*.034,-.835,.215+.02*(i in(1,2))),.018,.008),.01)
    f.add('boot',f.chain([(0,-.72,.01),(0,-.5,.01),(0,-.4,.02)],[.056,.068,.05],.03),.02);t=np.linspace(0,1,22);f.add('strap',f.chain([(np.sin(q*15)*.07,-.7+q*.36,np.cos(q*15)*.07) for q in t],[.0105]*22,.01),.006);f.add('sole',f.ell((0,-.845,.05),(.055,.014,.11)),.01)
    for a in(0,2,4):f.add('leaf',f.chain([(np.sin(a)*.05,-.36,np.cos(a)*.05),(np.sin(a)*.1,-.4,np.cos(a)*.1),(np.sin(a)*.12,-.48,np.cos(a)*.12)],[.02,.03,.005],.02),.005)
    return f
def arm():
    f=Arm();f.add('sleeve',f.chain([(0,-.01,0),(0,-.3,0),(0,-.46,0)],[.066,.054,.05],.04),.03);f.add('wrap',f.chain([(0,-.44,0),(0,-.62,0)],[.045,.042],.02),.01);t=np.linspace(0,1,22);f.add('strap',f.chain([(np.sin(q*17)*.052,-.24-q*.32,np.cos(q*17)*.052) for q in t],[.0095]*22,.01),.005)
    for i in range(7):a=i*.9;f.add('leaf' if i%2 else 'leafd',f.chain([(np.sin(a)*.04,.04,np.cos(a)*.04),(np.sin(a)*.1,.0,np.cos(a)*.1),(np.sin(a)*.12,-.1,np.cos(a)*.12)],[.03,.04,.006],.02),.006)
    for i in range(3):f.add('thorn',f.cone((.045*(-1)**i,-.3-.08*i,.0),(.095*(-1)**i,-.28-.08*i,.0),.012,.002),.006)
    return f
def cloak(): f=Cloak(L=.9);cape(f,L=.66,w=.3,gap=(1.1,1.5,1.7),folds=.055,hem=.18,nf=9);f.paint('leafd',np.sin(f.x*32)*np.sin(f.y*30+f.x*9)-.35,['cloak']);return f
def head():
    f=Head(lo=(-.2,-.28,-.22),hi=(.2,.24,.24));face(f,w=.98,jaw=(.084,.082,.095),jy=-.06,chin=1,cheek=.038,nose=((.045,.12),(.005,.14),(-.014,.146)),nr=(.011,.013,.016),nw=.012,bt=(.066,.078,.072),bw=(.007,.01,.005),eye=(.027,.021),ey=.018,mouth=(-.083,.022,.0045),ears=0,brow=.014)
    # bark growing in from the side of the face, and freckles
    f.paint('twig',.105-f.x+.03*np.sin(f.y*38)+.02*np.sin(f.y*90),['skin']);f.paint('mark',f.cone((-.03,-.03,.13),(-.095,-.05,.09),.006,.003),['skin']);f.paint('mark',f.cone((-.035,-.05,.12),(-.09,-.075,.08),.005,.003),['skin'])
    crop(f,'leafd',front=.045);return f
def hair():
    f=Hair(lo=(-.36,-.36,-.34),hi=(.36,.6,.26),h=.009);d=f.ell((0,.05,-.03),(.152,.15,.158));d=np.maximum(d,(f.z-.065)+(f.y-.1)*-.55);f.add('leafd',d,.01)
    rng=np.random.RandomState(8)
    for j in range(5):
        for i in range(9):
            a=np.pi+(i-4)*.5*(1 if j>1 else .85)+(j%2)*.2;e=.95-.42*j;p=np.array([np.sin(a)*np.cos(e)*.15,.06+np.sin(e)*.14,-.03+np.cos(a)*np.cos(e)*.15])
            if p[2]>.09 and p[1]<.13:continue
            o=np.array([np.sin(a)*np.cos(e),-.25,np.cos(a)*np.cos(e)]);q=p+o*.05;t=p+o*.075+[0,-.09-.03*rng.rand(),0];c='autumn' if rng.rand()<.12 else ('leaf' if rng.rand()<.55 else 'moss');f.add(c,f.chain([p,q,t],[.03,.04,.006],.02),.005)
    for s in S:f.add('leaf',f.chain([(s*.13,.1,.06),(s*.15,.0,.07),(s*.125,-.13,.06)],[.03,.032,.005],.02),.01)
    # antlers of twig
    for s in S:
        P=[(s*.07,.15,-.02),(s*.13,.27,-.05),(s*.21,.36,-.05),(s*.22,.49,-.02)];f.add('twig',f.chain(P,[.024,.02,.016,.005],.01),.012)
        for b,q in(((s*.12,.26,-.05),(s*.08,.4,.0)),((s*.19,.34,-.05),(s*.31,.4,-.09)),((s*.215,.42,-.035),(s*.15,.51,-.05))):f.add('twig',f.chain([b,q],[.014,.004],.01),.01)
        f.add('leaf',f.chain([(s*.08,.4,.0),(s*.09,.45,.02),(s*.06,.5,.03)],[.008,.026,.004],.01),.005);f.add('autumn',f.chain([(s*.31,.4,-.09),(s*.34,.36,-.08),(s*.33,.3,-.07)],[.008,.024,.004],.01),.005)
    return f
