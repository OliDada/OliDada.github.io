/* The Blight, mission one: the camp.
   The people who got out of Ashford, one night, and what they do about Wat.
   Stages (kept in the story save): start -> rest (meet them, then sit by the fire) -> night (the hounds; the argument) ->
   perhaps smuggle (steal the key, get him out) -> dawn -> tell (the castle, and the rest of the story).
   Also here: G.argue-style scenes, where several people talk and you can see who is on which side. */
(function(){
'use strict';
const V=window.__valley,G=V&&V.GAME,THREE=window.THREE;
if(!V||!G||!G.story||!G.social||!V.WD)return;
const Q=G.qa,P=V.P,S=()=>G.state(),ST=()=>G.story.data(),C0=V.WD.places.find(p=>p.id==='camp');if(!C0)return;
const D=()=>{const d=ST();if(!d.camp)d.camp={f:{},wat:'here',rafe:''};return d.camp;},F=()=>D().f;
const R=(a,b)=>a+Math.random()*(b-a),go=(...a)=>G.story.go(...a),say=(a,b)=>V.say(a,b),speak=(n,l)=>G.speak(n,l);
const by=k=>V.NPCS.find(n=>n.story===k);
const W={};for(const [k,s] of [['maud','maud'],['hob','refugee1'],['wat','refugee2'],['tib','tib'],['rafe','rafe'],['nan','nan'],['alder','alder'],['isolt','isolt'],['perrin','perrin'],['joss','joss']])W[k]=by(s);
const CAST=Object.values(W).filter(Boolean),KEYS=Object.keys(W);if(CAST.length<10)return;
const at=(dx,dz)=>[C0.x+dx,C0.z+dz],stage=()=>ST().stage;
for(const n of CAST){n.camp=1;n.campHome=[n.x,n.z,n.face0];}

/* things that change hands here */
const icon=rows=>{const c=document.createElement('canvas');c.width=c.height=16;const g=c.getContext('2d');for(const [x,y,w,h,col] of rows){g.fillStyle=col;g.fillRect(x,y,w,h);}return c;};
Q.ITEMS.gatekey={n:'The west gate key',v:0,quest:true,keep:true,use:'Look',said:'Iron, as long as your hand, with ASHFORD W. cut into the bow. You had to break that gate open.'};
Q.ITEMS.chainkey={n:'Key to the ox-chain',v:0,quest:true};
Q.ICON.gatekey=icon([[3,3,5,1,'#3a3a40'],[2,4,1,4,'#6a6a74'],[8,4,1,4,'#4a4a52'],[3,8,5,1,'#3a3a40'],[3,4,5,1,'#8a8a96'],[7,8,2,2,'#5a5a64'],[8,9,2,2,'#5a5a64'],[9,10,2,2,'#7a7a86'],[10,11,3,2,'#5a5a64'],[12,13,2,2,'#7a7a86'],[12,9,2,2,'#7a7a86']]);
Q.ICON.chainkey=icon([[4,3,5,1,'#7a5a20'],[3,4,1,4,'#c89a3a'],[9,4,1,4,'#8a6a28'],[4,8,5,1,'#7a5a20'],[6,9,2,5,'#c89a3a'],[8,11,2,1,'#c89a3a'],[8,13,2,1,'#c89a3a']]);

/* ======================================================================== putting people where they need to be */
function put(n,dx,dz,face){const [x,z]=at(dx,dz);G.halt(n);n.route=null;n.routeGo=0;n.fixedY=undefined;n.type='stand';n.path=null;n.sit=false;n.sleep=false;n.down=false;n.downT=0;n.x=x;n.z=z;n.home=[x,z];if(n.workplace)n.workplace=[x,z];n.y=V.groundH(x,z);n.face0=n.face=face===undefined?Math.atan2(C0.x-x,C0.z-z):face;n.sp.visible=true;n.talk=true;n.r=.35;}
const walk=(n,dx,dz,v,then)=>{const [x,z]=at(dx,dz);n.fixedY=undefined;n.speed=v||1.6;G.go(n,x,z,.35,m=>{G.halt(m);m.home=[m.x,m.z];if(then)then(m);});n.driveT=9;};
function hide(n){G.halt(n);n.sp.visible=false;n.talk=false;n.r=-1;n.x=C0.x;n.z=C0.z-400;n.fixedY=0;if(n.lie)n.lie.visible=false;}
const NIGHT={maud:[-1.8,-5.2],hob:[-2.9,-4.4],tib:[-2.3,-6.4],nan:[-4.7,-5.7],isolt:[2.3,-5.7],alder:[3.5,-4.6],joss:[-4.6,-3.1],perrin:[5,-3],rafe:[10.6,.9],wat:[-6.8,.9]};
function homes(){for(const n of CAST){const h=n.campHome;put(n,h[0]-C0.x,h[1]-C0.z,h[2]);n.fixedY=V.terrainH(n.x,n.z);n.speed=1.2;}settle();}
const pin=(n,dx,dz,f)=>{put(n,dx,dz,f);n.fixedY=V.terrainH(n.x,n.z);};
function spots(){const d=D();if(!d.rafe)return;if(d.wat==='here'){pin(W.wat,-6.4,3.4,1);W.wat.black=true;}if(d.rafe==='shamed')pin(W.rafe,14.5,-9.5,1.2);}
// what became of them, kept true every time the game is opened
let grave=null;
function settle(){const d=D(),s=stage();
  if(d.wat!=='here')hide(W.wat);
  if(d.wat==='dead'&&!grave){const [x,z]=at(19,-13),y=V.terrainH(x,z),g=new THREE.Group();g.position.set(x,y,z);const m=new THREE.Mesh(new THREE.BoxGeometry(1.1,.35,2.2),new THREE.MeshLambertMaterial({color:0x4a3626}));m.position.y=.08;g.add(m);
    const w=new THREE.Mesh(new THREE.CylinderGeometry(.62,.62,.12,12),V.M.wood);w.rotation.x=Math.PI/2-.12;w.position.set(0,.6,-1.25);g.add(w);V.scene.add(g);grave=g;}
  if(/^(start|rest|road)$/.test(s)){W.rafe.pocket=F().gatekey?[]:['coin','gatekey'];}else W.rafe.pocket=undefined;
  W.nan.pocket=F().nanpick?[]:['pick','coin','pick'];}

/* ======================================================================== light: a fire big enough to fight by */
const LAMP=window.__intro&&window.__intro.lamp;let blaze=1;
const night=()=>{const e=Math.sin((V.DN.tod-.25)*Math.PI*2);return Math.max(0,Math.min(1,(.12-e)/.3));};
const late0=G.late;G.late=function(dt,T){if(late0)late0(dt,T);if(!LAMP||(window.__intro&&window.__intro.on))return;
  const d=Math.hypot(P.x-C0.x,P.z-C0.z),k=d<75?night()*blaze:0;if(k<=0){if(LAMP.userData.c){LAMP.userData.c=0;LAMP.intensity=0;}return;}
  const fl=1+.1*Math.sin(T*13)+.07*Math.sin(T*23+2);LAMP.userData.c=1;LAMP.distance=34;LAMP.decay=1.1;LAMP.position.set(C0.x,V.terrainH(C0.x,C0.z)+3.2,C0.z);LAMP.intensity=2.9*k*fl;
  for(const n of PACK)if(n.sp.visible){const c=n.sp.material.color;c.r+=.3*k;c.g+=.2*k;c.b+=.42*k;}   // a cold edge on them, so you can tell one from the dark
  for(const n of CAST.concat(PACK)){if(!n.sp.visible)continue;const q=Math.hypot(n.x-C0.x,n.z-C0.z);if(q>22)continue;const a=.85*k*fl*Math.pow(1-q/22,1.3),c=n.sp.material.color;c.r+=a*.95;c.g+=a*.6;c.b+=a*.3;}};

/* ======================================================================== the pack */
const PACK=[];for(let i=0;i<8;i++){const n=V.spawn('sheep',C0.x,C0.z-400,{anim:'sheep',type:'stand',talk:false,r:-1,name:'Blight hound'});G.paintHound(n);Object.assign(n,{foe:'hound',script:true,black:true,hp:50,maxhp:50,dmg:12,run:7.8,walk:1.1,r0:.55,home:[C0.x,C0.z],gone:true});n.sp.visible=false;n.fixedY=0;G.addFoe(n);PACK.push(n);}
const eyeMat=new THREE.SpriteMaterial({map:(()=>{const c=document.createElement('canvas');c.width=8;c.height=3;const g=c.getContext('2d');g.fillStyle='#d88cff';g.fillRect(0,0,2,2);g.fillRect(5,0,2,2);g.fillStyle='#fff';g.fillRect(1,0,1,1);g.fillRect(6,0,1,1);const t=new THREE.CanvasTexture(c);t.magFilter=t.minFilter=THREE.NearestFilter;return t;})(),transparent:true,fog:false,depthWrite:false});
const EYES=[];for(let i=0;i<9;i++){const s=new THREE.Sprite(eyeMat.clone());s.scale.set(.42,.16,1);s.visible=false;V.scene.add(s);EYES.push({s,a:0,r:0,ph:R(0,6)});}
function eyes(a0,a1,n){EYES.forEach((e,i)=>{e.on=i<n;e.a=a0+(a1-a0)*((i+.5)/n)+R(-.08,.08);e.r=R(25,33);e.t=-i*.45;});}
function eyeTick(dt,T){for(const e of EYES){if(!e.on){e.s.visible=false;continue;}e.t+=dt;const x=C0.x+Math.cos(e.a)*e.r,z=C0.z+Math.sin(e.a)*e.r;e.s.position.set(x,V.terrainH(x,z)+.85,z);e.s.visible=e.t>0&&Math.sin(T*.9+e.ph)>-.93;}}
function loose(i,a,prey,r){const n=PACK[i],x=C0.x+Math.cos(a)*(r||30),z=C0.z+Math.sin(a)*(r||30);n.gone=false;n.dead=false;n.down=false;n.hp=n.maxhp;n.x=x;n.z=z;n.fixedY=undefined;n.y=V.groundH(x,z);n.r=.55;n.type='stand';n.tint=false;n.hs=null;n.aim=null;n.stunT=0;n.prey=prey||null;n.age=0;n.home=[C0.x,C0.z];n.onBite=null;if(n.bs)n.sp.scale.set(n.bs[0],n.bs[1],1);G.heal(n);n.sp.visible=true;return n;}
const up=n=>!n.gone&&!n.dead;
function packAway(){for(const n of PACK){const i=n;if(i.drive)G.halt(i);i.gone=true;i.dead=false;i.sp.visible=false;i.r=-1;i.x=C0.x;i.z=C0.z-400;i.fixedY=0;}for(const e of EYES)e.on=false;}
// the ones who stand with you: they hold a spot and hit what comes near it
function stand(n,dt){n.swingCd=(n.swingCd||0)-dt;
  if(n.blow&&(n.blow[1]-=dt)<=0){const h=n.blow[0];n.blow=null;if(up(h)&&Math.hypot(h.x-n.x,h.z-n.z)<3){h.hp-=n===W.rafe?22:14;G.gore(h,8);if(G.sfx)G.sfx.hit(false);h.hs='stun';h.stunT=.7;if(h.hp<=0)G.corpse(h,1e9);}}
  let h=null,hd=3;for(const m of PACK)if(up(m)){const d=Math.hypot(m.x-n.x,m.z-n.z);if(d<hd){hd=d;h=m;}}
  if(h){n.face=Math.atan2(h.x-n.x,h.z-n.z);if(n.swingCd<=0&&h.hs!=='circle'&&hd<2.5){n.swingCd=1.3;n.actT=.32;n.blow=[h,.24];}}
  else{let a=null,ad=40;for(const m of PACK)if(up(m)){const d=Math.hypot(m.x-n.x,m.z-n.z);if(d<ad){ad=d;a=m;}}if(a)n.face=Math.atan2(a.x-n.x,a.z-n.z);}
  if(!n.drive&&Math.hypot(n.x-n.home[0],n.z-n.home[1])>1.2)walk(n,n.home[0]-C0.x,n.home[1]-C0.z,2);}

/* ======================================================================== scenes: a conversation with sides */
let sides=null;   // key -> true when they are with Wat
function scene(key,line,opts,o){o=o||{};const n=typeof key==='string'?W[key]:key;
  const sc={n,line,opts,job:o.job,crowd:o.crowd,panel(){const X=G.social,esc=X.esc,f=k=>'<img src="'+X.face(W[k])+'" alt="'+esc(W[k].first||k)+'" title="'+esc(W[k].name)+'"'+(sc.moved&&sc.moved.includes(k)?' class="mv"':'')+'>';
      let h='<div class="says">';if(sc.crowd&&sides){const a=Object.keys(sides);h+='<div class="sides"><div class="w"><b>With Wat</b><span>'+f('wat')+a.filter(k=>sides[k]).map(f).join('')+'</span></div><div class="g"><b>With Rafe</b><span>'+f('rafe')+a.filter(k=>!sides[k]).map(f).join('')+'</span></div></div>';}
      h+='<div class="dialogue-head"><h2>'+esc(sc.n.name)+'</h2>'+(sc.job?'<span class="who">'+esc(sc.job)+'</span>':'')+'</div><p class="conversation" aria-live="polite">'+X.spoken(sc.line)+'</p></div><div class="slip"><div class="topics" aria-label="What you could say">';
      return h+sc.opts.map((p,i)=>'<button type="button" data-topic="x'+i+'"'+(p[2]?' class="gold"':'')+(!V.coarse?' data-dialog-key="'+(i+1)+'" aria-keyshortcuts="'+(i+1)+'"':'')+'><i aria-hidden="true">'+(V.coarse?'':i+1)+'</i><span>'+X.spoken(p[0])+'</span></button>').join('')+'</div></div>';},
    pick(t){const p=sc.opts[+t.slice(1)];if(p&&G.scene===sc){sc.done=true;p[1]();}}};
  sc.moved=moved;moved=[];const first=!G.scene;G.scene=sc;if(first)G.sceneOpen(n);else G.sceneTurn(n);n.face0=n.face=Math.atan2(P.x-n.x,P.z-n.z);}
let moved=[];
const end=()=>{sides=null;G.sceneEnd();};
const sway=o=>{for(const k in o)if(k in sides&&sides[k]!==o[k]){sides[k]=o[k];moved.push(k);}};
const withWat=()=>Object.values(sides).filter(Boolean).length;
function black(ms,mid,then){G.modal=true;G.fade.style.opacity=1;setTimeout(()=>{mid();G.fade.style.opacity=0;setTimeout(()=>{G.modal=false;if(then)then();},700);},ms||1500);}

/* ======================================================================== the night */
let N=null;   // {k: step, t: seconds in it}
const step=(k)=>{N.k=k;N.t=0;N.said={};};
const once=(k,t,f)=>{if(N.t>=t&&!N.said[k]){N.said[k]=1;f();}};
function nightfall(){black(1600,()=>{go('night');V.DN.tod=.91;for(const k in NIGHT)put(W[k],NIGHT[k][0],NIGHT[k][1]);const [x,z]=at(5.4,6.2);V.tp(x,z,Math.atan2(-.74,-.67),.02);S().hp=Math.max(S().hp,80);Q.heal(0);G.busy=true;blaze=1;},()=>{N={k:'',t:0,said:{}};step('hush');say('The camp','Past midnight.');});}
const TIP=V.coarse?{draw:'Tap <b>SWING</b> to draw your sword',swing:'Tap to swing. Hold <b>SWING</b> to block',step:'Move and tap <b>JUMP</b> to step aside when one crouches',block:'Block just as it lands, and it is wide open'}
  :{draw:'<b>X</b> draws your sword',swing:'<b>CLICK</b> to swing. Hold and let go for a heavy blow',step:'Move and press <b>SPACE</b> to step aside when one crouches',block:'<b>RIGHT CLICK</b> or <b>V</b> to block. Do it just as it lands, and it is wide open'};
G.onDie=()=>{if(!N)return false;const k=N.k;setTimeout(()=>{G.fade.style.opacity=1;setTimeout(()=>{if(k==='duel'){G.revive(35);duelLost();return;}
    packAway();for(const q in NIGHT)put(W[q],NIGHT[q][0],NIGHT[q][1]);const [x,z]=at(5.4,6.2);V.tp(x,z);G.revive(75);G.fade.style.opacity=0;step(k==='two'||k==='bite'?'rest2':'hush2');speak(W.maud,'Up. Up! You do not get to do that. Get up!');},1300);},50);return true;};
function nightTick(dt,T){if(!N)return;N.t+=dt;V.DN.tod=N.tod||.91;eyeTick(dt,T);if(/one|two|bite|rest2/.test(N.k)){stand(W.rafe,dt);if(N.k!=='bite')stand(W.wat,dt);}
  for(const n of PACK)if(n.prey&&up(n)&&N.k!=='bite'&&(n.age+=dt)>13)n.prey=null;   // if your friends cannot finish it, it comes for you
  switch(N.k){
   case 'hush':once('a',1.6,()=>speak(W.isolt,'Eleven, and you. Eleven, and you.'));once('b',5,()=>speak(W.wat,'Does anyone else hear that?'));once('b2',7.6,()=>eyes(.15,1.35,7));once('c',8.4,()=>speak(W.perrin,'Hear what? There is nothing. That is the...'));
     once('d',11.4,()=>speak(W.rafe,'Get behind the fire. All of you. Now.'));once('e',12,()=>G.tip(TIP.draw,7));once('w',13,()=>{walk(W.wat,-6.4,1.2,3);});if(N.t>14.6)step('one');return;
   case 'hush2':once('b',.5,()=>eyes(.15,1.35,6));if(N.t>3.4)step('one');return;
   case 'one':once('a',0,()=>{for(const e of EYES)e.on=false;loose(0,.5);loose(1,.95);loose(2,-.12,W.rafe);G.tip(TIP.swing,6);});once('b',7,()=>G.tip(TIP.step,7));once('c',15,()=>G.tip(TIP.block,7));
     if(N.t>2&&![0,1,2].some(i=>up(PACK[i])))step('rest2');return;
   case 'rest2':once('a',.8,()=>speak(W.rafe,'Is that all of them? Tell me that is all of them.'));once('b',3.2,()=>eyes(2.15,3.1,8));once('c',4,()=>speak(W.wat,'Behind us! By the cart!'));if(N.t>6.2)step('two');return;
   case 'two':once('a',0,()=>{for(const e of EYES)e.on=false;loose(3,2.3);loose(4,2.75);loose(5,2.95,W.wat);});once('b',5,()=>{loose(6,-.05,W.rafe);speak(W.rafe,'Another one, my side!');});
     if(N.t>6&&![3,4,5,6].some(i=>up(PACK[i])))step('bite');return;
   case 'bite':once('a',1.2,()=>speak(W.wat,'Ha! Did you see that? Did you see them...'));once('b',2.6,()=>{const n=loose(7,2.9,W.wat,19);n.hs='circle';n.cd=0;n.t2=0;n.onBite=()=>{if(N&&!N.bit)bitten();};});
     if(N.t>7.5&&!N.bit)bitten();
     if(N.bit&&N.t>N.bit+1.6&&up(PACK[7])){PACK[7].prey=null;if(N.t>N.bit+7){PACK[7].hp=0;G.gore(PACK[7],10);G.corpse(PACK[7],1e9);}}
     if(N.bit&&N.t>N.bit+2&&!up(PACK[7])){N.over=N.over||N.t;if(N.t>N.over+1.4)gather();}return;
   case 'gather':W.wat.actT=0;if(N.t>3.2){step('talk');confront();}return;
   case 'duel':duelTick(dt);return;
   case 'sneak':sneakTick(dt);return;}}
function bitten(){N.bit=N.t;W.wat.black=true;G.gore(W.wat,26);if(G.sfx)G.sfx.hit(true);setTimeout(()=>{G.gore(W.wat,18);},260);setTimeout(()=>G.gore(W.wat,14),620);W.wat.home=[W.wat.x,W.wat.z];speak(W.wat,'It got my... oh.');}
function sheathe(){G.sheathed=true;S().sheathed=true;}
function gather(){step('gather');sheathe();const w=W.wat,dx=w.x-C0.x,dz=w.z-C0.z,L=Math.hypot(dx,dz)||1;const ring=['rafe','maud','perrin','alder','joss','hob','nan','isolt'];
  ring.forEach((k,i)=>{const a=Math.atan2(-dx,-dz)+(i-3.5)*.3,r=k==='rafe'?2.6:4.4+(i%2)*.8;const x=w.x+Math.sin(a)*r-C0.x,z=w.z+Math.cos(a)*r-C0.z;walk(W[k],x,z,k==='rafe'?2.6:2.2+(i%3)*.4,m=>{m.face0=m.face=Math.atan2(w.x-m.x,w.z-m.z);});});
  w.face0=w.face=Math.atan2(-dx,-dz);speak(W.maud,'Wat? Let me see. Wat, let me... (She stops.)');}

/* ======================================================================== what they do about him */
function confront(){Q.save();
  const dx=P.x-W.wat.x,dz=P.z-W.wat.z,d=Math.hypot(dx,dz)||1;if(d>4.6||d<1.4){const x=W.wat.x+dx/d*3.1,z=W.wat.z+dz/d*3.1;if(V.allowed(x,z)&&!V.wallHit(x,z,.4)){P.x=x;P.z=z;}}
  scene('wat','(He is holding his arm shut. What comes through his fingers is black, and it does not drip. It creeps.) It does not hurt. Why does it not hurt?',[['Let me look at it.',()=>scene('nan','I have seen that. It was coming up through the floor of the church. (She takes hold of Isolt’s sleeve.) That is what got into the orchard. It is in him.',[['...',()=>rafeFirst()]])],['Everybody stay where you are.',()=>rafeFirst()]]);}
function rafeFirst(){scene('rafe','(He has the axe in both hands.) That is not Wat. Wat went into the orchard after the horse, and that came out. We have been sleeping next to it.',[
  ['Nobody touches him. Put it down and listen.',()=>argue(false),1],
  ['You are right. I will do it, at first light, away from the children. Chain him up until then.',()=>promise()],
  ['(Draw your sword and stand in front of Wat.)',()=>duel('You would stand in front of that? Then I will come through you.')],
  ['(Step back.)',()=>scene('wat','Rafe? You have known me since I was up to your belt. Rafe. (He looks at you.) You were going to say something. I saw you were.',[['(Look away.)',()=>kill()],['Wait. Rafe, wait.',()=>argue(false)]])]]);}

/* ---- the argument: three rounds, seven people, and what you have learned about them ---- */
function argue(late){const f=F();sides={maud:false,hob:true,nan:false,alder:false,perrin:false,isolt:!late,joss:false};
  const O=(l,ch,next,gold)=>[l,()=>{sway(ch);next();},gold];
  const r1=()=>scene('rafe',late?'You said you would do it. You looked me in the face and said it. Why should any of us hear another word?':'Look at his arm. Go on. You tell me what you call that.',[
    ...(f.cart?[O('Nan. Who pulled you here?',{nan:true},()=>scene('nan','(She does not want to say it.) He did. All night, with me in the back like a sack of turnips. He put his coat over my feet. (She looks at Rafe.) I had forgotten the coat.',[['Whatever he is, that was him.',r2]],{crowd:1}),1)]:[]),
    O('I do not know what it is. Nor do you. That is a poor reason to kill a man.',{perrin:true},()=>scene('perrin','It is, though, Rafe. It is a poor reason. I had the watch tonight, and he heard them before I did.',[['He warned us. Remember that.',r2]],{crowd:1})),
    O('I call it Wat, and he is frightened.',{},()=>scene('rafe','He is frightened. I have two boys asleep in a tent. Everybody here is frightened!',[['Then let us be frightened and not stupid.',r2]],{crowd:1})),
    O('He is one of them. But he is on our side.',{hob:false,isolt:false},()=>scene('hob','One of them? You said... (He moves back until he is next to his mother.) I gave him half my bread.',[['That is not what I meant.',r2]],{crowd:1}))],{crowd:1});
  const r2=()=>scene('alder','There was a knock at our door, the night before it burned. It was my wife’s brother. He had been dead two winters. I said, Ida, do not. She said, but look, it is him. (He nods at Wat.) That is how it gets in. Somebody is glad to see it.',[
    ...(f.tib?[O('Tib. Tell them who carried you over the river.',{maud:true,joss:true},()=>scene('maud','He had him on his shoulders. The water was up to here, and he was being a horse. (She puts her hand over her mouth.) If it wanted my son, it had him.',[['It had all of us, all night. It pulled a cart.',r3]],{crowd:1}),1)]:[]),
    O('I am sorry about Ida.',{alder:true},()=>scene('alder','(It takes him a while.) Nobody has said her name since. Thank you. I do not want to do this. I want somebody to tell me I do not have to do this.',[['You do not have to do this.',r3]],{crowd:1})),
    O('It has been here all night. Who has it hurt?',{maud:true},()=>scene('maud','No one. (She looks at the tent where the boys sleep.) It has had all night, and no one.',[['So what are we killing him for?',r3]],{crowd:1})),
    O('That was a different thing. You are tired, all of you.',{perrin:false,nan:false},()=>scene('alder','Tired. Yes. I am tired. She was tired as well.',[['Listen to me...',r3]],{crowd:1}))],{crowd:1});
  const r3=()=>scene('rafe','And when it changes its mind? You will be up at the castle, with a wall round you. We will be here, in a field, with that.',[
    ...(Q.count('gatekey')?[O('(Hold up the key.) Tell them where you were when I had to break the west gate, Rafe.',{nan:true,alder:true,perrin:true,maud:false},()=>{F().shamed=1;scene('rafe','(Nobody moves. He looks at the key, and then at Maud, and he does not look like a man with an axe any more.) I had it in my hand. I was through, and I heard them behind me, and I turned it. I have been trying to say so since you walked over that hill.',[['Then you know what it is to need a second chance.',()=>verdict(late)]],{crowd:1});},1)]:[]),
    O('Has anybody asked Wat?',{joss:true,isolt:true,hob:true},()=>{F().asked=1;scene('wat','Me? (He thinks about it properly.) I would like to not be sick in front of everyone. And if I do change, I want it to be Rafe. No offence to anybody. He has the good axe.',[['(Somebody laughs. It might be Isolt.)',()=>verdict(late)]],{crowd:1});}),
    O('Then chain him to the cart, and I will sit beside him till morning.',{perrin:true,joss:true},()=>scene('joss','I would sleep, with that. I think I would sleep. He can have my blanket, if he is going to be on the ground.',[['Good. Then nobody has to die tonight.',()=>verdict(late)]],{crowd:1})),
    O('Touch him and you answer to me.',{perrin:false,nan:false,alder:false},()=>scene('perrin','There it is, then. That is what it comes to. (He goes and stands by Rafe.) I had thought better of you.',[['...',()=>verdict(late)]],{crowd:1}))],{crowd:1});
  r1();}
function verdict(late){const k=withWat();
  if(k>=4){const by2=F().shamed;scene(by2?'maud':'rafe',by2?'(She holds out her hand, and Rafe gives her the axe.) He stays. That is the end of it. Rafe, go and sit with your sons. I will talk to you when I can.':'(He stands there a long time. Then he puts the axe down in the grass, quite carefully, as if it were asleep.) If I am wrong, it is my boys. You understand that? If you are wrong, it is my boys.',[[by2?'(Give Wat your arm.)':'I understand it.',()=>{const d=D();d.wat='here';d.rafe=by2?'shamed':'talked';W.wat.black=true;scene('wat','(He sits down where he is, all at once.) Is it over? Good. I am going to be sick now. I am sorry. I did say.',[['(Sit with him until it gets light.)',()=>{end();morning();}]]);}]],{crowd:1});}
  else scene('rafe','(He looks round at them. Nobody says anything, and that is an answer.) Stand aside.',[['No. (Draw your sword.)',()=>duel('Then I will come through you.')],['(Stand aside.)',()=>kill()]],{crowd:1});}

/* ---- or it comes to blows ---- */
function duel(line){end();const r=W.rafe;G.only=r;G.setSheath(false);step('duel');speak(r,line);G.halt(r);Object.assign(r,{foe:'duel',brawl:true,hp:190,maxhp:190,dmg:11,skill:.5,heavy:.45,angry:true,run:5,bst:'guard',bt:1.4,script:true,down:false,sees:true});r.fixedY=undefined;if(!G.foes.includes(r))G.foes.push(r);
  const w=W.wat;['maud','perrin','alder','joss','hob','nan','isolt'].forEach((k,i)=>{const a=i*.72+2,x=w.x+Math.sin(a)*6.4-C0.x,z=w.z+Math.cos(a)*6.4-C0.z;walk(W[k],x,z,2.4);});walk(w,w.x-C0.x-2,w.z-C0.z-2.4,2);
  G.tip(V.coarse?'He keeps his guard up. Block just as he strikes, then swing':'He keeps his guard up. A heavy blow breaks it, or block just as he strikes',7);
  G.onDown=n=>{if(n!==r)return;unduel();step('won');setTimeout(()=>{sheathe();scene('maud','ENOUGH! (She is on her knees beside Rafe, with her hands on his chest.) He is breathing. That is enough, from both of you. Is this what we got out for?',[['He was going to kill Wat.',()=>wonFight()],['I am sorry, Maud.',()=>{F().sorry=1;wonFight();}]]);},1500);};}
function unduel(){const r=W.rafe;G.only=null;r.foe=undefined;r.brawl=false;r.angry=false;r.script=false;r.rotK=0;r.actT=0;r.sp.material.rotation=0;const i=G.foes.indexOf(r);if(i>=0)G.foes.splice(i,1);G.onDown=null;}
function duelTick(){for(const k of ['maud','perrin','alder','joss','hob','nan','isolt'])if(!W[k].drive)W[k].face=Math.atan2(W.rafe.x-W[k].x,W.rafe.z-W[k].z);if(Math.hypot(P.x-C0.x,P.z-C0.z)>34){speak(W.rafe,'Run, then! Run!');unduel();G.modal=true;kill(true);}}
function wonFight(){const d=D();d.wat='here';d.rafe='beaten';scene('nan','Leave the lad be, then. Nobody here is going to argue with a sword. (She does not say it kindly.) Somebody get a blanket. Two blankets.',[['(Sit down by the cart, with the sword across your knees.)',()=>{end();morning();}]]);}
function duelLost(){unduel();D().wat='dead';D().rafe='killed';dawn('You came round with your head in Maud’s lap. It was over by then.');}
function kill(ran){const d=D();d.wat='dead';d.rafe='killed';if(G.scene)end();step('done');G.modal=true;G.fade.style.opacity=1;setTimeout(()=>{if(G.sfx)G.sfx.hit(true);},1300);setTimeout(()=>dawn(ran?'You heard it from the road.':'It did not take long. He asked them to look after the cart.'),3300);}

/* ---- or you promise, and lie ---- */
const CHAIN={kind:'chain',pins:3,home:null};
function promise(){scene('rafe','(He lets out a breath he has been holding since Ashford.) At first light. Good. That is... good. (He winds the ox-chain twice round Wat and the cart wheel, and hangs the key on his belt.) I will sit up. You sleep. You have earned it.',[['(Lie down, and wait for the camp to go quiet.)',()=>{end();smuggle();}]]);}
const GUARDP=[[-4.6,5.7],[-5.3,.2]],PERP=[[1.4,7],[-3.9,9.7]];
function smuggle(){black(1700,()=>{go('smuggle');D().wat='here';D().rafe='';packAway();layCamp();const [x,z]=at(6.4,6.6);V.tp(x,z,Math.atan2(13,3.1),.02);},()=>{N={k:'',t:0,said:{}};step('sneak');N.tod=.97;say('The camp','Rafe is awake. The others are nearly asleep.');});}
function layCamp(){G.busy=true;blaze=.45;N=N||null;
  put(W.wat,-6.6,3.5,1.2);W.wat.black=true;const r=W.rafe,p=W.perrin;put(r,GUARDP[0][0],GUARDP[0][1]);put(p,PERP[0][0],PERP[0][1]);
  for(const [n,pp,v] of [[r,GUARDP,.85],[p,PERP,.8]]){n.type='patrol';n.path=pp.map(q=>at(q[0],q[1]));n.wp=0;n.dirw=1;n.pingpong=true;n.speed=v;n.state='idle';n.timer=2;}
  for(const [k,x,z] of [['nan',3.2,6],['alder',-3.2,-7.4],['isolt',6.6,.4],['joss',1.6,-6.6],['maud',-9.6,-6.6],['hob',-8.4,-7.4],['tib',-8.9,-5.9]]){put(W[k],x,z);W[k].sleep=true;W[k].talk=false;}
  r.pocket=['chainkey',...(F().gatekey?[]:['gatekey']),'coin'];r.pocketFeel=.92;}
let free=false,nearChain=false,nearBed=false;
function sneakTick(dt){const w=W.wat;V.DN.tod=.97;
  once('how',5.2,()=>G.tip(V.coarse?'Tap <b>SNEAK</b>, get behind Rafe, and hold <b>POCKET</b>':'<b>C</b> to crouch. Get behind Rafe and hold <b>E</b> to pick his pocket',9));
  if(!free){w.face=w.face0;const d=Math.hypot(w.x-P.x,w.z-P.z);nearChain=d<2.1&&!G.modal&&!Q.view();const b=at(6.4,6.6);nearBed=!nearChain&&Math.hypot(b[0]-P.x,b[1]-P.z)<1.7&&N.t>8&&!G.modal;
    if(nearChain&&(W.rafe.sees||W.perrin.sees)&&!G.sneak&&N.t>N.warn+9){N.warn=N.t;speak(W.rafe.sees?W.rafe:W.perrin,'Leave it. Do not talk to it. Go and lie down.');}
    N.warn=N.warn||0;return;}
  // he comes with you, low and close, and it is both of you they can see now
  nearChain=nearBed=false;const d=Math.hypot(w.x-P.x,w.z-P.z);if(d>2.3){w.speed=d>6?4.4:2.6;w.drive=true;w.goal=[P.x,P.z];w.stop=1.8;}else if(w.drive)G.halt(w);
  if((W.rafe.sees||W.perrin.sees)&&N.t>N.free+1.2){N.see=(N.see||0)+dt;if(N.see>.5){caughtOut(W.rafe.sees?W.rafe:W.perrin);return;}}else N.see=Math.max(0,(N.see||0)-dt*.6);
  once('hint',N.free+.6,()=>G.tip('Get him out of the firelight, away from the tents',7));
  if(Math.hypot(P.x-C0.x,P.z-C0.z)>31&&d<8)goodbye();}
function unchain(){free=true;N.free=N.t;W.wat.talk=false;if(G.sfx)G.sfx.thud();speak(W.wat,'(whispering) Is it morning? I thought you were going to...');setTimeout(()=>{if(free&&N&&N.k==='sneak')speak(W.wat,'Oh. Oh, you are good. You are a very good liar.');},2600);}
CHAIN.done=()=>{F().picked=1;unchain();};
function caughtOut(n){free=false;G.sneak=false;step('talk');G.halt(W.wat);for(const m of [W.rafe,W.perrin]){m.type='stand';G.halt(m);}for(const k of KEYS){W[k].sleep=false;W[k].talk=true;}speak(n,'He is loose! Up! Everybody up!');blaze=1;
  const w=W.wat;['rafe','maud','perrin','alder','joss','hob','nan','isolt'].forEach((k,i)=>{const a=Math.atan2(C0.x-w.x,C0.z-w.z)+(i-3.5)*.3,r=k==='rafe'?2.6:4.6+(i%2)*.7;walk(W[k],w.x+Math.sin(a)*r-C0.x,w.z+Math.cos(a)*r-C0.z,k==='rafe'?4.4:3);});
  setTimeout(()=>scene('rafe','First light, you said. (He is shaking.) You let me sit there and thank you.',[['I said it so you would put the axe down. Now hear me out.',()=>argue(true),1],['(Draw your sword.) He is leaving. Do not follow us.',()=>duel('You are as bad as it is.')]]),3000);}
G.onRobbed=(n,got,caught)=>{if(got.includes('gatekey'))F().gatekey=1;if(n===W.nan&&got.includes('pick')){F().nanpick=1;}settlePockets(n);
  if(caught&&N&&N.k==='sneak'&&n===W.rafe){if(got.includes('chainkey'))Q.take('chainkey',Q.count('chainkey'));caughtOut(W.rafe);return true;}
  if(caught&&n.camp){n.face=Math.atan2(P.x-n.x,P.z-n.z);speak(n,n===W.nan?'If you want something out of there, you can ask. That is a dead mouse, for instance.':n===W.rafe?'What are you... that is mine. (He puts his hand over the pocket.) That is nothing. It is a key. Leave it.':'That was my pocket. We have all of us got nothing. Look somewhere else.');const m=G.social.memory(n);m.trust-=8;return true;}
  return false;};
function settlePockets(n){if(n===W.rafe&&N&&N.k==='sneak'&&Q.count('chainkey'))G.tip('You have the key. Wat is by the cart',6);}
function goodbye(){free=false;step('talk');G.halt(W.wat);G.sneak=false;Q.take('chainkey',Q.count('chainkey'));
  const away=k=>()=>{F().went=k;const d=D();d.wat='away';d.rafe=F().picked?'puzzled':'fooled';end();dawn(k==='wenna'?'He went up into the wood without looking back. He was whistling, very quietly.':k==='hills'?'He went up toward the hills. He waved once, with the wrong arm.':'He walked with you as far as the ford, and then he was gone.');};
  scene('wat','(He looks back at the fire.) Nan will want her blanket. I left it folded. (He turns his arm over, and looks at the black in it.) If they can make a me, then there was a me to make it from. He will be somewhere. Will he not?',[
    ['There is an old woman in the wood called Wenna. Go to her. She does not scream.',away('wenna')],['Stay in the hills, and off the roads.',away('hills')],['If he is somewhere, I will find him.',()=>{F().vow=1;scene('wat','Will you? (He thinks about it.) Tell him I looked after the cart. He will ask about the cart.',[['Go to Wenna, in the wood. I will.',away('wenna')],['I will tell him.',away('ford')]]);}]]);}
function firstLight(){end0();scene('rafe','(He is holding the axe out to you, handle first.) It is light.',[['(Take it.)',()=>{F().mine=1;kill();}],['No. I said that to stop you doing something you could not undo.',()=>argue(true),1]]);}
const end0=()=>{nearBed=false;G.sneak=false;step('talk');for(const m of [W.rafe,W.perrin]){m.type='stand';G.halt(m);}for(const k of KEYS){W[k].sleep=false;W[k].talk=true;}};

/* ======================================================================== the morning after */
function morning(){black(1700,()=>dawnSet(),()=>say('Morning',D().rafe==='beaten'?'Nobody came near the cart.':'Wat slept. You did not.'));}
function dawn(line){G.modal=true;G.fade.style.opacity=1;setTimeout(()=>{dawnSet();G.fade.style.opacity=0;setTimeout(()=>{G.modal=false;say('Morning',line);},700);},1700);}
function dawnSet(){N=null;free=false;nearChain=nearBed=false;G.busy=false;blaze=1;packAway();if(Q.count('chainkey'))Q.take('chainkey',Q.count('chainkey'));V.DN.tod=.275;homes();spots();W.rafe.pocket=undefined;const [x,z]=at(5,8.6);V.tp(x,z,0,.02);sheathe();go('dawn');S().hp=Math.max(S().hp,70);Q.heal(0);
  Q.save();}

/* ======================================================================== talking to them, before and after */
const who=n=>KEYS.find(k=>W[k]===n);
const early=()=>!past()&&stage()!=='smuggle';
const past=()=>!/^(road|start|rest|night|smuggle)$/.test(stage());
const HELLO={
 maud:()=>stage()==='start'?'There you are. Sit, before you fall.':stage()==='dawn'?'(She is folding a blanket that is already folded.)':past()?'You are still here. I thought you would be halfway up that hill.':'Get some soup in you. It is mostly river, but it is hot.',
 rafe:()=>stage()==='smuggle'?'Go and lie down. I have him. (He has not let go of the axe.)':!past()?'You are the one who got them out. Rafe. I owe you, and I do not much like owing.':({talked:'I looked at him this morning. He was mending a strap. He said good morning. What do you do with that?',shamed:'(He does not get up.) She has not spoken to me. Do not say it is what I deserve. I know what I deserve.',beaten:'(One of his eyes has closed.) You hit like a horse. I would do it again. So would you, I suppose.',killed:'I have been sick twice. It looked at me just like him.',fooled:'The chain was open. The lock was not broken. I must not have... (He turns his hands over.) I was so tired. I must not have shut it.',puzzled:'Somebody picked that lock. (He looks at you for a while.) Nan says it was the Blight. The Blight does not pick locks.'})[D().rafe]||'Morning.',
 wat:()=>stage()==='smuggle'?'(whispering) Is it nearly morning? You can say.':!past()?'(He is mending a strap, badly.) I can hear you not saying anything about the stitching.':'I tried it with a needle, to see. Still black. (He sounds almost interested.) Nan has given me her good blanket, so I must be dying or forgiven.',
 nan:()=>!past()?'If you are about to ask whether I am warm enough, I am not.':D().wat==='dead'?'He folded my blanket. Before. I found it folded.':D().wat==='away'?'He left it folded, on the cart. My blanket. What sort of a monster folds?':'I have told him that if he turns into something, he is to do it after breakfast.',
 alder:()=>!past()?'We had a house with a blue door. I keep wanting to tell people that.':'I keep thinking there is an Ida somewhere. A real one. Is that a good thing to think, or a bad one?',
 isolt:()=>!past()?'Do not talk to me, I am counting. If I stop, I start thinking.':D().wat==='here'?'Eleven, and you. I have decided to count him.':'Ten, and you. I keep getting ten.',
 perrin:()=>stage()==='smuggle'?'I keep walking up and down. If I stop, I hear him breathing.':!past()?'I have the first watch. This is a stick. Do not laugh at the stick.':'I did not hear them. He did. I think about that.',
 joss:()=>!past()?'There is soup. I will not tell you what is in it, because I do not know.':'There is soup. It is the same soup.',
 hob:()=>!past()?'Is it true you did not even know our names? Mam says you just came down the lane and shouted.':D().wat==='dead'?'I held Tib’s ears.':'Tib wants to know if Wat can still be a horse. I said I would ask.'};
// [key, when, question, answer, what it teaches you, next]
const X={
 maud:[
  ['boys',()=>stage()==='start'||stage()==='road','How are the boys?','Asleep on their feet. Tib has not let go of my skirt since the bridge. If you had not come down our lane last night, I would still be standing in the kitchen, looking at the door.',0,'rafe'],
  ['rafe',0,'And your husband got out?','He was here before us. I came over that rise and there he was, with his axe, and I have never been so happy and so angry. (She looks across the camp at him.) He has not said how. I have not asked.',0,'now'],
  ['now',0,'What happens now?','Now you rest. In the morning somebody has to walk up to that castle and tell a king, and nobody here has the boots for it. Tonight we keep a fire. Get to know them a little. They would like to know who you are, as well.',()=>{if(/start|road/.test(stage()))go('rest');}],
  ['count',()=>stage()==='rest','How many of us are there?','Eleven, and you. Ask Isolt. She will tell you whether you ask or not.'],
  ['dawn',()=>stage()==='dawn','You have not slept.',()=>D().wat==='dead'?'No. I keep hearing him ask about the cart. (She puts the blanket down.) It remembered the cart. It remembered my son’s name.':D().wat==='away'?(F().picked?'No. I heard a lock go, in the night. Very small, like a cricket. (She does not look at you.) Rafe thinks it was the Blight. I have let him think it.':'No. The chain was open, and the lock was not broken. Rafe thinks he forgot to shut it. (She looks at you for a moment longer than she needs to.) I have let him think it.'):D().rafe==='beaten'?(F().sorry?'No. I sat between the two of them. You said you were sorry, and I believe you. It does not make his jaw any smaller.':'No. I sat between the two of them, with the bread knife. I am not sure who it was for.'):D().rafe==='shamed'?'No. I was listening to Rafe not sleep. (She breathes in.) You did right by Wat. I am not ready to thank you for the rest of it.':'No. I watched him. All night. He snores. I do not know why that should make it better, but it did.',0,'made'],
  ['made',0,'What are you thinking?','That something made him. It got the snore right, and the bad jokes. You cannot make that out of nothing. So if it can make a Wat, who did it make him from? Where is ours?',0,'patrol'],
  ['patrol',0,'Did anyone else go into that orchard?','The king’s men. Ten of them rode through a week ago, with a guide, and a young one at the back who sang. In through the trees, after the tithe. They never came back through. Somebody has to tell the castle. They will not listen to a widow in a borrowed blanket. Well. Not a widow.',0,'go'],
  ['go',0,'I will go up to the king.',()=>'Then eat something first. And listen. (She does up the top button of your coat, as if you were one of hers.) If anyone up there has been away, and has come home, be careful how glad you are.',()=>{if(stage()==='dawn')go('tell','tell the castle');}],
  ['news',()=>past()&&stage()!=='dawn','Any word from Ashford?','Nothing. No one comes down that road any more. I keep watching it.']],
 rafe:[
  ['gate',early,'You were here before any of us.','I went back for the priest. The smoke was bad. I turned round. (He is turning something over in his pocket.) The west gate was shut when I got there, so I went over the wall by the mill. Somebody must have got it open after.',()=>{F().lie=1;}],
  ['key',()=>early()&&Q.count('gatekey'),'I broke that gate open with a cart shaft, Rafe.','(His hand goes to his pocket, and stops, because there is nothing in it.) Then you did well. I said, did I not? I said I owe you. (He walks away from the light a little.)',()=>{F().knows=1;}],
  ['axe',early,'That is a good axe.','It cuts wood. I have never had to find out what else it does.'],
  ['after',()=>past()&&D().rafe==='killed','You did what you thought you had to.','Do not. Please. I would rather you spat.'],
  ['after2',()=>past()&&D().rafe==='talked','What would you have done, if I had not been there?','You know what. I know what. (He looks over at the cart.) I am trying to be glad about it.']],
 wat:[
  ['cart',early,'You pulled that cart all night?','Somebody had to, and the horse had other plans. My hands should be in ribbons. Look at them. Not a mark. My mother always said I had hands like a saddle.'],
  ['orchard',early,'What did you see, in Ashford?','I went into the orchard to fetch the horse. I remember the gate. And I remember being on the road, with the cart. There is a piece in the middle that I keep feeling for, like a tooth.'],
  ['feel',past,'How do you feel?','Like me. That is the trouble with it. How would I know? How would you?'],
  ['real',past,'Maud thinks there is another Wat.','I know. I have been thinking what I would say to him. I think I would say sorry about the horse.',()=>{F().vow=1;}]],
 nan:[
  ['leg',early,'How did you get here on that leg?','In the cart, like a turnip. That lad pulled it. I told him to put me down at the ford, and he said I weighed less than the turnips did. Then he put his coat over my feet and did not mention it.',()=>{learn('cart','Wat pulled Nan here all night, and gave her his coat.');}],
  ['pick',()=>early()&&!F().nanpick,'Is that a lockpick in your hair?','It is a hairpin. (It is a lockpick.) You do not get to eighty by being honest, my love. You get to forty.'],
  ['give',()=>past()&&!F().nangift&&D().wat!=='dead','Did you sleep?','I do not sleep, I wait. Here. Take these, I have no more doors to open. And do not tell Maud what they are.',()=>{F().nangift=1;Q.give('pick',2);Q.tell('pick','+2 Lockpicks');}]],
 alder:[['ida',early,'Who did you come with?','Nobody. (He looks at his hands.) My wife opened the door to her brother. He had been dead two winters. I said, Ida, do not. And she said, but look. It is him.',()=>{learn('ida','Alder’s wife opened the door to someone who had come back.');}],
  ['ida2',past,'I will look for her.','Blue scarf. She will be cross about the door.']],
 isolt:[['count',early,'What are you counting?','Us. Eleven, and you. I have done it nine times now, and I still do not trust it.'],['why',early,'Why would it change?','(She looks at you as if you were very young.) It has changed every day this week.']],
 perrin:[['out',early,'Is there anything out there?','Dogs, I thought. I heard feet. Only, dogs bark, do they not?']],
 joss:[['soup',()=>!F().soup||F().soup!==Math.floor((S().social&&S().social.time)||0),'I will risk the soup.','(He gives you the bowl with fewer holes.) You are the third person to say it like that.',()=>{F().soup=Math.floor((S().social&&S().social.time)||0);Q.heal(35);Q.tell('stew','That is better.');}]],
 hob:[['names',early,'I still do not know them all.','I am Hob. That is Tib. He bites. Rafe is our dad, he was a hero, he went back for the priest. He told us.'],['horse',()=>past()&&D().wat==='here','Tell Tib I asked, and he says yes.','He will want him to do the noise. (He grins, for about a second.) Wat does the noise.']],
 tib:[['over',early,'Who brought you over the river?','Wat did. On his neck. He was a horse. (He considers this.) He is a good horse.',()=>{learn('tib','Wat carried Tib over the river on his shoulders.');}]]};
function learn(k,text){if(F()[k])return;F()[k]=1;Q.tell('scroll',text);Q.save();}
const mine=n=>!!(n&&n.camp);
function row(k,id){return (X[k]||[]).find(r=>r[0]===id);}
G.camp={mine,W,scene,
  options(n){const k=who(n);if(!k)return null;const out=[];const seen=D().seen||(D().seen={});
    for(const r of X[k]||[]){if(r[1]===0)continue;if(r[1]&&!r[1]())continue;if(seen[k+r[0]]&&!/^(soup|news|boys|dawn|count)$/.test(r[0]))continue;out.push(['s:k_'+k+'_'+r[0],r[2]]);}
    return out;},
  followups(n,t){const m=/^s:k_([a-z]+)_([a-z0-9]+)$/.exec(t);if(!m)return null;const r=row(m[1],m[2]);if(!r)return null;if(r[5]){const q=row(m[1],r[5]);return [['s:k_'+m[1]+'_'+q[0],q[2]]];}return [['return','Ask about something else.']];},
  choose(n,t){const m=/^s:k_([a-z]+)_([a-z0-9]+)$/.exec(t);if(!m)return null;const r=row(m[1],m[2]);if(!r)return null;const seen=D().seen||(D().seen={});seen[m[1]+m[2]]=1;const l=typeof r[3]==='function'?r[3]():r[3];if(typeof r[4]==='function')r[4]();return l;},
  begin:nightfall,get N(){return N;},step,PACK,CHAIN,get free(){return free;},D,confront,smuggle,homes};
const th=G.tales&&G.tales.hello;if(th)G.tales.hello=n=>{const k=who(n);return k&&HELLO[k]?HELLO[k]():th(n);};
if(G.quests){const qo=G.quests.options;G.quests.options=n=>mine(n)?G.story.options(n):qo(n);}

/* ======================================================================== the log by the fire, the chain, the bed */
let nearLog=false;
function hintFor(){if(nearLog)return ['sit by the fire until dark','Sit'];if(nearChain)return [Q.count('chainkey')?'unlock the chain':Q.count('pick')?'pick the lock on the chain':'look at the chain','Chain'];if(nearBed)return ['sleep until first light','Sleep'];return null;}
const use0=G.use;G.use=function(npc){if(!G.modal&&!Q.view()&&!G.sceneBusy){
    if(nearLog){nearLog=false;nightfall();return true;}
    if(nearChain&&!(G.sneak&&W.rafe&&Math.hypot(W.rafe.x-P.x,W.rafe.z-P.z)<1.9)){if(Q.count('chainkey'))unchain();else if(Q.count('pick'))G.startPick(CHAIN);else speak(W.wat,'Rafe has the key. On his belt, on the left. I am not telling you to do anything. I am just saying where it is.');return true;}
    if(nearBed){firstLight();return true;}}
  if(N&&N.k!=='sneak'&&!Q.view())return true;   // nobody stops for a chat in the middle of this
  return use0(npc);};
let opened=false;
const tick0=G.tick;G.tick=function(dt,T){tick0(dt,T);if(!V.started)return;
  if(!opened){opened=true;const s=stage();
    // a save made in the middle of the night picks up from the fire, or from the chain
    if(s==='night')go('rest');if(!G.cine&&!(window.__intro&&window.__intro.walk)){if(past()||s==='rest')homes();else settle();}
    if(s==='smuggle')smuggle();
    if(past())spots();}
  nearLog=false;if(stage()==='rest'&&!N&&!G.modal&&!Q.view()&&!G.sneak)nearLog=Math.hypot(C0.x-P.x,C0.z-P.z)<2.9;
  if(N&&!G.modal)nightTick(dt,T);
  if(N&&N.k!=='sneak'&&!Q.view()){V.talkHint.style.opacity=0;V.talkBtn.style.display='none';}
  const h=!G.modal&&!Q.view()&&hintFor();if(h){const H=V.talkHint,B=V.talkBtn;H.textContent=V.coarse?'':'Press E to '+h[0];H.style.color='';H.style.opacity=1;B.textContent=h[1];if(V.coarse)B.style.display='block';}};
G.story.STAGES.rest.to=()=>[{x:C0.x,z:C0.z}];
settle();
})();
