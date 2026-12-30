from kit import *
def fold(f,on,n=11,a=.3,y0=.3,y1=1.1,ph=0): f.shade(1-a*ss(.15,.95,np.sin(np.arctan2(f.x,f.z)*n+ph+1.5*np.sin(f.y*5)))*ss(y1,y0,f.y),on)
def grain(f,on,a=.16): f.shade(1-a*ss(.2,.9,np.sin(f.x*41+f.y*23)*np.sin(f.y*33-f.x*17)*np.sin(f.z*39)),on)
def armh(f,c,hand,r,to=-.5,hr=.05): 
    f.add(c,f.chain([(0,-.01,0),(0,-.28,0),(0,to,0)],r,.05),.04);f.shade(1-.2*ss(.2,.8,np.sin(f.y*48+f.x*16)*.5+.5)*np.clip(1-abs(f.y+.31)/.18,0,1),[c])
    if hand:f.add(hand,f.chain([(0,to,0),(0,-.62,0)],[hr*1.1,hr],.01),.008)
def shell(f,c,prof,th,gap,sz=.86,folds=0,nf=9,hem=0,k=.02,solid=False,ph=.4,face=0): f.add(c,f.cloth(prof,th=th,folds=folds,nf=nf,ph=ph,sz=sz,gap=gap,hem=hem,solid=solid,face=face),k)
