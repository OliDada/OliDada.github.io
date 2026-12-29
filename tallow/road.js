// Tallow: the road between regions. There is no loading and nothing to hide it: the next region is built in the
// moment the boss dies, and when you step onto the road it is laid at the end of it, with the region you are leaving
// still standing behind you. Ground, trees and light change as you walk.
// ---------- light and land ----------
const LK={a:new T.Color(),b:new T.Color()},mixC=(c,a,b,k)=>c.copy(LK.a.set(a)).lerp(LK.b.set(b),k);
function look(a,b=a,k=0){mixC(S.background,a.sky,b.sky,k);mixC(hemi.color,a.hemi[0],b.hemi[0],k);mixC(hemi.groundColor,a.hemi[1],b.hemi[1],k);hemi.intensity=(a.hemi[2]+(b.hemi[2]-a.hemi[2])*k)*1.12;mixC(sun.color,a.sun[0],b.sun[0],k);sun.intensity=(a.sun[1]+(b.sun[1]-a.sun[1])*k)*1.15}
// the land has two sets of colours: this region's, and from sx back, the one before
function lay(th,old,sx=-999,ox=0,oz=0){const u=landM.uniforms;u.f.value=th.flow;u.k.value=th.scale;th.ground.forEach((c,i)=>u.c.value[i].set(c));u.sx.value=sx;if(old){u.f2.value=old.flow;u.k2.value=old.scale;old.ground.forEach((c,i)=>u.c2.value[i].set(c));u.o2.value.set(ox,oz)}}
// ---------- building ahead ----------
const worldNow=()=>({G,M,KEEP,links,rooms,torches,level,start,bossR,TH,sec,fixed:fixed.slice()}),setWorld=w=>{({G,M,KEEP,links,rooms,torches,level,start,bossR,TH,sec}=w);fixed.length=0;for(const f of w.fixed)fixed.push(f);fixAt=-9};
const junk=l=>{if(!l)return;S.remove(l);l.traverse(o=>{o.geometry?.dispose();if(o.material?.map)o.material.map.dispose();o.material?.dispose?.()})};
let ready=null;
function ahead(){const f=P.floor+1;if(f>6||(ready&&ready.f==f&&ready.s==P.seed))return;if(ready)junk(ready.w.level);const was=worldNow(),s=P.seed;G=new Uint8Array(N*N);M=new Uint8Array(N*N);KEEP=new Uint8Array(N*N);level=null;seeded(s+f*7919,()=>buildFloor(f));S.remove(level);level.traverse(o=>o.material?.map&&R.initTexture(o.material.map));ready={f,s,w:worldNow()};setWorld(was)}
function makeFloor(){if(ready&&ready.f==P.floor&&ready.s==P.seed){junk(level);setWorld(ready.w);S.add(level);ready=null}else{G.fill(0);seeded(P.seed+P.floor*7919,()=>buildFloor(P.floor))}look(TH);lay(TH)}
// ---------- the join ----------
let seam=null;
function dropSeam(){if(!seam)return;const s=seam;seam=null;junk(s.old.level);for(let i=fixed.length;i--;)if(fixed[i].old)fixed.splice(i,1);for(const f of s.held)fixed.push(f);fixAt=-9;for(let x=s.x-WAYOUT;x<s.x;x++)for(let o=-2;o<3;o++)G[ix(x,start.cz+o)]=0;for(let i=stuff.length;i--;)if(stuff[i].ghost){stuff[i].g&&S.remove(stuff[i].g);stuff.splice(i,1)}look(TH);lay(TH)}
function onward(){dropSeam();const old=worldNow(),shut_=old.bossR.x+old.bossR.w,near_t=o=>Math.abs(o.x-me.x)<34&&Math.abs(o.z-me.z)<34,keep={x:me.x,z:me.z,vx:me.vx,vz:me.vz,f:me.f,dash:me.dash,cvx:cv.x,cvz:cv.z,bx:broP.x,bz:broP.z},ew=ewes.map(e=>[e.x,e.z]),pl=pals.map(p=>[p.x,p.z]),dr=drops.slice(),sp=spills.slice(),ghosts=[];
 for(const s of stuff){if(s.gone||s.hid||s.t=='weak'||!near_t(s)){s.g&&S.remove(s.g);continue}ghosts.push({t:s.t,x:s.x,z:s.z,ry:s.ry,g:s.g,ids:s.ids,out:s.out,on:s.on,use:null,ghost:1})}stuff.length=0;
 level=null;drops=[];P.floor++;if(P.floor>META.best)META.best=P.floor;if(P.floor>=3)unlock('agnes');saveMeta();trick();me.heal=Math.max(me.heal||0,A.hpm*.35);enter(1);
 const x=start.x-LANE,dx=x-WAYOUT-shut_,dz=start.cz-old.bossR.cz;Object.assign(me,{x:keep.x+dx,z:keep.z+dz,vx:keep.vx,vz:keep.vz,f:keep.f,dash:keep.dash});cv.x=keep.cvx+dx;cv.z=keep.cvz+dz;broP.x=keep.bx+dx;broP.z=keep.bz+dz;ewes.forEach((e,i)=>{if(ew[i]){e.x=ew[i][0]+dx;e.z=ew[i][1]+dz}});pals.forEach((p,i)=>{p.x=pl[i][0]+dx;p.z=pl[i][1]+dz});
 for(const d of dr){d.x+=dx;d.z+=dz;d.rush=1;drops.push(d)}for(const s of sp){s.x+=dx;s.z+=dz;spills.push(s)}lqDirty=true;for(const s of ghosts){s.x+=dx;s.z+=dz;stuff.push(s)}for(const Q_ of[bits,emb])for(const p of Q_.L){p.x+=dx;p.z+=dz}for(const L of[nums,words,glints])for(const q of L){q.x+=dx;q.z+=dz}for(const o of[...rings,...blasts])if(o.visible){o.position.x+=dx;o.position.z+=dz}
 // the old country, moved to the near end of the road. Trees of both kinds stand among each other where they meet
 old.level.position.set(dx,0,dz);S.add(old.level);const held=[],mine_=[];for(const f of fixed)(f[1]<x+(SCENS.has(f[0])?rnd(5,-6):0)&&f[1]<start.x?held:mine_).push(f);fixed.length=0;for(const f of mine_)fixed.push(f);for(const f of old.fixed){const q=f.slice();q[1]+=dx;q[3]+=dz;if(q[1]>x+(SCENS.has(q[0])?rnd(6,-5):0)||q[1]<x-WAYOUT-44)continue;q.old=1;fixed.push(q)}fixAt=-9;
 for(let i=x-WAYOUT+1;i<x;i++)for(let o=-2;o<3;o++)G[ix(i,start.cz+o)]=1;for(const e of ewes)if(!free(e.x,e.z)){e.x=me.x;e.z=me.z}
 seam={old,x,dx,dz,held,t:0};cur=null;start.seen=false;flow=null;cellK=-1;for(const r of old.rooms)r.lock=false;lay(TH,old.TH,x,dx,dz);look(old.TH);$('ttl').textContent=old.TH.n;
 SND.wood();for(let i=0;i<7;i++)spray(x-WAYOUT+.5,.2+i*.2,start.cz+.5+rnd(1.4,-1.4),i%2?'#5e4a3a':'#4a3a30',4,3,.18,1.1);road()}
const oldOpen=(x,z)=>seam&&x>=seam.dx&&seam.old.G[(z-seam.dz)*N+x-seam.dx]==1;
const SCENS=new Set(Object.values(SCEN));
const mistC=[new T.Color(),new T.Color()];let mistAt=0,mistW=0;
function road(){mistW=0;const z0=Math.abs(me.z-bossR.cz-.5),end=bossR.x+bossR.w;
 if(seam){const k=clamp((me.x-seam.x+WAYOUT-2)/(WAYOUT+LANE-2),0,1);look(seam.old.TH,TH,k*k*(3-2*k));if(k>.5&&!start.said){start.said=1;$('ttl').textContent=TH.n;say(TH.n,TH.tag);if(twist)later.push({t:3.3,fn:sayTwist})}if(me.x>seam.x+LANE+30)dropSeam()}
 if(P.floor<6){if(me.x>end+1.9&&z0<4&&!bossR.shut&&!me.leap&&!me.ram&&!(me.gone>0)&&!(me.fall>0)&&!cere)return onward()}
 else{const D=end+WAYOUT-me.x;if(D<34&&z0<30){mistC[0].set(TH.mist);mistW=1;mistAt=D>9?D-5:4-(9-D)*4;if(D<1.6&&z0<4&&!bossR.shut)return won()}}
 // carrying on from a saved journey there is nothing behind you but mist
 if(P.floor>1&&!seam&&!mistW){const B=me.x-(start.x-LANE);if(B<34&&Math.abs(me.z-start.cz)<30){mistC[0].set(TH.mist);mistW=-1;mistAt=B>9?5-B:-4+(9-B)*4}}}
function drawSeam(dt){if(!seam)return;seam.t+=dt;const k=Math.min(1,seam.t/.45),s=1.15*(1-Math.pow(1-k,3));put(PROP.snag,seam.x-WAYOUT+.4,0,start.cz+.5,Math.PI/2,[1.1,s,1.1])}
