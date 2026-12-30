# a haystack that got up
from com import *
HS=1.12
T=dict(trunk=2300,head=1500,hair=900)
COL=dict(boot='#5a3e2c',sole='#5a3e2c',legs='#5a3e2c',tunic='#dcac44',hay='#dcac44',hayd='#a87828',sleeve='#5a3e2c',wood='#5a3e2c',skin='#e4c088',neck='#dcac44',ink='#20140e',hat='#6a3c28',band='#a83428')
def tier(f,y,h,r0,r1,ph,n=15):
    a=np.arctan2(f.x,f.z)+ph;d=f.cloth([(y+h,r0),(y,r1)],solid=True,sz=.94,folds=.03,nf=n,ph=ph);z=np.abs(((a*n/6.283)%1)-.5)*2;f.add('hay',np.maximum(d,(y+.11*z)-f.y),.012);f.paint('hayd',np.maximum(f.y-(y+.05+.11*z),np.abs(f.y-y)-.2),['hay']) if 0 else None
def trunk():
    f=Trunk(h=.0128,lo=(-.66,.2,-.64),hi=(.66,1.76,.64));tier(f,.28,.7,.42,.58,0);tier(f,.68,.55,.33,.53,.2,14);tier(f,1.06,.5,.13,.43,.5,12)
    f.shade(1-.32*ss(.0,.13,np.minimum.reduce([np.where(f.y<t,9,f.y-t) for t in(0,)])*0+0),['hay']);return f
def leg():
    f=Leg(h=.0088);f.add('legs',f.chain([(0,.02,0),(.01,-.4,.02),(0,-.8,0)],[.06,.05,.05],.01),.02);[f.add('boot',f.chain([(0,-.78,0),(i*.07,-.83,.14)],[.045,.02],.01),.015) for i in(-1,0,1)];return f
def arm():
    f=Arm(h=.0082);f.add('hay',f.chain([(0,.0,0),(0,-.14,0)],[.12,.1],.03),.02);f.add('sleeve',f.chain([(0,-.05,0),(.015,-.32,0),(0,-.62,0)],[.05,.044,.044],.01),.01);f.add('sleeve',f.chain([(.01,-.36,0),(-.08,-.44,-.03),(-.1,-.52,-.03)],[.028,.022,.01],.01),.01);return f
def head():
    f=Head(lo=(-.27,-.3,-.25),hi=(.27,.27,.28));f.add('skin',f.ell((0,.0,0),(.205,.2,.19)),.03);f.add('skin',f.ell((0,-.08,.01),(.21,.14,.19)),.05);a=np.arctan2(f.x,f.z);f.add('hay',np.maximum(f.cloth([(-.16,.1),(-.28,.25)],solid=True,sz=.95),(-.29+.07*np.abs(np.sin(a*6)))-f.y),.008)
    for s in S:f.add('ink',f.ell((s*.085,.03,.172),(.05,.052,.028)),.004);f.add('skin',f.chain([(s*.02,.075,.185),(s*.15,.115,.13)],[.026,.024],.02),.012)
    P=[(-.13,-.07,.155),(-.06,-.115,.185),(.05,-.115,.187),(.14,-.05,.15)];f.paint('ink',f.chain(P,[.017,.02,.02,.017],.005),['skin']);return f
def hair():
    f=Hair(h=.0095,lo=(-.46,.0,-.46),hi=(.46,.55,.46));r=np.hypot(f.x,f.z);w=.17+.45*np.clip(r-.2,0,1)**1.4+.03*np.sin(np.arctan2(f.x,f.z)*2+.6);f.add('hat',np.maximum(np.abs(f.y-w)*.8-.018,r-.35),.01);f.add('hat',f.chain([(0,.18,0),(0,.3,-.01),(.03,.46,-.05)],[.19,.15,.07],.04),.02);f.add('band',f.tor((0,.22,-.005),.182,.03),.004);return f
