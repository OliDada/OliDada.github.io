# Motley: a tumbler toy the size of a man. He always gets up again. That is the joke
from com import *
HS=1.0
T=dict(trunk=2300,head=2900,hair=1300)
COL=dict(boot='#d8a838',sole='#5a3a1c',legs='#5a2440',tunic='#b02c3c',red='#b02c3c',gold='#dca440',blue='#34507e',plum='#5a2440',cream='#ecdfc0',ruff='#ecdfc0',ruffd='#b8a284',sleeve='#34507e',cuff='#dca440',face='#e8d8b8',faced='#c8a880',cheek='#c4483c',neck='#e8d8b8',line='#24141c',white='#fbf4dc',iris='#24141c',mouth='#3a0e1c',teeth='#f4e8c4',gum='#a83848')
def patchw(f,on,n=8,ky=5.2,y0=0,tw=.0):
    a=np.arctan2(f.x,f.z)/6.283*n;v=(f.y-y0)*ky;p=np.floor((a+v)/1);q=np.floor((a-v)/1);m=(p*2+q*3)%4
    for i,c in((1,'gold'),(2,'blue'),(3,'plum')):f.paint(c,np.where(m==i,-.02,.02),on)
    e=np.minimum(np.abs(((a+v)%1)-.5),np.abs(((a-v)%1)-.5));f.shade(1-.5*ss(.45,.5,np.maximum(np.abs(((a+v)%1)-.5),np.abs(((a-v)%1)-.5))),['red','gold','blue','plum'])
def trunk():
    f=Trunk(h=.0112,lo=(-.64,.18,-.62),hi=(.64,1.76,.62));f.add('red',f.ell((0,.93,0),(.54,.55,.52)),.04);f.add('red',f.ell((0,1.38,-.01),(.3,.22,.27)),.1);patchw(f,['red'],8,3.4,.9);a=np.arctan2(f.x,f.z);r=np.hypot(f.x,f.z)
    for i in range(3):y=.82+i*.2;z=.52*np.sqrt(max(0,1-((y-.93)/.55)**2));f.add('cream',f.ell((0,y,z),(.07,.07,.05)),.006)
    for h,R in((1.44,.4),(1.5,.36)):w=h-.18*np.clip(r-.2,0,1)+.028*np.sin(a*15+h*30)*np.clip((r-.1)/.2,0,1);f.add('ruff',np.maximum(np.abs(f.y-w)*.65-.018,r-R),.008)
    f.paint('ruffd',r*-1+.375,['ruff']);f.shade(1-.35*ss(.1,-.9,np.sin(a*15)),['ruff']);f.cut('red',f.ell((0,.38,0),(.26,.12,.2)),.04);return f
def leg():
    f=Leg();f.add('legs',f.chain([(0,-.76,0),(0,-.5,0),(0,-.1,0)],[.075,.09,.12],.03),.03);f.add('boot',f.chain([(0,-.79,-.03),(0,-.79,.12),(0,-.76,.27),(0,-.66,.31)],[.082,.08,.05,.03],.04),.03);f.add('sole',f.box((0,-.85,.06),(.075,.014,.15),rd=.012),.01);f.add('cuff' if 0 else 'boot',f.tor((0,-.68,0),.08,.026),.01);return f
def arm():
    f=Arm(h=.009);f.add('sleeve',f.ell((0,-.13,0),(.145,.17,.145)),.04);f.add('sleeve',f.ell((0,-.4,0),(.11,.15,.11)),.05);f.add('cuff',f.tor((0,-.28,0),.082,.026),.006);f.add('cuff',f.cloth([(-.52,.075),(-.6,.115)],th=.016,folds=.016,nf=8),.008);f.add('face',f.cone((0,-.5,0),(0,-.62,0),.05,.05),.006);f.paint('gold',np.maximum(np.abs(((np.arctan2(f.x,f.z)/6.283*6)%1)-.5)-.2,-.3-f.y),['sleeve']);return f
def head():
    # wide, and most of it is mouth
    f=Head(lo=(-.3,-.3,-.26),hi=(.3,.28,.32));f.add('face',f.ell((0,.0,0),(.235,.21,.21)),.03)
    for s in S:
        f.add('face',f.ell((s*.15,-.02,.12),(.075,.065,.07)),.05);f.add('cheek',f.ell((s*.165,-.005,.172),(.034,.032,.022)),.006)
        f.cut('face',f.ell((s*.082,.075,.2),(.05,.034,.05),(0,0,-s*.3)),.015);f.add('white',f.ell((s*.082,.074,.152),(.05,.036,.036),(0,0,-s*.3)),.003);f.add('iris',f.ell((s*.07,.068,.19),(.012,.014,.009)),.002);f.add('face',f.chain([(s*.02,.108,.2),(s*.08,.128,.185),(s*.15,.095,.14)],[.018,.024,.012],.02),.012)
        f.add('line',f.chain([(s*.018,.135,.2),(s*.075,.18,.17),(s*.15,.15,.13)],[.008,.014,.005],.01),.006);f.paint('faced',f.chain([(s*.19,.03,.16),(s*.2,-.05,.13)],[.008,.006],.01),['face'])
    f.add('cheek',f.chain([(0,.05,.21),(0,.02,.26)],[.03,.046],.02),.01)
    P=[(-.2,-.035,.125),(-.12,-.1,.18),(0,-.12,.2),(.12,-.1,.18),(.2,-.035,.125)];f.cut('face',f.chain(P,[.014,.05,.062,.05,.014],.02),.012);f.add('mouth',f.chain([(x*.93,y,z-.065) for x,y,z in P],[.02,.052,.064,.052,.02],.02),.003);f.add('gum',f.chain([(-.06,-.155,.15),(.06,-.155,.15)],[.03,.03],.02),.006)
    for i in range(12):
        u=(i+.5)/12*2-1;x=u*.165;z=.2-.062*u*u;y=-.118+.085*u*u;h=.026*(1-.45*u*u)
        f.add('teeth',f.box((x,y+.036*(1-.5*u*u),z),(.0115,h,.012),rd=.004),.001)
        if i not in(4,):f.add('teeth',f.box((x,y-.036*(1-.5*u*u),z-.006),(.011,h*.85,.012),rd=.004),.001)
    return f
def hair():
    # a close cap of the same patches with two fat tails, tied off
    f=Hair(lo=(-.5,-.24,-.4),hi=(.5,.4,.28));d=f.ell((0,.02,-.015),(.252,.24,.232));d=np.maximum(d,(f.z-.06)+(f.y-.13)*-.75);f.add('red',d,.01);f.cut('red',f.ell((0,0,0),(.225,.205,.205)),.01)
    for s in S:f.add('red',f.chain([(s*.12,.15,-.04),(s*.27,.24,-.06),(s*.38,.16,-.06),(s*.42,.0,-.05)],[.13,.11,.085,.06],.06),.05);f.add('cream',f.ell((s*.425,-.07,-.05),(.055,.055,.055)),.004)
    patchw(f,['red'],7,4.2,.1);return f
