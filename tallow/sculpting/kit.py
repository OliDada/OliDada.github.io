# parts that people share. Spaces: trunk = the whole figure, feet at 0. leg = from the hip down, right leg.
# arm = shoulder at 0, wrist at -.62. cloak = from the neck (y 1.5). head = about its own middle, eyes at .025.
import numpy as np
from sdf import F
S=[-1,1]
def ss(a,b,x): t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
def Trunk(h=.0105,lo=(-.42,.05,-.36),hi=(.42,1.72,.36)): return F(lo,hi,h)
def Leg(h=.0095): return F((-.17,-.9,-.2),(.17,.12,.34),h)
def Arm(h=.0085): return F((-.19,-.74,-.19),(.19,.15,.19),h)
def Cloak(h=.0115,L=1.45): return F((-.6,-L,-.52),(.6,.12,.36),h)
def Head(h=.0065,lo=(-.24,-.46,-.24),hi=(.24,.24,.3)): return F(lo,hi,h)
def Hair(h=.0085,lo=(-.36,-.45,-.42),hi=(.36,.46,.36)): return F(lo,hi,h)
def boot(f,top=-.42,r=.088,foot=.165,cuff=.032,legs='legs',straps=(),toe=.07,thigh=.115,c='boot',sole='sole',heel=.0,w=1,point=0):
    f.add(c,f.chain([(0,-.78,0),(0,-.56,-.01),(0,top,-.005)],[r*w,r*w,r*1.17*w],.03),.03)
    f.add(c,f.ell((.004,-.797,.03+foot*.33),(.085*w,toe,foot)),.05)
    if point: f.add(c,f.chain([(.004,-.8,.15),(.004,-.8,.15+point),(.004,-.72,.18+point)],[.05,.028,.012],.03),.04)
    if cuff: f.add(c,f.tor((0,top,-.005),r*1.12*w,cuff),.02)
    f.add(sole,f.box((.004,-.848,.02+foot*.25),(.088*w,.016,foot*1.1),rd=.015),.02)
    if heel: f.add(sole,f.box((.0,-.84,-.05),(.06*w,.025,.045),rd=.012),.01)
    f.add(legs,f.chain([(0,top-.02,0),(-.005,-.22,.014),(-.012,.03,0)],[.08*w,.09*w,thigh],.04),.03)
    for y in straps: f.add('strap',f.tor((0,y,-.008),r*1.03*w,.013),.01)
def sleeve(f,r=(.1,.09,.088),c='sleeve',cuff=None,wrap='wrap',to=-.545,bend=0):
    f.add(c,f.chain([(0,-.01,0),(0,-.3,0),(0,to,0)],r,.05),.04)
    f.shade(1-.18*ss(.2,.8,np.sin(f.y*52+f.x*16)*.5+.5)*np.clip(1-abs(f.y+.31)/.16,0,1),[c])
    if wrap: f.add(wrap,f.cone((0,to,0),(0,-.625,0),.058,.05),.012)
    if cuff: f.add(cuff,f.tor((0,to+.005,0),r[2]*.92,.02),.015)
def torso(f,c='tunic',chest=(.215,.2,.148),waist=(.185,.2,.14),belly=0):
    f.add(c,f.ell((0,1.28,-.005),chest),.05);f.add(c,f.ell((0,1.05,0),waist),.09)
    if belly:f.add(c,f.ell((0,1.03,.05),(.17+belly*.3,.17,.1+belly)),.08)
def skirt(f,c='tunic',bot=.5,r=.30,top=1.06,rt=.185,folds=.04,nf=9,ph=.6,hem=.03,gap=None,face=0,solid=True,th=.014,k=.05,sz=.8):
    f.add(c,f.cloth([(top,rt),(top-(top-bot)*.25,rt+.03),(bot,r)],folds=folds,nf=nf,ph=ph,sz=sz,solid=solid,hem=hem,gap=gap,face=face,th=th),k)
    f.shade(1-.22*ss(bot+.22,bot,f.y),[c])
def belt(f,y=1.02,c='belt',r=.2,buckle='brass',b=(.04,.036),pouch=1):
    f.add(c,f.cloth([(y+.035,r),(y-.035,r+.003)],th=.022,sz=.8),.01)
    if buckle:
        z=r*.8+.018;f.add(buckle,f.box((0,y,z),(b[0],b[1],.016),rd=.012),.01);f.cut(buckle,f.box((0,y,z+.012),(b[0]*.5,b[1]*.5,.03),rd=.004),.004)
    if pouch: f.add(c,f.ell((.17,y-.09,.115),(.062,.072,.05)),.02);f.add(c,f.box((.17,y-.055,.135),(.06,.028,.045),rd=.02),.02)
def cape(f,c='cloak',L=1.3,w=.41,folds=.075,nf=11,ph=.4,hem=.13,gap=(.95,1.3,1.45),th=.017,top=.17,sz=.82):
    f.add(c,f.cloth([(.03,top),(-.08,.235),(-.3,.27),(-L*.55,w*.8),(-L,w)],th=th,folds=folds,nf=nf,ph=ph,sz=sz,c=(0,-.02),gap=[(.03,gap[0]),(-.3,gap[1]),(-L,gap[2])],hem=hem),.02)
    f.shade(1-.3*ss(-L+.42,-L,f.y),[c])
# a real face: skull, brow, cheekbones, sockets, nose, lids. Numbers change who it is
def face(f,skin='skin',w=1,jaw=(.098,.095,.105),jy=-.055,chin=0,cheek=.042,brow=.024,eye=(.022,.0135),ex=.053,ey=.024,iris='iris',nose=((.05,.122),(.0,.165),(-.022,.168)),nr=(.017,.022,.026),nw=.021,ears=1,browc='brow',bt=(.058,.075,.052),bw=(.012,.0155,.008),mouth=(-.082,.026,.008),lid=0,skip=(),top=.148,white='white',lips=None,bags=0):
    f.add(skin,f.ell((0,.03,-.01),(.128*w,top,.142)),.03);f.add(skin,f.ell((0,jy,.03),jaw),.05)
    if chin:f.add(skin,f.ell((0,jy-.075,.085),(.038,.03,.035)),.04)
    for s in S:
        f.add(skin,f.ell((s*.068*w,-.018,.088),(cheek,.032,.036)),.035)
        f.add(skin,f.chain([(s*.02,ey+.038,.125),(s*.085,ey+.034,.095)],[brow,brow*.85],.02),.025)
        f.cut(skin,f.ell((s*ex,ey+.002,.142),(.034,.021 if eye[1]<.018 else .026,.034)),.02)
        if ears:f.add(skin,f.ell((s*.13*w,.005,.0),(.022*ears,.04*ears,.03)),.015)
    y0,y1,y2=[n[0] for n in nose];z0,z1,z2=[n[1] for n in nose]
    f.add(skin,f.chain([(0,y0,z0),(0,y1,z1),(0,y2,z2)],nr,.02),.02)
    for s in S:f.add(skin,f.ell((s*nw,y2-.004,z2-.018),(.017,.014,.018)),.012)
    for s in S:
        f.add(white,f.ell((s*ex,ey,.112),(eye[0],eye[1],.017)),.004)
        if s not in skip:f.add(iris,f.ell((s*(ex-.002),ey,.1235),(eye[1]*.78,eye[1]*.85,.0085)),.003)
        if lid:f.add(skin,f.chain([(s*(ex-.026),ey+.006,.118),(s*ex,ey+.006+lid,.131),(s*(ex+.028),ey+.003,.108)],[.007,.009,.006],.01),.006)
        if bags:f.add(skin,f.chain([(s*(ex-.02),ey-.018,.125),(s*(ex+.02),ey-.02,.115)],[.009,.008],.01),.008)
        if browc:f.add(browc,f.chain([(s*.014,ey+bt[0]-.024,.146),(s*.055,ey+bt[1]-.024,.134),(s*.098,ey+bt[2]-.024,.098)],bw,.01),.008)
    if mouth:f.add('mouth',f.ell((0,mouth[0],.142 if not lips else .134),(mouth[1],mouth[2],.012)),.004)
    if lips:
        f.add(lips,f.chain([(-.03,mouth[0]+.006,.122),(0,mouth[0]+.012,.139),(.03,mouth[0]+.006,.122)],[.006,.009,.006],.01),.008);f.add(lips,f.chain([(-.024,mouth[0]-.008,.122),(0,mouth[0]-.013,.137),(.024,mouth[0]-.008,.122)],[.006,.009,.006],.01),.008)
def neck(f,skin='neck',lo=1.45,hi=1.66,r=.068): f.add(skin,f.cone((0,lo,-.01),(0,hi,.0),r,r*.95),.02)
# short hair that stays when a hat goes on
def crop(f,c='hair',y=.05,r=(.139,.13,.148),front=.055): 
    d=f.ell((0,y,-.022),r);d=np.maximum(d,(f.z-front)+(f.y-.09)*-.35);f.add(c,d,.01)
def fist():
    f=F((-.13,-.13,-.12),(.13,.17,.12),.006)
    f.add('hand',f.ell((.0,.045,0),(.05,.045,.058)),.02);f.add('hand',f.cone((0,.05,0),(0,.12,0),.044,.048),.03)
    for i in range(4):
        z=-.045+i*.03;f.add('hand',f.chain([(.04,.045,z),(.056,.0,z),(.03,-.045,z),(-.02,-.04,z)],[.021,.021,.019,.015],.01),.008)
    f.add('hand',f.chain([(-.03,.05,.045),(-.055,.01,.04),(-.035,-.03,.01)],[.022,.02,.016],.01),.012)
    return f
