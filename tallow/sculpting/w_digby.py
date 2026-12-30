from kit import *
HS=1.12
T=dict(trunk=1900)
COL=dict(lip='#6a6656',teeth='#e8dcbc',hole='#1c1618',moss='#6a8040',stoned='#5f636c',stone='#8d9096',bone='#ddd2b4',boot='#3a2c22',sole='#181310',strap='#1e1814',legs='#4a4438',tunic='#5a5c44',waist='#7a4a38',sleeve='#d0c4a8',wrap='#d0c4a8',skin='#a3a890',nose='#8a8f7c',neck='#8a9078',apron='#7c5c40',belt='#2a201a',brass='#c8923a',scarf='#8c4a32',cloak='#34362a',white='#2a2422',iris='#e0c050',brow='#5a5a4c',stache='#a8a094',hair='#8a8278',mouth='#4a2420',hat='#2c2a28',hatb='#7a6a50',hatd='#4a4438',steel='#8a94a2',wood='#8a6040',mud='#4a3a28')
def trunk():
    f=Trunk(lo=(-.46,.05,-.5),hi=(.46,2.05,.42));torso(f,chest=(.215,.2,.155),waist=(.215,.22,.16),belly=.06);skirt(f,bot=.56,r=.29,rt=.215,folds=.03,nf=8,hem=.03)
    f.paint('waist',np.maximum(np.abs(f.x)-.1-.25*np.clip(1.0-f.y,0,1),np.maximum(1.02-f.y,-f.z)),['tunic'])
    for i in range(4):f.add('brass',f.ell((0,1.1+i*.075,.225-.022*max(0,i-1)),(.014,.014,.012)),.003)
    # an apron with the graves still on it
    f.add('apron',f.chain([(0,1.02,.19),(0,.88,.212),(0,.64,.25)],[.16,.17,.15],.05,flat=(1,1,6)),.02);f.paint('mud',f.y-.62-.04*np.sin(f.x*40)-.03*np.sin(f.x*91),['apron']);belt(f,r=.23,pouch=0)
    f.add('scarf',f.tor((0,1.53,.0),.125,.05,sc=(1,.95)),.05);f.add('scarf',f.chain([(-.07,1.5,.12),(-.09,1.38,.18),(-.08,1.24,.2)],[.036,.034,.03],.02,flat=(1,1,1.7)),.02);f.paint('hatb',np.abs(((f.y*14)%1)-.5)-.13,['scarf'])
    # his own headstone on his back, with a rope round it
    f.add('stone',f.box((0,1.12,-.4),(.29,.42,.075),rd=.03),.01);f.add('stone',np.maximum(f.ell((0,1.52,-.4),(.29,.27,.4)),np.abs(f.z+.4)-.075),.02)
    f.shade(1-.16*ss(.1,.9,np.sin(f.x*37+f.y*21)*np.sin(f.y*29-f.x*13)),['stone'])
    Z=-.485
    f.cut('stone',f.box((0,1.53,Z),(.028,.15,.03),rd=.004),.004);f.cut('stone',f.box((0,1.58,Z),(.1,.028,.03),rd=.004),.004)
    for y,w in((1.27,.19),(1.17,.15),(1.07,.17)):f.cut('stone',f.box((0,y,Z),(w,.02,.026),rd=.004),.003)
    f.paint('stoned',np.minimum(np.minimum(f.box((0,1.53,Z),(.036,.158,.04)),f.box((0,1.58,Z),(.108,.036,.04))),np.minimum(np.minimum(f.box((0,1.27,Z),(.198,.027,.04)),f.box((0,1.17,Z),(.158,.027,.04))),f.box((0,1.07,Z),(.178,.027,.04)))),['stone'])
    f.cut('stone',f.ell((.29,1.72,-.4),(.12,.14,.2)),.01);f.paint('moss',np.minimum(f.y-.86-.05*np.sin(f.x*24)-.03*np.sin(f.x*61),f.ell((-.24,1.66,-.4),(.13,.12,.2))),['stone'])
    for s in S:f.add('hatb',f.chain([(s*.17,1.46,.1),(s*.2,1.5,-.1),(s*.22,1.42,-.34)],[.026]*3,.03),.01);f.add('hatb',f.chain([(s*.17,1.46,.1),(s*.19,1.25,.16),(s*.235,1.02,.02),(s*.24,.98,-.34)],[.026]*4,.03),.01)
    neck(f,r=.08);return f
def leg(): f=Leg();boot(f,top=-.46,r=.098,cuff=.034,foot=.17,toe=.082,straps=(-.62,),thigh=.12,heel=1);f.paint('mud',f.y+.74+.03*np.sin(np.arctan2(f.x,f.z)*5),['boot']);return f
def arm(): f=Arm();sleeve(f,r=(.105,.098,.085),to=-.42,wrap=None);f.add('sleeve',f.tor((0,-.42,0),.075,.028),.02);f.add('skin',f.chain([(0,-.42,0),(0,-.62,0)],[.066,.054],.01),.01);f.add('tunic',f.ell((0,0,0),(.125,.12,.12)),.02);return f
def cloak(): f=Cloak(L=.9);cape(f,L=.68,w=.33,gap=(1.2,1.6,1.8),folds=.04,hem=.08,nf=7);return f
def head():
    # half of him has gone already
    f=Head(lo=(-.24,-.3,-.24),hi=(.24,.24,.28));face(f,w=1.0,jaw=(.1,.105,.108),jy=-.075,cheek=.05,brow=.03,nose=((.045,.125),(.0,.155),(-.026,.168)),nr=(.016,.024,.026),nw=.02,bt=(.066,.066,.034),bw=(.015,.017,.008),eye=(.026,.02),bags=1,mouth=None,ears=1.2,chin=1)
    f.cut('skin',f.ell((.07,-.075,.13),(.034,.026,.05)),.02);f.cut('skin',f.ell((-.085,-.075,.12),(.03,.04,.05)),.02)
    e=.018*np.sin(f.y*47)+.012*np.sin(f.y*101+1);f.cut('skin',f.ell((.0,-.03,.185),(.0001,.0001,.0001)),.001)
    f.paint('bone',.028+e-f.x,['skin','brow']);f.add('hole',f.ell((.055,.024,.108),(.034,.031,.028)),.004);f.add('iris',f.ell((.053,.022,.131),(.0115,.0115,.008)),.002)
    f.paint('hole',f.ell((.016,-.03,.17),(.013,.022,.03)),['skin'])
    f.add('lip',f.chain([(-.07,-.105,.1),(-.035,-.1,.128),(0,-.1,.135),(.05,-.095,.122),(.095,-.075,.08)],[.012,.015,.015,.014,.01],.01),.004)
    for i in range(6):x=-.008+i*.0195;z=.147-1.5*max(0,x-.02)**2*8;f.add('teeth',f.box((x,-.09,z),(.0078,.0125,.012),rd=.003),.001);f.add('teeth',f.box((x,-.114,z-.006),(.0074,.0095,.012),rd=.003),.001)
    crop(f,'hair',front=.0,r=(.142,.13,.15));return f
def hair():
    f=Hair(lo=(-.36,-.05,-.4),hi=(.36,.52,.34));a=np.arctan2(f.x,f.z+.02);r=np.sqrt(f.x**2+(f.z+.02)**2);y0=.115+.12*f.z+.16*np.clip(np.abs(f.x)-.14,0,1)
    f.add('hat',np.maximum(np.abs(f.y-y0)-.012,r-.25)*.8,.01);f.add('hat',f.cloth([(.45,.178),(.3,.155),(.1,.165)],folds=.0,sz=1.03,c=(0,-.03),solid=True),.02)
    f.cut('hat',f.ell((.03,.49,-.02),(.15,.05,.14)),.02);f.cut('hat',f.box((-.1,.3,.13),(.055,.012,.05),rot=(0,0,.5)),.01);f.cut('hat',f.ell((0,.0,-.02),(.148,.17,.155)),.01)
    f.add('hatb',f.cloth([(.18,.166),(.125,.17)],th=.012,sz=1.03,c=(0,-.03)),.004);f.paint('hatd',f.box((.1,.36,.1),(.05,.035,.09),rot=(0,.6,.2)),['hat']);return f
