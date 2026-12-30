from kit import *
HS=1.1
COL=dict(tear='#5a86b8',boot='#7a2838',boot2='#3a4a68',sole='#1e161c',legs='#3a4a68',tunic='#8a2c3c',blue='#3a4a68',gold='#d0a040',sleeve='#8a2c3c',wrap='#d8d0c0',ruff='#ded6c6',belt='#2c2028',brass='#d8a838',cloak='#2c3448',mask='#e6dece',maskd='#b8ac98',line='#1a1420',red='#b83440',blush='#d08078',white='#f4ecdc',iris='#1a1420',cap='#8a2c3c',cap2='#3a4a68',bell='#e0b040',neck='#a87458',hair='#2a2026')
def trunk():
    f=Trunk();torso(f,chest=(.195,.2,.138),waist=(.158,.2,.12));ang=np.arctan2(f.x,f.z)
    # a skirt of eight points
    skirt(f,bot=.66,r=.3,rt=.165,folds=.0,hem=0,solid=False,th=.016);k=np.abs(((ang/6.283*8)%1)-.5)*2;f.g['tunic']=np.maximum(f.g['tunic'],(.66+.16*(1-k)-f.y)*.7)
    f.add('legs',f.cloth([(1.05,.155),(.8,.19)],sz=.8,solid=True),.02)
    f.paint('blue',np.where(((ang/6.283*8).round()%2)==0,-1.,1.)*np.where(f.y<1.0,1,-1)*-1,['tunic'])
    # diamonds on the chest
    u=(f.x/.075+(f.y-1.0)/.115);v=(f.x/.075-(f.y-1.0)/.115);f.paint('tunic',np.where(f.y>1.03,-1.,1.),['tunic']);f.paint('gold',np.where((f.y>1.03)&((np.floor(u/2)+np.floor(v/2))%2==0),-1.,1.),['tunic']);f.paint('blue',np.where((f.y>1.03)&((np.floor(u/2)+np.floor(v/2))%2==1)&(np.floor(u/2)%2==0),-1.,1.),['tunic'])
    f.add('belt',f.cloth([(1.03,.178),(.99,.18)],th=.018,sz=.8),.01);f.add('brass',f.ell((0,1.01,.158),(.03,.03,.014)),.005)
    # the ruff
    r=np.sqrt(f.x**2+(f.z/.92)**2);y0=1.5+.032*np.sin(ang*13)*np.clip((r-.08)/.1,0,1)-.1*np.clip(r-.08,0,1);f.add('ruff',np.maximum(np.abs(f.y-y0)*.6-.012,r-.225),.01);f.add('ruff',f.cone((0,1.46,0),(0,1.55,0),.095,.075),.02);f.shade(1-.35*ss(.1,-.9,np.sin(ang*13)),['ruff'])
    neck(f);return f
def leg():
    f=Leg();boot(f,top=-.6,r=.07,cuff=.014,point=.09,thigh=.1,toe=.06);f.add('brass',f.ell((.004,-.7,.285),(.022,.022,.022)),.004);f.paint('gold',np.abs(((f.y+f.x*.6)*9)%1-.5)-.12,['legs']);return f
def arm(): f=Arm();sleeve(f,r=(.115,.075,.06));f.add('sleeve',f.ell((0,-.08,0),(.118,.12,.118)),.03);a=np.arctan2(f.x,f.z);f.paint('gold',np.maximum(np.abs(((a/6.283*7)%1)-.5)-.16,-.2-f.y),['sleeve']);f.add('ruff',f.cloth([(-.52,.06),(-.6,.1)],th=.012,folds=.016,nf=9),.01);return f
def cloak(): f=Cloak(L=.85);cape(f,L=.66,w=.3,gap=(1.3,1.7,1.9),folds=.05,hem=.1,nf=8);return f
def head():
    f=Head(lo=(-.2,-.28,-.32),hi=(.2,.24,.46));f.add('mask',f.ell((0,.02,.0),(.126,.165,.14)),.03);f.add('mask',f.ell((0,-.085,.045),(.075,.085,.09)),.05);f.add('hair',f.ell((0,.03,-.03),(.13,.158,.14)),.005)
    for s in S:f.add('mask',f.ell((s*.07,-.012,.09),(.038,.034,.034)),.03);f.add('mask',f.chain([(s*.015,.065,.125),(s*.055,.09,.12),(s*.1,.07,.08)],[.014,.018,.012],.02),.02)
    # the nose
    f.add('mask',f.chain([(0,.045,.12),(0,.02,.2),(0,-.01,.3),(0,-.055,.385)],[.024,.03,.024,.009],.03),.03)
    for s in S:
        f.cut('mask',f.ell((s*.054,.028,.142),(.033,.02,.03),rot=(0,0,s*.25)),.006);f.add('line',f.ell((s*.054,.028,.112),(.034,.023,.012)),.002);f.add('white',f.ell((s*.052,.026,.116),(.016,.012,.012)),.002);f.add('iris',f.ell((s*.05,.026,.125),(.007,.008,.006)),.002)
        f.paint('red',f.cone((s*.056,.05,.12),(s*.06,.115,.11),.011,.003),['mask']);f.paint('red',f.cone((s*.058,.0,.12),(s*.066,-.075,.1),.01,.002),['mask']);f.paint('blush',f.ell((s*.088,-.035,.1),(.025,.022,.05)),['mask'])
    f.add('line',f.chain([(-.062,-.06,.108),(-.03,-.092,.124),(0,-.1,.13),(.03,-.092,.124),(.062,-.06,.108)],[.004,.007,.008,.007,.004],.01),.003)
    f.add('mask',np.maximum(f.ell((0,.015,-.12),(.132,.17,.135)),f.z+.1),.004);f.add('mask',f.chain([(0,.05,-.245),(0,.0,-.268)],[.014,.022],.02),.02)
    for s in S:
        f.add('mask',f.chain([(s*.02,.105,-.235),(s*.06,.085,-.232),(s*.1,.05,-.2)],[.012,.016,.012],.02),.015)
        f.cut('mask',f.ell((s*.055,.03,-.25),(.034,.022,.03),rot=(0,0,-s*.45)),.006);f.add('line',f.ell((s*.055,.03,-.215),(.036,.026,.012),rot=(0,0,-s*.45)),.002)
        f.paint('tear',f.cone((s*.06,.0,-.24),(s*.068,-.12,-.2),.016,.02),['mask'])
    f.add('line',f.chain([(-.06,-.12,-.205),(-.03,-.088,-.236),(0,-.078,-.246),(.03,-.088,-.236),(.06,-.12,-.205)],[.006,.012,.014,.012,.006],.01),.003)
    f.add('line',f.chain([(-.03,.0+.103,.128),(.0,.12,.13)],[.003,.003],.01),.003);return f
def hair():
    f=Hair(lo=(-.52,-.2,-.3),hi=(.52,.46,.24));d=f.ell((0,.045,-.03),(.155,.17,.165));d=np.maximum(d,(f.z-.055)+(f.y-.1)*-.4);f.add('cap',d,.01)
    f.add('cap',f.chain([(np.sin(a)*.145,.04+np.cos(a)*.155,.055-.03*np.sin(a)**2) for a in np.linspace(-2.1,2.1,15)],[.018]*15,.01),.01)
    for s in S:f.add('cap',f.chain([(s*.07,.14,-.02),(s*.17,.27,-.03),(s*.3,.29,-.03),(s*.4,.18,-.02),(s*.43,.06,.0)],[.1,.075,.055,.035,.015],.05),.05);f.add('bell',f.ell((s*.433,.03,.0),(.036,.036,.036)),.004)
    f.cut('cap',f.ell((0,.0,-.24),(.125,.155,.2)),.01);f.add('cap',f.chain([(0,.15,-.02),(0,.34,-.05),(0,.42,.03),(0,.38,.12)],[.09,.06,.035,.014],.05),.05);f.add('bell',f.ell((0,.35,.135),(.034,.034,.034)),.004);f.paint('cap2',f.x-0,['cap']);return f
