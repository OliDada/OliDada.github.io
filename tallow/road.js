// Tallow: the road between regions. There is no loading and nothing to hide it: the next region is built in the
// moment the boss dies, and when you step onto the road it is laid at the end of it, with the region you are leaving
// still standing behind you. Ground, trees and light change as you walk.
// ---------- light and land ----------
const LK={a:new T.Color(),b:new T.Color()},mixC=(c,a,b,k)=>c.copy(LK.a.set(a)).lerp(LK.b.set(b),k);
function look(a,b=a,k=0){mixC(S.background,a.sky,b.sky,k);mixC(hemi.color,a.hemi[0],b.hemi[0],k);mixC(hemi.groundColor,a.hemi[1],b.hemi[1],k);hemi.intensity=(a.hemi[2]+(b.hemi[2]-a.hemi[2])*k)*1.12;mixC(sun.color,a.sun[0],b.sun[0],k);sun.intensity=(a.sun[1]+(b.sun[1]-a.sun[1])*k)*1.15;
 const u=post.uniforms,c=up_(null);up_(a,u.la.value).divide(c);up_(b,u.lb.value).divide(c);haze_(a,u.ha.value);haze_(b,u.hb.value);u.ly.value=LAND;if(seam)u.sf.value.set(seam.F.x,seam.F.z,seam.F.dir=='E'?1:0,seam.F.dir=='E'?0:-1)}
// the light that falls on flat ground: in a region, or with none given, right now. And what the distance there fades into
function up_(th,v=new T.Vector3()){const h=th?LK.a.set(th.hemi[0]).multiplyScalar(th.hemi[2]*1.12):LK.a.copy(hemi.color).multiplyScalar(hemi.intensity),s=th?LK.b.set(th.sun[0]).multiplyScalar(th.sun[1]*1.15):LK.b.copy(sun.color).multiplyScalar(sun.intensity);return v.set(h.r+s.r,h.g+s.g,h.b+s.b)}
function haze_(th,v){const c=LK.a.set(th.haze||th.mist);return v.set(c.r,c.g,c.b,th.hz??.5)}
// the land has two sets of colours: this region's, and from sx back, the one before
function lay(th,old,F,ox=0,oz=0){const sx=!F?-999:(F.dir=='E'?F.x:-F.z)+WAYOUT+6;landM.uniforms.sd.value.set(F&&F.dir=='N'?0:1,F&&F.dir=='N'?-1:0);const u=landM.uniforms;u.f.value=th.flow;u.k.value=th.scale;th.ground.forEach((c,i)=>u.c.value[i].set(c));u.sx.value=sx;if(old){u.f2.value=old.flow;u.k2.value=old.scale;old.ground.forEach((c,i)=>u.c2.value[i].set(c));u.o2.value.set(ox,oz)}}
// ---------- the country between ----------
// ROADL cells from the boss's door to the next region's first clearing. The first WAYOUT belong to the region you
// leave, the rest to the next, and over MELD of those the old ground lies on top and wears away. Both regions work the
// same shape out from the journey's seed, so they fit
// F is a frame: where a road begins and which way it runs. u is how far along it you are, o how far to the near side
const posF=(F,u,o)=>F.dir=='E'?[F.x+u,F.z+o]:[F.x+o,F.z-u],uoF=(F,x,z)=>F.dir=='E'?[x-F.x,z-F.z]:[F.z-z,x-F.x],cellF=(F,u,o)=>posF(F,u+.5,o).map(Math.floor);
const frameOut=(r,dir)=>dir=='E'?{dir,x:r.x+r.w,z:r.cz+.5}:{dir,x:r.cx+.5,z:r.z},frameIn=(r,dir)=>dir=='E'?{dir,x:r.x-ROADL,z:r.cz+.5}:{dir,x:r.cx+.5,z:r.z+r.d+ROADL};
function roadShape(f,dir){return seeded(P.seed*7+f*97+(dir=='N'?41:0),()=>{const a=rnd(TAU),b=rnd(TAU),c=rnd(TAU),d=rnd(TAU),e=rnd(TAU),up=[],dn=[],end=ROADL-1,pz=u=>(2.6*Math.sin(u*.2+c)+.8*Math.sin(u*.47+e))*clamp(Math.min(u/7,(ROADL-u)/7),0,1);for(let u=0;u<ROADL;u++){const t=Math.min(1+u*1.7,2+(end-u)*1.7);up.push(Math.round(Math.min(t,9+2.4*Math.sin(u*.31+a)+1.3*Math.sin(u*.83+b))));dn.push(Math.round(Math.min(t,6.5+1.9*Math.sin(u*.27+d)+1.2*Math.sin(u*.71+a))))}return{up,dn,pz}})}
// ground that wears away in patches: all there at x=mj, gone MELD further on. Drawn in the same coarse pixels
function melt(m,F){m.onBeforeCompile=s=>{s.uniforms.mj={value:(F.dir=='E'?F.x:-F.z)+WAYOUT};s.uniforms.md={value:new T.Vector2(F.dir=='E'?1:0,F.dir=='E'?0:-1)};s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vM;').replace('#include <begin_vertex>','#include <begin_vertex>\nvM=position;');s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
 varying vec3 vM;uniform float mj;uniform vec2 md;float mH(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}float mN(vec2 q){vec2 i=floor(q),g=fract(q);g=g*g*(3.-2.*g);return mix(mix(mH(i),mH(i+vec2(1,0)),g.x),mix(mH(i+vec2(0,1)),mH(i+vec2(1,1)),g.x),g.y);}`).replace('#include <color_fragment>',`#include <color_fragment>
 {vec3 q=floor(vM*16.+.01)/16.;vec2 g=vec2(dot(q.xz,md)-mj,dot(q.xz,vec2(-md.y,md.x))+q.y*1.3);float e=g.x/${MELD.toFixed(1)},n=mN(g*vec2(.42,.55))*.55+mN(g*1.25+9.)*.3+mN(g*3.1)*.1+mH(g*7.)*.05;if(n<e*1.05-.02+(1.-e)*.0)discard;}`)};m.customProgramCacheKey=()=>'melt'+(m.alphaTest||0);return m}
// what grows there. Trees stand behind the path and never in front of it, where they would hide you
function dressRoad(f,RD){const tr=[],T_=SCEN[TH.tree],ts=TH.treeS||1,small=['flower','shroom','leaves','reed','eyeflower','bones','crystal'].filter(k=>TH.decor.includes(k)),big=TH.decor.filter(k=>!small.includes(k)),mark=()=>{fixed[fixed.length-1].road=1};
 for(const q0 of RD){const R_=q0.shape,here=u=>{const k=clamp((u-WAYOUT)/MELD,0,1);return q0.entry?k:1-k};
  for(let u=Math.max(1,q0.u0);u<Math.min(q0.u1,ROADL-2);u++){const p=R_.pz(u);for(let o=-R_.up[u];o<=R_.dn[u];o++){const q=Math.random(),h=here(u),[x,z]=cellF(q0.F,u,o),off=o-p;if(Math.random()>h)continue;const inner=o>-R_.up[u]&&o<R_.dn[u];
   if(off<-3.4&&inner&&u>3&&u<ROADL-5&&q<.11&&!tr.some(i=>Math.abs(i%N-x)<2&&Math.abs((i/N|0)-z)<2)){fix(T_,x+.5,0,z+.5,rnd(TAU),rnd(1.05,.75)*ts);mark();tr.push(ix(x,z))}
   else if(Math.abs(off)>2.1&&q>.55&&q<.55+(TH.floor=='grass'?.13:.05)&&small.length){fix(PROP[pick(small)],x+rnd(),0,z+rnd(),rnd(TAU),rnd(1,.6));mark()}
   else if(Math.abs(off)>2.6&&q>.95&&big.length){{const k=pick(big);fix(PROP[k],x+.5,0,z+.5,rnd(TAU),rnd(1.1,.8),0,0,k=='bush'?new T.Color(DRESS[TH.k].bush):norm1);mark()}}}}}
 return tr}
// ---------- building ahead ----------
const worldNow=()=>({G,M,KEEP,TALL,links,rooms,torches,level,start,bossR,TH,sec,HV,fixed:fixed.slice()}),setWorld=w=>{({G,M,KEEP,TALL,links,rooms,torches,level,start,bossR,TH,sec,HV}=w);fixed.length=0;for(const f of w.fixed)fixed.push(f);fixAt=-9};
const junk=l=>{if(!l)return;S.remove(l);l.traverse(o=>{o.geometry?.dispose();if(o.material?.map)o.material.map.dispose();o.material?.dispose?.()})};
let ready={};
function ahead(){const f=P.floor+1;if(f>P.limit)return;const was=worldNow(),s=P.seed;for(const{dir,key}of bossR.exits){const o=ready[dir];if(o&&o.f==f&&o.s==s&&o.key==key)continue;if(o)junk(o.w.level);G=new Uint8Array(N*N);M=new Uint8Array(N*N);KEEP=new Uint8Array(N*N);TALL=new Uint8Array(N*N);level=null;seeded(s+f*7919+(dir=='N'?5:0),()=>buildFloor(f,key,dir));S.remove(level);level.traverse(o=>o.material?.map&&R.initTexture(o.material.map));ready[dir]={f,s,key,w:worldNow()};setWorld({...was,fixed:was.fixed})}setWorld(was)}
function makeFloor(){const f=P.floor,key=P.route[f-1]||THEMES[f-1]?.k||'hill',dir=P.ins[f-1]||'E',q=ready[dir];if(q&&q.f==f&&q.s==P.seed&&q.key==key){junk(level);setWorld(q.w);S.add(level);delete ready[dir]}else{G=new Uint8Array(N*N);M=new Uint8Array(N*N);KEEP=new Uint8Array(N*N);TALL=new Uint8Array(N*N);seeded(P.seed+f*7919+(dir=='N'?5:0),()=>buildFloor(f,key,dir))}for(const d in ready){junk(ready[d].w.level);delete ready[d]}look(TH);lay(TH)}
// ---------- the join ----------
let seam=null;
function dropSeam(){if(!seam)return;const s=seam;seam=null;junk(s.old.level);for(let i=fixed.length;i--;)if(fixed[i].old)fixed.splice(i,1);for(const f of s.held)fixed.push(f);fixAt=-9;for(const[i,v]of s.put)G[i]=v;HVo=null;for(let i=stuff.length;i--;)if(stuff[i].ghost){stuff[i].g&&S.remove(stuff[i].g);stuff.splice(i,1)}look(TH);lay(TH)}
function onward(ex){dropSeam();const old=worldNow(),near_t=o=>Math.abs(o.x-me.x)<34&&Math.abs(o.z-me.z)<34,keep={x:me.x,z:me.z,vx:me.vx,vz:me.vz,f:me.f,dash:me.dash,cvx:cv.x,cvz:cv.z,bx:broP.x,bz:broP.z},ew=ewes.map(e=>[e.x,e.z]),pl=pals.map(p=>[p.x,p.z]),dr=drops.slice(),sp=spills.slice(),op=ponds.filter(near_t),ghosts=[];
 for(const s of stuff){if(s.gone||s.hid||s.t=='weak'||!near_t(s)){s.g&&S.remove(s.g);continue}ghosts.push({t:s.t,x:s.x,z:s.z,ry:s.ry,g:s.g,ids:s.ids,out:s.out,on:s.on,use:null,ghost:1})}stuff.length=0;
 level=null;drops=[];P.floor++;P.route.push(ex.key);P.ins.push(ex.dir);if(P.floor>META.best)META.best=P.floor;if(P.floor>=3)unlock('agnes');saveMeta();trick();me.heal=Math.max(me.heal||0,A.hpm*.35);enter(1);
 const F=frameIn(start,ex.dir),dx=F.x-ex.F.x,dz=F.z-ex.F.z,al=f=>uoF(F,f[1],f[3])[0];Object.assign(me,{x:keep.x+dx,z:keep.z+dz,vx:keep.vx,vz:keep.vz,f:keep.f,dash:keep.dash});cv.x=keep.cvx+dx;cv.z=keep.cvz+dz;broP.x=keep.bx+dx;broP.z=keep.bz+dz;ewes.forEach((e,i)=>{if(ew[i]){e.x=ew[i][0]+dx;e.z=ew[i][1]+dz}});pals.forEach((p,i)=>{p.x=pl[i][0]+dx;p.z=pl[i][1]+dz});
 for(const d of dr){d.x+=dx;d.z+=dz;d.rush=1;drops.push(d)}for(const s of sp){s.x+=dx;s.z+=dz;spills.push(s)}for(const p of op){p.x+=dx;p.z+=dz;ponds.push(p)}lqDirty=true;for(const s of ghosts){s.x+=dx;s.z+=dz;stuff.push(s)}for(const Q_ of[bits,emb])for(const p of Q_.L){p.x+=dx;p.z+=dz}for(const L of[nums,words,glints])for(const q of L){q.x+=dx;q.z+=dz}for(const o of[...rings,...blasts])if(o.visible){o.position.x+=dx;o.position.z+=dz}
 // the old country, moved to the near end of the road. Trees of both kinds stand among each other where they meet
 old.level.position.set(dx,0,dz);S.add(old.level);const held=[],mine_=[];for(const f of fixed)(!f.road&&al(f)<WAYOUT+(SCENS.has(f[0])?rnd(11,2):0)?held:mine_).push(f);fixed.length=0;for(const f of mine_)fixed.push(f);for(const f of old.fixed){const q=f.slice();q[1]+=dx;q[3]+=dz;{const u=al(q);if(!f.road&&u>WAYOUT+(SCENS.has(q[0])?rnd(12,1):0)||u<-44)continue}q.old=1;fixed.push(q)}fixAt=-9;
 const put_=[];for(let u=1;u<WAYOUT+MELD;u++)for(let o=-14;o<15;o++){const v=old.G[ix(...cellF(ex.F,u,o))],i=ix(...cellF(F,u,o));if((v==1||v==4)&&(u<WAYOUT||v==4)&&G[i]!=v){put_.push([i,G[i]]);G[i]=v}}for(const e of ewes)if(!free(e.x,e.z)){e.x=me.x;e.z=me.z}
 HVo=old.HV;HX=dx;HZ=dz;
 seam={old,F,dx,dz,held,t:0,put:put_};cur=null;start.seen=false;flow=null;cellK=-1;for(const r of old.rooms)r.lock=false;lay(TH,old.TH,F,dx,dz);look(old.TH);$('ttl').textContent=old.TH.n;
 SND.wood();for(let i=0;i<7;i++){const[a,b]=posF(F,.5,rnd(1.4,-1.4));spray(a,.2+i*.2,b,i%2?'#5e4a3a':'#4a3a30',4,3,.18,1.1)}road()}
const oldOpen=(x,z)=>seam&&x>=seam.dx&&seam.old.G[(z-seam.dz)*N+x-seam.dx]==1;
const SCENS=new Set(Object.values(SCEN));
const mistC=[new T.Color(),new T.Color()];let mistAt=0,mistW=0,mistS=1;
function road(){mistW=0;
 if(seam){const[u]=uoF(seam.F,me.x,me.z),k=clamp((u-2)/(ROADL-2),0,1);look(seam.old.TH,TH,k*k*(3-2*k));if(k>.5&&!start.said){start.said=1;$('ttl').textContent=TH.n;build(1);say(TH.n,TH.tag);if(twist)later.push({t:3.3,fn:sayTwist})}if(u>ROADL+30)dropSeam()}
 for(const q of bossR.exits){const[u,o]=uoF(q.F,me.x,me.z);if(q.key=='end'){const D=WAYOUT-u;if(D<34&&Math.abs(o)<30){mistC[0].set(TH.mist);mistS=1;mistW=1;mistAt=D>9?D-5:4-(9-D)*4;if(D<1.6&&!bossR.shut)return won()}}
  else if(u>1.9&&u<9&&Math.abs(o)<6&&!bossR.shut&&!me.leap&&!me.ram&&!(me.gone>0)&&!(me.fall>0)&&!cere)return onward(q)}
 // carrying on from a saved journey there is nothing behind you but mist
 if(P.floor>1&&!seam&&!mistW){const[u,o]=uoF(frameIn(start,start.in),me.x,me.z),B=u-WAYOUT;if(B<34&&Math.abs(o)<30){mistC[0].set(TH.mist);mistS=start.in=='E'?1:-1;mistW=-1;mistAt=B>9?5-B:-4+(9-B)*4}}}
function drawSeam(dt){if(!seam)return;seam.t+=dt;const k=Math.min(1,seam.t/.45),s=1.15*(1-Math.pow(1-k,3));const[a,b]=posF(seam.F,.4,0);put(PROP.snag,a,0,b,seam.F.dir=='E'?Math.PI/2:0,[1.1,s,1.1])}
