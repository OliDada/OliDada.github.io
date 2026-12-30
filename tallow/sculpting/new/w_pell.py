# a nutcracker
from com import *
HS=1.0
T=dict(trunk=1100,head=1900,hair=700)
COL=dict(boot='#26202a',sole='#26202a',legs='#efe6d0',tunic='#c0303a',coat='#c0303a',gold='#e0aa44',sleeve='#c0303a',face='#f0dcb4',white='#fbf6e8',ink='#26202a',hair='#26202a',cheek='#d8605c',joint='#a87444',hand='#f0dcb4')
def trunk():
    f=Trunk(lo=(-.4,.5,-.4),hi=(.4,1.74,.4));y=f.y;f.add('coat',f.cloth([(1.46,.14),(1.4,.23),(1.2,.22),(1.05,.185),(.9,.25),(.7,.3),(.64,.26)],solid=True),.03);f.add('ink',f.cloth([(1.1,.205),(1.02,.205)],solid=True),.006);f.add('gold',f.box((0,1.06,.205),(.045,.04,.015),rd=.01),.004)
    for h in(1.2,1.33):[f.add('gold',f.ell((s*.075,h,.205),(.026,.026,.018)),.004) for s in S]
    f.add('joint',f.ell((0,1.52,0),(.08,.08,.08)),.006);return f
def leg():
    f=Leg();f.add('legs',f.chain([(0,.0,0),(0,-.4,0)],[.085,.072],.02),.01);f.add('boot',f.chain([(0,-.46,0),(0,-.76,0)],[.082,.07],.02),.01);f.add('boot',f.ell((0,-.8,.05),(.08,.055,.13)),.03);return f
def arm():
    f=Arm();f.add('sleeve',f.chain([(0,-.01,0),(0,-.27,0)],[.085,.07],.02),.02);f.add('joint',f.ell((0,-.31,0),(.055,.055,.055)),.004);f.add('sleeve',f.chain([(0,-.36,0),(0,-.54,0)],[.065,.065],.02),.004);f.add('gold',f.tor((0,-.54,0),.06,.018),.004);return f
def head():
    # mostly jaw
    f=Head(lo=(-.27,-.44,-.26),hi=(.27,.24,.32));f.add('face',f.box((0,.05,0),(.195,.155,.18),rd=.07),.02);f.add('face',f.chain([(0,.05,.18),(0,.0,.25)],[.03,.05],.01),.01);f.paint('cheek',f.ell((0,-.0,.28),(.05,.045,.04)),['face'])
    for s in S:f.add('white',f.ell((s*.085,.075,.165),(.055,.05,.035)),.004);f.add('ink',f.ell((s*.075,.068,.196),(.02,.024,.011)),.002);f.add('ink',f.chain([(s*.03,.125,.19),(s*.14,.155,.165)],[.02,.014],.01),.004);f.add('ink',f.chain([(s*.012,-.05,.2),(s*.09,-.055,.2),(s*.17,.0,.165)],[.026,.032,.01],.02),.008)
    f.add('ink',f.box((0,-.16,.06),(.14,.09,.11),rd=.02),.004);f.add('white',f.box((0,-.11,.172),(.115,.03,.014),rd=.008),.002)
    f.add('face',f.box((0,-.31,.09),(.155,.085,.125),rd=.05),.02);f.add('white',f.box((0,-.215,.19),(.11,.028,.014),rd=.008),.002)
    for i in range(1,6):f.paint('ink',np.maximum(np.abs(f.x+.115-.0383*i)-.004,.15-f.z),['white'])
    return f
def hair():
    f=Hair(lo=(-.28,-.16,-.3),hi=(.28,.6,.28));f.add('hair',f.cloth([(.19,.225),(-.12,.215)],th=.035,gap=[(.19,.95),(-.12,1.35)]),.01);f.add('hair',f.cloth([(.56,.235),(.3,.215),(.17,.235)],solid=True),.02);f.add('gold',f.tor((0,.2,0),.232,.024),.004);f.add('gold',f.ell((0,.38,.215),(.06,.075,.025)),.004);return f
