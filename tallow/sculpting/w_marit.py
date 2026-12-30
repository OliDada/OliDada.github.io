# Marit: the clothes are hers. What is in them is one of the geese
from com import *
HS=1.0
T=dict(trunk=2500,head=2100,hair=900)
COL=dict(boot='#d8742c',sole='#8a4418',legs='#d8742c',tunic='#3a3450',dress='#3a3450',dressd='#262038',apron='#d8ccb0',aprond='#a89878',shawl='#a83438',shawld='#6a1c2c',fringe='#d8a848',sleeve='#ece6d6',down='#ece6d6',downd='#bcb4a4',skin='#f0eadc',neck='#ece6d6',bill='#dc7a28',billd='#8a4418',ink='#16121a',ring='#dc7a28',teeth='#f4ecd4',scarf='#a83438',mouth='#5a1c20',white='#f0eadc')
def trunk():
    f=Trunk(h=.0112,lo=(-.62,.05,-.66),hi=(.62,1.9,.6));y=f.y;a=np.arctan2(f.x,f.z)
    # a goose's body, in a good black dress that was never cut for it
    f.add('dress',f.ell((0,1.08,.06),(.37,.36,.36)),.05);f.add('dress',f.ell((0,.92,-.16),(.36,.32,.38)),.12);f.add('dress',f.cloth([(1.1,.33),(.8,.44),(.45,.49),(.3,.5)],folds=.045,nf=12,solid=True,sz=.98,hem=.03,c=(0,-.03)),.08);f.cut('dress',f.cloth([(.6,.38),(.1,.46)],solid=True,sz=.98,c=(0,-.03)),.02);f.shade(1-.3*ss(.2,.95,np.sin(a*12))*ss(1.0,.4,y),['dress']);f.paint('dressd',np.abs(y-.4)-.02,['dress'])
    ap=f.cloth([(1.0,.41),(.8,.47),(.42,.525)],th=.02,folds=.025,nf=10,ph=0,sz=.98,c=(0,-.0));f.add('apron',np.maximum(ap,np.abs(a)-.52),.008);f.paint('aprond',np.abs(y-.5)-.018,['apron'])
    # the shawl, crossed over the breast
    f.add('shawl',f.cloth([(1.52,.15),(1.4,.28),(1.2,.41),(1.02,.45)],th=.034,sz=.96,folds=.012,nf=11,c=(0,.0),hem=.05),.03);f.paint('shawld',np.abs(y-1.13)-.022,['shawl']);f.paint('fringe',np.abs(y-1.18)-.008,['shawl'])
    for i in range(30):b=i/30*6.283;f.add('fringe',f.cone((np.sin(b)*.455,1.02,np.cos(b)*.435),(np.sin(b)*.47,.93,np.cos(b)*.45),.014,.012),.004)
    f.cut('shawl',f.cone((0,1.12,.5),(0,1.5,.2),.012,.03),.02)
    # the neck
    f.add('down',f.chain([(0,1.36,.03),(0,1.56,.0),(0,1.8,.02)],[.17,.115,.09],.05),.03);f.shade(1-.14*ss(.2,.9,np.sin(y*60+a*3)),['down'])
    f.add('down',f.chain([(0,.82,-.45),(0,.9,-.55),(0,1.0,-.63)],[.14,.09,.02],.05,flat=(.7,1.2,1)),.02);return f
def leg():
    f=Leg();f.add('legs',f.chain([(0,.0,0),(0,-.4,0),(0,-.76,0)],[.07,.058,.052],.02),.02);f.add('legs',f.ell((0,-.43,0),(.066,.06,.066)),.02);f.shade(1-.25*ss(.3,.9,np.sin(f.y*80)),['legs'])
    for i in(-1,0,1):f.add('boot',f.chain([(0,-.8,-.01),(i*.055,-.825,.1),(i*.1,-.835,.22)],[.046,.036,.022],.02),.02)
    w=np.maximum(np.maximum(np.abs(f.y+.838)-.012,f.z-.19),np.maximum(np.abs(f.x)-.09*np.clip(f.z/.19,0,1)-.02,-f.z));f.add('boot',w,.015);return f
def arm():
    # wings, with something like fingers at the end
    f=Arm(h=.0092,lo=(-.2,-.76,-.24),hi=(.2,.15,.2)) if 0 else F((-.21,-.78,-.26),(.21,.15,.21),.0095);f.add('sleeve',f.chain([(0,-.01,0),(0,-.3,0),(0,-.6,0)],[.12,.095,.06],.05),.04)
    for r in range(4):
        for i in range(6):b=2.2+i*.38;p=np.array([np.sin(b)*.08,-.1-.13*r,np.cos(b)*.08]);f.add('sleeve' if (i+r)%3 else 'downd',f.chain([p,p+[np.sin(b)*.04,-.1,np.cos(b)*.06],p+[np.sin(b)*.03,-.2+.02*r,np.cos(b)*.05]],[.034,.036,.007],.01),.012)
    return f
def head():
    f=Head(lo=(-.2,-.3,-.24),hi=(.2,.26,.52));f.add('skin',f.ell((0,.05,.0),(.125,.12,.145)),.03);f.add('skin',f.chain([(0,-.02,-.0),(0,-.18,-.02),(0,-.26,-.02)],[.105,.09,.09],.03),.05)
    # the bill, open a little. Geese have teeth, and people forget
    f.add('bill',f.chain([(0,.07,.1),(0,.045,.24),(0,.015,.38),(0,.0,.44)],[.085,.062,.052,.03],.03,flat=(.86,1.25,1)),.012);f.add('bill',f.ell((0,.12,.13),(.045,.04,.05)),.03);f.add('billd',f.chain([(0,-.035,.1),(0,-.07,.24),(0,-.085,.38)],[.062,.044,.032],.02,flat=(.85,1.4,1)),.004);f.add('mouth',f.chain([(0,-.005,.1),(0,-.025,.24),(0,-.035,.36)],[.055,.036,.022],.02),.003)
    for s in S:
        for i in range(8):z=.17+i*.028;f.add('teeth',f.cone((s*(.054-.002*i),.018-.005*i,z),(s*(.052-.002*i),-.018-.005*i,z+.004),.0105,.003),.003)
        f.paint('ink',f.ell((s*.03,.1,.25),(.012,.02,.03)),['bill']);f.add('ring',f.ell((s*.1,.085,.055),(.036,.044,.044)),.006);f.add('ink',f.ell((s*.118,.086,.062),(.026,.031,.031)),.003);f.add('skin',f.ell((s*.142,.097,.072),(.008,.008,.008)),.001);f.add('skin',f.chain([(s*.06,.13,.11),(s*.11,.14,.05),(s*.115,.11,-.01)],[.02,.024,.014],.02),.012)
    f.shade(1-.14*ss(.2,.9,np.sin(f.y*55+f.z*30)),['skin']);return f
def hair():
    # and a scarf tied under the chin
    f=Hair(lo=(-.26,-.36,-.34),hi=(.26,.3,.26));d=f.ell((0,.06,-.03),(.158,.15,.17));d=np.maximum(d,(f.z-.065)+(f.y-.1)*-.35);f.add('scarf',d,.01);f.add('scarf',f.chain([(0,.02,-.1),(0,-.1,-.17),(0,-.2,-.2)],[.13,.1,.02],.04),.04)
    for s in S:f.add('scarf',f.chain([(s*.135,.05,.01),(s*.115,-.07,.03),(s*.03,-.15,.09)],[.036,.036,.034],.03),.03);f.add('scarf',f.chain([(0,-.155,.1),(s*.07,-.22,.13),(s*.1,-.3,.12)],[.03,.04,.012],.02,flat=(1,1,1.6)),.012)
    f.add('scarf',f.ell((0,-.15,.105),(.036,.032,.032)),.01);f.cut('scarf',f.ell((0,.04,.01),(.128,.125,.15)),.008);f.paint('fringe',np.abs((f.z-.045)+(f.y-.1)*-.35)-.01,['scarf']);return f
