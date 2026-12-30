# Digby: a great slope of a man. The head comes out of the front of him, not the top
from com import *
HS=.92
T=dict(trunk=2900,head=2600)
COL=dict(oil2='#6e6448',patch='#7a4c34',boot='#2e2622',sole='#141012',legs='#2e2a28',tunic='#56503c',oil='#4e4a3a',oild='#34302a',mud='#7a5a3c',rope='#c0a474',sleeve='#56503c',cuff='#8c8a78',skin='#c4b69a',skind='#8f8a70',neck='#8f8a70',white='#e8dfc0',iris='#2a2420',brow='#8f8a70',mouth='#2c1c20',nose='#b07860',teeth='#ecdcb0',belt='#c0a474')
def trunk():
    f=Trunk(lo=(-.6,.05,-.62),hi=(.6,1.98,.5));y=f.y
    # hump, shoulders, and a coat that goes straight down from them
    f.add('oil',f.ell((.05,1.54,-.2),(.32,.38,.3)),.05);f.add('oil',f.cone((-.26,1.4,-.04),(.26,1.4,-.04),.17,.17),.2);f.add('oil',f.ell((0,1.12,-.06),(.36,.4,.3)),.25);f.add('oil',f.cloth([(1.3,.3),(1.05,.35),(.6,.43),(.18,.49)],solid=True,sz=.86,folds=.035,nf=7,hem=.05,c=(0,-.04)),.12)
    f.cut('oil',f.cloth([(.55,.36),(.05,.44)],solid=True,sz=.86,c=(0,-.04)),.02);skirt(f,c='legs',bot=.55,r=.2,rt=.17,folds=0,hem=0)
    f.cut('oil',f.ell((0,1.66,.2),(.17,.2,.2)),.05);f.add('oil',f.chain([(-.19,1.72,.02),(-.17,1.5,.2),(0,1.4,.27),(.17,1.5,.2),(.19,1.72,.02)],[.05,.055,.055,.055,.05],.03),.04)
    f.cut('oil',f.chain([(.04,1.38,.36),(.05,.9,.36),(.06,.2,.42)],[.014]*3,.01),.015);f.shade(1-.4*ss(.05,.0,np.abs(f.x-.05))*(f.z>.1)*(y<1.4),['oil'])
    # a second layer over the shoulders, stitched down the spine, patched, and pockets big enough for a skull
    f.add('oil2',f.cloth([(1.78,.22),(1.6,.37),(1.34,.45),(1.12,.47)],th=.03,sz=.86,folds=.022,nf=9,hem=.06,c=(0,-.07),gap=[(1.78,.9),(1.5,.75),(1.12,.55)]),.03)
    f.shade(1-.5*ss(.014,.0,np.abs(f.x-.02))*(f.z<0),['oil','oil2']);[f.add('rope',f.cone((-.03,1.72-i*.085,-.5+.0*i-.03*np.cos(i*.4)),(.07,1.7-i*.085,-.5-.03*np.cos(i*.4)),.011,.011),.003) for i in range(0)]
    for s in S:f.add('oil2',f.box((s*.24,.7,.31),(.095,.1,.035),rot=(-.12,s*.6,0),rd=.03),.015);f.add('oil2',f.box((s*.24,.8,.315),(.105,.035,.045),rot=(-.12,s*.6,0),rd=.02),.008)
    f.paint('patch',f.box((-.3,1.36,-.32),(.12,.1,.2),(0,.6,.15)),['oil2']);f.paint('patch',f.box((.28,.62,-.4),(.1,.11,.2),(0,-.5,-.1)),['oil'])
    f.paint('oil2',np.maximum(1.3-y,f.z-.0),['oil']);a=np.arctan2(f.x,f.z);f.paint('mud',y-.4-.09*np.sin(a*4+2)-.05*np.sin(a*9),['oil']);f.paint('oild',y-.56-.1*np.sin(a*4+2)-.04*np.sin(a*11),['oil'])
    f.add('rope',f.tor((0,.99,-.03),.395,.026,sc=(1,.87)),.006);f.add('rope',f.chain([(.1,.99,.31),(.13,.85,.35),(.1,.7,.37)],[.024,.022,.03],.01),.008);f.shade(1-.3*ss(.2,.9,np.sin(a*46+y*70)),['rope']);grain(f,['oil'],.14);neck(f,skin='neck',r=.1,hi=1.62);return f
def leg(): f=Leg();boot(f,top=-.5,r=.11,cuff=.03,foot=.19,toe=.095,thigh=.12);return f
def arm():
    f=Arm(h=.0088);f.add('sleeve',f.chain([(0,-.01,0),(0,-.2,0),(0,-.36,0)],[.13,.12,.11],.05),.04);f.add('sleeve',f.tor((0,-.36,0),.1,.03),.02);f.add('skin',f.chain([(0,-.36,0),(0,-.5,0),(0,-.63,0)],[.088,.1,.075],.02),.01);f.paint('mud',f.y+.52+.03*np.sin(np.arctan2(f.x,f.z)*4),['skin']);grain(f,['sleeve']);return f
def head():
    f=Head(lo=(-.27,-.32,-.24),hi=(.27,.24,.3));f.add('skin',f.ell((0,.035,-.01),(.122,.115,.13)),.03);f.add('skin',f.ell((0,-.09,.045),(.155,.115,.12)),.08);f.add('skin',f.ell((0,-.15,.11),(.11,.055,.06)),.05)
    for s in S:
        f.add('skin',f.chain([(s*.012,.07,.135),(s*.09,.06,.105)],[.042,.036],.02),.02);f.cut('skin',f.ell((s*.05,.022,.15),(.034,.022,.04)),.02);f.add('white',f.ell((s*.05,.02,.112),(.024,.016,.02)),.003);f.add('iris',f.ell((s*.047,.016,.129),(.011,.012,.007)),.002)
        f.add('skin',f.chain([(s*.018,-.004,.135),(s*.055,-.012,.128),(s*.1,.0,.1)],[.012,.014,.01],.01),.012);f.add('skin',f.ell((s*.14,.0,.0),(.024,.05,.034)),.015);f.add('skin',f.chain([(s*.09,-.05,.115),(s*.13,-.11,.08)],[.034,.045],.02),.04)
    f.add('skin',f.chain([(0,.05,.13),(0,.0,.17),(0,-.026,.178)],[.024,.036,.044],.02),.02);f.paint('nose',f.ell((0,-.02,.19),(.045,.04,.05)),['skin'])
    # an underbite
    f.cut('skin',f.chain([(-.095,-.085,.155),(0,-.075,.19),(.095,-.085,.155)],[.012,.018,.012],.01),.01);f.paint('mouth',f.chain([(-.095,-.085,.15),(0,-.075,.18),(.095,-.085,.15)],[.017,.023,.017],.01),['skin'])
    for x in(-.055,.045,.072):f.add('teeth',f.cone((x,-.092,.166-abs(x)*.2),(x,-.055,.172-abs(x)*.2),.019,.009),.003)
    f.paint('skind',f.y*-1+.105+.02*np.sin(f.x*40),['skin']);f.paint('skind',f.ell((.08,.1,.09),(.03,.02,.04)),['skin']);grain(f,['skin'],.1);return f
