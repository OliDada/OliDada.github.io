# Vane: went up to mend the steeple and came down wearing it
from com import *
HS=1.0
T=dict(trunk=2400,hair=1700,head=1700)
COL=dict(boot='#3a3440',sole='#141016',legs='#3a3440',tunic='#56688c',slate='#56688c',slatel='#7488a8',slated='#384668',lead='#a8b0bc',gold='#d8a040',wood='#5a4030',sleeve='#56688c',cuff='#a8b0bc',skin='#cfa088',neck='#b8866c',white='#f4f2ea',iris='#5aa8d8',brow='#e8e4ec',mouth='#5a2c30',dark='#1a1420',scar='#8a4450')
def slates(f,rows,sq=1.,skip=None,seed=2):
    rng=np.random.RandomState(seed)
    for j,(y,r,n) in enumerate(rows):
        for i in range(n):
            b=(i+.5*(j%2))/n*6.283
            if skip and skip(b,y):continue
            o=np.array([np.sin(b),0,np.cos(b)]);t=np.array([o[2],0,-o[0]]);X=f.x*o[0]+f.z*o[2];U=f.x*t[0]+f.z*t[2];h=(rows[0][0]-rows[-1][0])/(len(rows)-1);w=np.pi*r/n*.9;lean=(rows[-1][1]-rows[0][1])/(rows[0][0]-rows[-1][0]);c=('slate','slate','slate','slatel')[rng.randint(4)]
            d=np.maximum(np.maximum(np.abs(U)-w,np.abs(f.y-y)-h*.68),np.abs(X-r-lean*(y-f.y)-.018-.045*(y-f.y)/h)-.011)*.8;f.add(c,d,.004)
def trunk():
    f=Trunk(h=.0098,lo=(-.42,.4,-.42),hi=(.42,1.72,.42));R=lambda y:np.interp(y,[.5,1.0,1.55],[.33,.235,.165]);f.add('slated',f.cloth([(1.6,.15),(1.0,.22),(.5,.31)],solid=True,sz=1.),.02);f.cut('slated',f.cloth([(1.0,.17),(.42,.29)],solid=True,sz=1.),.01);skirt(f,c='legs',bot=.72,r=.15,rt=.14,folds=0,hem=0)
    Y=np.linspace(1.5,.6,8);slates(f,[(y,float(R(y)),int(7+5*(1.55-y)/.95)) for y in Y]);f.add('lead',f.tor((0,.49,0),.322,.02),.004)
    for i in range(4):b=.785+i*1.571;f.add('lead',f.chain([(np.sin(b)*(R(y)+.03),y,np.cos(b)*(R(y)+.03)) for y in (1.56,1.2,.85,.52)],[.022]*4,.01),.004)
    return f
def leg():
    f=Leg();f.add('legs',f.chain([(0,.02,0),(0,-.4,.01),(0,-.74,0)],[.07,.052,.044],.03),.03);f.add('legs',f.ell((0,-.42,.01),(.058,.06,.058)),.02)
    for h in(-.1,-.17,-.52,-.59,-.66):f.add('cuff' if 0 else 'boot',f.tor((0,h,0),.058 if h>-.3 else .05,.012),.004)
    f.add('boot',f.chain([(0,-.79,-.04),(0,-.8,.08),(0,-.81,.2)],[.056,.05,.034],.03),.02);f.add('sole',f.box((0,-.85,.07),(.05,.012,.15),rd=.01),.01);return f
def arm():
    f=Arm(h=.009);f.add('sleeve',f.chain([(0,-.01,0),(0,-.3,0),(0,-.5,0)],[.08,.066,.082],.05),.03);f.cut('sleeve',f.cone((0,-.5,0),(0,-.7,0),.06,.08),.01);f.add('cuff',f.tor((0,-.5,0),.072,.016),.006);f.add('skin',f.cone((0,-.42,0),(0,-.62,0),.05,.05),.004)
    for h in(-.12,-.22,-.32,-.42):f.shade(1-.4*ss(.02,.0,np.abs(f.y-h-.012*np.sign(np.sin(np.arctan2(f.x,f.z)*5)))),['sleeve'])
    return f
def head():
    f=Head(lo=(-.24,-.3,-.24),hi=(.24,.24,.36));f.z=f.z-.065;face(f,w=1.0,jaw=(.1,.105,.105),jy=-.07,chin=1,cheek=.044,brow=.03,nose=((.05,.122),(.0,.18),(-.035,.192)),nr=(.018,.026,.028),nw=.021,bt=(.066,.088,.062),bw=(.016,.022,.012),eye=(.024,.0165),mouth=(-.105,.03,.006),ears=0,bags=1)
    for P in([(.05,.12,.12),(.065,.06,.135),(.095,-.01,.1),(.065,-.075,.115),(.085,-.15,.07)],[(.095,-.01,.1),(.12,-.05,.05)]):f.paint('scar',f.chain(P,[.011]*len(P),.004),['skin','brow'])
    for s in S:f.add('brow',f.chain([(s*.12,.05,.05),(s*.13,-.04,.045),(s*.11,-.11,.06)],[.02,.03,.012],.02),.012)
    f.z=f.z+.065
    return f
def hair():
    # the spire. He looks out where the bell used to be heard
    f=Hair(h=.0098,lo=(-.36,-.24,-.38),hi=(.36,.98,.36));R=lambda y:np.interp(y,[-.2,.1,.88],[.25,.22,.03]);c=(0,0);f.add('slated',f.cloth([(.9,.02),(.1,.205),(-.2,.235)],solid=True,sz=1.,c=(0,-.02)),.01)
    f.z=f.z+.02;slates(f,[(y,float(R(y)),max(4,int(12*R(y)/.24))) for y in np.linspace(.74,-.12,9)],skip=lambda b,y:y<.3 and abs(((b+np.pi)%(2*np.pi))-np.pi)<.95,seed=5);f.z=f.z-.02
    arch=np.maximum(np.maximum(np.abs(f.x)-.17,.02-f.z),np.where(f.y>.1,np.hypot(f.x,f.y-.1)-.17,f.y*0-1))
    for c_ in('slated','slate','slatel'):
        if c_ in f.g:f.cut(c_,np.maximum(arch,-.3-f.y),.006);f.cut(c_,f.ell((0,-.0,.02),(.18,.27,.22)),.006)
    f.add('lead',f.chain([(-.185,-.22,.17),(-.185,.1,.165),(-.131,.232,.15),(0,.285,.135),(.131,.232,.15),(.185,.1,.165),(.185,-.22,.17)],[.034]*7,.01),.004);f.add('gold',f.ell((0,.9,-.02),(.045,.045,.045)),.004);f.add('gold',f.cone((0,.9,-.02),(0,.97,-.02),.016,.004),.004);return f
