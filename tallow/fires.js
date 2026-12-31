// Tallow: fire that is not fixed to anything: what is breathed or thrown. Burning ground is only painted on the floor (liquids.js): standing flames there made a wall of spikes. The flame itself is FLAME in render.js.
PROP.fpf_=bake(grp(g=>g.add(flameM(3,1,2))),160);PROP.fpc_=bake(grp(g=>g.add(flameM(3,1,2,3))),160);LIVE_.push('fpf_','fpc_');
// balls of fire on their way somewhere. They swell, rise and go out
const ag_=new T.Color();let puffs=[];const puff_=(x,y,z,vx,vy,vz,l,s,cold)=>{if(puffs.length>150)puffs.shift();puffs.push({x,y,z,vx,vy,vz,l,L:l,s,cold})};
{const d0=drawItems;drawItems=function(dt,t){d0(dt,t);if(cere)return;const D_=panel&&!MN.st?0:dt;
 for(const p of puffs){p.l-=D_;p.x+=p.vx*D_;p.y+=p.vy*D_;p.z+=p.vz*D_;const k=Math.exp(-D_*2.6);p.vx*=k;p.vz*=k;p.vy+=D_*2.2;if(p.l<=0)continue;const u=1-p.l/p.L;put(p.cold?PROP.fpc_:PROP.fpf_,p.x,p.y,p.z,0,p.s*(.45+1.25*Math.min(1,u*1.8))*Math.min(1,(1-u)*4),0,0,ag_.setRGB(1-u,1,1))}puffs=puffs.filter(p=>p.l>0);}}
{const e0=enter;enter=function(w){puffs=[];return e0(w)}}
