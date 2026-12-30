// Tallow: fire that is not fixed to anything: burning ground, and what is breathed or thrown. The flame itself is FLAME in render.js.
PROP.fpf_=bake(grp(g=>g.add(flameM(3,1,2))),160);PROP.fpc_=bake(grp(g=>g.add(flameM(3,1,2,3))),160);LIVE_.push('fpf_','fpc_');
PROP.fgr_=bake(grp(g=>g.add(flameM(2,.5,.95))),240);PROP.fgs_=bake(grp(g=>g.add(flameM(1,.24,.62))),240);LIVE_.push('fgr_','fgs_');
// balls of fire on their way somewhere. They swell, rise and go out
const ag_=new T.Color();let puffs=[];const puff_=(x,y,z,vx,vy,vz,l,s,cold)=>{if(puffs.length>150)puffs.shift();puffs.push({x,y,z,vx,vy,vz,l,L:l,s,cold})};
{const d0=drawItems;drawItems=function(dt,t){d0(dt,t);if(cere)return;const D_=panel&&!MN.st?0:dt;
 for(const p of puffs){p.l-=D_;p.x+=p.vx*D_;p.y+=p.vy*D_;p.z+=p.vz*D_;const k=Math.exp(-D_*2.6);p.vx*=k;p.vz*=k;p.vy+=D_*2.2;if(p.l<=0)continue;const u=1-p.l/p.L;put(p.cold?PROP.fpc_:PROP.fpf_,p.x,p.y,p.z,0,p.s*(.45+1.25*Math.min(1,u*1.8))*Math.min(1,(1-u)*4),0,0,ag_.setRGB(1-u,1,1))}puffs=puffs.filter(p=>p.l>0);
 // ground on fire: tall in the middle, low at the edge, and the same places burn from one moment to the next
 const burn=(x,z,r,k,s)=>{if(Math.abs(x-cv.x)>22||Math.abs(z-cv.z)>22||k<=0)return;const n=Math.max(2,Math.min(9,Math.round(r*r*1.7)));for(let i=0;i<n;i++){const a=i*2.4+s,d=r*.86*Math.sqrt((i+.35)/n),e=1-d/r,X=x+Math.sin(a)*d,Z=z+Math.cos(a)*d,q=k*(.62+.6*e+.25*hs(i,s));put(e>.35||i%2?PROP.fgr_:PROP.fgs_,X,.02,Z,0,[k*(1.05+.4*hs(i,s,2)),q*1.15,1])}};
 for(const z of zones)if(z.k=='fire')burn(z.x,z.z,z.r,Math.min(1,z.t*2),(z.x*7.3+z.z*3.1)%9);for(const p of pools)burn(p.x,p.z,p.r,Math.min(1,p.t*2),(p.x*7.3)%9);for(const p of ponds)if(p.fire>0)burn(p.x,p.z,p.r,Math.min(1,p.fire*2),p.s)}}
{const e0=enter;enter=function(w){puffs=[];return e0(w)}}
