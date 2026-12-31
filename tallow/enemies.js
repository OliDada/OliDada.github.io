// Tallow: enemies. KS is the list, ai says how each one thinks.
const KS={ // hp, damage, speed, radius, reach, windup, cooldown
 wick:{m:'candle',s:.58,hp:12,d:7,sp:4.4,r:.28,re:.9,w:.36,cd:1.0,n:'Wickling',c:'#f0d9a8',ai:'melee',$:1},
 hood:{m:'hood',s:.95,hp:28,d:12,sp:3.8,r:.4,re:1.35,w:.42,cd:1.3,n:'Hood',c:'#4a5a96',st:'#2a3056',ai:'melee',$:2},
 candle:{m:'candle',s:1.05,hp:24,d:11,sp:2.6,r:.42,re:8,w:.6,cd:2.2,n:'Candle monk',c:'#f0d9a8',ai:'shoot',$:2},
 brute:{m:'brute',s:1.25,hp:80,d:22,sp:2.3,r:.68,re:2,w:.85,cd:1.9,n:'Barrel brute',c:'#9e6b48',st:'#5e1628',ai:'slam',slam:2,heavy:1,$:4},
 slime:{m:'slime',s:.95,hp:30,d:10,sp:3,r:.45,re:6,w:.35,cd:1.1,n:'Drip',c:'#3aa090',st:'#1f7a78',ai:'hop',$:2},
 ghost:{m:'ghost',s:.95,hp:22,d:11,sp:3.4,r:.38,re:5,w:.5,cd:1.8,n:'Chorister',c:'#dfe6ea',st:'#9ca6b4',ai:'swoop',air:1,$:2},
 guard:{m:'guard',s:1.08,hp:42,d:16,sp:2.5,r:.46,re:2.2,w:.55,cd:1.6,n:'Warden',c:'#7a2856',st:'#5e1628',ai:'guard',$:3},
 spit:{m:'spit',s:1.05,hp:38,d:9,sp:0,r:.5,re:11,w:.55,cd:2.1,n:'Spitbloom',c:'#a83c70',st:'#55752a',ai:'turret',root:1,$:3},
 bomb:{m:'bomb',s:.85,hp:16,d:24,sp:4.7,r:.36,re:1.5,w:.75,cd:1,n:'Fuse imp',c:'#2f2a44',st:'#343044',ai:'bomb',$:2},
 arch:{m:'arch',s:.98,hp:22,d:14,sp:2.9,r:.34,re:9,w:.8,cd:2.2,n:'Bone archer',c:'#d8ccae',st:'#8a889a',ai:'arch',$:2},
 sheep:{m:'sheep',s:.95,hp:20,d:9,sp:3.1,r:.4,re:5.5,w:.6,cd:1.9,n:'Cross sheep',c:'#f0e8d8',st:'#c8323c',ai:'butt',$:2},
 wsheep:{m:'wsheep',s:1.05,hp:26,d:13,sp:4,r:.42,re:7,w:.42,cd:1.2,n:'Something like a sheep',c:'#3a3048',st:'#5e1628',ai:'butt',$:2},
 shroom:{m:'shroom',s:.9,hp:24,d:9,sp:2.9,r:.38,re:1.2,w:.45,cd:1.4,n:'Toadling',c:'#c8323c',st:'#dbb27c',ai:'melee',$:1.5},
 eye:{m:'eye',s:.95,hp:24,d:11,sp:3,r:.4,re:8.5,w:.55,cd:1.9,n:'Onlooker',c:'#f0e8e0',st:'#8c2030',ai:'shoot',air:1,sc:'#e85a4a',$:2},
 maw:{m:'maw',s:1,hp:38,d:15,sp:3.4,r:.5,re:6,w:.35,cd:.8,n:'Mouthful',c:'#d8649a',st:'#7a2856',ai:'hop',$:3},
 dummy:{m:'dummy',s:1,hp:60,d:0,sp:0,r:.42,re:0,w:1,cd:9,n:'Straw man',c:'#dbb27c',st:'#dbb27c',ai:'none',root:1,$:0},
 ram:{m:'ram',s:1.75,hp:470,d:14,sp:3,r:1.1,boss:1,n:'Old Barnaby',tag:'It was his hill first',c:'#f0e8d8',st:'#dbb27c'},
 herd:{fl:1,m:'herd',s:1.7,hp:640,d:16,sp:3,r:.95,boss:1,n:'The Good Shepherd',tag:'He has found all of them. He has found you',c:'#e0d8c8',st:'#3a1020'},
 king:{m:'king',s:2.3,hp:520,d:17,sp:2.1,r:1.1,boss:1,n:'The Tallow King',tag:'The whole town voted for him, one by one',c:'#f0d9a8',st:'#dbc79a'},
 crab:{m:'crab',s:1.75,hp:400,d:12,sp:4.6,r:1.35,boss:1,n:'Old Pincer',tag:'Has eaten every lifeguard so far',c:'#c04a20',st:'#7a2c14'},
 bloom:{m:'bloom',s:1.7,hp:500,d:14,sp:0,r:1.15,boss:1,n:'Aunt Iris',tag:'She has been watching you grow',c:'#d8649a',st:'#7a2856'},
 owl:{m:'owl',s:1.95,hp:540,d:17,sp:3,r:1.05,boss:1,n:'The Owl Bishop',tag:'You are being too loud',c:'#e0e8dc',st:'#9ca6b4'},
 stove:{m:'stove',s:1.7,hp:470,d:20,sp:2.2,r:1.35,boss:1,n:'The Baker\'s Oven',tag:'Too tough to hit. Make him hit something',c:'#575369',st:'#343044',armour:1}};
// gear is where your damage comes from, and it does not keep up with this by itself
const easeK=()=>1/(1+.085*(P.floor-1)),hpK=()=>1.1+(P.floor-1)*1.4+Math.max(0,P.floor-3)*1.45,dK=()=>1.2+(P.floor-1)*.26+Math.max(0,P.floor-3)*.4;
function spawn(k,x,z,champ=0,sc=1){const b=KS[k],e={k,b,x,z,y:0,vx:0,vz:0,vy:0,f:rnd(TAU),mx:b.hp*(b.boss?1.9+(P.floor-1)*1.9+Math.max(0,P.floor-3)*.35:hpK()*(b.$>1.5?2.5:1.25))*easeK()*(1+.08*(P.un||0))*(champ?3:1),s:b.s*(champ?1.3:1)*sc,r:b.r*(champ?1.2:1)*sc,d:b.d*dK()*(champ?1.25:1),cd:rnd(1.2,.4),wind:0,flash:0,act:1,champ,ph:rnd(9),lean:0,arm:0,sp:b.sp*rnd(1.1,.92)*(champ?1.12:1),orb:pick([-1,1]),hit:0,stun:0,age:0,armour:b.armour};e.hp=e.mx;foeTweak(e);E.push(e);return e}
const shot=(x,z,f,v,d,o={})=>shots.length<230&&shots.push({x,z,vx:Math.sin(f)*v,vz:Math.cos(f)*v,d,t:4,r:.24,c:'#ffb03c',...o});
const nova=(e,n,v=5.5,off=rnd(TAU),o)=>{SND.fire();for(let i=0;i<n;i++)shot(e.x+Math.sin(off+i/n*TAU)*e.r*.8,e.z+Math.cos(off+i/n*TAU)*e.r*.8,off+i/n*TAU,v,e.d*.8,o)};
const fan=(e,n,sp,v=7,o,f=Math.atan2(me.x-e.x,me.z-e.z))=>{SND.fire();for(let i=0;i<n;i++)shot(e.x+Math.sin(f)*e.r,e.z+Math.cos(f)*e.r,f+(i-(n-1)/2)*sp,v,e.d*.8,o)};
const mark=(x,z,r,t,d,o={})=>haz.push({x,z,r,t,T:t,d,...o});
// the one warning everything shares: a glint off the blade, or the eyes, just before it comes
const glints=[],glint=(x,y,z,s=1)=>{glints.push({x,y,z,s,t:.24});tone(2600,3100,.07,.03,'sine')};
let tokens=0;
function foeStep(dt){const c=ix(Math.floor(me.x),Math.floor(me.z));if(c!=cellK||!flow){cellK=c;flow=bfs(Math.floor(me.x),Math.floor(me.z),40)}tokens=E.filter(e=>e.wind>0&&e.b.re<3).length;
 for(const e of E){if(e.lv||e.lift){e.lv=(e.lv||0)-dt*30;e.lift=Math.max(0,(e.lift||0)+e.lv*dt);if(e.lift<=0){if(e.lv<-5&&e.hp>0){e.sq=.5;spray(e.x,.05,e.z,TH.soil[2],3,2.4,.12,.6)}e.lv=0}}if(e.hp>0&&!e.b.boss&&!e.b.air&&!free(e.x,e.z)&&cur){const c_=arena();let b=null,m=99;for(let x=c_.x;x<c_.x+c_.w;x++)for(let z=c_.z;z<c_.z+c_.d;z++)if(open(x,z)){const d=Math.hypot(x+.5-e.x,z+.5-e.z);if(d<m){m=d;b=[x+.5,z+.5]}}if(b)[e.x,e.z]=b}
  if(e.hp<=0){e.jump=null;if(e.dead==null){if(e.b.boss)slay(e,0,0,2);else e.dead=.7}e.dead-=dt;e.vy-=22*dt;e.y+=e.vy*dt;if(e.y<0&&free(e.x,e.z)){e.y=0;e.vy*=-.35;e.vx*=.55;e.vz*=.55}e.x+=e.vx*dt;e.z+=e.vz*dt;continue}
  const dx=me.x-e.x,dz=me.z-e.z,d=Math.hypot(dx,dz)||1,b=e.b,ux=dx/d,uz=dz/d;e.age+=dt;e.flash-=dt;e.cd-=dt;e.hit-=dt;e.lean*=Math.exp(-dt*9);if(e.stun>0)e.stun-=dt;
  if(e.burn>0){e.burn-=dt;if(Math.random()<dt*9)spray(e.x,e.s,e.z,pick(['#e87a24','#f9ad3a']),1,1.2,.12,1.6,emb);if((e.bt=(e.bt||.3)-dt)<0){e.bt=.4;tick(e,.2,'#f9ad3a');if(e.hp<=0)continue}}if((e.chT=(e.chT||0)-dt)<0)e.chill=0;
  if(e.bowl>0){e.bowl-=dt;const s=Math.hypot(e.vx,e.vz);if(s>3)for(const o of E)if(o.hp>0&&!e.bh.has(o)&&Math.hypot(o.x-e.x,o.z-e.z)<e.r+o.r+.15){e.bh.add(o);SND.crit();smite(o,.8,e.vx/s,e.vz/s,s*.8,0);o.bowl=.4;o.bh=e.bh}}
  const kd=Math.exp(-dt*(e.bowl>0?3:slick(e)?2.4:7));e.vx*=kd;e.vz*=kd;if(b.root)e.vx=e.vz=0;if(e.froz>0){e.froz-=dt;e.wind=0;e.run=0;move(e,e.vx*dt,e.vz*dt,e.r);continue}
  if(e.sheep>0){sheepStep(e,dt);continue}
  const face=(a,k=10)=>e.f=turn(e.f,a,dt*k);if(b.boss){bossStep(e,dt,dx,dz,d);continue}
  let mx=0,mz=0;const see=los(e.x,e.z,me.x,me.z),go=()=>{if(see)[mx,mz]=[ux,uz];else[mx,mz]=downhill(e,flow)},t=b.ai;
  if(b.ai=='none'){face(Math.atan2(dx,dz),2);continue}if(me.dead||cere){e.run=0;continue}if(beCalm(e,dt,dx,dz))continue;if(e.hit>0){e.run=0;const v=Math.hypot(e.vx,e.vz);if(move(e,e.vx*dt,e.vz*dt,e.r)&&!overEdge(e,v)&&v>5.5&&!(e.wl>time)){e.wl=time+.6;SND.wood();shake(.16);spray(e.x,.6,e.z,'#c8bca4',7,4,.13);e.hit=.4;const nx=e.vx/v,nz=e.vz/v;e.vx*=-.3;e.vz*=-.3;smite(e,.35,nx,nz,0,0)}continue}
  if(e.wind>0){e.wind-=dt;const pr=1-e.wind/b.w;e.arm=pr;e.lean=-.22*pr;if(e.wind<.27&&!e.gl){e.gl=1;const q=t=='butt'||t=='shoot'||t=='turret'||t=='swoop'?0:.45*e.s;glint(e.x+Math.sin(e.f+1.2)*q,(t=='slam'?2.3:t=='butt'?.85:1.35)*e.s,e.z+Math.cos(e.f+1.2)*q,t=='slam'?1.5:1)}if((t=='butt'||t=='slam')&&Math.random()<dt*26)spray(e.x-ux*.4*e.s,.08,e.z-uz*.4*e.s,TH.soil[2],1,2.2,.13,.7);if(t=='arch'||t=='butt'){if(e.wind>.25)face(Math.atan2(dx,dz),6);else if(!e.lk){e.lk=1}}else if(t=='shoot'||t=='turret')face(Math.atan2(dx,dz),6);if(t=='bomb'){face(Math.atan2(dx,dz));mx=ux*.55;mz=uz*.55;if(Math.random()<dt*40)spray(e.x,1.1*e.s,e.z,'#ffd968',1,2.4,.09,1.4,emb);e.sq=-.25*pr}
   if(e.wind<=0){e.lean=.5;e.arm=-1;e.gl=0;e.lk=0;e.cd=b.cd*rnd(1.3,.85);act(e,ux,uz,d,Math.atan2(dx,dz))}}
  else if(t=='hop'){if(e.air>0){e.air-=dt;const p=1-e.air/.5;e.y=Math.sin(p*Math.PI)*1.2;mx=e.hx;mz=e.hz;if(e.air<=0){e.y=0;e.sq=.6;SND.step();if(b.m=='slime'&&Math.random()<.5)spill(e.x,e.z,'slime',e.s*.34);if(d<e.r+.75)hurt(e.d)}}else{e.sq=Math.max(e.sq||0,e.cd<.25?.35:0);if(e.cd<0){e.air=.5;e.cd=b.cd*rnd(1.2,.8);go();const l=see?Math.min(2,d/(e.sp*.5+.1)/1.0):1;e.hx=mx*clamp(l,.6,2);e.hz=mz*clamp(l,.6,2);e.f=Math.atan2(mx,mz)}mx=mz=0}}
  else if(t=='swoop'){e.y=.35+Math.sin(e.age*3+e.ph)*.15;if(e.dv>0){e.dv-=dt;mx=e.hx*3;mz=e.hz*3;e.lean=.5;if(d<e.r+.55&&!e.bit){e.bit=1;hurt(e.d)}}else{const a=Math.atan2(-dx,-dz)+e.orb*.9,tx=me.x+Math.sin(a)*4.2-e.x,tz=me.z+Math.cos(a)*4.2-e.z,q=Math.hypot(tx,tz)||1;mx=tx/q;mz=tz/q;if(e.cd<0&&d<6.5){e.wind=b.w;SND.fire()}}}
  else if(t=='butt'){if(e.dv>0){e.dv-=dt;const h=move(e,e.hx*15*dt,e.hz*15*dt,e.r);e.lean=.35;if(Math.random()<.4)spray(e.x,.1,e.z,'#a9a8b2',1,2.5,.13,.5);if(d<e.r+.5&&!e.bit){e.bit=1;hurt(e.d);e.dv=0}if(h){e.dv=0;e.stun=1;e.hit=1;SND.wood();spray(e.x,e.s,e.z,'#fff2a8',6,3,.1,1,emb)}}else if(e.cd<0&&see&&d<b.re)e.wind=b.w;else if(d>4)go();else{mx=uz*.7*e.orb;mz=-ux*.7*e.orb}}
  else if(t=='shoot'||t=='arch'){if(d<3.6){mx=-ux;mz=-uz;const q=.6*e.orb;mx+=uz*q;mz-=ux*q}else if(d>7.5||!see)go();else{mx=uz*.5*e.orb;mz=-ux*.5*e.orb;if(Math.random()<dt*.5)e.orb*=-1}if(e.cd<0&&see&&d<b.re+1){e.wind=b.w}}
  else if(t=='turret'){if(e.cd<0&&see)e.wind=b.w}
  else if(t=='bomb'){go();if(d<b.re){e.wind=b.w;tone(500,1400,b.w,.08,'square')}}
  else if(AI[t]){[mx,mz]=AI[t](e,dt,{dx,dz,d,ux,uz,see,f:Math.atan2(dx,dz),path:()=>{go();return[mx,mz]}});if(e.jump||e.wt_>0||e.asleep||t=='grab'){e.run=0;e.lean*=.9;if(!e.asleep&&!e.jump&&t!='cut'&&t!='pounce')face(Math.atan2(dx,dz),6);continue}}
  else{ // melee, guard and slam: only a few may attack at once, the rest circle
   const lim=2+(P.floor>2)+(P.floor>4)+swarm_;if(d<b.re+e.r*.4){if(e.cd<0&&see&&tokens<lim){tokens++;e.wind=b.w;if(t=='slam'){const r=b.slam*(e.champ?1.2:1);mark(e.x+ux*1.3,e.z+uz*1.3,r,b.w,e.d,{cue:'none'});}}else if(d<b.re*.75){mx=-ux*.5+uz*.6*e.orb;mz=-uz*.5-ux*.6*e.orb}}
   else if(tokens>=lim&&d<4&&t!='slam'){mx=uz*.7*e.orb+ux*.15;mz=-ux*.7*e.orb+uz*.15}else go()}
  if(!(e.air>0)&&e.wind<=0&&!(e.dv>0))face(t=='guard'||(!mx&&!mz)||t=='swoop'?Math.atan2(dx,dz):Math.atan2(mx,mz),t=='guard'?3.2:10);
  if(e.rage>0){e.rage-=dt;if(Math.random()<dt*7)spray(e.x,e.s,e.z,'#f9ad3a',1,1,.1,1.4,emb)}const sp=(e.chill>0?.6:1)*(e.rage>0?1.55:1)*e.sp*(b.air||b.wet?1:wade(e));e.run=Math.min(1,Math.hypot(mx,mz));e.arm+=(0-e.arm)*Math.min(1,e.wind>0?0:dt*7);const f=b.air?flit:move;f(e,(mx*sp+e.vx)*dt,(mz*sp+e.vz)*dt,e.r)}
 // nobody stands inside anybody
 for(let i=0;i<E.length;i++){const a=E[i];if(a.hp<=0||a.hide)continue;for(let j=i+1;j<E.length;j++){const b=E[j];if(b.hp<=0||b.hide||a.pt||b.pt)continue;const dx=b.x-a.x,dz=b.z-a.z,s=(a.r+b.r)*1.12;if(Math.abs(dx)>s||Math.abs(dz)>s)continue;const d=Math.hypot(dx,dz)||.01,m=s-d;if(m>0){const w=a.b.root||a.b.boss?0:b.b.root||b.b.boss?1:b.r/(a.r+b.r);move(a,-dx/d*m*w*.5,-dz/d*m*w*.5,a.r);move(b,dx/d*m*(1-w)*.5,dz/d*m*(1-w)*.5,b.r)}}
  if(!me.leap&&!(a.y>.8)&&me.dash<=0){const dx=a.x-me.x,dz=a.z-me.z,d=Math.hypot(dx,dz)||.01,m=a.r+.36-d;if(m>0)a.b.boss||a.b.root?move(me,-dx/d*m,-dz/d*m,.36):(move(a,dx/d*m*.7,dz/d*m*.7,a.r),move(me,-dx/d*m*.3,-dz/d*m*.3,.36))}}
 E=E.filter(e=>!(e.hp<=0&&e.dead<=0))}
// fliers may cross holes and hedges but never leave the clearing itself, or nobody could reach them
const flit=(e,dx,dz)=>{const x=e.x+dx,z=e.z+dz,ok=(a,b)=>cur&&inRoom(arena(),a,b,.4)&&(M[ix(Math.floor(a),Math.floor(b))]||!M[ix(Math.floor(e.x),Math.floor(e.z))]);if(ok(x,e.z))e.x=x;if(ok(e.x,z))e.z=z};
function act(e,ux,uz,d,f){const b=e.b,t=b.ai;
 if(t=='shoot'){fan(e,e.champ?5:b.air?3:1,b.air?.34:.28,b.air?5:6.5,b.sc?{c:b.sc}:{})}
 else if(t=='butt'){e.dv=.42;e.bit=0;e.hx=Math.sin(e.f);e.hz=Math.cos(e.f);SND.swing()}
 else if(t=='arch'){SND.throw();fan(e,e.champ?3:1,.2,15,{c:'#f0e2c4',r:.16,arrow:1},e.f)}
 else if(t=='turret'){if(Math.random()<.5)nova(e,e.champ?12:8,5,rnd(TAU),{c:'#d8649a'});else fan(e,3,.3,7,{c:'#b2c45c'})}
 else if(t=='swoop'){e.dv=.55;e.bit=0;e.hx=ux;e.hz=uz;e.f=f;SND.swing()}
 else if(t=='bomb'){e.gone=1;e.hp=0;blast(e.x,e.z,2.2);area(e.x,e.z,2.1,2,9);if(d<2.3)hurt(e.d);for(const o of E)if(o.armour&&Math.hypot(o.x-e.x,o.z-e.z)<3.4)stagger(o,3);e.dead=.01}
 else if(t=='slam')return;
 else{e.vx+=ux*(t=='guard'?7:5);e.vz+=uz*(t=='guard'?7:5);arcFx(e.x,e.z,f,b.re+.2,'#c0cacc');SND.swing();if(d<b.re+.5)hurt(e.d)}}
let stagger=(e,t)=>{e.stun=t;e.gen=null;e.q=null;SND.crit();spray(e.x,1.5,e.z,'#fff2a8',14,6,.14,1.4,emb);word(e.x,e.z,'Stunned')};
