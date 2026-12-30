# a long coat with a poacher in it
from com import *
HS=.98
T=dict(trunk=1300,head=1700,hair=900)
COL=dict(boot='#2c221c',sole='#1a1410',legs='#2c221c',tunic='#3c5a34',coat='#3c5a34',sleeve='#3c5a34',skin='#ecc49c',neck='#ecc49c',hair='#201a1c',ink='#1a1210',white='#f6ecd6',hat='#2c221c',red='#b83a2c')
def trunk():
    f=Trunk(h=.0102,lo=(-.36,.2,-.36),hi=(.36,1.86,.36));f.add('coat',f.cloth([(1.46,.12),(1.38,.215),(1.15,.19),(.98,.215),(.8,.26),(.26,.33)],solid=True,sz=.86),.03);f.cut('coat',f.cloth([(.76,.2),(.15,.28)],solid=True,sz=.86),.02);f.cut('coat',np.maximum(np.abs(f.x)-.012-.12*np.clip(.95-f.y,0,1),np.maximum(-f.z,f.y-.95)),.01)
    f.add('coat',f.cloth([(1.68,.175),(1.58,.15),(1.42,.13)],th=.024,sz=.95,gap=[(1.76,.85),(1.42,.35)]),.015);f.add('skin',f.cone((0,1.4,0),(0,1.62,0),.055,.055),.01);return f
def leg(): f=Leg(h=.009);boot(f,top=-.3,r=.07,cuff=.0,foot=.16,toe=.065,thigh=.085);return f
def arm():
    f=Arm(h=.0082);f.add('sleeve',f.chain([(0,-.01,0),(0,-.3,0),(0,-.54,0)],[.078,.062,.072],.02),.03);f.add('skin',f.cone((0,-.53,0),(0,-.63,0),.042,.042),.006);return f
def head():
    f=Head(lo=(-.2,-.34,-.2),hi=(.2,.24,.36));f.add('skin',f.ell((0,.03,-.01),(.115,.15,.135)),.03);f.add('skin',f.chain([(0,-.06,.04),(0,-.17,.09)],[.095,.05],.03),.05);f.add('skin',f.chain([(0,.05,.11),(0,.01,.2),(0,-.055,.28)],[.028,.034,.018],.02),.015)
    for s in S:f.add('skin',f.ell((s*.07,-.02,.08),(.036,.03,.036)),.025);f.cut('skin',f.ell((s*.055,.028,.142),(.036,.024,.036)),.012);f.add('white',f.ell((s*.055,.026,.108),(.034,.022,.022)),.003);f.add('ink',f.ell((s*.05,.026,.127),(.013,.017,.008)),.002);f.add('hair',f.chain([(s*.012,.055,.14),(s*.055,.068,.135),(s*.105,.07,.09)],[.012,.017,.008],.01),.006);f.add('skin',f.ell((s*.12,.0,.0),(.022,.045,.03)),.012)
    f.paint('ink',f.chain([(-.05,-.105,.12),(.055,-.095,.12)],[.011,.011],.005),['skin']);d=f.ell((0,.04,-.035),(.135,.155,.15));f.add('hair',np.maximum(d,(f.z-.045)+(f.y-.1)*-.5),.01);return f
def hair():
    f=Hair(h=.0092,lo=(-.44,.02,-.44),hi=(.44,.46,.44));r=np.hypot(f.x,f.z);w=.16+.1*np.clip(f.z-.12,0,1)+.3*np.clip(np.abs(f.x)-.16,0,1);f.add('hat',np.maximum(np.abs(f.y-w)*.85-.018,r-.3),.01);f.add('hat',f.cloth([(.38,.125),(.35,.15),(.14,.165)],solid=True,sz=.98),.015);f.add('red',f.tor((0,.205,0),.162,.024),.004);return f
