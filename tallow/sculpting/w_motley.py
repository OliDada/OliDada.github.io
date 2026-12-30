# the jester: red one side, blue the other, white face, very long nose
from com import *
HS=1.12
T=dict(trunk=1500,head=1900,hair=1500)
COL=dict(boot='#c8963a',sole='#c8963a',legs='#34507c',tunic='#a02c3c',red='#a02c3c',blue='#34507c',gold='#e0ac3c',sleeve='#a02c3c',ruff='#f0e8d4',belt='#e0ac3c',skin='#f0e8d4',mask='#f0e8d4',neck='#f0e8d4',ink='#1a1420',lip='#a02c3c',cap='#a02c3c',bell='#ffd45c')
def trunk():
    f=Trunk(h=.0098,lo=(-.38,.5,-.36),hi=(.38,1.74,.36));torso(f,c='red',chest=(.185,.2,.135),waist=(.14,.2,.115));f.add('red',f.cloth([(1.05,.145),(.9,.25),(.62,.32)],solid=True,sz=.86),.04);a=np.arctan2(f.x,f.z);k=np.abs(((a/6.283*8)%1)-.5)*2;f.cut('red',(f.y-(.66+.16*k))*.8,.004);f.cut('red',f.cloth([(.78,.24),(.5,.29)],solid=True,sz=.86),.01);f.paint('blue',f.x,['red'])
    f.add('belt',f.cloth([(1.05,.165),(1.0,.168)],th=.026,sz=.84),.004)
    for h,z in((1.33,.142),(1.17,.142)):f.add('gold',f.box((0,h,z),(.036,.036,.012),rot=(0,0,.785),rd=.006),.004)
    r=np.hypot(f.x,f.z/.94);y0=1.5+.036*np.sin(a*9)*np.clip((r-.08)/.1,0,1)-.12*np.clip(r-.08,0,1);f.add('ruff',np.maximum(np.abs(f.y-y0)*.62-.02,r-.25),.01);f.add('ruff',f.cone((0,1.46,0),(0,1.58,0),.09,.07),.02);return f
def leg():
    f=Leg(h=.0088);f.add('legs',f.chain([(0,.02,0),(0,-.4,.0),(0,-.7,0)],[.088,.068,.056],.02),.02);f.add('boot',f.chain([(0,-.7,0),(0,-.79,-.0),(0,-.8,.12),(0,-.79,.23),(0,-.71,.3)],[.064,.062,.056,.038,.022],.02),.008);f.add('bell',f.ell((0,-.67,.31),(.034,.034,.034)),.004);return f
def arm():
    f=Arm(h=.0088);f.add('sleeve',f.ell((0,-.09,0),(.12,.14,.12)),.02);f.add('sleeve',f.chain([(0,-.1,0),(0,-.32,0),(0,-.52,0)],[.09,.066,.058],.02),.03);f.add('ruff',f.cloth([(-.49,.055),(-.58,.1)],solid=True,sz=1),.006);return f
def head():
    f=Head(lo=(-.22,-.32,-.22),hi=(.22,.24,.52));f.add('mask',f.ell((0,.02,.0),(.138,.17,.145)),.03);f.add('mask',f.ell((0,-.09,.045),(.088,.09,.092)),.05)
    for s in S:f.add('mask',f.ell((s*.075,-.015,.09),(.042,.036,.036)),.03);f.add('mask',f.chain([(s*.02,.075,.135),(s*.062,.1,.13),(s*.11,.075,.085)],[.018,.022,.014],.02),.02)
    f.add('mask',f.chain([(0,.05,.12),(0,.03,.21),(0,.0,.33),(0,-.05,.45)],[.03,.036,.028,.01],.03),.03)
    for s in S:
        f.cut('mask',f.ell((s*.064,.035,.15),(.04,.03,.036)),.008);f.add('ink',f.ell((s*.064,.035,.11),(.042,.032,.026)),.002);f.add('bell',f.ell((s*.06,.032,.132),(.016,.018,.01)),.002)
    P=[(-.095,-.05,.1),(-.055,-.1,.128),(0,-.115,.14),(.055,-.1,.128),(.095,-.05,.1)];f.add('lip',f.chain(P,[.008,.018,.021,.018,.008],.01),.003);return f
def hair():
    f=Hair(h=.0092,lo=(-.54,-.24,-.34),hi=(.54,.5,.24));d=f.ell((0,.05,-.03),(.175,.19,.18));d=np.maximum(d,(f.z-.06)+(f.y-.1)*-.45);f.add('cap',d,.015)
    for s in S:f.add('cap',f.chain([(s*.07,.15,-.03),(s*.19,.31,-.03),(s*.34,.3,-.02),(s*.44,.13,.0)],[.12,.09,.06,.028],.04),.04);f.add('bell',f.ell((s*.45,.07,.0),(.05,.05,.05)),.004)
    f.paint('blue',f.x,['cap']);return f
