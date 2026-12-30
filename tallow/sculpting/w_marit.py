# Marit, who kept the geese: a tall, thin, tired woman. A headscarf, an apron, and a shawl made of what they left behind
from kit import *
HS=1.05
COL=dict(eye='#1a1618',bill='#e0822c',goosed='#c2bcac',goose='#f4f0e4',boot='#3c2c26',sole='#161214',legs='#4a4440',tunic='#7a5a3c',tunicd='#5c4230',sleeve='#d8ccb0',wrap='#7a5a3c',apron='#e0d6bc',apronl='#b8a888',skin='#c89a7c',neck='#b08468',belt='#8c3c2c',brass='#d8a838',cloak='#ece6d8',feather='#ece6d8',featherd='#a8a498',white='#f0ece0',iris='#7a8a4a',brow='#8a7a68',lips='#a86a5c',mouth='#6a3a34',scarf='#c8882c',scarfd='#a8641e',hair='#a89c8c',wood='#8a6a44',corn='#e0b040')
def trunk():
    f=Trunk(lo=(-.46,.0,-.44),hi=(.46,1.72,.46));torso(f,chest=(.185,.2,.13),waist=(.15,.2,.115))
    skirt(f,bot=.16,r=.4,rt=.155,folds=.06,nf=11,hem=.04,sz=.86,solid=False,th=.02);f.add('tunic',f.cloth([(1.06,.15),(.7,.24)],sz=.86,solid=True),.05)
    f.paint('tunicd',np.maximum(.25-f.y+.012*np.sin(np.arctan2(f.x,f.z)*22),-1),['tunic'])
    # apron
    f.add('apron',f.cloth([(1.03,.168),(.8,.235),(.3,.375)],th=.018,folds=.045,nf=11,ph=0,sz=.88,gap=None,face=0),.01)
    f.g['apron']=np.maximum(f.g['apron'],np.abs(np.arctan2(f.x,f.z/.88))-.62);f.paint('apronl',np.abs(f.y-.37)-.013,['apron']);f.paint('apronl',np.abs(f.y-.42)-.007,['apron'])
    f.add('apron',f.box((0,1.2,.125),(.085,.13,.014),rot=(-.06,0,0),rd=.02),.02)
    # a red sash with the ends hanging, and a pocket full of corn
    f.add('belt',f.cloth([(1.055,.168),(.985,.172)],th=.024,sz=.82),.01)
    for x,l in((-.13,.34),(-.17,.26)):f.add('belt',f.chain([(x,1.0,.1),(x-.02,1.0-l*.5,.15),(x-.01,1.0-l,.2)],[.026,.024,.03],.02,flat=(1,1,1.8)),.012)
    f.add('apronl',f.box((.12,.8,.215),(.065,.075,.022),rot=(-.2,.4,0),rd=.02),.012)
    for i in range(7):f.add('corn',f.ell((.085+.022*(i%4),.875+.012*(i//4),.215-.008*(i%3)),(.014,.014,.014)),.004)
    # blouse collar, beads
    f.add('sleeve',f.cloth([(1.55,.085),(1.49,.13),(1.42,.17)],th=.018,folds=.012,nf=14,sz=.84),.02)
    for i in range(15):a=-1.25+i*.18;f.add('corn' if i%3 else 'belt',f.ell((np.sin(a)*.115,1.45-.075*np.cos(a),.055+.085*np.cos(a)),(.015,.015,.015)),.002)
    neck(f,hi=1.68,r=.058);return f
def leg(): f=Leg();boot(f,top=-.5,r=.07,cuff=.012,thigh=.09,heel=1);return f
def arm():
    f=Arm(h=.0088);f.add('sleeve',f.chain([(0,-.01,0),(0,-.22,0),(0,-.38,0)],[.088,.1,.105],.05),.04);f.add('wrap',f.tor((0,-.4,0),.066,.022),.02);f.add('skin',f.chain([(0,-.38,0),(0,-.5,0),(0,-.63,0)],[.054,.05,.042],.02),.008)
    # she has started to grow some of her own
    for r,(y,l) in enumerate(((-.16,.17),(-.27,.16),(-.38,.13))):
        for i in range(6):a=-.9+i*.36;p=np.array([np.sin(a)*.1,y,np.cos(a)*-.1]);q=p+[np.sin(a)*.06,-l,-np.cos(a)*.07];f.add('cloak' if (i+r)%3 else 'featherd',f.chain([p,(p+q)/2,q],[.024,.032,.005],.01),.008)
    f.shade(1-.2*ss(.2,.8,np.sin(np.arctan2(f.x,f.z)*9)*.5+.5)*ss(-.05,-.38,f.y),['sleeve']);return f
def cloak():
    # rows of feathers, longer towards the bottom
    f=Cloak(L=1.0);rng=np.random.RandomState(7);f.add('cloak',f.cloth([(.03,.15),(-.08,.225),(-.3,.26),(-.62,.3)],th=.015,folds=.02,nf=8,ph=.4,sz=.82,c=(0,-.02),gap=[(.03,1.0),(-.3,1.35),(-.62,1.6)]),.02)
    for r in range(6):
        n=13+r;y=-.02-r*.115;R=np.interp(-y,[0,.1,.3,.62],[.17,.235,.268,.31])
        for i in range(n):
            a=(i/(n-1)-.5)*(6.283-2*(1.15+.1*r))+3.1416+.05*(r%2);l=.15+.022*r
            p=np.array([np.sin(a)*R,y,-.02+np.cos(a)*R*.82]);q=p+[np.sin(a)*.03,-l,np.cos(a)*.026];m='cloak' if (i*3+r)%5 else 'featherd';f.add(m,f.chain([p,(p+q)/2+[np.sin(a)*.012,0,np.cos(a)*.012],q],[.026,.03,.006],.01),.012)
    f.shade(1-.22*ss(.3,.9,np.sin(f.y*54.6)),['cloak']);return f
def head():
    f=Head(lo=(-.2,-.28,-.22),hi=(.2,.24,.24));face(f,w=.9,jaw=(.074,.09,.092),jy=-.062,chin=1,cheek=.036,brow=.02,nose=((.05,.118),(.004,.158),(-.026,.164)),nr=(.013,.017,.018),nw=.014,bt=(.066,.08,.056),bw=(.006,.0075,.004),eye=(.022,.0125),mouth=(-.088,.026,.004),lips='lips',bags=1,ears=.9)
    for s in S:f.paint('mouth',f.cone((s*.034,-.05,.135),(s*.046,-.088,.12),.0038,.003),['skin'])
    crop(f,front=.05);return f
def hair():
    f=Hair(h=.0095,lo=(-.36,-.5,-.52),hi=(.36,.86,.34));d=f.ell((0,.045,-.035),(.152,.172,.172));d=np.maximum(d,(f.z-.085)+(f.y-.1)*-.42);f.add('scarf',d,.01);f.cut('scarf',f.ell((0,.02,-.0),(.134,.152,.146)),.012)
    # tied behind, with the ends down
    f.add('scarf',f.ell((0,-.1,-.17),(.045,.036,.04)),.03)
    for s in S:f.add('scarf',f.chain([(s*.02,-.11,-.18),(s*.07,-.2,-.21),(s*.075,-.33,-.2)],[.03,.045,.05],.03,flat=(1,1,2)),.02);f.add('scarf',f.chain([(s*.135,-.01,.03),(s*.12,-.08,-.06),(s*.03,-.1,-.16)],[.026,.03,.03],.03),.03)
    t=np.linspace(-1.35,1.35,13);f.add('scarfd',f.chain([(np.sin(a)*.139,.03+np.cos(a)*.128,.07+.03*np.cos(a)) for a in t],[.013]*13,.01),.006)
    for x,y,z in((-.08,.12,-.02),(.06,.17,-.06),(.12,.06,-.06),(-.12,.03,-.1),(.0,.2,.0),(.02,.12,-.19),(-.06,.18,-.12)):f.paint('apronl' if 0 else 'scarfd',f.ell((x,y,z),(.022,.022,.022)),['scarf'])
    for s in S:f.add('hair',f.chain([(s*.02,.135,.125),(s*.075,.105,.12),(s*.12,.03,.075)],[.014,.022,.014],.02),.008)
    # the goose, who has made herself comfortable
    f.add('goose',f.ell((0,.27,-.08),(.17,.12,.24)),.02);f.add('goose',f.chain([(0,.27,-.26),(0,.33,-.38),(0,.38,-.46)],[.1,.06,.02],.04,flat=(.7,1,1)),.05)
    f.add('goose',f.chain([(0,.29,.09),(0,.4,.17),(0,.54,.15),(0,.66,.11),(0,.71,.14)],[.095,.062,.048,.046,.055],.04),.05);f.add('goose',f.ell((0,.72,.15),(.06,.056,.076)),.02)
    f.add('bill',f.chain([(0,.715,.2),(0,.7,.26),(0,.69,.3)],[.036,.03,.02],.02,flat=(.8,1.25,1)),.006)
    for s in S:
        f.add('eye',f.ell((s*.052,.738,.175),(.014,.015,.015)),.002)
        for i,(y,z,l) in enumerate(((.29,-.02,.3),(.27,-.1,.32),(.25,-.18,.3),(.24,-.26,.24))):f.add('goose' if i%2 else 'goosed',f.chain([(s*.13,y,z+.08),(s*.19,y-.08,z),(s*(.2),y-l*.75,z-.05)],[.05,.05,.012],.03,flat=(1.5,1,1)),.01)
    # one plait
    for i in range(7):f.add('hair',f.ell((.1+.012*np.sin(i*3.1),-.12-i*.045,-.12+.035*min(i,3)+.0*i),(.03-.002*i,.032,.03-.002*i)),.012)
    f.add('scarfd',f.tor((.1,-.415,-.015),.017,.011),.004);f.add('hair',f.cone((.1,-.42,-.015),(.1,-.47,-.01),.022,.006),.008);return f
