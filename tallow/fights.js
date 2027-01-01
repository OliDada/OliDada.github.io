// Tallow: what makes one fight unlike the next. A group is one of three things (wave): a mixed handful, a crowd of small weak ones, or one
// big one with a few at its feet. And in most regions somebody has a trick that asks for something else than hitting him.
// Names in a wave may carry a mark: 's:rat' is a small one, 'A:brute' the big one. spawn reads it.
const kind_=k=>k.split(':').pop();
{const s1=spawn,s0=(k,x,z,c,sc)=>{const e=s1(k,x,z,c,sc);if(k=='eye'&&TH.k=='garden'){e.b={...e.b,ai:'stare'};e.sp=5.6}return e};spawn=function(k,x,z,champ=0,sc=1){const[m,q]=k.includes(':')?k.split(':'):['',k];if(!m)return s0(k,x,z,champ,sc);const e=s0(q,x,z,0,sc),b=e.b;
  if(m=='s'){e.sm=1;e.s*=.8;e.r*=.86;e.hp=e.mx*=.42;e.d*=.6;e.sp*=1.12;e.cd=rnd(2.4,.6);if(Math.random()<.5)e.poor=1}
  else{e.al=1;e.champ=1;e.s*=1.72;e.r*=1.5;e.hp=e.mx*=2.9;e.d*=1.25;e.b={...b,ai:'alpha',heavy:1,re:7,$:b.$*2.6,cd:1.5,w:.6,sp:b.sp*.9};e.sp=Math.max(2.6,e.sp*.9);e.cd=1.2}return e}}
let lastW='';
{const w0=wave;wave=function(r,n){const F=[...new Set(TH.foes)],K=F.map(k=>[k,KS[k]]),
  low=K.filter(([,b])=>!b.root&&!b.heavy&&['melee','hop','butt','swoop','pounce','cut'].includes(b.ai)).sort((a,b)=>a[1].$-b[1].$).slice(0,2).map(q=>q[0]),
  top=K.filter(([,b])=>!b.root&&!b.air&&b.$>=2&&!['bomb','rally','shoot','arch','grab','lurk'].includes(b.ai)).map(q=>q[0]),small=m=>Array.from({length:m},()=>'s:'+pick(low));
  let w='mix';const u=Math.random();if(r&&r.type=='elite')w=r.big_?'crowd':'big';else if(u<.38)w='crowd';else if(u<.68)w='big';if(w!='mix'&&w==lastW&&!(r&&r.type=='elite'))w='mix';if(!low.length||w=='big'&&!top.length)w='mix';lastW=w;if(r&&r.type=='elite')r.big_=1;
  if(w=='crowd')return small(clamp(Math.round(n*2.1/KS[low[0]].$),7,15));
  if(w=='big')return['A:'+pick(top),...small(clamp(Math.round((n-3)/1.6),1,5))];return w0(r,n)}}
// ---------- the big one ----------
// Three slow, heavy things, each seen coming, and each leaving it open for a moment
AI.alpha=(e,dt,q)=>{if(jumping(e,dt)){e.lean=.15;return[0,0]}
 if(e.landed){e.landed=0;SND.slam();shake(.4);cracks(e.x,e.z,1.6);ring(e.x,e.z,.6,3.4,.3,'#fff3d6');spray(e.x,.1,e.z,TH.soil[2],22,7,.2);const o=rnd(TAU);for(let i=0;i<8;i++){const a=o+i/8*TAU,x=e.x+Math.sin(a)*3.3,z=e.z+Math.cos(a)*3.3;if(free(x,z))mark(x,z,.95,.5,e.d*.6,{cue:'mound'})}e.stun=1.15;e.cd=e.b.cd}
 if(e.dv>0){e.dv-=dt;const h=move(e,e.hx*13*dt,e.hz*13*dt,e.r);e.lean=.3;spray(e.x,.1,e.z,TH.soil[1],2,3,.18,.6);if(q.d<e.r+.7&&!e.bit){e.bit=1;hurt(e.d)}if(h){e.dv=0;SND.heavy();shake(.45);spray(e.x,e.s,e.z,'#c8bca4',18,6,.18);stagger(e,1.9)}if(e.dv<=0)e.cd=e.b.cd;return[0,0]}
 if(e.wt_>0){e.wt_-=dt;e.arm=1-e.wt_/e.b.w;e.sq=Math.min(.35,(e.sq||0)+dt*2.4);if(Math.random()<dt*30)spray(e.x,.08,e.z,TH.soil[2],1,2.6,.14,.7);if(e.wt_<=0){e.arm=-1;
   if(e.mv_=='leap'){const[x,z]=near1(me.x+me.vx*.2,me.z+me.vz*.2);mark(x,z,2.1,.78,e.d,{big:1});leapTo(e,x,z,.78,3.4);SND.swing(1)}
   else if(e.mv_=='charge'){e.dv=.75;e.bit=0;e.hx=Math.sin(e.f);e.hz=Math.cos(e.f);SND.roar()}
   else if(e.mv_=='call'){SND.roar();shake(.25);for(let i=0;i<3;i++){const[x,z]=near1(e.x+rnd(2.4,-2.4),e.z+rnd(2.4,-2.4)),n=spawn('s:'+(e.little||e.k),x,z);n.camp=e.camp;n.poor=1;spray(x,.2,z,TH.soil[1],12,4,.16)}for(const o of foes(e.x,e.z,8))if(o!=e)o.rage=3;e.cd=e.b.cd}
   else{arcFx(e.x,e.z,e.f,3.3,'#fff3d6');SND.swing(1);shake(.15);if(q.d<3.4&&Math.abs(wrap(q.f-e.f))<1.1)hurt(e.d);e.stun=.5;e.cd=e.b.cd*.8}}return[0,0]}
 if(!e.called&&e.hp<e.mx*.5){e.called=1;e.mv_='call';e.wt_=.7;const L=TH.foes.filter(k=>!KS[k].root&&!KS[k].heavy&&KS[k].$<=2);e.little=pick(L)||e.k;return[0,0]}
 if(e.cd<0&&q.see&&q.d<9){e.mv_=q.d<3?pick(['swipe','swipe','leap']):pick(['leap','charge']);e.wt_=e.mv_=='swipe'?.5:.66;e.b.w=e.wt_;glint(e.x,1.6*e.s,e.z,2);tone(110,70,.4,.25,'sawtooth');return[0,0]}
 return q.path()};
// ---------- tricks ----------
// crows are thieves: one that touches you has your gold, and makes off with it
AI.flee=(e,dt,q)=>{e.y=.8+Math.sin(e.age*5)*.15;if(q.d>16){e.lost_=1;E=E.filter(o=>o!=e);word(me.x,me.z,'Gone, with '+e.loot+' gold')}if(Math.random()<dt*5)spray(e.x,.8,e.z,'#ffd04a',1,1,.12);const s=Math.sin(e.age*3)*.5;return[(-q.ux+q.uz*s)*1.05,(-q.uz-q.ux*s)*1.05]};
// what sits in the garden only comes when you are not looking
AI.stare=(e,dt,q)=>{const back=Math.atan2(-q.dx,-q.dz),seen=q.d<13&&Math.abs(wrap(back-me.f))<.85&&!me.dead;e.y=.35+(seen?0:Math.sin(e.age*4)*.12);if(seen){e.still=time+.12;e.wt_=0;e.run=0;return[0,0]}
 if(e.wt_>0){e.wt_-=dt;if(e.wt_<=0){arcFx(e.x,e.z,q.f,1.5,'#e85a4a');SND.swing();if(q.d<1.7)hurt(e.d*1.2);e.cd=1}return[0,0]}if(q.d<1.35&&e.cd<0){e.wt_=.3;glint(e.x,1.2,e.z,1.3);return[0,0]}return q.path()};
PROP.litf_=bake(grp(g=>g.add(flameM(0,.2,.62))),60);LIVE_.push('litf_');
let swarm_=0;const risers=[];
{const f0=foeStep;foeStep=function(dt){swarm_=E.reduce((n,e)=>n+(e.sm&&e.hp>0?1:0),0)>5?2:0;f0(dt);if(me.dead)return;
  for(const e of E){if(e.hp<=0||e.idle)continue;
   if(e.k=='crow'&&e.bit&&!e.loot&&me.hurtT>.18&&P.gold>0&&Math.hypot(e.x-me.x,e.z-me.z)<1.6){e.loot=Math.min(P.gold,5+4*P.floor);P.gold-=e.loot;e.b={...e.b,ai:'flee'};e.dv=0;e.wind=0;e.sp=4.6;word(e.x,e.z,'Thief');SND.coin();for(let i=0;i<5;i++)spray(e.x,.9,e.z,'#ffd04a',1,3,.14);build(1)}
   // his candle keeps the others lit, and who is lit is hard to put out
   else if(e.k=='candle'&&!e.al&&!e.sm&&(TH.k=='tallow'||TH.k=='below'||TH.k=='wax')&&!(e.froz>0)){for(const o of E)if(o!=e&&o.hp>0&&!o.b.boss&&o.k!='candle'&&!o.idle&&Math.hypot(o.x-e.x,o.z-e.z)<6)o.lit_=time+.25}
   // a chorister is hardly there, except when it comes for you
   else if(e.k=='ghost'){if(e.wind>0||e.dv>0)e.solid=time+1.1;e.shut=e.solid>time||e.stun>0||e.froz>0?0:' '}}
  // what died here gets up again, unless you see to it
  for(let i=risers.length;i--;){const r=risers[i];r.t-=dt;if(Math.random()<dt*7)spray(r.x,.3,r.z,'#8c2030',1,1.4,.12,1.2);if(r.t>0)continue;risers.splice(i,1);const e=spawn(r.k,r.x,r.z);e.rose=1;e.hp=e.mx*=.6;e.poor=1;e.camp=r.camp;e.age=1;e.lv=6;SND.wood();spray(r.x,.2,r.z,'#5e1628',14,4,.16);word(r.x,r.z,'Up again')}}}
{const b0=breakAt;breakAt=function(x,z,r){b0(x,z,r);for(let i=risers.length;i--;){const o=risers[i];if(o.t>o.T-.25||Math.hypot(o.x-x,o.z-z)>r+.5)continue;risers.splice(i,1);SND.pot2(3);spray(o.x,.3,o.z,'#8c2030',18,5,.16);spray(o.x,.3,o.z,'#d8ccae',10,5,.14);drop('gold',o.x,o.z)}}}
{const s0=slay;slay=function(e,dx,dz,kb){const was=e.dead;s0(e,dx,dz,kb);if(was||!e.dead||me.dead)return;
  if(e.loot)for(let i=0,n=Math.min(14,Math.ceil(e.loot*1.4/3));i<n;i++)drop('gold',e.x,e.z);
  if(TH.k=='count'&&(e.k=='wsheep'||e.k=='shorn')&&!e.rose&&!e.al&&!e.sm&&risers.length<5&&free(e.x,e.z))risers.push({x:e.x,z:e.z,k:e.k,t:3,T:3,camp:e.camp,f:e.f});
  if(e.k=='cinder'&&free(e.x,e.z))later.push({t:.25,fn:()=>{zone(e.x,e.z,e.al?2.2:1.35,3.4,'fire');SND.fire()}});
  if(e.k=='dsheep'&&!e.sm&&free(e.x,e.z)&&ponds.length<90)ponds.push({x:e.x,z:e.z,r:e.al?1.9:1.15,k:'water',s:rnd(9),fire:0,ash:0})}}
{const s0=smite;smite=function(e,m,dx,dz,kb,direct=1,o={}){if(!e.b.boss&&!e.dead){if(e.k=='ghost'&&e.shut){m*=.15;kb*=.2;if(direct&&!(e.thT>time)){e.thT=time+.5;word(e.x,e.z,'Not there')}}
   if(e.lit_>time){m*=.35;if(direct&&!(e.thT>time)){e.thT=time+1.4;word(e.x,e.z,'Lit')}}
   if(TH.k=='last'&&e.k=='nobody'&&direct&&!(e.blk>time)&&!e.sm&&!e.al&&!(e.stun>0)){e.blk=time+3.2;const x=me.x-Math.sin(me.f)*1.6,z=me.z-Math.cos(me.f)*1.6;if(roomy(x,z,.35)){spray(e.x,.9,e.z,'#1a1820',16,4,.14);e.x=x;e.z=z;e.cd=.35;e.wind=0;spray(x,.9,z,'#1a1820',16,4,.14);tone(520,130,.2,.2,'square');return}}
   if(e.still>time)m*=1.25}
  return s0(e,m,dx,dz,kb,direct,o)}}
{const d0=drawItems;drawItems=function(dt,t){d0(dt,t);if(cere)return;for(const e of E)if(e.lit_>time&&e.hp>0)put(PROP.litf_,e.x,(e.y||0)+1.75*e.s,e.z);
  for(const r of risers){const k=r.t<.8?Math.sin(t*40)*.05:0;pose(r.k,r.x+k,.12,r.z,r.f,1,.42,1,0,1.2,burC_,{})}}}
const burC_=new T.Color(1.3,.7,.7);
{const e0=enter;enter=function(w){risers.length=0;return e0(w)}}

// a boss can be frozen too, but not in the middle of a move, not in the air and not while nothing can touch him: it looked like the game
// had stuck. When it does happen it is said, and there is ice round him
{const i0=itemStep;itemStep=function(dt){i0(dt);const e=E.find(e=>e.b.boss&&e.hp>0);if(!e)return;if(!(e.froz>0)){e.iced=0;return}if(!e.iced&&(e.shut||e.hide||e.arc||e.mv||e.ram||e.up||e.inv>0||e.want>0)){e.froz=0;e.chill=Math.max(e.chill||0,7);e.chT=2;return}if(!e.iced){e.iced=1;word(e.x,e.z,'Frozen');ring(e.x,e.z,.4,e.r+2.2,.35,'#c0f0ff');SND.pot()}};
 PROP.ice_=bake(grp(g=>{const a=mat('#a8d8ea'),b=mat('#dff4fa');for(let i=0;i<11;i++){const q=i/11*TAU,h=.5+.45*((i*7)%4)/3,m=mesh(cone(.17,h,5),i%3?a:b,Math.sin(q)*(.95+.1*(i%2)),h*.42,Math.cos(q)*(.95+.1*(i%2)),g);m.rotation.set(Math.cos(q)*.45,0,-Math.sin(q)*.45)}}),4);LIVE_.push('ice_');
 const d0=drawItems;drawItems=function(dt,t){d0(dt,t);const e=E.find(e=>e.b.boss&&e.hp>0&&e.froz>0&&!e.hide);if(e){const s=(e.r+.45)*Math.min(1,e.froz*5);put(PROP.ice_,e.x,0,e.z,e.ph||0,[s,1.5*Math.min(1,e.froz*5),s])}}}
