// Tallow: two families. Frost holds enemies still. Flock is everyone who comes along with you, and a goose or three.
// Also: what the ten pieces made for them do, what six of either turn you into, and how new characters are earned.
let geese=[],sballs=[],icis=[],hawks=[];
const cold_=(e,t=1.3,b=.35)=>{if(e.k=='dummy'&&liveN())return;e.froz=Math.max(e.froz||0,e.b.boss?b:t);spray(e.x,e.s,e.z,'#c0f0ff',7,4,.14)},real_=(x,z,r)=>foes(x,z,r).filter(e=>e.k!='dummy');
const crowBolt=(x,z,f,m,o={})=>bolt(x,z,f,m,{look:'crow',v:12,t:1.5,c:'#343044',r:.24,home:9,kb:3,direct:0,s:rnd(9),...o});
const strongest=(x,z,r)=>real_(x,z,r).reduce((b,e)=>!b||e.hp>b.hp?e:b,null);
// ---------- weapons ----------
{const s0=shape;shape=function(k,s,f,size,m,fin=0,sd=1){const fx=Math.sin(f),fz=Math.cos(f),mine_=s==me;
 if(k=='shovel'){const r=2.5*size;slashFx(s,f,r,'#d8f0fa',{d:sd,h:.9});sweep(s,f,r,1.35,sd,m,fin?6:10,{lift:3});noise(.16,2600,.2,900,'bandpass');for(let i=0;i<9;i++){const a=f+rnd(.6,-.6);spray(s.x+Math.sin(a)*1.1,.5,s.z+Math.cos(a)*1.1,'#f0fafc',2,5,.2,1.1)}
  if(fin){sballs.push({x:s.x+fx*.9,z:s.z+fz*.9,f,r:.34*size,t:1.5,m,h:new Set(),a:0});if(mine_){SND.throw();shake(.15)}}return}
 if(k=='cage'){const n=fin?6:2;for(let i=0;i<n;i++)crowBolt(s.x+fx*.7,s.z+fz*.7,f+(i-(n-1)/2)*(fin?.42:.5),m*(fin?1.05:1),{r:.24*size,t:fin?1.9:1.5,direct:1});tone(rnd(620,520),340,.12,.1,'sawtooth');if(fin){tone(700,300,.18,.12,'sawtooth',.08);for(let i=0;i<6;i++)spray(s.x+fx,1.2,s.z+fz,'#343044',2,3,.12,1)}return}
 s0(k,s,f,size,m,fin,sd)}}
Object.assign(SWING,{shovel:['r','l','smash'],cage:['toss','toss','toss']});
Object.assign(RM,{
 shovel:{n:'Avalanche',d:'Five snowballs roll out side by side. They pick up whoever they meet',mp:34,cd:1.5,go(f){for(let i=-2;i<3;i++)sballs.push({x:me.x+Math.sin(f)*.9+Math.cos(f)*i*.95,z:me.z+Math.cos(f)*.9-Math.sin(f)*i*.95,f:f+i*.05,r:.42*wide(),t:1.5,m:strong(1.1),h:new Set(),a:0,w:Math.abs(i)*.06});noise(.8,700,.4,90);SND.heavy();shake(.4)}},
 cage:{n:'Open the door',d:'All of them, at once, at everyone',mp:34,cd:1.5,go(f){for(let i=0;i<12;i++)later.push({t:i*.025,fn:()=>crowBolt(me.x,me.z,f+i/12*TAU,strong(.95),{t:2.4,p:2,home:11})});for(const q of[0,.09,.2])tone(rnd(720,480),280,.16,.13,'sawtooth',q);shake(.2)}}});
// ---------- what the pieces do ----------
{const s0=smite;smite=function(e,mult,dx,dz,kb,direct=1,o={}){if(!e||e.dead||e.hp<=0)return;if(e.gsT>time)mult*=1.25;if(has('earm')&&(e.froz>0||e.chill>0))mult*=1.33;s0(e,mult,dx,dz,kb,direct,o)};
 const h0=gearHit;gearHit=function(e,cr,direct){h0(e,cr,direct);if(direct&&fam('frost')>=2&&!(e.froz>0)&&Math.random()<Math.max(.35,A.proc)/7){cold_(e);tone(900,1500,.12,.1)}};
 const y0=gearSlay;gearSlay=function(e,dx,dz){y0(e,dx,dz);if(e.k=='dummy')return;if(fam('frost')>=4&&e.froz>0){for(const o of real_(e.x,e.z,2.8))if(o!=e)cold_(o,1.5);ring(e.x,e.z,.2,2.9,.26,'#c0e8ff')}
  if(has('crumbs')&&(me.crN=(me.crN||0)+1)%2==0){const o=real_(e.x,e.z,9).find(o=>o!=e);if(o)crowBolt(e.x,e.z,Math.atan2(o.x-e.x,o.z-e.z),1.2,{small:1,t:1.6,skip:e})}
  if(has('+murder')&&mine.length<90)crowBolt(e.x,e.z,rnd(TAU),1.5,{t:2.2,home:11,p:2,skip:e})};
 const u0=hurt;hurt=function(v){const h=me.hp;u0(v);if(me.hp<h&&!me.dead&&has('snowm')){for(const e of real_(me.x,me.z,3.4))cold_(e,1.5);ring(me.x,me.z,.3,3.6,.3,'#c0e8ff');spray(me.x,.8,me.z,'#f0fafc',26,7,.2,1.2);tone(1400,600,.2,.14,'sine')}if(me.hp<h&&!me.dead&&A.crea=='flock'){for(const e of real_(me.x,me.z,3.6)){const d=Math.hypot(e.x-me.x,e.z-me.z)||1;smite(e,.6,(e.x-me.x)/d,(e.z-me.z)/d,13,0)}noise(.5,3400,.4,1500,'bandpass');word(me.x,me.z,'Hsss')}};
 const c0=cast;cast=function(k){const was=me.dash>0||me.leap;c0(k);if(k=='dash'&&!was&&(me.dash>0||me.leap)&&has('roost')){const e=real_(me.x,me.z,10)[0],f=e?Math.atan2(e.x-me.x,e.z-me.z):me.f;for(const q of[-.5,.5])crowBolt(me.x,me.z,f+q,1.25);tone(600,330,.12,.09,'sawtooth')}};
 const r0=rmStep;rmStep=function(dt,on){const m=me.mp,r=r0(dt,on),d=m-me.mp;if(has('falcon')&&d>.001&&(me.fal=(me.fal||0)+d)>=22){me.fal=0;const e=strongest(me.x,me.z,10);if(e)hawks.push({e,t:.45,x:e.x,z:e.z});if(e)tone(1900,1300,.3,.1,'sawtooth')}return r};
 const g0=growStats;growStats=function(){g0();if(A.crea=='frost'){A.hpm+=20;A.def_=.8}else A.def_=1}}
{const u0=hurt;hurt=function(v){u0(A.def_&&A.def_<1&&!(me.dash>0)?Math.max(1,v*A.def_):v)}}
const gooseN=()=>(A.crea=='flock'?6:fam('flock')>=4?3:fam('flock')>=2?1:0)+(is('marit')?1:0);
{const i0=itemStep;itemStep=function(dt){i0(dt);const v=Math.hypot(me.vx,me.vz),near=real_(me.x,me.z,9);
 if(has('icic')){if(near.length){if((me.icT=(me.icT??1.5)-dt)<0){me.icT=3;const e=strongest(me.x,me.z,9);icis.push({e,x:e.x,z:e.z,t:.38})}}}
 for(const q of icis){q.t-=dt;if(q.e.hp>0&&q.t>.12){q.x=q.e.x;q.z=q.e.z}if(q.t<=0){for(const e of real_(q.x,q.z,.9)){cold_(e,1.6,.5);smite(e,2,0,0,0,0)}spray(q.x,.2,q.z,'#e8f8fc',16,6,.17,1.3);ring(q.x,q.z,.2,1.5,.22,'#c0e8ff');tone(1700,500,.2,.13,'square');noise(.1,5200,.2,2400,'highpass')}}icis=icis.filter(q=>q.t>0);
 for(const q of hawks){q.t-=dt;if(q.e.hp>0){q.x=q.e.x;q.z=q.e.z}if(q.t<=0){for(const e of real_(q.x,q.z,1.1))smite(e,2.6,0,0,4,0,{big:1,lift:7});ring(q.x,q.z,.2,1.8,.24,'#e8d8b0');for(let i=0;i<2;i++)spray(q.x,1,q.z,'#8a6a48',7,5,.14,1);SND.heavy();shake(.2)}}hawks=hawks.filter(q=>q.t>0);
 if(has('globe')||A.crea=='frost'){const R=4.4;for(const e of near){const d=Math.hypot(e.x-me.x,e.z-me.z);if(d<R+e.r){e.chill=Math.max(e.chill||0,1.2);e.chT=.5;if(!e.b.boss&&!(e.froz>0)&&(e.glT=(e.glT||0)+dt)>3){e.glT=0;cold_(e,1.6)}}else e.glT=0}if(Math.random()<dt*16){const a=rnd(TAU),r=rnd(R);spray(me.x+Math.sin(a)*r,rnd(2.6,1.6),me.z+Math.cos(a)*r,'#f4fcff',1,.5,.08,.25)}}
 if(has('mice')&&v>3.2&&!me.ride&&(me.miT=(me.miT||0)-dt)<0){me.miT=.8;const e=near[0];if(e){bolt(me.x,me.z,Math.atan2(e.x-me.x,e.z-me.z)+rnd(.8,-.8),.85,{look:'mouse',v:9,t:1.8,r:.2,c:'#8a7a78',home:8,kb:2,direct:0});tone(2400,2900,.05,.05,'square')}}
 // snowballs roll until something stops them, and get bigger on the way
 for(const b of sballs){if((b.w=(b.w||0)-dt)>0)continue;b.t-=dt;b.r=Math.min(1.25,b.r+dt*.75);b.a+=dt*9/b.r;const X=b.x+Math.sin(b.f)*9*dt,Z=b.z+Math.cos(b.f)*9*dt;if(!fly(X,Z))b.t=0;else{b.x=X;b.z=Z}if(Math.random()<dt*26)spray(b.x,.1,b.z,'#f0fafc',1,2,.16,1);
  for(const e of foes(b.x,b.z,b.r)){if(!b.h.has(e)){b.h.add(e);smite(e,b.m*(.75+b.r),Math.sin(b.f),Math.cos(b.f),9,0,{lift:4})}if(!e.b.boss&&!e.b.root&&!e.b.heavy){e.vx=Math.sin(b.f)*9;e.vz=Math.cos(b.f)*9;e.hit=Math.max(e.hit,.25)}}smashAt(b.x,b.z,b.r*.8);
  if(b.t<=0){area(b.x,b.z,b.r+.9,b.m*.9,8,0);ring(b.x,b.z,.3,b.r+1.2,.24,'#d8f0fa');spray(b.x,.6,b.z,'#f4fcff',26,7,.24,1.4);noise(.22,1600,.3,240);shake(.18)}}sballs=sballs.filter(b=>b.t>0);
 // geese
 const n=gooseN();while(geese.length<n)geese.push({x:me.x-1,z:me.z-1,f:0,cd:rnd(1),r:0,k:0,p:rnd(9)});geese.length=n;
 geese.forEach((g,i)=>{if(Math.hypot(g.x-me.x,g.z-me.z)>12){g.x=me.x-Math.sin(me.f);g.z=me.z-Math.cos(me.f)}g.cd-=dt;g.k=Math.max(0,g.k-dt*4);const e=g.cd<=.35&&near.filter(e=>Math.hypot(e.x-me.x,e.z-me.z)<6).sort((a,b)=>Math.hypot(a.x-g.x,a.z-g.z)-Math.hypot(b.x-g.x,b.z-g.z))[0],a=me.f+Math.PI+(i%2?1:-1)*(.35+.4*(i>>1)),R=1.35+.55*(i>>1),tx=e?e.x:me.x+Math.sin(a)*R,tz=e?e.z:me.z+Math.cos(a)*R,dx=tx-g.x,dz=tz-g.z,d=Math.hypot(dx,dz)||.01,sp=e?9.5:Math.min(d*3.4,10);
  if(d>(e?e.r+.45:.3)){g.x+=dx/d*Math.min(sp*dt,d);g.z+=dz/d*Math.min(sp*dt,d);g.f=turn(g.f,Math.atan2(dx,dz),dt*11);g.r=Math.min(1,sp/5)}else g.r=0;
  if(e&&d<e.r+.75&&g.cd<=0){g.cd=rnd(1.5,1.1);g.k=1;smite(e,1.15,dx/d,dz/d,6,0,{lift:3});if(fam('flock')>=4)e.gsT=time+4;tone(rnd(330,290),210,.12,.16,'sawtooth');spray(e.x,.7,e.z,'#fffaf0',4,4,.12)}})}}
// ---------- drawing them ----------
{const w=mat('#f4f0e6'),o=mat('#f0902c'),d=mat('#cfc8b8');
 PROP.gooseb_=bake(grp(g=>{const b=mesh(ball(.3,11),w,0,.42,0,g);b.scale.set(.85,.8,1.3);const t=mesh(cone(.16,.34,6),w,0,.52,-.42,g);t.rotation.x=-2.0;for(const s of[-1,1]){const q=mesh(ball(.22,8),d,s*.21,.46,-.06,g);q.scale.set(.35,.65,1.35);mesh(cyl(.03,.03,.22,5),o,s*.11,.12,.02,g);bx(o,s*.11,.02,.08,.13,.03,.2,g)}}),8);
 PROP.goosen_=bake(grp(g=>{const n=mesh(cap(.075,.42),w,0,.3,.06,g);n.rotation.x=.2;mesh(ball(.12,9),w,0,.62,.13,g).scale.z=1.2;const k=mesh(cone(.06,.2,5),o,0,.6,.32,g);k.rotation.x=1.6;for(const s of[-1,1])mesh(ball(.022,5),ink,s*.085,.66,.19,g)}),8);
 PROP.sball_=bake(grp(g=>{mesh(ball(1,12),mat('#e4f2f8'),0,0,0,g);for(let i=0;i<14;i++){const a=i*2.4,y=1-(i+.5)/7;mesh(ball(.3,7),i%4?mat('#f8fcfe'):mat('#b8d4e4'),Math.sin(a)*Math.sqrt(1-y*y)*.84,y*.84,Math.cos(a)*Math.sqrt(1-y*y)*.84,g)}mesh(cyl(.05,.05,.7,5),mat('#5e3831'),.7,.6,.3,g).rotation.z=-.8}),14);
 PROP.icicle_=bake(grp(g=>{const c=mesh(cone(.24,1.3,6),mat('#c8ecf8'),0,.65,0,g);c.rotation.x=Math.PI;for(let i=0;i<3;i++){const q=mesh(cone(.1,.6,5),mat('#f4fcff'),Math.sin(i*2.1)*.17,1.0,Math.cos(i*2.1)*.17,g);q.rotation.x=Math.PI}}),6);
 PROP.mouse_=bake(grp(g=>{const m=mat('#8a7a78');const b=mesh(ball(.16,8),m,0,.13,0,g);b.scale.set(.8,.75,1.35);mesh(ball(.1,7),m,0,.16,.2,g);for(const s of[-1,1])mesh(ball(.06,6),mat('#d8a0a0'),s*.08,.25,.17,g).scale.z=.4;const t=mesh(cyl(.012,.02,.36,4),mat('#d8a0a0'),0,.1,-.34,g);t.rotation.x=1.4}),20);
 LIVE_.push('gooseb_','goosen_','sball_','icicle_','mouse_');
 const cc=new T.Color('#ffffff'),hk=new T.Color(1.9,1.25,.7),sm=new T.Color(2.2,1.7,1.2);
 const d0=drawItems;drawItems=function(dt,t){d0(dt,t);if(cere||me.dead)return;
  for(const g of geese){const s=Math.sin(t*15+g.p)*g.r;put(PROP.gooseb_,g.x,Math.abs(s)*.06,g.z,g.f,.95,0,s*.16);const l=.12+g.k*.35;put(PROP.goosen_,g.x+Math.sin(g.f)*l,.5+Math.abs(s)*.06-g.k*.1,g.z+Math.cos(g.f)*l,g.f,.95,g.k*1.15+(g.r?.1:Math.sin(t*1.6+g.p)*.1),s*.1)}
  for(const b of sballs)if(!(b.w>0))put(PROP.sball_,b.x,b.r*.9,b.z,b.f,b.r,b.a,0);
  for(const q of icis)put(PROP.icicle_,q.x,.1+q.t*22,q.z,0,1.25);
  for(const m of mine){if(m.look=='mouse')put(PROP.mouse_,m.x,Math.abs(Math.sin(t*22+m.x))*.05,m.z,m.f,1.25);if(m.look=='crow'){const w=Math.sin(t*24+m.s),k=m.small?.5:.72;pose('crow',m.x,1.15+Math.sin(t*6+m.s)*.15,m.z,m.f,k,k,k,.35,0,m.small?sm:cc,{al:[0,0,-w*.8],ar:[0,0,w*.8]})}}
  for(const q of hawks){const u=q.t/.45,f=q.x*.7;pose('crow',q.x-Math.sin(f)*u*3,1+u*7,q.z-Math.cos(f)*u*3,f,1.25,1.25,1.25,.9,0,hk,{al:[0,0,-1.1],ar:[0,0,1.1]})}}}
// ---------- on your body ----------
Object.assign(CHG,{icic:{hd:1.06},snowm:{w:1.42,x:'belly'},roost:{w:1.06,x:'perch'},mice:{x:'boot_mice'},falcon:{ar:1.2},globe:{},crumbs:{}});
Object.assign(PART,{
 perch(g){const k=mat('#23202e');for(const s of[-1,1]){const q=new T.Group();q.position.set(s*.27,1.58,-.02);q.rotation.y=-s*.4;g.add(q);const b=mesh(ball(.1,8),k,0,0,0,q);b.scale.set(.85,1.05,1.25);const h=new T.Group();h.position.set(0,.13,.06);q.add(h);mesh(ball(.07,7),k,0,0,0,h);mesh(cone(.028,.1,4),gold,0,0,.1,h).rotation.x=1.57;g.an.push(t=>{h.rotation.y=Math.round(Math.sin(t*.9+s*2)*1.4)*.6;q.rotation.x=Math.max(0,Math.sin(t*2.1+s))*.12})}},
 boot_mice(g){boot_(g,mat('#8a7a78'),mat('#5a4a48'),l=>{for(const s of[-1,1]){const e=mesh(ball(.055,6),mat('#d8a0a0'),s*.07,-.7,.12,l);e.scale.z=.4}mesh(ball(.028,5),mat('#d86a7a'),0,-.78,.25,l);const t=mesh(cyl(.009,.014,.26,4),mat('#d8a0a0'),0,-.78,-.2,l);t.rotation.x=1.2})}});
// six of a family
Object.assign(CREA,{
 frost:{n:'The Snowman',d:'It never stops snowing around you, and every blow against you does a fifth less',add:['globe','snowm'],B:{w:1.5,hd:1.5,h:1.06,ar:.7,l:-.12},paint:['#e4eef4','#c8d8e4'],make(g,h){const w=mat('#eef6fa'),s=mat('#c4d6e2');mesh(ball(.19,13),w,0,.02,0,h);for(const q of[-1,1]){mesh(ball(.036,7),ink,q*.075,.06,.165,h);mesh(ball(.05,6),s,q*.09,.13,.13,h).scale.set(1.2,.35,.5)}const n=mesh(cone(.036,.36,6),mat('#e8772c'),0,.0,.33,h);n.rotation.x=1.62;for(let i=-3;i<4;i++)mesh(ball(.018,5),ink,i*.032,-.1+Math.abs(i)*.012,.17-Math.abs(i)*.006,h);
   newLegs(g,()=>{});for(const[y,r]of[[.34,.36],[.86,.29]]){const b=mesh(ball(r,13),w,0,y,0,g);b.scale.y=.86}g.tunic.visible=false;for(let i=0;i<3;i++)mesh(ball(.034,6),ink,0,.74+i*.13,.29-Math.abs(i-1)*.015,g);const r=mesh(new T.TorusGeometry(.19,.06,7,14),mat('#a83240'),0,1.2,0,g);r.rotation.x=1.57;bx(mat('#a83240'),.12,1.02,.22,.1,.3,.05,g).rotation.z=.12;for(let i=0;i<6;i++){const a=i/6*TAU,c=mesh(cone(.03,.16,4),mat('#a8d8ea'),Math.sin(a)*.3,.62,Math.cos(a)*.3,g);c.rotation.x=Math.PI}}},
 flock:{n:'The Goose',d:'Six geese walk with you, and when you are hurt you hiss, and everyone near you flies back',add:['third'],B:{w:1.25,hd:1.05,h:1.08,l:-.06},paint:['#f4f0e6','#e8902c'],make(g,h){const w=mat('#f4f0e6'),d=mat('#cfc8b8'),o=mat('#ec8a28');h.position.y+=.34;const N=[];for(let i=0;i<7;i++){const u=i/6,m=mesh(ball(.115-.02*Math.sin(u*Math.PI),9),w,0,1.42+u*.52,.06+Math.sin(u*Math.PI)*.1,g);N.push(m)}mesh(ball(.14,11),w,0,.02,.04,h).scale.set(.95,.95,1.2);const k=mesh(cone(.07,.26,6),o,0,-.02,.29,h);k.rotation.x=1.62;k.scale.x=1.15;mesh(ball(.05,7),o,0,.08,.17,h);for(const s of[-1,1]){mesh(ball(.036,7),ink,s*.105,.07,.12,h);mesh(ball(.012,5),w,s*.128,.085,.145,h)}for(let i=0;i<4;i++)bx(w,-.045+i*.03,-.055,.27,.014,.03,.014,h);
   for(let i=0;i<20;i++){const a=i*2.4,y=.86+(i/20)*.6,c=mesh(cone(.085,.24,4),i%3?w:d,Math.sin(a)*.22,y,Math.cos(a)*.19,g);c.rotation.set(Math.PI-Math.cos(a)*.5,0,Math.sin(a)*.5)}for(let i=0;i<5;i++){const c=mesh(cone(.07,.34,4),i%2?w:d,(i-2)*.07,.95,-.28,g);c.rotation.x=-2.2}newLegs(g,l=>{mesh(ball(.13,8),w,0,-.08,0,l);mesh(cyl(.035,.035,.62,6),o,0,-.45,0,l);const f=mesh(cone(.13,.32,3),o,0,-.8,.08,l);f.rotation.x=-1.57;f.scale.z=.28})}}});
// ---------- new characters: finish a region's boss while wearing four of a family ----------
{const b0=bossDown;bossDown=function(e){b0(e);for(const[f,h]of[['fire','tinder'],['storm','vane'],['grave','digby'],['wild','bramble'],['fool','pell'],['frost','isak'],['flock','marit']])if(fam(f)>=4)unlock(h)}}
// ---------- drinking ----------
// it goes down, and then it comes up through you: two threads of light winding from your boots to your head
{const i0=itemStep;itemStep=function(dt){i0(dt);if(!(me.dkT>0))return;const a0=1-me.dkT/.85;me.dkT-=dt;const a1=Math.min(1,1-me.dkT/.85);
 for(let q=0;q<4;q++){const u=a0+(a1-a0)*q/4,y=.1+u*2.1,r=.62-.3*u;for(const s of[0,Math.PI]){const a=u*11+s;spray(me.x+Math.sin(a)*r,y+me.y,me.z+Math.cos(a)*r,q%2?'#ff9aa4':'#fff0dc',1,.12,.13,2,emb)}}
 if(me.dkT<=0){for(let i=0;i<9;i++){const a=i/9*TAU;spray(me.x+Math.sin(a)*.2,2.15+me.y,me.z+Math.cos(a)*.2,i%2?'#ff9aa4':'#fff0dc',1,1.6,.15,2.2,emb)}tone(880,1320,.18,.06,'sine')}}}
