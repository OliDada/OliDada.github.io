/* The Blight, the end of the first part: the captain comes home.
   When you come back to King Aldric with Wenna's warning (story stage king2), Ranulf is already standing in the hall, and
   everyone is delighted. You argue with him in front of the king, he beats you, and you see what colour you bleed.
   Then the story stops for now, and says so. Loaded after camp.js, whose scenes it uses. */
(function(){
'use strict';
const V=window.__valley,G=V&&V.GAME;if(!V||!G||!G.story||!G.camp)return;
const Q=G.qa,P=V.P,S=()=>G.state(),D=()=>G.story.data(),scene=G.camp.scene,say=(a,b)=>V.say(a,b);
const K=V.NPCS.find(n=>n.role==='king'),M=V.NPCS.find(n=>n.role==='queen'),R=V.NPCS.find(n=>n.role==='captain');if(!K||!M||!R)return;
const X=K.x,Z=K.z,HOME=[R.x,R.z,R.fixedY],FLOOR=R.y;
R.name='Captain Ranulf';R.black=true;
const H=()=>{const d=D();return d.hall||(d.hall={});};
let on=null,t=0,step='',fall=0,lost=0;
function away(){G.halt(R);R.sp.visible=false;R.talk=false;R.r=-1;R.x=X;R.z=Z-500;R.fixedY=0;}
function here(x,z){G.halt(R);R.name='Captain Ranulf';R.first='Ranulf';R.sp.visible=true;R.talk=false;R.r=.35;R.x=X+x;R.z=Z+z;R.fixedY=undefined;R.type='stand';R.home=[R.x,R.z];R.y=V.groundH(R.x,R.z);R.down=false;}
away();
const face=()=>{R.face0=R.face=Math.atan2(P.x-R.x,P.z-R.z);};

/* ---------- what is said ---------- */
function begin(){on=true;step='talk';G.busy=true;G.sneak=false;const h=H();h.seen=1;h.proof=0;P.x=X;P.z=Z+9;P.y=FLOOR;V.keys.KeyW=false;here(0,5.5);face();
  scene(R,'(He turns round, and his whole face lights up.) There! That is the one I was telling you about, sire. The one who got them out of Ashford. Come in, come in, you look frozen.',[
    ['Captain Ranulf?',king],['Where are your ten men?',()=>{h.proof++;men();},1]],{job:'Captain of the guard'});}
const king=()=>scene(K,'He rode in this morning, out of the mist, as if he had been to market. (He is smiling. You have not seen him smile before.) I had begun to think... well. It does not matter what I had begun to think.',[
    ['I found one of their shields in Ashford. It was split in half.',()=>{H().proof++;men();}],['Your Majesty, send him out of this hall.',()=>scene(K,'Send him...? He has ridden for two days. He asked after my knee. (He looks at you as if you had spilled something.) What is the matter with you?',[['Ask him where his men are.',men]],{job:'King'})]],{job:'King'});
const men=()=>scene(R,'At the ford, with sore feet, asking for beer. (He laughs. It is a good laugh, and half the hall laughs with him.) Young Edric drops everything he is given. I will take the shield out of his wages.',[['(Look at the queen.)',queen]],{job:'Captain of the guard'});
const queen=()=>scene(M,'He remembered my name-day. (She is not looking at him. She is looking at you.) Seven years he has been captain of this castle, and he has never once remembered my name-day.',[
    ['I knew a man who came back from Ashford. He was kind as well. He bled black.',()=>{H().proof++;scene(R,'(The smile stays where it is. It is only that nobody is using it any more.) What a thing to say, at supper.',[['Then show them. Take off your glove.',glove]],{job:'Captain of the guard'});},1],
    ['One of your men wrote a letter. The trees were moving at night, and you told him it was the wind.',()=>{H().proof++;scene(R,'I did say that. He was nineteen, and he was frightened. What would you have told him? (Several people nod.)',[['The truth. Take off your glove, Captain.',glove]],{job:'Captain of the guard'});}],
    ['Old Wenna sent me. It does not kill them. It keeps them, and sends something else home.',()=>scene(K,'Wenna. (The smile has gone.) My father threw that woman out of this hall.',[['And she was right. Ask him to take off his glove.',glove]],{job:'King'})]],{job:'Queen'});
const glove=()=>scene(K,'(Nobody in the hall is eating.) It is a small thing, Ranulf. Prick your thumb, and we will all feel foolish, and have our supper.',[['(Wait.)',()=>scene(R,'(He puts his cup down, quite gently.) No. I do not think I will. (To you) I liked it better when you did not know. I am sorry. I had been so looking forward to supper.',[['Get behind me, sire.',fight],['(Draw your sword.)',fight]],{job:'Captain of the guard'})]],{job:'King'});

/* ---------- the duel you lose ---------- */
function fight(){G.sceneEnd();step='fight';t=0;lost=0;G.only=R;G.sheathed=true;G.setSheath(false);S().hp=Math.max(S().hp,80);Q.heal(0);
  Object.assign(R,{foe:'duel',brawl:true,hp:9999,maxhp:9999,dmg:13,skill:.72,heavy:.5,angry:true,script:true,run:6,bst:'guard',bt:1.1,sees:true});if(!G.foes.includes(R))G.foes.push(R);
  G.speak(R,'Nobody else needs to be in this. Stay in your seats.');}
function calm(){G.only=null;R.foe=undefined;R.brawl=false;R.angry=false;R.script=false;R.rotK=0;R.actT=0;const i=G.foes.indexOf(R);if(i>=0)G.foes.splice(i,1);}
function beaten(){if(step!=='fight')return;step='fall';t=0;G.modal=true;if(G.sfx){G.sfx.clang();G.sfx.hit(true);}calm();G.halt(R);}
const die0=G.onDie;G.onDie=src=>{if(step==='fight'){G.revive(12);beaten();return true;}return die0?die0(src):false;};
const cam0=G.cam;G.cam=c=>{if(cam0)cam0(c);if(fall>0){const k=Math.min(1,fall);c.position.y-=1.08*k*k;c.rotation.z+=.2*k;}};
const T3=window.THREE,blots=[];let spread=0;
for(const [a,b,r] of [[1,.1,.42],[1.3,-.42,.26],[.8,.56,.2],[1.62,.3,.15],[1.5,-.05,.24],[1.15,.62,.1],[1.85,-.3,.09]]){const m=new T3.Mesh(new T3.CircleGeometry(r,9),new T3.MeshBasicMaterial({color:0x07050b,fog:false}));m.rotation.x=-Math.PI/2;m.visible=false;V.scene.add(m);blots.push([m,a,b]);}
function bleed(){const f=[-Math.sin(P.yaw),-Math.cos(P.yaw)];blots.forEach(([m,a,b],i)=>{m.visible=true;const k=Math.max(.02,Math.min(1,spread*1.3-i*.12));m.scale.set(k,k,1);m.position.set(P.x+f[0]*a-f[1]*b,FLOOR+.09+i*.002,P.z+f[1]*a+f[0]*b);});}
const late0=G.late;G.late=function(dt,T){if(late0)late0(dt,T);if(!V.started||Math.abs(P.x-X)>14||P.z<Z-6||P.z>Z+30||Math.abs(P.y-FLOOR)>4)return;
  // torches and candles in here: nobody should be a silhouette at supper
  for(const n of V.NPCS)if(n.sp.visible&&(n.court||n===R)){const c=n.sp.material.color;c.r=Math.max(c.r,1);c.g=Math.max(c.g,.84);c.b=Math.max(c.b,.68);}};
function floor(){G.modal=false;const f=[-Math.sin(P.yaw),-Math.cos(P.yaw)];here((P.x-X)+f[0]*1.9,(P.z-Z)+f[1]*1.9);face();
  scene(R,'(The point is at your throat. He is not looking at you. He is looking at the floor, where you are bleeding. It is black, and it does not drip. It creeps.) Oh. (very quietly) Nobody told you.',[
    ['That is not mine.',()=>scene(R,'It is always a shock. I cried, when it was me. (He takes the sword away.) Not you, then. I would never have, if I had known. We came out of the same hill, you and I.',[['Who am I?',()=>scene(R,'We took on a guide, in Ashford. He did not say much. He shared his bread. (He looks almost fond.) He is asleep under there with the rest of them. He is quite warm. When you want to know what it is for, come east and find me. It is not what you think.',[['(Try to get up.)',dark]])]])]]);}
function dark(){G.sceneEnd();step='dark';G.modal=true;G.fade.style.transition='opacity 1.6s';G.fade.style.opacity=1;
  setTimeout(()=>{fall=0;spread=0;for(const q of blots)q[0].visible=false;away();G.sheathed=true;S().sheathed=true;G.revive(60);P.x=X;P.z=Z+9;P.y=FLOOR;P.yaw=0;P.pitch=.02;H().done=1;G.busy=false;on=null;step='';G.story.go('end');Q.save();card();},2300);}

/* ---------- the end of what there is, said plainly ---------- */
const css=document.createElement('style');css.textContent=`#vgEnd{position:fixed;inset:0;z-index:60;display:grid;place-items:center;text-align:center;color:#f2e6cc;padding:24px;opacity:0;transition:opacity 1.4s}#vgEnd.in{opacity:1}
#vgEnd h2{font:400 clamp(20px,4.4vw,38px)/1.25 ValleyPixel,monospace;color:#f2c860;margin:0 0 18px;text-shadow:3px 3px #120c06}#vgEnd p{font:italic 19px/1.55 Georgia,serif;max-width:33rem;margin:0 auto 12px}#vgEnd button{font:400 14px/1 ValleyPixel,monospace;margin-top:16px;padding:14px 20px;background:#f2c860;color:#22160a;border:0;cursor:pointer}`;document.head.appendChild(css);
function card(){const e=document.createElement('div');e.id='vgEnd';e.setAttribute('role','dialog');e.setAttribute('aria-label','End of part one');
  e.innerHTML='<div><h2>END OF PART ONE</h2><p>He walked out through six royal guards, and they held the doors for him.</p><p>The rest of the story is still being made. Until then the valley is open, and there are people in it with troubles of their own.</p><button type="button">Keep playing</button></div>';
  document.body.appendChild(e);if(document.pointerLockElement)document.exitPointerLock();setTimeout(()=>{e.classList.add('in');e.querySelector('button').focus();},60);
  e.querySelector('button').onclick=()=>{e.remove();G.fade.style.opacity=0;setTimeout(()=>{G.fade.style.transition='';},1700);G.modal=false;if(!V.coarse&&V.canvas.requestPointerLock){try{const r=V.canvas.requestPointerLock();if(r&&r.catch)r.catch(()=>{});}catch(_){}}say('The castle','Nobody in the hall will meet your eye.');};}

/* ---------- afterwards ---------- */
const o0=G.story.options,c0=G.story.choose;
G.story.options=n=>{if(D().stage==='end'&&H().done){if(n===K)return [['s:h_king','What did you see?']];if(n===M)return [['s:h_queen','Your Majesty. About my hand.']];}return o0(n);};
G.story.choose=(n,k)=>{if(k==='s:h_king')return H().proof>=2?'I asked him to prick his thumb, and he would not. That is what I saw. (He looks very old.) I have sent to every town for men. When you go east, you will not go alone.':'I saw a guest draw steel at my table, and I saw my captain leave. (He rubs his eyes.) I do not know what I saw. I have doubled the guard, and I do not know which way they should be facing.';
  if(k==='s:h_queen')return 'I have told them it was wine. (She pours some over the stain as she says it, without looking down.) You argued for my husband’s life with a sword at your neck. I do not greatly care what colour you are. But I would wear gloves.';return c0(n,k);};
const E=G.story.STAGES.end;E.title='The captain comes home';E.text='Ranulf came home a copy, and walked out again. You bleed the same black he does. Somewhere under the eastern hills a guide who shared his bread is asleep, and he has your face. (This is the end of part one. The rest is still being made.)';

/* ---------- each frame ---------- */
let opened=false;const tick0=G.tick;
G.tick=function(dt,T){tick0(dt,T);if(!V.started)return;const d=D();
  // saves that reached the old ending carry on to this one
  if(!opened){opened=true;if(d.stage==='end'&&!H().done)G.story.go('king2','tell King Aldric');}
  if(d.stage==='king2'&&!on){const n=Math.hypot(P.x-X,P.z-Z);if(n<70&&!R.sp.visible){here(0,5.5);R.face0=R.face=Math.PI;}else if(n>=90&&R.sp.visible)away();
    if(n<12.5&&Math.abs(P.y-FLOOR)<1.6&&P.z>Z&&!G.modal&&!Q.view())begin();return;}
  if(!on)return;t+=dt;
  if(step==='fight'){P.x=Math.max(X-3.6,Math.min(X+3.6,P.x));P.z=Math.max(Z+3.4,Math.min(Z+19,P.z));R.x=Math.max(X-2.4,Math.min(X+2.4,R.x));R.z=Math.max(Z+3.6,Math.min(Z+18.5,R.z));
    if(9999-R.hp>lost+60&&R.bst!=='raise'){lost=9999-R.hp;G.speak(R,lost>170?'You have been practising. I am so sorry about this.':'Good! Who taught you that?');}
    if(t>34||lost>230)beaten();}
  else if(step==='fall'){fall=Math.min(1,fall+dt*2.2);P.pitch+=(-.62-P.pitch)*Math.min(1,dt*4);P.yaw=Math.atan2(Math.sin(P.yaw),Math.cos(P.yaw))*(1-Math.min(1,dt*5));P.z+=(Math.max(P.z,Z+7)-P.z)*Math.min(1,dt*6);if(t>.45){spread=Math.min(1,spread+dt*.7);bleed();}if(t>.35&&!on.b){on={b:1};G.burst(P.x-Math.sin(P.yaw)*.9,FLOOR+.5,P.z-Math.cos(P.yaw)*.9,22,true);}if(t>2.5){step='floor';floor();}}};
})();
