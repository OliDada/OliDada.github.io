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
// ---------- Abel ----------
// the third blow of the crook pulls everyone in close, and then a ewe comes past him and butts them all away.
// While he spins, the flock runs round with him
{const s0=shape;shape=function(k,s,f,size,m,fin,sd){if(k!='crook'||s!=me||me.whirl||pairOf(P.gear.weapon))return s0(k,s,f,size,m,fin,sd);const n=me.comb%3,c=tintOf(),fx=Math.sin(f),fz=Math.cos(f);
  if(n<2){me.vx+=fx*5;me.vz+=fz*5;const r=2.5*size;slashFx(s,f,r,'#fff3d6',{d:sd,roll:sd*.2,h:1.6});slashFx(s,f,r*.74,c=='#fff3d6'?'#d8b078':c,{d:sd,roll:sd*.2,h:1.35,y:.8});sweep(s,f,r,1.5,sd,m,4.5);spray(s.x+fx*1.2,.08,s.z+fz*1.2,TH.gr?.[2]||TH.soil[2],5,4,.12,.7);return}
  slashFx(s,f,3.1*size,'#fff3d6',{d:sd,h:3.1,v:.62});slashFx(s,f,2.3*size,c=='#fff3d6'?'#d8b078':c,{d:sd,h:3.1,v:.55,y:.7});sweep(s,f,3.1*size,3.1,sd,m*.8,0,{pull:1,len:.13,big:1});shake(.2);
  later.push({t:.13,fn:()=>{const F=me.f;SND.jump?.(2);tone(420,360,.22,.12,'sawtooth');spray(me.x-Math.sin(F),.1,me.z-Math.cos(F),TH.soil[2],8,4,.16,1);runners.push({x:me.x-Math.sin(F)*1.5+Math.cos(F)*.7,z:me.z-Math.cos(F)*1.5-Math.sin(F)*.7,f:F,t:.62,w:0,h:new Set(),ph:rnd(6),m:m*.75,wd:1.25*size,wk:1})}})};
 IT.crook.d='Two wide sweeps. The third hooks everyone in close, and a ewe butts them away again';RM.crook.d='Hold to spin through a crowd, with the flock running round you';
 let wk=0;const ds=drawSpec;drawSpec=function(t){ds(t);const on=me.whirl&&P.gear.weapon[0]=='crook'&&!me.dead;wk+=((on?1:0)-wk)*.16;if(wk<.06)return;for(let i=0;i<5;i++){const a=t*7.5+i*TAU/5,R=2.35+Math.sin(i*2.3)*.3,x=me.x+Math.sin(a)*R,z=me.z+Math.cos(a)*R,g=Math.sin(t*22+i*1.7),s=.82*wk;pose('sheep',x,Math.abs(g)*.22,z,a+Math.PI/2,s,s,s,.12,0,ewC,{ll:[g],lr:[-g],al:[-g*.9],ar:[g*.9],h:[.4]});if(Math.random()<.16)spray(x,.08,z,TH.soil[2],1,2.4,.13,.8)}}}
// ---------- Forty-One ----------
// a punch is an arm as long as it needs to be: out, and back. The third comes up from the ground. Hold the right button and there are a lot of them.
// Riding and on Shift he is what he used to be: a ram, in his coat (fram: models.js)
PROP.punch_=bake(grp(g=>{const f=mat('#3a2c34'),l=mat('#54404a'),k=mat('#e0aa44'),d=mat('#a87428'),s=mat('#e8ecf0');const a=mesh(cyl(.2,.13,1,10),f,0,0,.5,g);a.rotation.x=1.57;for(let i=0;i<8;i++){const q=i*.79,c=mesh(cone(.085,.24,5),i%2?l:f,Math.sin(q)*.18,Math.cos(q)*.18,.93,g);c.rotation.set(1.57,0,0)}
  const h=mesh(ball(.3,12),k,0,0,1.18,g);h.scale.set(1.1,.95,.9);for(let i=0;i<4;i++){mesh(ball(.11,8),k,-.21+i*.14,.05,1.4,g);const c=mesh(cone(.06,.13,6),s,-.21+i*.14,.06,1.54,g);c.rotation.x=1.57;mesh(ball(.09,7),d,-.21+i*.14,-.12,1.37,g)}const t=mesh(cap(.075,.18),d,.3,-.03,1.2,g);t.rotation.set(1.3,0,.3)}),16);
LIVE_.push('punch_');
let jabs=[],storm=0;{const g0=RM.fists.go;RM.fists.go=function(...a){storm=1;try{return g0.apply(this,a)}finally{storm=0}}}
{const s0=shape;shape=function(k,s,f,size,m,fin,sd){if(k!='fists'||has('+point'))return s0(k,s,f,size,m,fin,sd);const fx=Math.sin(f),fz=Math.cos(f),r=(fin?2.1:1.75)*size,big=fin?1:0;jabs.push({s,f:f+rnd(.07,-.07),sd:(sd||1)*(storm?rnd(2.4,.4):1),t:0,T:big?.28:storm?.24:.17,L:r*(big?1.1:1.3),big,y:storm?rnd(.5,-.35):rnd(.16,-.16)});if(jabs.length>14)jabs.shift();
  sweep(s,f,r,fin?1:.8,sd,m*(fin?1.5:1),fin?9:2.5,{len:.02,lift:fin?6.5:1.2,big:fin});const x=s.x+fx*r,z=s.z+fz*r;
  if(fin){slashFx({x:s.x+fx*.35,z:s.z+fz*.35},f,r*.95,'#fff3d6',{roll:Math.PI/2,d:1,h:1.2});cracks(x,z,1.1);ring(x,z,.2,1.5,.2,'#fff3d6');spray(x,.1,z,TH.soil[2],10,6,.17,1.5);if(s==me){SND.heavy();shake(.28)}}else if(foes(x,z,1).length)burst(x,1,z,fx,fz,'#fff3d6',4,6)};
 IT.fists.d='Fast, long punches. The third comes up from the ground';
 SPEC.forty.n='Head down';SPEC.forty.d='He drops to all fours and charges, carries everyone along, and ends in a crash';
 const g0=SPEC.forty.go;SPEC.forty.go=(f,d)=>{g0(f,d);const x=me.x-Math.sin(f)*.6,z=me.z-Math.cos(f)*.6;spray(x,.1,z,TH.soil[2],18,7,.22,1.5);puff(me.x,me.z,TH.soil[1],10);if(me.ram)me.ram.fen=1};
 const st=specStep;specStep=function(dt){const r=me.ram;st(dt);if(r&&r.fen&&!me.ram){const x=me.x+Math.sin(r.f)*1.3,z=me.z+Math.cos(r.f)*1.3;cracks(x,z,1.7);spray(x,.1,z,TH.soil[2],26,8,.26,1.7);shake(.35);ramT=.22}ramT=Math.max(0,ramT-dt);
  for(const j of jabs)j.t+=dt;jabs=jabs.filter(j=>j.t<j.T);};
 const ds=drawSpec;drawSpec=function(t){ds(t);
  for(const j of jabs){const u=j.t/j.T,e=u<.35?1-Math.pow(1-u/.35,3):1-Math.pow((u-.35)/.65,2)*.8,X=Math.sin(j.f),Z=Math.cos(j.f),o=j.sd*.24,L=Math.max(.35,j.L*e)/1.5,b=j.big?1.45:1.05,x=j.s.x+Z*o+X*.1,z=j.s.z-X*o+Z*.1;put(PROP.punch_,x,(j.big?.5+.55*e:1.12)+j.y+(j.s.y||0),z,j.f-j.sd*.1,[b,b,L*(j.big?.95:1)],j.big?-.75*e:0,0);
   if(u<.5&&!j.big)for(const q of[-.2,.2])im(orbM,x+X*j.L*.75+Z*q,1.15+j.y,z+Z*j.L*.75-X*q,j.f,.03,.03,.42*(1-u),'#fff3d6')}
  // a charge pushes something in front of it: a bow wave, and dust to both sides
  const r=me.ram;if(r){const X=Math.sin(r.f),Z=Math.cos(r.f),L=r.lance?2.3:r.fen?2.0:1.15,w=r.lance?.62:1.05,c=r.lance?'#fff3d6':'#f0e2c4';for(const s of[-1,1])for(let i=0;i<4;i++){const u=i/4;im(orbM,me.x+X*(L-u*2.1)+Z*s*w*Math.pow(u+.12,.7),1-.45*u,me.z+Z*(L-u*2.1)-X*s*w*Math.pow(u+.12,.7),r.f-s*.32,.075*(1-u*.6),.13*(1-u*.4),.52,i?c:'#ffffff')}spray(me.x-X*.4,.1,me.z-Z*.4,TH.soil?.[2]||'#c8b49a',2,3.4,.2,1)}}}
let ramT=0;
{const run=(x,y,z,f,p,k,t,o={})=>{// a gallop: the front pair lands, then the back pair, and the back rolls between them
   const A_=Math.sin(p),B_=Math.sin(p-.55),C_=Math.sin(p+2.4),D_=Math.sin(p+1.9),h=o.air?.12:Math.max(0,Math.sin(p+1.1))*.2*k,rk=o.air?-.2:Math.sin(p+.4)*.13*k,br=Math.sin(t*2.2)*.02*(1-k),ch=o.ch||0;
   pose('fram',x,y+h,z,f,1.12,1.12+br,1.12,rk+ch*.1,-(o.b||0)*.6,norm1,{ll:[o.air?-.9:A_*1.0*k],lr:[o.air?-.7:B_*1.0*k],al:[o.air?.9:C_*.95*k],ar:[o.air?.7:D_*.95*k],h:[ch?.62*ch:.1*k-rk*.9+Math.sin(t*1.4)*.05*(1-k),Math.sin(t*.8)*.16*(1-k),0]})};
 const on=()=>is('forty')&&!A.crea,r0=ridePose;let gp=0;
 ridePose=function(dt,t){const q=me.ride;if(!q||!on())return r0(dt,t);const s=Math.hypot(me.vx,me.vz);hg.visible=false;run(me.x,me.y,me.z,me.f,q.r*1.25,Math.min(1,s/7),t,{air:!!me.leap,b:me.bank||0})};
 const p0=heroPose;heroPose=function(dt,t){p0(dt,t);if(!on()||me.ride||me.dead||cere||!(me.ram||ramT>0))return;gp+=dt*21;hg.visible=false};
 const ds=drawSpec;drawSpec=function(t){ds(t);if(!on()||me.ride||me.dead||cere||!(me.ram||ramT>0))return;run(me.x,me.y||0,me.z,me.ram?me.ram.f:me.f,gp,me.ram?1:.2,t,{ch:me.ram?1:ramT/.22})}}
RIDE.forty.d='Down on all fours, where he is a ram again and at his fastest';
// ---------- the fishing rod ----------
// a line you can see, from the tip of the rod to whoever is on it, and a proper hook. It goes out slack and comes back tight
PROP.hook_=bake(grp(g=>{const m=mat('#e0aa44');const o=mesh(new T.TorusGeometry(.2,.05,6,14,4.3),m,0,-.12,0,g);o.rotation.z=2.7;mesh(cone(.07,.2,6),m,-.2,.02,0,g);mesh(cyl(.045,.045,.26,7),m,.17,.12,0,g);mesh(ball(.13,9),mat('#c8323c'),.17,.36,0,g);mesh(ball(.09,8),mat('#f0e8d8'),.17,.47,0,g)}),12);LIVE_.push('hook_');
let reels=[];
{const pull_=(s,f,e,L)=>{reels.push({s,f,e,x:s.x+Math.sin(f)*L,z:s.z+Math.cos(f)*L,t:0});if(reels.length>12)reels.shift()},s0=shape;
 shape=function(k,s,f,size,...q){if(k=='rod2'){const L=7.4*size;let b=null;for(const e of foes(s.x,s.z,L)){const d=Math.hypot(e.x-s.x,e.z-s.z),a=Math.abs(wrap(Math.atan2(e.x-s.x,e.z-s.z)-f)),v=d*.12+a*2.4;if(a<.5+.5/Math.max(1,d)&&(!b||v<b[1]))b=[e,v]}pull_(s,f,b&&b[0],L*.85)}return s0(k,s,f,size,...q)};
 const g0=RM.rod2.go;RM.rod2.go=function(f,...q){for(const e of foes(me.x,me.z,9.5).filter(e=>inFront(e.x,e.z,.95)&&e.k!='dummy').slice(0,9))pull_(me,f,e,1);return g0.call(this,f,...q)};
 const st=specStep;specStep=function(dt){st(dt);for(const r of reels){r.t+=dt;if(r.e&&r.e.hp>0){r.x=r.e.x;r.z=r.e.z}else if(!r.e&&r.t>.16){r.x+=(r.s.x-r.x)*dt*9;r.z+=(r.s.z-r.z)*dt*9}}reels=reels.filter(r=>r.t<.42)};
 const ds=drawSpec;drawSpec=function(t){ds(t);for(const r of reels){const u=Math.min(1,r.t/.08),sl=r.t<.16?1:Math.max(0,1-(r.t-.16)*9),ax=r.s.x+Math.sin(r.f)*1.9,az=r.s.z+Math.cos(r.f)*1.9,ay=1.75,X=ax+(r.x-ax)*u,Z=az+(r.z-az)*u,Y=.85+(r.e?.lift||0),n=8;let x=ax,y=ay,z=az;for(let i=1;i<=n;i++){const v=i/n,nx=ax+(X-ax)*v,nz=az+(Z-az)*v,ny=ay+(Y-ay)*v+Math.sin(v*Math.PI)*(sl*.9-.12),dx=nx-x,dy=ny-y,dz=nz-z,h=Math.hypot(dx,dz);im(orbM,(x+nx)/2,(y+ny)/2,(z+nz)/2,Math.atan2(dx,dz),.045,.045,Math.hypot(h,dy)*.85,'#ffffff',-Math.atan2(dy,h));x=nx;y=ny;z=nz}put(PROP.hook_,X,Y,Z,r.f+1.57,1.5,0,sl*.5)}}}
// ---------- the Candlestaff ----------
// flames that look like flames, a gob of wax that lands in a burning puddle, and on the right button the whole candle
{const flm=(a,b,c)=>bake(grp(g=>{const tear=(r,L,z,q,x=0,y=0,s=0)=>{const P_=[];for(let i=0;i<=9;i++){const u=i/9;P_.push([Math.max(0,r*Math.pow(Math.max(0,Math.sin(Math.PI*Math.pow(1-u,1.6))),.8)),u*L])}const o=mesh(lathe(...P_),new T.MeshBasicMaterial({color:q}),x,y,z,g);o.rotation.set(-1.57,0,s)};
  tear(.36,1.5,.12,a);tear(.17,.95,-.25,a,.2,.12,.2);tear(.15,.8,-.3,a,-.2,-.06,-.22);tear(.33,1.0,.3,b);tear(.22,.55,.38,c)}),90);
 PROP.flm_=bake(grp(g=>{fire(0,-.3,0,1.15,g)}),90);PROP.flmb_=flm('#5a9ae0','#9cd8ff','#ffffff');
 PROP.gob_=bake(grp(g=>{const w=mat('#f2e0ae'),d=mat('#d8b878');mesh(ball(.34,14),w,0,0,0,g).scale.set(1,.9,1.2);mesh(ball(.2,10),d,.08,-.08,-.36,g);mesh(ball(.12,8),w,-.06,.04,-.6,g);for(const[x,y,h]of[[0,.3,.62],[.17,.2,.4],[-.17,.22,.44]]){glo(g,cone(h*.26,h,8),'#e8742c',x,y+h*.4,0);glo(g,cone(h*.17,h*.66,8),'#ffd868',x,y+h*.27,.05)}}),12);
 PROP.cand_=bake(grp(g=>{const w=mat('#f2e0ae'),l=mat('#fff3d0'),d=mat('#cfa868');mesh(cyl(.33,.37,1.25,16),w,0,0,0,g);mesh(cyl(.27,.3,.08,16),l,0,.64,0,g);for(let i=0;i<9;i++){const a=i*.7,h=.24+.2*((i*5)%4)/2;mesh(cap(.075,h),i%3?l:d,Math.sin(a)*.32,.55-h/2,Math.cos(a)*.32,g)}mesh(cyl(.4,.42,.1,16),d,0,-.6,0,g);mesh(cyl(.025,.03,.2,6),mat('#2a201e'),0,.76,0,g);glo(g,cone(.21,.74,10),'#e8742c',0,1.12,0);glo(g,cone(.15,.5,9),'#ffd868',0,1.02,.08);glo(g,ball(.15,8),'#f9ad3a',0,.84,0)}),8);
 for(const k of['flm_','flmb_','gob_','cand_'])LIVE_.push(k)}
let gobs=[],cands=[];
{const s0=shape;shape=function(k,s,f,size,m,fin,sd){if(k!='staff')return s0(k,s,f,size,m,fin,sd);const fx=Math.sin(f),fz=Math.cos(f),c=has('frost')?'#c0f0ff':'#f9ad3a',mine_=s==me,ho=has('+vespers');
  if(fin&&mine_&&!ho){const a=aimPt(),D_=far(f,clamp(Math.hypot(a.x-s.x,a.z-s.z),2.4,7.5));gobs.push({X:s.x+fx*.8,Z:s.z+fz*.8,x:s.x+fx*D_,z:s.z+fz*D_,f,t:0,d:.2+D_*.034,m:m*2.1,r:1.9*size});SND.throw();tone(260,150,.16,.2,'sine');kick(-fx,-fz,.12);spray(s.x+fx*.8,1.3,s.z+fz*.8,'#f2e0ae',8,3,.14,1.2);return}
  for(const o of fin?[-.24,0,.24]:[0])bolt(s.x+fx*.9,s.z+fz*.9,f+o+rnd(.04,-.04),m,{look:'flame',r:(fin?.32:.28)*size,v:ho?13:16,...(ho?{home:8,t:1.5}:{}),c});burst(s.x+fx*.9,1.1,s.z+fz*.9,fx,fz,c,5,5);if(mine_)kick(-fx,-fz,.07);SND.fire()};
 IT.staff.d='Tongues of flame. Every third is a gob of hot wax that lands in a burning puddle';RM.staff.d='A whole lit candle, thrown end over end. It bursts';
 RM.staff.go=f=>{const x=me.x+Math.sin(f),z=me.z+Math.cos(f);bolt(x,z,f,strong(3),{look:'candle',v:11.5,t:1.3,r:.6*wide(),c:'#f07838',boom:2.7,big:1,kb:8,burn:1});const b=mine[mine.length-1];if(b?.look=='candle')cands.push(b);SND.throw();SND.fire();kick(-Math.sin(f),-Math.cos(f),.2);shake(.25)};
 const st=specStep;specStep=function(dt){st(dt);
  for(const b of gobs){b.t+=dt;if(b.t<b.d)continue;b.done=1;area(b.x,b.z,b.r,b.m,5,1);for(const e of foes(b.x,b.z,b.r))e.burn=Math.max(e.burn||0,2);zone(b.x,b.z,b.r*.55,2.4,'fire');spill(b.x,b.z,'wax',.9);spray(b.x,.2,b.z,'#f2e0ae',22,6,.2,1.3);spray(b.x,.5,b.z,'#f9ad3a',12,5,.13,1.6,emb);ring(b.x,b.z,.3,b.r*1.2,.22,'#fff3d6');SND.pot?.();SND.fire();shake(.22)}gobs=gobs.filter(b=>!b.done);
  cands=cands.filter(b=>{b.x_=b.x;if(mine.includes(b))return true;spill(b.x,b.z,'wax',1.5);spray(b.x,.6,b.z,'#f2e0ae',34,8,.24,1.5);for(let i=0;i<5;i++)zone(b.x+Math.sin(i*1.26)*1.2,b.z+Math.cos(i*1.26)*1.2,.7,2.6,'fire');return false})};
 const ds=drawSpec;drawSpec=function(t){ds(t);
  for(const b of gobs){const u=Math.min(1,b.t/b.d),x=b.X+(b.x-b.X)*u,z=b.Z+(b.z-b.Z)*u,y=1.3*(1-u)+5*b.d*u*(1-u)*2+.2;im(shadeM,x,.03,z,0,.4,1,.4,'#ffffff');put(PROP.gob_,x,y,z,b.f,1.25,(u-.4)*1.1,0);if(Math.random()<.7)spray(x,y,z,pick(['#f2e0ae','#f9ad3a']),1,.6,.12,.3)}
  for(const s of mine)if(s.look=='flame'){const u=s.s=s.s||rnd(9),w=1+Math.sin(t*31+u)*.12,r=s.r/.28;put(s.c=='#c0f0ff'?PROP.flmb_:PROP.flm_,s.x,.98,s.z,s.f,s.c=='#c0f0ff'?[r*(2-w)*.95,r*(2-w)*.95,r*w*1.05]:[r,r*w,r],0,0,norm1);if(s.c!='#c0f0ff')for(let i=1;i<6;i++){const q=.2*r*(1-i/6.5);im(orbM,s.x-Math.sin(s.f)*i*.27,.86+Math.sin(t*23+u-i)*.05,s.z-Math.cos(s.f)*i*.27,s.f,q,q,q*1.9,i<2?'#ffd868':i<4?'#f9ad3a':'#e8742c')}}else if(s.look=='candle'){put(PROP.cand_,s.x,1.15,s.z,s.f,1.15*s.r/.6,t*13,0);if(Math.random()<.9)spray(s.x-Math.sin(s.f)*.4,1.3,s.z-Math.cos(s.f)*.4,pick(['#f9ad3a','#e8742c','#ffd868']),2,1.6,.17,1,emb);if(Math.random()<.4)spray(s.x,.9,s.z,'#f2e0ae',1,1.5,.13,.5)}}}
// ---------- into a fight ----------
// whoever arrives riding jumps off, and the ride goes on without them, straight into the first one it finds. Barley and Forty-One are
// their own ride, so they go in themselves. A ride that finds nobody yet waits a moment for them
let freeR=null;
{const RD_={legs:[0,1].map(()=>({rotation:{x:0}})),position:{set(){}},rotation:{set(){}},scale:{set(){},setScalar(){}},head:{rotation:{}},arm:{rotation:{set(){}},position:{}},cape:{rotation:{}},visible:true,up:0,sz:1};
 const self_=()=>!A.crea&&(is('barley')||is('forty')),mark_=(x,z,f)=>foes(x,z,17).filter(e=>e.k!='dummy').sort((a,b)=>{const q=e=>Math.hypot(e.x-x,e.z-z)+3*Math.abs(wrap(Math.atan2(e.x-x,e.z-z)-f));return q(a)-q(b)})[0];
 const letGo=(v,lk)=>{if(v<4.5||freeR||me.dead||cere||MN.st||!playing||P.yard||(me.lsT||0)>time)return;const e=mark_(me.x,me.z,me.f);if(!e&&!lk)return;const f=e?Math.atan2(e.x-me.x,e.z-me.z):me.f;
   if(self_()){if(!e||Math.hypot(e.x-me.x,e.z-me.z)>9)return;me.lsT=time+6;me.inv=Math.max(me.inv,.5);me.ram={f,t:.34,v:21,h:new Set(),m:1.3/A.spc,lance:1};SND.heavy();shake(.2);return}
   me.lsT=time+6;freeR={x:me.x+Math.sin(f)*.5,z:me.z+Math.cos(f)*.5,f,t:0,r:0,v:e?13:3,w:e?0:1.6,h:new Set(),y:0,vy:0};SND.jump?.(3)};
 const d0=dismount;dismount=function(){const q=me.ride,v=Math.hypot(me.vx,me.vz);d0();if(q)letGo(v,0)};
 const l0=lock;lock=function(r){const q=me.ride,v=Math.hypot(me.vx,me.vz);l0(r);if(q&&!freeR)letGo(v,1)};
 const st=specStep;specStep=function(dt){st(dt);const q=freeR;if(!q)return;if(me.dead||cere){freeR=null;return}q.t+=dt;const e=mark_(q.x,q.z,q.f);
  if(q.w>0){q.w-=dt;if(e)q.w=0;else{q.v=Math.max(0,q.v-dt*4);if(q.w<=0){puff(q.x,q.z,'#c8b49a',12);freeR=null;return}}if(q.w<=0)q.t=0}
  if(!(q.w>0)){if(e&&!q.h.size&&q.t<.8)q.f=turn(q.f,Math.atan2(e.x-q.x,e.z-q.z),dt*5);q.v+=(17-q.v)*Math.min(1,dt*9)}
  const X=Math.sin(q.f),Z=Math.cos(q.f),nx=q.x+X*q.v*dt,nz=q.z+Z*q.v*dt;q.r+=q.v*dt;if(q.y>0||q.vy>0){q.vy-=26*dt;q.y=Math.max(0,q.y+q.vy*dt);if(!q.y)q.vy=0}
  const end=!free(nx+X*.5,nz+Z*.5);if(!end){q.x=nx;q.z=nz}
  for(const o of foes(q.x+X*.5,q.z+Z*.5,1))if(!q.h.has(o)){q.h.add(o);smite(o,o.b.boss?1:1.5,X,Z,13,1,{lift:7,big:1});SND.hit(1.4);shake(.32);stop=Math.max(stop,.04);burst(o.x,.9,o.z,X,Z,'#fff3d6',9,9);if(q.y<=0)q.vy=4.5}
  smashAt(q.x,q.z,.6);if(Math.random()<dt*40)spray(q.x-X*.5,.08,q.z-Z*.5,TH.soil?.[2]||'#8a889a',2,2.6,.18,1);if((q.st=(q.st||0)+q.v*dt)>rideOf().st*1.9){q.st=0;rideOf().snd()}
  if(end&&q.w<=0||q.t>1.15&&q.w<=0){if(end){SND.wood();SND.land(4);shake(.25);spray(q.x+X*.5,.7,q.z+Z*.5,TH.leaf?.[2]||'#8a889a',14,4.5,.18,1.2)}puff(q.x,q.z,'#c8b49a',16);freeR=null}};
 const r0=ridePose;ridePose=function(dt,t){r0(dt,t);const q=freeR;if(!q||cere)return;const k={};for(const n of['x','z','y','f','vx','vz','ride','bank','leap'])k[n]=me[n];const g=hg;try{hg=RD_;Object.assign(me,{x:q.x,z:q.z,y:q.y,f:q.f,vx:Math.sin(q.f)*q.v,vz:Math.cos(q.f)*q.v,ride:{t:1,r:q.r,st:0,bo:0},bank:0,leap:null});r0(dt,t)}finally{hg=g;Object.assign(me,k)}}}
// a held breath: what cannot move cannot brace itself either (finds.js)
{const s0=smite;smite=function(e,m,...q){return s0(e,me.hold>0?m*1.75:m,...q)}}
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
{const c0=clearSpec;const e0=enter;enter=function(w){swGone();thr=[];hzT=pup=freeR=null;gobs=[];cands=[];jabs=[];reels=[];return e0(w)};const y0=yClear;yClear=()=>{y0();swGone();thr=[];hzT=pup=freeR=null;gobs=[];cands=[];jabs=[];reels=[]}}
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
