// Tallow: how some of the big moves look. Hazel's lunge and her leap after the spear, Barley coming apart and being put together again,
// the window Sister Agnes lays on the ground, what comes up out of a chest, what is held in front of you when you block, and four new things to ride.
// The sculpted ones are in rides.js (sculpting/w_rides.py).
for(const k in RIDES_){GIANT[k]=RIDES_[k];const n=k=='boat'?14:3,m=new T.InstancedMesh(gMesh(k),VPL,n);m.count=0;m.frustumCulled=false;m.castShadow=m.receiveShadow=true;for(let j=0;j<n;j++)m.setColorAt(j,norm1);S.add(m);PROP['s_'+k]=[m];LIVE_.push('s_'+k)}
PROP.T_meadow=PROP.s_boat;
// where to pitch a camp so that nothing in it stands on the path. a: where it would have been
const offPath=(r,X,Z,a)=>{const C=rooms.path;if(!C)return a;const R=r.type=='elite'?5.6:4.2,L=r.type=='elite'?[1.5,2.6,4.2]:r.type=='treasure'?[2.4]:[1.7,3.4];let b=null;for(let i=0;i<40;i++){const o=(i%2?1:-1)*((i+1)>>1)*TAU/40;let n=0;for(const[q,d,w]of[...L.map(q=>[q,R,1.9]),...(r.type=='treasure'?[]:[[0,1.9,.9]])]){const x=X+Math.sin(a+o+q)*d,z=Z+Math.cos(a+o+q)*d;for(let j=-2;j<3;j++)for(let k=-2;k<3;k++)if(Math.hypot(j,k)<w+.3&&C[ix(Math.floor(x)+j,Math.floor(z)+k)])n+=w>1?3:1}if(!b||n<b[0])b=[n,a+o];if(!n)break}return b[1]};
// ---------- out of the chest ----------
const inBox=s=>{if(s.box==null){s.box=0;if(s.use&&s.ids){const c=stuff.find(o=>o.t=='open'&&Math.hypot(o.x-s.x,o.z-s.z)<.25);if(c){s.box=1;s.r=0;s.bt=0}}}return s.box},
 fromBox=(c,L)=>{for(const s of L||[]){s.x=c.x;s.z=c.z;s.r=0;s.box=1;s.bt=0;if(s.g)s.g.position.set(c.x,.4,c.z)}SND.found?.(0);for(let i=0;i<3;i++)later.push({t:.08+i*.1,fn:()=>spray(c.x,.7,c.z,'#fff2a8',7,3,.1,2.6,emb)})};
function drawBoxed(s,t,dt){if(!s.g){return}s.bt=Math.min(9,(s.bt||0)+dt);const u=clamp(s.bt/.7,0,1),e=1+2.2*Math.pow(u-1,3)+1.2*Math.pow(u-1,2),q=s.ids?tier(s.ids):0,y=.5+1.35*e+(u>=1?Math.sin(t*2.4+s.x)*.09:0);s.g.position.set(s.x+.12,y,s.z+.12);s.g.rotation.y=t*1.1+(1-u)*7;s.g.scale.setScalar(Math.max(.05,Math.min(1,u*1.7))*(1+q*.07));
 const c=RAR[q].c;if(q){const k=u*(.3+q*.08+Math.sin(t*3)*.02);im(pilM,s.x,.6,s.z,0,k,1.5+q*1.4,k,c);if(Math.random()<dt*q*5)spray(s.x+rnd(.5,-.5),.8,s.z+rnd(.3,-.3),c,1,.7,.1,3.4,emb)}}
// ---------- what you hold up in front of you ----------
// just past the hand that is furthest forward, so nothing goes through it
const hv_=new T.Vector3(),held_=()=>{const X=Math.sin(me.f),Z=Math.cos(me.f);let f=.5,y=0,n=0;hg.updateMatrixWorld(true);for(const m of hg.fists||[]){m.geometry.computeBoundingSphere();hv_.copy(m.geometry.boundingSphere.center).applyMatrix4(m.matrixWorld);f=Math.max(f,(hv_.x-me.x)*X+(hv_.z-me.z)*Z);y+=hv_.y;n++}f=Math.min(1.4,f+.2);return[me.x+X*f,n?clamp(y/n+.02,.85,1.5):1.1,me.z+Z*f]};
// ---------- Hazel ----------
PROP.spear_=bake(grp(g=>{const w=new T.Group();IT.lance.m(w);g.add(w)}),12);LIVE_.push('spear_');SWING.lance=['stab','r','lunge'];IT.lance.d='A thrust, a wide cut, then one long lunge with all of her behind it';
let thr=[],hzT=null;
{const s0=shape;shape=function(k,s,f,size,m,fin,sd){if(k!='lance')return s0(k,s,f,size,m,fin,sd);const mine_=s==me&&!me.whirl,n=mine_?me.comb%3:fin?2:0,c=tintOf();
  const poke=(o,L,w,q,big,del=0)=>{const g=()=>{const a=f+o,fx=Math.sin(a),fz=Math.cos(a);thr.push({s,f:a,L,t:0,T:big?.32:.2,big,w,c});SND.swing(big);for(const e of foes(s.x,s.z,L)){const dx=e.x-s.x,dz=e.z-s.z,u=dx*fx+dz*fz,b=Math.abs(dx*fz-dz*fx);if(u>-.2&&u<L+e.r&&b<w+e.r)soon.push({t:u/L*.045,fn:()=>has('+crozier')?smite(e,m*q,-fx,-fz,Math.min(14,Math.max(0,u-1.2)*6),1,{big,lift:2}):smite(e,m*q,fx,fz,big?11:5,1,{big,lift:big?4:1.5})})}for(let i=1;i<L;i++)smashAt(s.x+fx*i,s.z+fz*i,w);if(big&&mine_){shake(.28);SND.heavy();burst(s.x+fx*L*.92,1,s.z+fz*L*.92,fx,fz,'#fff3d6',14,9);spray(s.x+fx*L*.7,.1,s.z+fz*L*.7,TH.soil[2],8,4,.18,1)}else burst(s.x+fx*L*.92,1,s.z+fz*L*.92,fx,fz,c,5,7)};del?soon.push({t:del,fn:g}):g()};
  if(n==1){sweep(s,f,3.5*size,1.7,sd||-1,m*.95,8,{lift:2.5,len:.1});slashFx(s,f,3.6*size,'#fff3d6',{d:sd||-1,h:1.7});slashFx(s,f,3.0*size,c,{d:sd||-1,h:1.55,y:.7});if(mine_)shake(.1);return}
  if(n==2){if(mine_){me.vx+=Math.sin(f)*17;me.vz+=Math.cos(f)*17;spray(s.x,.1,s.z,TH.soil[2],12,4,.2,.8)}poke(0,5.6*size,.85*size,1.44,1);return}
  poke(0,4.5*size,.52*size,1,0)};
 const sp=SPEC.hazel;sp.d='Throw it as far as you aim and leap after it. When you pull it out, everyone round you goes over';
 sp.go=(f,d)=>{const L=far(f,clamp(d,3,9)),X=me.x+Math.sin(f)*L,Z=me.z+Math.cos(f)*L,fx=Math.sin(f),fz=Math.cos(f);slowT=Math.max(slowT,.07);SND.throw();SND.crit();kick(fx,fz,.2);shake(.2);hzT={t:0,x:me.x,z:me.z,X,Z,f,L,st:0};me.inv=Math.max(me.inv,.85);
  for(const e of foes(me.x,me.z,L+1)){const dx=e.x-me.x,dz=e.z-me.z,a=dx*fx+dz*fz;if(a>0&&a<L+1&&Math.abs(dx*fz-dz*fx)<.75+e.r)soon.push({t:a/L*.15,fn:()=>smite(e,1.7*A.spc,fx,fz,7,1,{big:1,lift:3})})}
  me.leap={t:0,x:me.x,z:me.z,X:X-fx*.5,Z:Z-fz*.5,d:.46,h:2.7,flip:1,land(){const x=me.x,z=me.z;hzT=null;area(x,z,2.6,1.4*A.spc,8,1);SND.heavy();SND.clank();shake(.6);slowT=Math.max(slowT,.13);flash_(x,z,18);for(const q of[0,Math.PI]){slashFx(me,f+q,3.3,'#ffffff',{h:1.9,v:.62});slashFx(me,f+q,2.6,'#dfe8ff',{h:1.7,v:.55,y:.6})}ring(x,z,.4,3.4,.3,'#dfe8ff');cracks(x,z,2.3);spray(x,.1,z,TH.soil[1],26,8,.24,1.6);
    later.push({t:.17,fn:()=>{for(const q of[1.5,1.5+Math.PI])slashFx(me,f+q,4.1,'#fff3d6',{h:1.8,v:.6,y:1.15});ring(me.x,me.z,.8,4.6,.32,'#ffffff');area(me.x,me.z,3.8,.8*A.spc,11,0);SND.crit();shake(.35)}})}}};
 const st=specStep;specStep=function(dt){st(dt);for(const h of thr)h.t+=dt;thr=thr.filter(h=>h.t<h.T);if(hzT){const h=hzT;h.t+=dt;if(!h.st&&h.t>.15){h.st=1;SND.wood();shake(.3);cracks(h.X,h.Z,1.2);spray(h.X,.1,h.Z,TH.soil[2],12,5,.2,1.2);ring(h.X,h.Z,.2,1.6,.2,'#dfe8ff')}if(h.t>1.2||me.dead||!me.leap&&h.t>.1)hzT=null}strawStep(dt)};
 const ds=drawSpec;drawSpec=function(t){ds(t);
  // there is one spear, and it stays in her hands. What is left in the air is the line it took
  for(const h of thr){const u=Math.min(1,h.t/h.T),q=h.L*(1-Math.pow(1-Math.min(1,u*3.2),2)),b=Math.min(q,2.2)+(q-Math.min(q,2.2))*Math.pow(u,1.5),X=Math.sin(h.f),Z=Math.cos(h.f),mine_=h.s==me&&hg.wps?.[0]&&!pairOf(P.gear.weapon),y=1.02+(h.s.y||0),w=(h.big?.2:.12)*(1-u*u),l=Math.max(.1,(q-b)/2);
   if(mine_){const m=hg.wps[0].matrixWorld.elements,n=Math.hypot(m[8],m[9],m[10]),dx=m[8]/n,dy=m[9]/n,dz=m[10]/n,hh=Math.hypot(dx,dz),at=(o,r,W,L_,c)=>{const x=m[12]+dx*r+dz/hh*o,z=m[14]+dz*r-dx/hh*o;im(orbM,x,m[13]+dy*r-up(x,z,0),z,Math.atan2(dx,dz),W,W*.7,L_,c,-Math.atan2(dy,hh))};const r=h.L*.62;at(0,r+.5*u,w*1.15,h.L*.36*(1-u*.7),'#ffffff');for(const o of h.big?[-.36,.36]:[-.22,.22])at(o,r-.5+u,.05*(1-u),h.L*.3*(1-u*.6),h.big?'#ffffff':h.c);continue}
   im(orbM,h.s.x+X*(b+l),y,h.s.z+Z*(b+l),h.f,w,w*.6,l,h.big?'#ffffff':'#fff3d6');if(h.big)for(const o of[-.34,.34])im(orbM,h.s.x+X*(b+l*.8)+Z*o,y-.1,h.s.z+Z*(b+l*.8)-X*o,h.f,.035*(1-u),.035*(1-u),l*.6,h.c)}
  if(hzT){const h=hzT,u=Math.min(1,h.t/.15),X=Math.sin(h.f),Z=Math.cos(h.f);if(u<1){const q=h.L*u;put(PROP.spear_,h.x+X*q,1.3-.5*u*u,h.z+Z*q,h.f,1.25,.1+.25*u);for(const o of[-.12,0,.12])im(orbM,h.x+X*(q-1.6)+Z*o,1.35-.4*u*u,h.z+Z*(q-1.6)-X*o,h.f,.03,.03,1.5,'#dfe8ff')}
   else{const w=Math.exp(-(h.t-.15)*7)*Math.sin((h.t-.15)*70)*.16;put(PROP.spear_,h.X-X*1.05,1.72,h.Z-Z*1.05,h.f,1.25,.98,w)}}
  drawStraw(t);
  // the one in the hand is somewhere else for a moment
  if(hg?.wps)P.gear.weapon.forEach((k,i)=>{if(k=='lance'&&hg.wps[i]&&!pairOf(P.gear.weapon)&&hzT)hg.wps[i].visible=false})}}
// ---------- the hymnbook ----------
// one hand under it. The other turns the leaf, takes it, and throws it. On the third verse the book goes up in both hands and they all go at once
const BKH=[[0,0,0],[0,0,0]];
readOn=(g,s,wu,t)=>{if(g!=hg||P.gear.weapon[0]!='hymn'||pairOf(P.gear.weapon)){g.book=null;return}const L=BKH[0],R_=BKH[1],B=BOOK_,fin=me.comb%3==2,put_=(o,a,b,k)=>{for(let i=0;i<3;i++)o[i]=a[i]+(b[i]-a[i])*k};g.book=BKH;let leaf=.16+Math.sin(t*1.3)*.03;
  if(s<0){put_(L,B[0],B[0],0);put_(R_,B[1],B[1],0)}
  else if(fin){put_(L,B[0],[-.12,-.1,.56],1);put_(R_,B[1],[.72,-.1,.56],1);leaf=.16+(s<wu?s/wu:1)*2.4+Math.sin(s*40)*.35}
  else if(s<wu){const k=eo(s/wu);put_(R_,B[1],[.5,.2,.62],k);leaf=.16+k*1.3}
  else{const k=eo((s-wu)/.3),b=clamp((s-wu-.42)/.45,0,1);put_(R_,[.5,.2,.62],[.34,.42,1.3],k);if(b>0)put_(R_,[.34,.42,1.3],B[1],b);leaf=mx_(1.46,2.95,k)*(b>0?0:1)+(b>0?.16:0)}
  const f=g.wps?.[0]?.getObjectByName('leaf_');if(f)f.rotation.z=leaf};
SWING.hymn=['read','read','sing'];
// a page is drawn with two that come after it, smaller and smaller
{const d0=drawShots;drawShots=function(t){d0(t);for(const s of mine)if(s.look=='page'&&s.t>0){const H=s.hs_=s.hs_||[];if(!H.length||Math.hypot(H[0][0]-s.x,H[0][1]-s.z)>.3){H.unshift([s.x,s.z,s.f]);if(H.length>4)H.pop()}for(const i of[1,2,3])if(H[i])im(orbM,H[i][0],1.12+Math.sin(t*7+(s.s||0)-i*.4)*.16,H[i][1],H[i][2],.05,.05,.17-.04*i,i<2?'#fff3d6':'#d8ccae')}}}
// the shaft runs forward through her hands and back again
{const p0=heroPose;heroPose=function(dt,t){p0(dt,t);if(P.gear.weapon[0]!='lance'||!hg.wps?.[0])return;const h=thr.find(h=>h.s==me),u=h?h.t/h.T:1,e=u<.28?1-Math.pow(1-u/.28,2):1-Math.pow((u-.28)/.72,2);hg.wps[0].position.z=h&&!pairOf(P.gear.weapon)?(h.big?.62:.5)*Math.max(0,e):0}}
// ---------- Wick ----------
// the third blow of the crook pulls everyone in close, and then a ewe comes past him and butts them all away.
// While he spins, the flock runs round with him
{const s0=shape;shape=function(k,s,f,size,m,fin,sd){if(k!='crook'||s!=me||me.whirl||pairOf(P.gear.weapon))return s0(k,s,f,size,m,fin,sd);const n=me.comb%3,c=tintOf(),fx=Math.sin(f),fz=Math.cos(f);
  if(n<2){me.vx+=fx*5;me.vz+=fz*5;const r=2.5*size;slashFx(s,f,r,'#fff3d6',{d:sd,roll:sd*.2,h:1.6});slashFx(s,f,r*.74,c=='#fff3d6'?'#d8b078':c,{d:sd,roll:sd*.2,h:1.35,y:.8});sweep(s,f,r,1.5,sd,m,4.5);spray(s.x+fx*1.2,.08,s.z+fz*1.2,TH.gr[2],5,4,.12,.7);return}
  slashFx(s,f,3.1*size,'#fff3d6',{d:sd,h:3.1,v:.62});slashFx(s,f,2.3*size,c=='#fff3d6'?'#d8b078':c,{d:sd,h:3.1,v:.55,y:.7});sweep(s,f,3.1*size,3.1,sd,m*.8,0,{pull:1,len:.13,big:1});shake(.2);
  later.push({t:.13,fn:()=>{const F=me.f;SND.jump?.(2);tone(420,360,.22,.12,'sawtooth');spray(me.x-Math.sin(F),.1,me.z-Math.cos(F),TH.soil[2],8,4,.16,1);runners.push({x:me.x-Math.sin(F)*1.5+Math.cos(F)*.7,z:me.z-Math.cos(F)*1.5-Math.sin(F)*.7,f:F,t:.62,w:0,h:new Set(),ph:rnd(6),m:m*.75,wd:1.25*size,wk:1})}})};
 IT.crook.d='Two wide sweeps. The third hooks everyone in close, and a ewe butts them away again';RM.crook.d='Hold to spin through a crowd, with the flock running round you';
 let wk=0;const ds=drawSpec;drawSpec=function(t){ds(t);const on=me.whirl&&P.gear.weapon[0]=='crook'&&!me.dead;wk+=((on?1:0)-wk)*.16;if(wk<.06)return;for(let i=0;i<5;i++){const a=t*7.5+i*TAU/5,R=2.35+Math.sin(i*2.3)*.3,x=me.x+Math.sin(a)*R,z=me.z+Math.cos(a)*R,g=Math.sin(t*22+i*1.7),s=.82*wk;pose('sheep',x,Math.abs(g)*.22,z,a+Math.PI/2,s,s,s,.12,0,ewC,{ll:[g],lr:[-g],al:[-g*.9],ar:[g*.9],h:[.4]});if(Math.random()<.16)spray(x,.08,z,TH.soil[2],1,2.4,.13,.8)}}}
// ---------- Pell ----------
// what he used to hang from comes down over him, and this time it is the others who are tied to it. Three tugs, and then it lets go
PROP.cross_=bake(grp(g=>{const w=mat('#8a5a34'),d=mat('#5a3820'),l=mat('#b8844e'),b=mat('#e0aa44');bx(w,0,0,0,.34,.2,4.2,g);bx(l,0,.11,0,.2,.05,4.0,g);for(const[z,W]of[[1.25,3.4],[-1.1,2.3]]){bx(w,0,.2,z,W,.2,.32,g);bx(l,0,.31,z,W-.14,.05,.18,g);bx(d,0,.12,z,.46,.42,.44,g);for(const x of[-1,1]){bx(d,x*(W/2-.05),.2,z,.14,.26,.38,g);const o=mesh(new T.TorusGeometry(.1,.035,6,12),b,x*(W/2-.22),.02,z,g)}}for(const z of[-2.1,2.1])bx(d,0,0,z,.4,.26,.14,g)}),2);LIVE_.push('cross_');
const PUT_=.98,PEG=[[1.48,1.25],[-1.48,1.25],[.93,-1.1],[-.93,-1.1]];
{const sp=SPEC.pell;sp.c='#fff3d6';sp.d='Everyone near you is tied up and pulled into the air. Then somebody lets go';
 sp.go=()=>{const L=foes(me.x,me.z,6);pup={t:0,x:me.x,z:me.z,f:.785,n:0,L:L.map(e=>{let k=0,b=99;PEG.forEach(([a,c],i)=>{const d=Math.hypot(me.x+(a+c)*.707-e.x,me.z+(c-a)*.707-e.z);if(d<b){b=d;k=i}});return{e,h:0,k,s:rnd(6)}})};SND.wood();for(const e of L)e.stun=Math.max(e.stun||0,e.b.boss?.8:1.25)};
 const st=specStep;specStep=function(dt){st(dt);const p=pup;if(!p)return;const t0=p.t;p.t+=dt;if(t0<.05)for(const o of rings)if(Math.hypot(o.position.x-p.x,o.position.z-p.z)<.3)o.visible=false;if(me.dead){pup=null;return}
  for(const[i,a]of[.14,.36,.58].entries())if(t0<a&&p.t>=a){p.n=i+1;SND.wood();tone(392*[1,1.25,1.5][i],392*[1,1.25,1.5][i],.22,.13,'triangle');shake(.12);for(const q of p.L)if(q.e.hp>0){q.e.sq=-.3;if(!i)spray(q.e.x,.1,q.e.z,TH.soil[2],6,3,.14,1.2)}}
  if(p.t<PUT_)for(const q of p.L){const e=q.e;if(e.hp<=0||e.b.boss)continue;const want=p.t<.88?[0,.8,1.6,2.5][p.n]:2.5*(1-Math.pow((p.t-.88)/.1,2));q.h+=(want-q.h)*Math.min(1,dt*(p.t<.88?20:90));e.lift=Math.max(0,q.h+(p.t<.88&&p.n?Math.sin(p.t*17+q.s)*.12:0));e.lv=0;e.f+=Math.sin(p.t*15+q.s)*dt*9}
  if(t0<PUT_&&p.t>=PUT_){for(const{e}of p.L)if(e.hp>0){e.lift=0;e.lv=0;smite(e,2.9*A.spc,0,0,0,1,{big:1});e.sq=1;cracks(e.x,e.z,1.2);spray(e.x,.1,e.z,TH.soil[2],12,6,.2,1.2);puff(e.x,e.z,TH.soil[1],5)}SND.heavy();SND.slam();shake(.65);slowT=Math.max(slowT,.13);if(p.L.length)word(me.x,me.z,pick(['And down','Oops','That is the way to do it']))}
  if(p.t>1.35)pup=null};
 const line=(ax,ay,az,bx_,by,bz,w,c,sag)=>{const n=5;let x=ax,y=ay,z=az;for(let i=1;i<=n;i++){const u=i/n,X=ax+(bx_-ax)*u+Math.sin(u*Math.PI)*sag,Y=ay+(by-ay)*u,Z=az+(bz-az)*u-Math.sin(u*Math.PI)*sag,dx=X-x,dy=Y-y,dz=Z-z,h=Math.hypot(dx,dz),mx=(x+X)/2,mz=(z+Z)/2,l=Math.hypot(h,dy);im(orbM,mx,(y+Y)/2-up(mx,mz,0),mz,Math.atan2(dx,dz),w,w,l*.9,c,-Math.atan2(dy,h));x=X;y=Y;z=Z}};
 const ds=drawSpec;drawSpec=function(t){ds(t);const p=pup;if(!p)return;const g0=up(p.x,p.z,0),dn=1-Math.pow(1-clamp(p.t/.13,0,1),3),go=clamp((p.t-.88)/.4,0,1),tug=Math.exp(-((p.t-[0,.14,.36,.58][p.n])*9)),sd=p.n%2?1:-1,Y=5.3+(1-dn)*6+(p.n?tug*.0+[0,.25,.5,.8][p.n]:0)-Math.sin(Math.min(1,go*3)*Math.PI)*.5+go*go*9,rl=go>0?-.25*go:sd*(.1+.22*tug)*(p.n?1:0),pt=go>0?.5*Math.min(1,go*4):Math.sin(p.t*13)*.07;
  put(PROP.cross_,p.x,Y,p.z,p.f,1,pt,rl);const c=Math.cos(p.f),s_=Math.sin(p.f);
  for(const q of p.L){const e=q.e;if(p.t<PUT_&&e.hp<=0)continue;const E0=PEG[q.k],X=p.x+E0[0]*c+E0[1]*s_,Z=p.z-E0[0]*s_+E0[1]*c,Yt=g0+Y+E0[0]*Math.sin(rl)-E0[1]*Math.sin(pt),r=Math.min(.6,e.r*.7),top=up(e.x,e.z,0)+(e.lift||0)+Math.min(1.9,1.15*(e.s||1));
   for(const o of[-1,1]){const bx_=e.x+r*o*.7,bz=e.z-r*o*.7;if(p.t<.88){const u=clamp((p.t-.03)/.1,0,1);line(X,Yt,Z,X+(bx_-X)*u,Yt+(top-Yt)*u,Z+(bz-Z)*u,.055,'#ffffff',p.n?0:.25*(1-u))}
    else{const u=1-Math.min(1,go*2.2);if(u>0)line(X,Yt,Z,X+(bx_-X)*u*.6,Yt+(top+1.2-Yt)*u,Z+(bz-Z)*u*.6,.05,'#ffffff',.5*o*Math.sin(go*9))}}}}}
// ---------- Barley ----------
// first the head comes off and the coat goes down, then all the straw that was in it runs along the ground, and at the other end it is stuffed back in
PROP.straw_=bake(grp(g=>{const a=mat('#dcb458'),b=mat('#b88a34'),c=mat('#f0d488');for(const[x,y,r,m]of[[0,0,0,a],[.05,.02,.35,b],[-.05,.01,-.3,c]]){const s=bx(m,x,y,0,.035,.03,.42,g);s.rotation.y=r}}),190);LIVE_.push('straw_');
let sw_=null;const swGone=()=>{if(!sw_)return;for(const o of sw_.G)S.remove(o);sw_=null};
{const sp=SPEC.barley,g0=sp.go;sp.go=(f,d)=>{swGone();const L=far(f,clamp(d,2,7)),x=me.x,z=me.z,s=hg.scale.y,W={t:0,x,z,X:x+Math.sin(f)*L,Z:z+Math.cos(f)*L,f,L,s,G:[],P:[]};
  if(hg.sc&&hg.tunic){const add=(m,p)=>{const o=m.clone(true);const w=new T.Group();w.add(o);o.position.set(0,p,0);o.rotation.set(0,0,0);o.visible=true;w.scale.setScalar(s);S.add(w);W.G.push(w);return w};W.head=add(hg.head,0);W.coat=add(hg.tunic,0);W.h0=1.66*s}
  for(let i=0;i<110;i++){const a=rnd(TAU),h=rnd(1.75,.1),r=(h>1.45?.16:.34)*Math.sqrt(Math.random());W.P.push({a,h,r,o:rnd(.62,.1),d:Math.random(),n:rnd(1.1,-1.1),q:rnd(9),l:rnd(.5,.08),k:rnd(1.25,.75)})}sw_=W;g0(f,d);me.gone=.74;me.inv=Math.max(me.inv,1.35)};
 sp.d='Come apart, run along the ground as loose straw, and get stuffed back together somewhere else. Both ends hurt'}
const strawStep=dt=>{if(!sw_)return;sw_.t+=dt;if(sw_.t>1.5)swGone()};
function drawStraw(t){const W=sw_;if(!W)return;const T_=W.t,X=Math.sin(W.f),Z=Math.cos(W.f),fall=clamp(T_/.24,0,1),run=clamp((T_-.14)/.4,0,1),rise=clamp((T_-.5)/.24,0,1),done=T_>.74,er=run*run*(3-2*run);
 if(W.head){const h=W.head,c=W.coat;h.visible=c.visible=!done;if(!done){const px=W.x+X*W.L*er,pz=W.z+Z*W.L*er,py=0;
   // the coat: down flat, dragged along, and up again as it fills
   const k=rise>0?.14+.86*(1-Math.pow(1-rise,2))+Math.sin(rise*Math.PI)*.14:1-.86*fall*fall,w=1+(1-k)*.75;c.position.set(px,py,pz);c.rotation.set(0,W.f+Math.sin(T_*17)*.25*(1-rise),Math.sin(T_*23)*.1*run*(1-rise));c.scale.set(W.s*w,W.s*k,W.s*w);
   // the head: up, over, and down on the collar when there is one again
   const u=clamp(T_/.7,0,1),top=W.h0*(1-u)+W.h0*u,y=top+Math.sin(u*Math.PI)*1.5-(u>.93?0:0);h.position.set(W.x+X*W.L*(u*u*(3-2*u)),py+y,W.z+Z*W.L*(u*u*(3-2*u)));h.rotation.set(-u*TAU,W.f,Math.sin(u*Math.PI)*.5,'YXZ')}}
 W.P.forEach((p,i)=>{let x,y,z,rx=0,ry=p.q,s=p.k;const stay=i%4==0;// some of it is left lying where he stood
  const f0=clamp(T_/(.16+p.d*.1),0,1),g0=p.h*(1-f0*f0)+.05,R0=p.r+p.o*f0,u=stay?0:clamp((T_-.13-p.d*.13)/.32,0,1),v=u*u*(3-2*u),q=stay?0:clamp((T_-.5-p.d*.1)/.15,0,1),e=Math.sin(u*Math.PI),r1=(p.o*.55)*(1-q)+p.r*q;
  x=(W.x+Math.sin(p.a)*R0)*(1-v)+(W.X+Math.sin(p.a+3*q)*r1)*v+Z*p.n*e*.6;z=(W.z+Math.cos(p.a)*R0)*(1-v)+(W.Z+Math.cos(p.a+3*q)*r1)*v-X*p.n*e*.6;y=g0+e*p.l*(1+Math.sin(T_*30+p.q)*.35)+q*(p.h-.05);ry=u>0&&u<1?W.f+Math.sin(T_*26+p.q)*.5:p.q+f0*3+q*6;rx=(1-f0)*2+e*Math.sin(T_*22+p.q)*.6+q*1.4;
  if(done&&!stay)return;if(stay)s*=clamp((1.5-T_)*2.4,0,1);if(s>.02)put(PROP.straw_,x,y,z,ry,s,rx)})}
{const c0=clearSpec;const e0=enter;enter=function(w){swGone();thr=[];hzT=pup=null;return e0(w)};const y0=yClear;yClear=()=>{y0();swGone();thr=[];hzT=pup=null}}
// ---------- Sister Agnes ----------
// a church window with the light coming through it, lying on the ground. Eight candles come up round it, and it is out when they are
const win_=canvas(176,176,(g,w)=>{const m=w/2,LEAD='#2a2230',pick_=(a,i)=>a[((i%a.length)+a.length)%a.length],RED=['#c8323c','#a82c38','#d8504a'],BLU=['#2f6aa8','#4a8ac8','#27577a'],GLD=['#f9c84a','#ffe27a','#e0a030'],GRN=['#4e8a5a','#6eaa62'],WHT=['#fff3d6','#f0e2c4'];g.clearRect(0,0,w,w);
 for(let y=0;y<w;y++)for(let x=0;x<w;x++){const X=x+.5-m,Y=y+.5-m,d=Math.hypot(X,Y)/m,a=(Math.atan2(Y,X)+TAU)%TAU;if(d>.985)continue;let c;const s8=a/TAU*8,i8=Math.floor(s8),f8=Math.abs(s8-i8-.5)*2,s16=a/TAU*16,i16=Math.floor(s16),f16=Math.abs(s16-i16-.5)*2,h=hs(x>>2,y>>2,4);
  if(d>.93)c=d>.965||d<.94?LEAD:pick_(GLD,i16);
  else if(d>.72){const cx=.825,q=Math.hypot(d-cx,(s16-i16-.5)*d*TAU/16)/.082;c=q<.62?pick_(i16%2?RED:GLD,i16+(h>.6?1:0)):q<.8?LEAD:f16>.93?LEAD:pick_(BLU,i16+(h*3|0))}
  else if(d>.7)c=LEAD;
  else if(d>.24){const pet=.235+.43*Math.pow(1-f8*f8,.55),in_=d<pet;c=in_?(d>pet-.03?LEAD:d<.38?pick_(GLD,h*3|0):f8<.06?LEAD:pick_(i8%2?RED:WHT,i8+(h*3|0))):pick_(i8%2?GRN:BLU,i8+(h*2|0));if(!in_&&f8>.965)c=LEAD}
  else if(d>.215)c=LEAD;else c=(Math.abs(X)<w*.022||Math.abs(Y)<w*.022)&&d<.17?'#c8323c':d>.17?pick_(GLD,i16):pick_(WHT,h*2|0);
  g.fillStyle=c;g.fillRect(x,y,1,1)}});
const winM=[0,1].map(()=>{const g=new T.PlaneGeometry(2,2,22,22).rotateX(-Math.PI/2),m=new T.Mesh(g,nigh_(new T.MeshBasicMaterial({map:win_,transparent:true,opacity:.62,depthWrite:false,alphaTest:.05}),.03));m.layers.set(1);m.visible=false;m.frustumCulled=false;m.renderOrder=5;m.g0=g.attributes.position.array.slice();S.add(m);return m});
PROP.hcan_=bake(grp(g=>{const w=mat('#fff3d6'),s=mat('#ead8ac'),i=mat('#6a5a3c'),b=mat('#c8963c');mesh(cyl(.17,.22,.1,9),i,0,.05,0,g);mesh(cyl(.05,.07,.42,8),b,0,.3,0,g);mesh(cyl(.19,.1,.08,10),b,0,.53,0,g);mesh(cyl(.105,.115,.62,9),w,0,.87,0,g);for(const[a,l]of[[.4,.2],[2.3,.32],[4.2,.14]]){mesh(cap(.032,l),s,Math.sin(a)*.1,1.12-l/2,Math.cos(a)*.1,g)}fire(0,1.2,0,.5,g)}),18);LIVE_.push('hcan_');
function drawHoly(t){winM.forEach(m=>m.visible=false);holy.slice(-2).forEach((h,n)=>{const m=winM[n],a=6-h.t,o=clamp(a/.5,0,1),k=(1-Math.pow(1-o,3))*clamp(h.t/.22,0,1),c=t*.05,C=Math.cos(c),Q=Math.sin(c),p=m.geometry.attributes.position,r=(h.r+.15)*k;
  if(k<.02)return;const y0=hgt(h.x,h.z);m.visible=true;m.position.set(h.x,0,h.z);for(let i=0;i<p.count;i++){const X=m.g0[i*3]*r,Z=m.g0[i*3+2]*r,x=X*C-Z*Q,z=X*Q+Z*C;p.setXYZ(i,x,hgt(h.x+x,h.z+z)-y0+.045,z)}p.needsUpdate=true;m.material.opacity=.76+.1*Math.sin(t*2.1);
  for(let i=0;i<8;i++){const q=i/8*TAU+.39,e=clamp((a-.12-i*.045)/.3,0,1),y=(1-Math.pow(1-e,3))*1.5-1.5-(h.t<.3?(1-h.t/.3)*1.5:0);if(e>0)put(PROP.hcan_,h.x+Math.sin(q)*(h.r+.12),y,h.z+Math.cos(q)*(h.r+.12),q,1.12)}})}
{const go=SPEC.agnes.go;SPEC.agnes.d='A church window falls across the ground. Nothing dead can stand in it, and you heal there';SPEC.agnes.go=(f,d)=>{go(f,d);const x=me.x,z=me.z;for(let i=0;i<8;i++){const q=i/8*TAU+.39;later.push({t:.14+i*.045,fn:()=>{spray(x+Math.sin(q)*3.6,.1,z+Math.cos(q)*3.6,TH.soil[1],5,3,.16,1.2);tone([392,440,494,587,659,740,784,880][i],[392,440,494,587,659,740,784,880][i],.9,.05,'triangle')}})}}}
// ---------- to ride ----------
{// the basket is woven: rows that go in and out of the staves, every other one the other way
 const wv=(g,m,R_,y,n,ph,r=.032,am=.022)=>{const c=new(class extends T.Curve{getPoint(u,o=new T.Vector3()){const a=u*TAU,q=R_+am*Math.sin(a*n+ph);return o.set(Math.sin(a)*q,y,Math.cos(a)*q)}})();mesh(new T.TubeGeometry(c,n*4,r,4,true),m,0,0,0,g)};
 PROP.r_basket=bake(grp(g=>{const a=mat('#b8884a'),b=mat('#a0743a'),d=mat('#7a5628'),l=mat('#d8ac68');mesh(cyl(.52,.5,.06,20),d,0,.03,0,g);for(let i=0;i<9;i++){const y=.09+i*.066;wv(g,i%2?a:b,.52+.13*Math.pow(i/8,.8),y,13,i%2?0:Math.PI)}for(let i=0;i<26;i++){const q=i/26*TAU,s=mesh(cyl(.02,.02,.62,4),d,Math.sin(q)*.6,.35,Math.cos(q)*.6,g);s.rotation.set(Math.cos(q)*.2,0,-Math.sin(q)*.2)}wv(g,l,.675,.69,18,0,.04,.024);wv(g,a,.675,.7,18,Math.PI,.036,.024);
  for(const x of[-1,1])for(const z of[-1,1]){const h=mesh(new T.TorusGeometry(.07,.024,5,12),mat('#c8b080'),x*.48,.75,z*.48,g);h.rotation.y=x*z*Math.PI/4}}),2);
 PROP.rope_=bake(grp(g=>{const m=mesh(cyl(.02,.02,1,5),mat('#d8c89a'),0,0,.5,g);m.rotation.x=1.57}),12);LIVE_.push('rope_')}
const ropeTo=(a,b)=>{const X=b[0]-a[0],Y=b[1]-a[1],Z=b[2]-a[2],h=Math.hypot(X,Z);put(PROP.rope_,a[0],a[1],a[2],Math.atan2(X,Z),[1,1,Math.hypot(h,Y)],-Math.atan2(Y,h))};
Object.assign(RIDE.marit,{pose(o){const B=Math.sin(o.t*3)*.08+(o.air?.3:0),y=me.y+.4+B,sw=Math.sin(o.t*2.1)*.05-.1*o.k,X=Math.sin(o.f),Z=Math.cos(o.f),r=-o.b*.5;put(PROP.r_basket,o.x,y,o.z,o.f,1.06,-sw,r);put(PROP.s_linen,o.x,y,o.z,o.f,1.06,-sw,r);
  [[-1,1],[1,1],[-1,-1],[1,-1]].forEach(([l,q],i)=>{const a=l*1.12,c=q*1.12+.2*o.k,b=Math.sin(o.t*4+i*1.7)*.07,gx=o.x+Z*a+X*c,gz=o.z-X*a+Z*c,gy=y+2.3+b;flyGoose(gx,gy,gz,o.f+l*.12*(1-o.k),1.1,Math.sin(o.t*(13+i)+i*2)*.85,-.12);const p=onRide(o,l*.51,.8,q*.51,-sw,r);ropeTo([p[0],y+p[1],p[2]],[gx,gy-.12,gz])});
  // she stands in it up to the waist
  o.y=y-.26;o.rx=-sw*.7;o.g.legs.forEach(l=>l.visible=false);if(o.g.cloth)o.g.cloth.visible=false;o.legs(.05,-.05)}});
Object.assign(RIDE.digby,{h:.3,pose(o){const j=Math.abs(Math.sin(o.p*1.4))*.05*o.k,a=(o.air?-.3:-.05)+Math.sin(o.p*2.8)*.02*o.k,r=-o.b*.6,y=me.y+j;put(PROP.s_barrow,o.x,y,o.z,o.f,1.12,a,r);const w=onRide(o,0,.3*1.12,.68*1.12,a,r);put(PROP.s_bwheel,w[0],y+w[1],w[2],o.f,1.12,o.q.r/.3,r);const p=onRide(o,0,0,-.16,a,r);o.x=p[0];o.z=p[2];o.y+=j+.0;o.rx=-.14+a;o.legs(-1.42,-1.42)}});
Object.assign(RIDE.isak,{n:'Last delivery',d:'The sledge, and the last block he ever cut. It is still on its way to somebody',v:2.25,grip:2.5,h:.4,st:1.3,snd(){noise(.16,2600,.07,1300,'bandpass');if(Math.random()<.08)tone(1900,2300,.12,.03,'sine')},c:'#e8f4f8',pose(o){const a=o.air?-.28:-.04*o.k+Math.sin(o.p*.9)*.02*o.k,r=-o.b*.55,j=Math.abs(Math.sin(o.p*.9))*.03*o.k,y=me.y+j;put(PROP.s_sledge,o.x+Math.sin(o.f)*.2,y,o.z+Math.cos(o.f)*.2,o.f,1.12,a,r);if(o.k>.3&&Math.random()<.5)spray(o.x-Math.sin(o.f)*.8,.08,o.z-Math.cos(o.f)*.8,'#e8f4f8',1,1.6,.14,1);
  const p=onRide(o,0,0,-.42,a,r);o.x=p[0];o.z=p[2];o.y+=j;o.rx=.1*o.k+a;o.legs(.16+.1*o.k,-.22)}});SEATED.delete('isak');
{const r0=ridePose;let hid=0;ridePose=function(dt,t){const on=!!me.ride&&is('marit')&&!A.crea;if(!on&&hid&&hg){hid=0;hg.legs.forEach(l=>l.visible=true);if(hg.cloth)hg.cloth.visible=true}if(on)hid=1;r0(dt,t)}}
// ---------- the road you did not get to choose last time is there the next ----------
{const x0=exitsOf;exitsOf=f=>{const o=x0(f),k=P.miss?.[f],L=Object.keys(o);if(!k||L.length<2||Object.values(o).includes(k)||!NEXT[f]?.includes(k)||UNL[k]>P.un||P.limit-1==f)return o;o[L[P.seed%2]]=k;return o};
 const f0=fresh;fresh=()=>{const p=f0();p.miss={...META.miss};return p};
 const b0=bossDown;bossDown=function(e){b0(e);if(P.dev||DRM.on||!P.floor)return;const V=bossR.exits.map(q=>q.key),L=(NEXT[P.floor]||[]).filter(k=>!(UNL[k]>P.un)&&!V.includes(k));if(V.length>1&&L.length){META.miss={...META.miss,[P.floor]:pick(L)};saveMeta()}}}
