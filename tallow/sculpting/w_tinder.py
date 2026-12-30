from kit import *
HS=1.12
COL=dict(boot='#2e2426',sole='#141014',strap='#a8541e',legs='#4a4454',tunic='#6a5a58',apron='#8c5c38',aprond='#5e3c28',sleeve='#8a4a28',wrap='#ccb898',skin='#cc9470',neck='#a87456',belt='#2c201c',brass='#c8923a',flask='#b8542a',cork='#e0c890',cloth='#c86a2a',cloak='#2e2a2c',white='#f2ead8',iris='#e8902a',brow='#7a3418',hair='#a8431c',hairt='#e8862c',mouth='#1e1014',teeth='#f0e6cc',gold='#e8b840',soot='#4a3a36',goggle='#c8923a',lens='#7ab0a8',gstrap='#3a2620')
def trunk():
    f=Trunk();torso(f,chest=(.215,.2,.152),waist=(.2,.2,.15),belly=.02);skirt(f,bot=.66,r=.265,rt=.195,folds=.035,nf=8,hem=.03)
    # the apron, scorched
    f.add('apron',f.chain([(0,1.4,.13),(0,1.15,.17),(0,.95,.19),(0,.66,.225)],[.12,.16,.165,.17],.05,flat=(1,1,7)),.02)
    for s in S:f.add('apron',f.chain([(s*.09,1.4,.13),(s*.12,1.5,.0),(s*.1,1.35,-.14)],[.022]*3,.02),.02)
    for x,y,r in((.09,.7,.05),(-.1,.75,.035),(.03,1.2,.03),(-.12,.6,.05)):f.paint('aprond',f.ell((x,y,.22),(r,r,.12)),['apron'])
    f.add('aprond',f.box((0,.8,.225),(.1,.06,.012),rot=(-.14,0,0),rd=.01),.008)
    belt(f,r=.214,pouch=0)
    # a row of little bombs
    a,b=np.array((-.2,1.42,.09)),np.array((.18,1.06,.17));f.add('belt',f.chain([a,(a+b)/2+[0,0,.05],b],[.026]*3,.03,flat=(1,1,1.4)),.02)
    for i in range(4):
        t=.12+i*.24;p=a*(1-t)+b*t+[0,0,.05+.06*(1-(2*t-1)**2)*.7];f.add('flask',f.chain([p+[0,-.045,0],p+[0,.02,0]],[.03,.024],.01),.006);f.add('cork',f.cone(p+[0,.035,0],p+[0,.058,0],.012,.011),.003)
    f.add('cloth',f.tor((0,1.53,.01),.12,.045,sc=(1,.95)),.05);f.add('cloth',f.chain([(-.02,1.5,.12),(-.01,1.42,.17),(0,1.36,.17)],[.06,.045,.01],.03,flat=(1,1,1.5)),.03)
    neck(f);return f
def leg(): f=Leg();boot(f,top=-.5,r=.092,cuff=.03,foot=.175,toe=.08,straps=(-.7,-.6),thigh=.12);f.add('strap',f.ell((.004,-.79,.21),(.065,.05,.05)),.01);return f
def arm(): f=Arm();sleeve(f,r=(.1,.088,.08),to=-.4);f.add('sleeve',f.tor((0,-.41,0),.07,.026),.02);f.add('wrap',f.chain([(0,-.42,0),(0,-.62,0)],[.062,.052],.01),.01);f.paint('soot',f.ell((.04,-.5,.03),(.04,.05,.05)),['wrap']);return f
def cloak(): f=Cloak(L=1.0);cape(f,L=.8,w=.33,gap=(1.1,1.5,1.7),folds=.06,hem=.17,nf=10);return f
def head():
    f=Head(lo=(-.24,-.28,-.24),hi=(.24,.27,.26));face(f,w=1.0,jaw=(.106,.088,.105),jy=-.06,cheek=.044,nose=((.045,.12),(.0,.15),(-.018,.158)),nr=(.014,.02,.027),nw=.02,bt=(.076,.088,.06),bw=(.012,.015,.006),eye=(.026,.0205),ey=.028,mouth=None,ears=1.25,brow=.018)
    # grin with a gold tooth
    P=[(-.068,-.055,.118),(-.035,-.083,.132),(0,-.09,.137),(.035,-.083,.132),(.068,-.055,.118)];f.add('mouth',f.chain(P,[.007,.014,.016,.014,.007],.01),.003)
    for i in range(5):
        x=-.044+i*.022;f.add('gold' if i==3 else 'teeth',f.box((x,-.078-.006*(1-abs(i-2)/2),.146-abs(x)*.18),(.0082,.008,.006),rd=.003),.001)
    for x,y,r in((.09,-.03,.03),(-.085,-.055,.022),(.03,.11,.03),(-.07,.09,.02)):f.paint('soot',f.ell((x,y,.12),(r,r*.8,.06)),['skin'])
    crop(f,front=.03);return f
def hair():
    f=Hair(lo=(-.34,-.2,-.36),hi=(.34,.5,.3));d=f.ell((0,.07,-.03),(.158,.15,.165));d=np.maximum(d,(f.z-.06)+(f.y-.1)*-.5);f.add('hair',d,.01)
    # blown back and still alight at the ends
    rng=np.random.RandomState(4)
    for i in range(17):
        a=i*2.4;r=.13*np.sqrt((i+.5)/17);p=np.array([np.sin(a)*r,.17-r*.3,-.03+np.cos(a)*r*.8]);q=p+[np.sin(a)*r*.95,.13+.07*rng.rand(),-.06-.05*rng.rand()+np.cos(a)*r*.4];t=q+[np.sin(a)*.03,.06,-.055];f.add('hair',f.chain([p,q,t],[.042,.028,.005],.02),.02)
    f.paint('hairt',.0-(f.y-.31)-.12*np.maximum(0,np.abs(f.x)-.05)-.04*np.sin(f.x*60)*np.sin(f.z*50),['hair'])
    for s in S:f.add('hair',f.chain([(s*.14,.08,.0),(s*.2,.06,-.06),(s*.25,.1,-.11)],[.035,.028,.005],.02),.02)
    # goggles pushed up
    f.add('gstrap',f.tor((0,.115,-.02),.155,.014,rot=(-.18,0,0),sc=(1,1.02)),.004)
    for s in S:f.add('goggle',f.tor((s*.055,.142,.125),.036,.013,rot=(1.2,0,0)),.004);f.add('lens',f.ell((s*.055,.142,.125),(.031,.029,.018)),.002)
    f.add('goggle',f.cone((-.02,.142,.135),(.02,.142,.135),.01,.01),.003);return f
