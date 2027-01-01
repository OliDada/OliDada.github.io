/* The Valley — how you fight and how you steal.
   Fighting: a quick swing, a heavy one (hold and let go), a side step, and a block that throws them open if you time it.
   Hounds work as a pack: most of them circle while one or two crouch and leap. People with weapons keep a guard up, and you
   have to break it or turn a blow aside. Everything they do is announced by the pose first, because they are flat pictures.
   Stealing: crouch behind someone and hold on. The longer you hold, the more you get, and the sooner they feel it.
   Loaded after game.js, which calls in through G.ai, G.guard, G.power, G.onParry and friends. */
(function(){
'use strict';
const V=window.__valley,G=V&&V.GAME,THREE=window.THREE;
if(!V||!G||!G.qa)return;
const Q=G.qa,P=V.P,S=()=>G.state(),R=(a,b)=>a+Math.random()*(b-a);
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));

/* ---------- sounds: short, quiet, and only when something touches something ---------- */
let AC=null,NB=null;
function ac(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();const n=AC.sampleRate*.5|0;NB=AC.createBuffer(1,n,AC.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;}catch(e){AC=false;}}
  if(AC&&AC.state==='suspended'&&!document.hidden)AC.resume();return AC&&!document.hidden?AC:null;}
document.addEventListener('visibilitychange',()=>{if(AC)document.hidden?AC.suspend():AC.resume();});
function noise(f0,f1,q,len,vol,type){const a=ac();if(!a)return;const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain(),t=a.currentTime;s.buffer=NB;s.loop=true;f.type=type||'bandpass';f.Q.value=q;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+len);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+Math.min(.02,len*.2));g.gain.exponentialRampToValueAtTime(.0001,t+len);s.connect(f);f.connect(g);g.connect(a.destination);s.start(t,Math.random()*.3);s.stop(t+len+.02);}
function tone(f,len,vol,type,f1){const a=ac();if(!a)return;const o=a.createOscillator(),g=a.createGain(),t=a.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(f1)o.frequency.exponentialRampToValueAtTime(f1,t+len);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+len);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+len+.02);}
const SFX={swish:h=>noise(h?500:900,h?1500:2600,1.2,h?.26:.17,h?.09:.05),hit:h=>{noise(420,130,.8,.13,h?.3:.2,'lowpass');tone(h?95:130,.12,h?.22:.13,'sine',55);},
  clang:()=>{for(const [f,v] of [[1240,.05],[1873,.035],[2790,.025],[3611,.015]])tone(f*R(.985,1.015),R(.28,.5),v,'triangle');noise(4200,2600,.8,.06,.09);},thud:()=>{noise(300,120,.7,.12,.16,'lowpass');tone(520,.06,.03,'triangle');},
  growl:v=>{const a=ac();if(!a)return;noise(170,95,5,.55,.5*(v||1));tone(62,.5,.07*(v||1),'sawtooth',44);},step:()=>noise(700,260,.7,.12,.05),coin:()=>{tone(2100,.07,.025,'triangle');setTimeout(()=>tone(2800,.09,.02,'triangle'),45);}};
G.sfx=SFX;

/* ---------- what you see of it ---------- */
const css=document.createElement('style');css.textContent=`
#vgFlank{position:fixed;inset:0;z-index:13;pointer-events:none}#vgFlank i{position:absolute;opacity:0;transition:opacity .12s}
#vgFlank .l{left:0;top:18%;bottom:18%;width:11vw;background:linear-gradient(90deg,rgba(176,88,255,.55),transparent)}#vgFlank .r{right:0;top:18%;bottom:18%;width:11vw;background:linear-gradient(-90deg,rgba(176,88,255,.55),transparent)}
#vgFlank .b{left:22%;right:22%;bottom:0;height:13vh;background:linear-gradient(0deg,rgba(176,88,255,.55),transparent)}
#vgTip{position:fixed;z-index:16;left:50%;top:19%;transform:translateX(-50%);max-width:min(34rem,88vw);text-align:center;font:italic 19px/1.4 Georgia,serif;color:#f6ead0;text-shadow:0 1px 4px #000,0 0 12px #000,0 0 3px #000;opacity:0;transition:opacity .35s;pointer-events:none}
#vgTip b{font:400 13px/1 ValleyPixel,monospace;font-style:normal;color:#f2c860}
#vgRob{position:fixed;z-index:16;left:50%;bottom:24%;transform:translateX(-50%);display:none;flex-direction:column;align-items:center;gap:9px;pointer-events:none}
#vgRob .p{display:flex;gap:8px}#vgRob .p span{width:46px;height:46px;display:grid;place-items:center;background:rgba(20,14,8,.72);border:2px solid #5a4426}#vgRob .p span.on{border-color:#f2c860;background:rgba(74,50,18,.85)}#vgRob .p img{width:32px;height:32px;image-rendering:pixelated}
#vgRob .m{width:170px;height:7px;background:rgba(0,0,0,.6);border:1px solid #5a4426}#vgRob .m i{display:block;height:100%;width:0;background:#d9b45c}#vgRob .m.hot i{background:#d8452c}
#vgRob small{font:italic 16px/1.2 Georgia,serif;color:#f6ead0;text-shadow:0 1px 3px #000,0 0 9px #000}`;
document.head.appendChild(css);
const el=(id,html)=>{const d=document.createElement('div');d.id=id;d.innerHTML=html||'';document.body.appendChild(d);return d;};
const flankEl=el('vgFlank','<i class="l"></i><i class="r"></i><i class="b"></i>'),tipEl=el('vgTip'),robEl=el('vgRob');
let tipT=0;G.tip=(html,s)=>{tipEl.innerHTML=html;tipEl.style.opacity=html?1:0;tipT=s||5;};
function flank(n){const dx=n.x-P.x,dz=n.z-P.z,d=Math.hypot(dx,dz)||1,f=(-Math.sin(P.yaw)*dx-Math.cos(P.yaw)*dz)/d,r=(Math.cos(P.yaw)*dx-Math.sin(P.yaw)*dz)/d;if(f>.55)return;
  const e=flankEl.children[f<-.72?2:r>0?1:0];e.style.opacity=1;clearTimeout(e._t);e._t=setTimeout(()=>e.style.opacity=0,520);}
function spark(n,y){const p=G.puff,fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);p.sp.position.set(n.x-fx*.55,n.y+(y||1.3),n.z-fz*.55);p.sp.scale.set(1.15,1.15,1);p.sp.visible=true;p.t=.14;}

/* ---------- your side of it ---------- */
let riposte=0,recoil=0,parried=0;
G.power=(n,heavy)=>{let k=heavy?2.2:1;if(riposte>0){riposte=0;return Math.max(k,2.2);}return n.stunT>0?k*1.3:k;};
G.onSwing=(n,heavy)=>{if(n){SFX.hit(heavy);if(n.brawl){n.bs2=n.bs2||'guard';if(heavy||n.stunT>0){n.stunT=Math.max(n.stunT||0,.55);n.bst='stun';}}else if(n.foe==='hound'&&heavy){n.hs='stun';n.stunT=.9;}}else SFX.swish(heavy);};
G.onStep=()=>SFX.step();
G.onBlock=()=>SFX.thud();
G.onParry=src=>{SFX.clang();spark(src,src.anim==='person'?1.35:.8);riposte=1.3;parried++;src.stunT=1.35;src.hs='stun';src.bst='stun';src.actT=0;if(G.onParried)G.onParried(src);};
G.moves={get parried(){return parried;},get riposte(){return riposte;}};

/* ---------- hounds: a pack ---------- */
// circle, crouch, leap, land, slink off. One or two at a time come for the same person; the rest keep moving.
const foes=()=>G.foes,alive=n=>!n.dead&&!n.gone&&!n.down;
const tgt=n=>n.prey&&!n.prey.down?n.prey:P;
const goal=(n,x,z,v)=>{n.drive=true;n.route=null;n.goal=[x,z];n.stop=.25;n.speed=v;n.ghost=false;};
function packed(t){let k=0,m=0;for(const f of foes())if(f.foe==='hound'&&alive(f)&&(f.angry||f.script)&&tgt(f)===t){m++;if(f.hs==='wind'||f.hs==='leap')k++;}return [k,m];}
function shape(n,x,y,rot){const b=n.bs||(n.bs=[n.sp.scale.x,n.sp.scale.y]);n.sp.scale.set(b[0]*x,b[1]*y,1);if(rot!==undefined)n.rotK=rot;}
function hound(n,dp,dt){const T=tgt(n),me=T===P,dx=T.x-n.x,dz=T.z-n.z,d=Math.hypot(dx,dz)||1;
  if(!n.hs){n.hs='circle';n.dir=Math.random()<.5?1:-1;n.cd=R(.8,2.2);}
  n.t2=(n.t2||0)+dt;n.lift=0;n.glow=0;
  if(n.hs==='stun'){n.stunT-=dt;G.halt(n);shape(n,1.08,.8,Math.sin(n.t2*18)*.12);if(n.stunT<=0){n.hs='back';n.t2=0;shape(n,1,1,0);}return;}
  if(n.hs==='circle'){shape(n,1,1,0);n.cd-=dt;
    // landed in a tight corner: scramble out of it
    n.still=Math.hypot(n.x-(n.px||0),n.z-(n.pz||0))<dt*.8?(n.still||0)+dt:0;n.px=n.x;n.pz=n.z;if(n.still>.5)n.scram=.45;
    if(n.scram>0){n.scram-=dt;const v=5*dt,s=d>3?1:-1;n.x+=dx/d*v*s;n.z+=dz/d*v*s;n.driving=true;n.stuck=0;n.still=0;return;}
    if(d>8.5){goal(n,T.x,T.z,n.run||7.6);return;}
    const a=Math.atan2(n.x-T.x,n.z-T.z)+n.dir*.5,r=4.7;goal(n,T.x+Math.sin(a)*r,T.z+Math.cos(a)*r,d>6?6:3.6);
    if(n.stuck>.4){n.dir*=-1;n.stuck=0;}if(Math.random()<dt*.18)n.dir*=-1;
    if(n.cd<=0&&d<6.4){const [k,m]=packed(T);if(k<(m>3?2:1)&&!G.modal){n.hs='wind';n.t2=0;G.halt(n);if(me){SFX.growl(1);flank(n);}}else n.cd=.25;}return;}
  if(n.hs==='wind'){G.halt(n);n.face=Math.atan2(dx,dz);const k=Math.min(1,n.t2/.55);shape(n,1+.12*k,1-.26*k,0);n.glow=k;n.sp.position.x+=Math.sin(n.t2*60)*.02;
    if(n.t2>.4&&!n.aim)n.aim=[dx/d,dz/d,Math.min(5.2,d+1.1)];
    if(n.t2>=.58){n.hs='leap';n.t2=0;n.bit=false;n.big=V.trees.filter(t=>t[2]>=1&&Math.abs(t[0]-n.x)<9&&Math.abs(t[1]-n.z)<9);n.rr2=n.r;n.r=.05;}return;}
  if(n.hs==='leap'){const L=.36,A=n.aim||[dx/d,dz/d,4],v=A[2]/L*dt,x=n.x+A[0]*v,z=n.z+A[1]*v;if(V.allowed(x,z)&&!V.wallHit(x,z,.3)&&!n.big.some(t=>Math.hypot(t[0]-x,t[1]-z)<t[2]&&Math.hypot(t[0]-n.x,t[1]-n.z)>=t[2])){n.x=x;n.z=z;}   // it goes over logs and crates, not over tentsn.state='walk';n.driving=true;n.drive=true;n.goal=[n.x,n.z];n.stop=0;n.lift=Math.sin(Math.min(1,n.t2/L)*Math.PI)*.85;shape(n,1.22,.92,0);n.glow=.7;
    if(!n.bit&&d<1.25){n.bit=true;if(me)G.hurt(n.dmg||13,n);else if(n.onBite)n.onBite(T);if(n.hs==='stun'){n.r=n.rr2;n.aim=null;return;}}
    if(n.t2>=L){n.hs='back';n.t2=0;n.aim=null;n.r=n.rr2;shape(n,1,1,0);G.halt(n);}return;}
  // landed: this is the moment to hit it
  if(n.t2<.75){G.halt(n);shape(n,1.05,.9,0);return;}shape(n,1,1,0);
  goal(n,n.x-dx/d*4,n.z-dz/d*4,5);if(n.t2>1.35||d>4.6){n.hs='circle';n.cd=R(.9,2.4);n.dir=Math.random()<.5?1:-1;}}

/* ---------- someone with a weapon who knows how to use it ---------- */
G.guard=(n,heavy)=>{if(!n.brawl||n.stunT>0||n.bst==='swing'||n.bst==='open'||n.bst==='raise')return false;
  if(heavy||riposte>0||Math.random()>(n.skill||.62))return false;
  SFX.clang();spark(n,1.35);n.actT=.18;recoil=.3;n.bt=Math.min(n.bt||0,.25);if(G.onGuarded)G.onGuarded(n);return true;};
function brawler(n,d,dt){const dx=P.x-n.x,dz=P.z-n.z;n.bt=(n.bt===undefined?1.2:n.bt)-dt;n.glow=0;n.rotK=0;if(d<4)n.face=Math.atan2(dx,dz);n.hitHeavy=false;if(G.modal){G.halt(n);return;}
  if(n.stunT>0){n.stunT-=dt;G.halt(n);n.rotK=Math.sin(G.clock()*16)*.09;shape(n,1,1);n.actT=0;if(n.stunT<=0){n.bst='guard';n.bt=R(.5,1);}return;}
  if(!n.bst||n.bst==='stun')n.bst='guard';
  if(n.stuck>.5&&d>2){n.x+=dx/d*2.6*dt;n.z+=dz/d*2.6*dt;}   // over the log, not round it for ever
  if(n.bst==='guard'){shape(n,1,1);if(d>3.1)goal(n,P.x,P.z,d>7?5.4:3);else{n.dir=n.dir||1;if(Math.random()<dt*.5)n.dir*=-1;const a=Math.atan2(-dx,-dz)+n.dir*.35;goal(n,P.x+Math.sin(a)*2.5,P.z+Math.cos(a)*2.5,1.7);}
    if(n.bt<=0&&d<3.3){n.bst='raise';n.big=Math.random()<(n.heavy||.4);n.bt=n.big?1:.5;n.b0=n.bt;SFX.step();}return;}
  if(n.bst==='raise'){G.halt(n);n.actT=.2;const k=1-n.bt/n.b0;n.rotK=(n.big?-.2:-.09)*k;shape(n,1,1+(n.big?.07:.03)*k);if(n.big)n.glow=k*.8;if(d>2.2)goal(n,P.x,P.z,2.4);
    if(n.bt<=0){n.bst='swing';n.bt=.16;n.hit=false;}return;}
  if(n.bst==='swing'){n.rotK=.26;n.actT=0;goal(n,P.x,P.z,5.5);n.stop=1.1;if(!n.hit&&d<2.35){n.hit=true;n.hitHeavy=n.big;G.hurt(n.big?(n.dmg||13)*1.9:(n.dmg||13),n);if(n.stunT>0)return;}
    if(n.bt<=0){if(!n.hit)SFX.swish(true);n.bst='open';n.bt=n.big?1:.55;}return;}
  G.halt(n);n.rotK=.12;shape(n,1,.97);if(n.bt<=0){n.bst='guard';n.bt=R(.7,1.7);}}

G.ai=(n,d,dt)=>{if(G.modal&&(n.angry||n.script)){if(n.drive)G.halt(n);return true;}if(n.brawl){if(!n.angry)return false;brawler(n,d,dt);return true;}
  if(n.foe!=='hound')return false;if(!n.angry&&!n.script)return false;
  if(!n.script&&(d>48||Math.hypot(n.x-n.home[0],n.z-n.home[1])>80)){n.hs=null;shape(n,1,1,0);return false;}
  hound(n,d,dt);return true;};

/* ---------- picking a pocket ---------- */
const LOOT={guard:['coin','bread','pick','coin'],soldier:['coin','bread','coin'],merchant:['coin','coin','candle','cloth'],noble:['coin','ring','coin'],courtier:['coin','ring','coin'],smith:['coin','apple','pick'],woman:['coin','herb','apple','honeycake'],farmer:['apple','coin','bread'],witch:['mushroom','herb','mushroom'],priest:['candle','coin','bread'],drinker:['coin','pick'],bandit:['coin','pick','ring'],traveller:['coin','bread','pick'],queen:['ring','coin'],king:['ring','coin','coin'],child:['apple']};
const day=()=>Math.floor((S().social&&S().social.time)||0);
const code=s=>{let h=7;for(const c of String(s))h=(h*31+c.charCodeAt(0))>>>0;return h;};
function pockets(n){if(n.pocket)return n.pocket;const L=LOOT[n.role]||['coin','apple','bread','coin'],h=code(n.personId)+day()*7,k=2+(h%2),o=[];for(let i=0;i<k;i++)o.push(L[(h+i*3)%L.length]);return o;}
const robbed=()=>{const s=S();if(!s.robbed)s.robbed={};return s.robbed;};
const canRob=n=>n&&G.sneak&&n.anim==='person'&&!n.foe&&!n.down&&!n.hunt&&!n.avenge&&!n.rep&&!n.conversing&&n.role!=='child'&&n.sp.visible&&(!n.sees||n.sleep)&&(n.pocket?n.pocket.length:robbed()[n.personId]!==day())&&!S().jailed;
let rob=null,mark=null,held=false,spent=false;   // spent: the key has to come up before another try
function findMark(){if(!G.sneak||G.modal||Q.view()||rob)return null;let b=null,bd=1.95;for(const n of G.people){const d=Math.hypot(n.x-P.x,n.z-P.z);if(d<bd&&Math.abs(n.y-P.y)<1.4&&canRob(n)){bd=d;b=n;}}return b;}
function startRob(n){const items=pockets(n).slice();rob={n,items,got:[],t:0,feel:0,jolt:R(.4,1)};held=true;
  robEl.innerHTML='<div class="p">'+items.map(()=>'<span></span>').join('')+'</div><div class="m"><i></i></div><small>'+(V.coarse?'Keep holding. Let go to stop.':'Hold E. Let go before they notice.')+'</small>';robEl.style.display='flex';}
function endRob(caught){const r=rob;rob=null;spent=held;held=false;robEl.style.display='none';if(!r)return;r.n.rotK=0;
  if(r.got.length){let c=0;const names=[];for(const k of r.got){if(k==='coin'){c+=r.n.pocketCoins||4+(code(r.n.personId+r.got.length)%9);}else{Q.give(k);if(!Q.ITEMS[k].quest)S().hot[k]=(S().hot[k]||0)+1;names.push(Q.ITEMS[k].n.toLowerCase());}}
    if(c){Q.coins(c);}if(r.n.pocket)r.n.pocket=r.n.pocket.slice(r.got.length);else robbed()[r.n.personId]=day();
    const first=r.got.find(k=>k!=='coin');Q.tell(first||'coin',[c?c+' coins':'',...names].filter(Boolean).join(', ')+(caught?'':'. They felt nothing.'));}
  if(caught){robbed()[r.n.personId]=day();G.sneak&&(r.n.face=Math.atan2(P.x-r.n.x,P.z-r.n.z));r.n.sleep=false;if(G.onRobbed&&G.onRobbed(r.n,r.got,true))return;G.crime('Hand in a pocket',12,{self:r.n,ownCry:['Get your hand out of there!']});}
  else if(G.onRobbed)G.onRobbed(r.n,r.got,false);Q.save();}
function robTick(dt){const r=rob;if(!r)return;const n=r.n,d=Math.hypot(n.x-P.x,n.z-P.z);r.t+=dt;
  if(!held||d>2.5||!G.sneak||G.modal){endRob(false);return;}
  // how much they feel: it comes in jolts, not evenly, and a guard is harder to fool than a sleeper
  r.jolt-=dt;const k=(n.sleep?.5:/guard|soldier|royal/.test(n.role)?1.35:1)*(S().gear.cloak?.85:1)*(n.pocketFeel||1);if(r.jolt<=0){r.feel+=R(.05,.17)*k;r.jolt=R(.35,.8);}r.feel+=dt*.115*k;
  const want=Math.min(r.items.length,Math.floor(r.t/.95));if(want>r.got.length){const it=r.items[r.got.length];r.got.push(it);const s=robEl.querySelectorAll('.p span')[r.got.length-1];s.className='on';s.innerHTML=Q.img(it);SFX.coin();}
  const m=robEl.querySelector('.m');m.firstChild.style.width=Math.min(100,r.feel*100)+'%';m.classList.toggle('hot',r.feel>.66);n.rotK=r.feel>.66?Math.sin(r.t*14)*.03:0;
  if(r.feel>=1||(n.sees&&!n.sleep)){endRob(true);return;}
  if(r.got.length>=r.items.length&&r.t>r.items.length*.95+.25)endRob(false);}
addEventListener('keyup',e=>{if(e.code==='KeyE'){held=false;spent=false;}});for(const ev of ['touchend','touchcancel'])V.talkBtn.addEventListener(ev,()=>{held=false;spent=false;});addEventListener('blur',()=>{held=false;spent=false;});
const use0=G.use;G.use=function(npc){if(rob||spent)return true;if(mark&&!Q.view()&&!G.modal){startRob(mark);mark=null;return true;}return use0(npc);};

/* ---------- each frame ---------- */
const tick0=G.tick;
G.tick=function(dt,T){tick0(dt,T);if(!V.started)return;
  riposte-=dt;if(recoil>0){recoil-=dt;}
  if(tipT>0){tipT-=dt;if(tipT<=0)tipEl.style.opacity=0;}
  let f=false;for(const n of foes())if(alive(n)&&(n.angry||n.script)&&Math.hypot(n.x-P.x,n.z-P.z)<16){f=true;break;}G.fighting=f&&!G.sheathed;
  for(const n of V.NPCS)if(n.actT>0)n.actT-=dt;
  robTick(dt);mark=findMark();
  if(mark){const H=V.talkHint,B=V.talkBtn;H.textContent=V.coarse?'':'Hold E to pick '+(mark.first||'their')+(mark.first?'’s':'')+' pocket';H.style.color='#ffb4a0';H.style.opacity=1;B.textContent='Pocket';if(V.coarse)B.style.display='block';}
  if(rob){V.talkHint.style.opacity=0;}};
// after the world has coloured everyone for the hour: the leap, the lean, and the light in a hound's eyes before it jumps
const late0=G.late;G.late=function(dt,T){if(late0)late0(dt,T);for(const n of foes()){if(!alive(n)||!n.sp.visible)continue;if(n.lift)n.sp.position.y+=n.lift;if(n.rotK)n.sp.material.rotation=n.rotK;if(n.glow>0){const c=n.sp.material.color,k=n.glow;if(n.foe==='hound'){c.r+=k*1.5;c.g+=k*.75;c.b+=k*2.4;}else{c.r+=k*.7;c.g+=k*.45;c.b+=k*.15;}}}
  if(rob&&rob.n.rotK)rob.n.sp.material.rotation=rob.n.rotK;};
})();
