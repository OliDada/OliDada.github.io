# a nun the shape of a bell
from com import *
HS=1.08
T=dict(trunk=1400,head=1500,hair=1200)
COL=dict(boot='#2c2838',sole='#1a1820',legs='#2c2838',tunic='#2c2838',habit='#2c2838',gold='#d8a03c',sleeve='#2c2838',skin='#d8a688',neck='#f4eee0',white='#f4eee0',ink='#1a1218',lip='#9c4a44')
def trunk():
    f=Trunk(h=.0125,lo=(-.7,.05,-.68),hi=(.7,1.72,.68));f.add('habit',f.cloth([(1.5,.1),(1.43,.22),(1.25,.31),(.95,.345),(.65,.4),(.4,.5),(.2,.62),(.14,.63)],solid=True,sz=.96),.03);f.cut('habit',f.cloth([(.4,.38),(.05,.58)],solid=True,sz=.96),.02)
    f.add('gold',f.cloth([(.37,.522),(.27,.582)],th=.045,sz=.96),.004);f.add('white',f.cloth([(1.55,.13),(1.42,.25),(1.3,.32)],solid=True,sz=.96),.01);return f
def leg(): f=Leg();boot(f,top=-.5,r=.08,cuff=.0,foot=.15,toe=.07,thigh=.09);return f
def arm():
    f=Arm(h=.009);f.add('sleeve',f.chain([(0,-.01,0),(0,-.28,0)],[.11,.1],.03),.04);f.add('sleeve',f.cloth([(-.2,.09),(-.54,.155)],solid=True,sz=1),.03);f.add('skin',f.cone((0,-.5,0),(0,-.63,0),.048,.046),.006);return f
def head():
    f=Head(lo=(-.24,-.32,-.22),hi=(.24,.24,.32));f.add('white',f.ell((0,-.0,-.03),(.185,.215,.175)),.03);f.add('white',f.ell((0,-.16,.02),(.165,.12,.15)),.05);f.cut('white',f.ell((0,.01,.16),(.13,.15,.1)),.01);f.add('skin',f.ell((0,.015,.03),(.135,.15,.125)),.004);f.add('skin',f.ell((0,-.06,.07),(.11,.08,.085)),.04);f.add('skin',f.chain([(0,.045,.145),(0,-.01,.205),(0,-.025,.205)],[.025,.034,.036],.02),.02)
    for s in S:f.add('skin',f.ell((s*.075,-.035,.12),(.045,.036,.036)),.025);f.cut('skin',f.ell((s*.06,.03,.165),(.038,.026,.034)),.012);f.add('white',f.ell((s*.06,.028,.13),(.037,.025,.022)),.003);f.add('ink',f.ell((s*.055,.027,.148),(.015,.018,.009)),.002);f.add('ink',f.chain([(s*.02,.06,.158),(s*.06,.082,.152),(s*.11,.085,.115)],[.013,.017,.008],.01),.005)
    f.paint('lip',f.chain([(-.045,-.1,.15),(0,-.088,.155),(.045,-.1,.15)],[.013,.016,.013],.005),['skin']);return f
def hair():
    # the great white hat, like a gull landing
    f=Hair(h=.0098,lo=(-.62,-.06,-.34),hi=(.62,.5,.26));f.add('white',f.ell((0,.12,-.03),(.18,.13,.18)),.03);x=np.abs(f.x);w=.17+.62*np.clip(x-.1,0,1)-.55*np.clip(x-.32,0,1)*1.9;L=.2-.24*np.clip(x-.18,0,1);f.add('white',np.maximum(np.maximum((np.abs(f.y-w-.25*np.clip(f.z*-1,0,1))-.02)*.62,np.abs(f.z+.04)-L),x-.56),.03);return f
