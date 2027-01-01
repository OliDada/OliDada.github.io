# the long bones: something very big that lay down and was left. One length of it with its spine, ribs, hips and tail, and its skull.
# bcar lies along x, head end at -x. A quarter of the size it has in the game, and the ribs reach the ground where places.js puts a stop
from kit import *
from w_arena import S
COL=dict(bone='#e0d6bc',boned='#a89a80',dark='#2a2226',tooth='#f0e8d0',moss='#6c7c44',soil='#6a5644')
T=dict(bcar=3400,bskull=2400)
def bcar():
    f=F((-1.5,-.05,-.52),(1.75,.72,.52),.0135);R=np.random.RandomState(4)
    sp=[(-1.38,.2),(-1.15,.36),(-.9,.47),(-.52,.56),(-.15,.6),(.22,.57),(.6,.48),(.9,.36),(1.15,.22),(1.38,.1),(1.6,.03)]
    X=np.array([p[0] for p in sp]);Y=np.array([p[1] for p in sp]);yy=lambda x:np.interp(x,X,Y)
    f.add('bone',f.chain([(x,y-.03,0) for x,y in sp],[.03,.042,.05,.055,.055,.05,.045,.04,.03,.022,.012],.03),.02)
    # the backbone, one piece after the other, each with its fin and two stubs
    n=24
    for i in range(n):
        u=i/(n-1);x=-1.34+u*2.86;y=yy(x);k=.5+.75*np.sin(min(1,u*1.5+.12)*np.pi*.85)
        if k<.2:k=.2
        f.add('bone',f.ell((x,y,0),(.043,.056*k+.014,.062*k+.012)),.012)
        if u<.8:f.add('bone',f.cone((x,y+.03*k,0),(x+.045,y+.17*k,(i%3-1)*.012),.024*k+.006,.009),.018)
        for s in S:f.add('boned',f.cone((x,y,s*.03),(x+.015,y-.01,s*(.05+.07*k)),.018,.008),.012)
    # ribs: two to a side for every stop, they swell out, come down and go into the ground. Some are broken off
    for i in range(6):
        u=(-3.6+i*1.5)/4;s_=[.8,1,1.1,1.05,.9,.7][i];
        for j,dx in enumerate((0,.185)):
            if i==5 and j:continue
            for s in S:
                x=u+dx;w=.4*s_*(1-.06*j);y=yy(x);cut=(i,j,s) in((1,1,-1),(3,1,1),(4,1,-1),(2,1,1))
                P=[(x,y-.01,s*.03),(x+.02,y+.03,s*w*.5),(x+.01,y-.1,s*w*.95),(x-.03,y*.42,s*w*1.06),(x-.06,-.03,s*w*.86)];r=[.032,.034,.03,.027,.018]
                if cut:P=P[:3]+[(x-.0,y-.2,s*w*1.03)];r=[.03,.03,.025,.01]
                f.add('bone',f.chain(P,r,.03),.014)
    # hips
    for s in S:
        f.add('bone',f.chain([(.98,yy(.98),s*.03),(.95,yy(.95)+.07,s*.16),(1.08,.16,s*.25)],[.045,.06,.04],.03),.03)
        f.add('bone',f.chain([(1.07,.17,s*.25),(.84,.1,s*.37),(.7,.0,s*.36)],[.045,.032,.04],.02),.02);f.add('bone',f.ell((.69,.02,s*.36),(.055,.05,.05)),.02)
    # shoulder blades
    for s in S:f.add('bone',f.ell((-1.08,.33,s*.17),(.1,.15,.022),(s*.35,0,.35)),.02)
    f.shade(1-.22*ss(.1,.8,np.sin(f.x*37+f.y*9)*np.sin(f.z*33+2)),['bone']);f.paint('boned',f.y-.1-.05*np.sin(f.x*19)*np.sin(f.z*23),['bone']);f.paint('moss',np.sin(f.x*9+1)*np.sin(f.z*14)*.3+.26-f.y*.38,['bone','boned']);return f
def bskull():
    # long in the jaw and lying on it, one tusk gone. It looks towards -x
    f=F((-1.0,-.05,-.75),(.78,1.08,.75),.0165)
    f.add('bone',f.ell((.28,.47,0),(.4,.33,.36)),.02);f.add('bone',f.ell((-.02,.5,0),(.34,.25,.3)),.1)
    f.add('bone',f.chain([(-.02,.42,0),(-.42,.33,0),(-.86,.25,0)],[.25,.19,.125],.06,(1,.8,1)),.1)
    f.add('bone',f.chain([(.3,.72,0),(.0,.7,0),(-.3,.52,0)],[.07,.08,.05],.05),.08)
    for s in S:
        f.add('bone',f.chain([(.42,.42,s*.3),(.1,.3,s*.4),(-.2,.3,s*.27)],[.07,.062,.05],.04),.05)            # cheek
        f.add('bone',f.chain([(-.14,.66,s*.12),(-.02,.68,s*.27),(.16,.62,s*.34)],[.055,.06,.05],.03),.05)      # brow
        f.add('bone',f.chain([(.42,.12,s*.3),(-.1,.06,s*.25),(-.55,.05,s*.16),(-.86,.06,s*.06)],[.075,.065,.055,.05],.04),.05) # jaw
        f.add('bone',f.chain([(.42,.12,s*.3),(.5,.36,s*.3)],[.07,.05],.03),.04)
        h=[(.34,.7,s*.22),(.5,.86,s*.42),(.46,.98,s*.6),(.26,1.03,s*.68)];f.add('boned',f.chain(h if s>0 else h[:2]+[(.53,.9,s*.5)],[.085,.07,.05,.014] if s>0 else [.085,.07,.05],.03),.05)
    hl=[]
    def hole(d,k):f.cut('bone',d,k);hl.append(d)
    for s in S:
        hole(f.ell((-.0,.52,s*.3),(.12,.105,.15),(0,s*.35,0)),.02);hole(f.ell((-.76,.35,s*.055),(.065,.04,.035)),.012);hole(f.ell((.18,.28,s*.36),(.12,.05,.12)),.02)
        for i in range(6):x=-.84+i*.115;z=s*(.075+.026*i);f.add('tooth',f.cone((x,.23+.012*i,z),(x-.01,.1,z*1.03),.026-.001*i,.008),.006)
        f.add('tooth',f.chain([(-.84,.22,s*.1),(-.9,.1,s*.14),(-.93,.0,s*.13)],[.036,.028,.008],.02),.01)
    hole(f.box((-.38,.165,0),(.42,.02,.22),rd=.01),.01)
    for a,b in(((.18,.79,.02),(.3,.7,.13)),((.3,.7,.13),(.26,.62,.27)),((.3,.7,.13),(.42,.68,.12))):hole(f.cone(a,b,.011,.008),.004)
    f.shade(1-.2*ss(.1,.8,np.sin(f.x*19+f.y*7)*np.sin(f.z*17+f.y*11)),['bone']);f.paint('boned',f.y-.14-.05*np.sin(f.x*13)*np.sin(f.z*15),['bone']);f.paint('moss',np.sin(f.x*7+2)*np.sin(f.z*9+1)*.3+.33-f.y*.3+(f.y<.4),['bone','boned'])
    for d in hl:f.paint('dark',d-.014,['bone','boned','moss'])
    return f
P=['bcar','bskull']
