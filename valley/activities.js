/* Small things to do that are not errands: three pictures with something buried where the painter stood, three standing stones that each
   give a lasting gift (one at a time), and an axe-throwing line in Oakhurst with a score to beat. Saved under `acts`. */
(function(){
'use strict';
const V=window.__valley,G=V&&V.GAME,THREE=window.THREE,enc=window.__enc;if(!V||!G||!G.qa||!V.WD||!enc)return;
const Q=G.qa,P=V.P,S=()=>G.state(),A=()=>{const s=S();if(!s.acts)s.acts={found:{},dug:{},boon:null,best:0,won:0};return s.acts;};
const PL=id=>V.WD.places.find(p=>p.id===id),M=V.M;
const free=(x,z,r)=>V.allowed(x,z)&&!V.wallHit(x,z,r)&&V.floorH(x,z)<-1e8&&!V.nearStream(x,z,4)&&!V.trees.some(t=>Math.hypot(t[0]-x,t[1]-z)<t[2]+r);

/* ---------- the pictures: a paper tucked behind a roadside cross, and a view to find ---------- */
const PICS=[{at:'shrine_s',x:-1748,z:-60,what:'a stone bridge under golden woods'},{at:'shrine_w',x:-730,z:672,what:'a church beside a field of flowers'},{at:'shrine_e',x:-52,z:-186,what:'a bridge, and roofs beyond it'}];
const LOOT=[()=>{Q.coins(60);Q.give('ring');return ['A tin box','Sixty coins, a ring, and a note: “If you found this, you were looking properly.”'];},
 ()=>{Q.coins(45);Q.give('draught',3);return ['A tarred sack','Forty-five coins and three healing draughts, wrapped in a wedding shirt.'];},
 ()=>{Q.coins(90);Q.give('candlestick');return ['An oak chest','Ninety coins and a silver candlestick. Carved in the lid: “Mine. Mostly.”'];}];
PICS.forEach((q,i)=>{const p=PL(q.at);if(p){const x=p.bx===undefined?p.x:p.bx,z=p.bz===undefined?p.z:p.bz;let b=null;for(let a=0;a<6.28;a+=.3)for(const r of [2.1,2.8,3.4]){const u=x+Math.cos(a)*r,w=z+Math.sin(a)*r;if(!b&&V.allowed(u,w))b=[u,w];}
   enc.SPOTS.push({x:(b||[x])[0],z:(b||[0,z])[1],reach:3,label:'take the folded paper behind the cross',btn:'Take',ok:()=>!A().found[i],act(){A().found[i]=1;Q.tell('scroll','A drawing of '+q.what+'. It is in your journal.');V.say('A drawing','Someone has made a small cross at the bottom, where the painter stood.');Q.save();}});}
 enc.SPOTS.push({x:q.x,z:q.z,reach:6,label:'dig where the painter stood',btn:'Dig',ok:()=>A().found[i]&&!A().dug[i],act(){A().dug[i]=1;const [a,b]=LOOT[i]();V.say(a,b);Q.tell('coin',a);Q.save();}});});
const journal0=G.tales&&G.tales.journal;
if(journal0)G.tales.journal=function(){let h=journal0();const l=PICS.map((q,i)=>i).filter(i=>A().found[i]&&!A().dug[i]);if(l.length)h+='<h3>Drawings</h3>'+l.map(i=>'<div class="q"><img alt="A drawing of '+PICS[i].what+'" src="finds/'+(i+1)+'.jpg" style="display:block;width:min(100%,30rem);height:auto;image-rendering:auto;border:2px solid var(--ink2)"><div class="qh" style="margin:.4rem 0 .2rem">Find the place this was drawn from, and dig.</div></div>').join('');
 if(A().boon)h+='<div class="qlog">You carry the gift of the '+A().boon+'.</div>';return h;};

/* ---------- the stones ---------- */
const BOON={Stag:['You walk faster, everywhere.',1.2],Bear:['Your wounds close quickly.',2.4],Fox:['You can move quickly while you sneak.',2.9]};
for(const k in BOON){const a=BOON[k][1]*2.1,r=7.5;let x=500+Math.cos(a)*r,z=-300+Math.sin(a)*r;for(let i=0;i<40&&!free(x,z,.4);i++){x=500+Math.cos(a+i*.12)*r;z=-300+Math.sin(a+i*.12)*r;}
 enc.SPOTS.push({x,z,reach:2.2,label:'lay a hand on the '+k+' stone',btn:'Touch',ok:()=>A().boon!==k,act(){const had=A().boon;A().boon=k;V.say('The gift of the '+k,BOON[k][0]+(had?' The '+had+' lets go of you.':' You can carry one at a time.'));Q.save();}});}
let mend=0;

/* ---------- axes ---------- */
const AX=(function(){const p=PL('oakhurst');if(!p)return null;let b=null;for(let i=0;i<900&&!b;i++){const a=i*2.399,r=22+i*.09,x=p.x+Math.cos(a)*r,z=p.z+Math.sin(a)*r;for(let k=0;k<8&&!b;k++){const f=k*.785,dx=Math.sin(f),dz=Math.cos(f);let ok=V.roadDist(x,z)>3.5&&V.roadDist(x+dx*8,z+dz*8)>4;for(let d=-2;d<=10&&ok;d+=1)for(const s of [-1,0,1])if(ok&&(!free(x+dx*d-dz*s,z+dz*d+dx*s,.5)||Math.abs(V.terrainH(x+dx*d,z+dz*d)-V.terrainH(x,z))>.55))ok=false;if(ok)b={x,z,dx,dz,f};}}
 if(!b)return null;const y=V.terrainH(b.x+b.dx*8,b.z+b.dz*8),g=new THREE.Group();g.position.set(b.x+b.dx*8,y,b.z+b.dz*8);g.rotation.y=b.f+Math.PI;V.scene.add(g);
 const c=document.createElement('canvas');c.width=c.height=48;const q=c.getContext('2d');for(const [r,k] of [[23,'#7a5230'],[21,'#d8bf8a'],[14,'#a8362a'],[8,'#d8bf8a'],[4,'#a8362a']]){q.fillStyle=k;q.beginPath();q.arc(24,24,r,0,7);q.fill();}q.fillStyle='rgba(60,36,18,.35)';for(let i=0;i<60;i++)q.fillRect((i*37)%48,(i*23)%48,3,1);
 const t=new THREE.CanvasTexture(c);t.magFilter=t.minFilter=THREE.NearestFilter;const bd=new THREE.Mesh(new THREE.CircleGeometry(.62,22),new THREE.MeshLambertMaterial({map:t}));bd.position.set(0,1.5,.12);g.add(bd);
 for(const s of [-.42,.42]){const l=new THREE.Mesh(new THREE.BoxGeometry(.12,2.3,.12),M.wood);l.position.set(s,1.1,0);g.add(l);}const back=new THREE.Mesh(new THREE.CylinderGeometry(.66,.66,.16,18),M.wood);back.rotation.x=Math.PI/2;back.position.set(0,1.5,.02);g.add(back);
 const st=new THREE.Mesh(new THREE.CylinderGeometry(.34,.4,.6,9),M.wood);st.position.set(b.x-b.dz*1.1,V.terrainH(b.x-b.dz*1.1,b.z+b.dx*1.1)+.28,b.z+b.dx*1.1);V.scene.add(st);
 const line=new THREE.Mesh(new THREE.BoxGeometry(2.2,.08,.14),M.wood);line.position.set(b.x+b.dx*.6,V.terrainH(b.x+b.dx*.6,b.z+b.dz*.6)+.04,b.z+b.dz*.6);line.rotation.y=b.f;V.scene.add(line);
 b.c=new THREE.Vector3(b.x+b.dx*7.86,y+1.5,b.z+b.dz*7.86);b.axes=[0,1,2].map(()=>{const a=new THREE.Group(),h=new THREE.Mesh(new THREE.BoxGeometry(.05,.5,.05),M.wood),k=new THREE.Mesh(new THREE.BoxGeometry(.2,.16,.035),new THREE.MeshLambertMaterial({color:0xb8bcc4}));k.position.set(.09,.2,0);a.add(h,k);a.visible=false;V.scene.add(a);return a;});return b;})();
const dot=document.createElement('div');dot.style.cssText='position:fixed;left:50%;top:50%;width:14px;height:14px;margin:-7px 0 0 -7px;border:3px solid #f2c860;box-shadow:0 0 0 2px #1a1210;display:none;pointer-events:none;z-index:14';document.body.appendChild(dot);
let game=null;
function stop(msg){dot.style.display='none';game=null;if(msg)Q.tell(null,msg);}
if(AX)enc.SPOTS.push({x:AX.x,z:AX.z,reach:2.6,get label(){return game?'throw':'throw three axes (5 coins, '+Math.max(18,A().best)+' to beat)';},btn:'Throw',ok:()=>!game||(game.n<3&&!game.fly),act(){
 if(!game){if(S().coins<5){Q.tell(null,'Five coins a turn.');return;}Q.coins(-5);game={n:0,pts:0,t:Math.random()*9,fly:null};AX.axes.forEach(a=>{a.visible=false;});P.yaw=Math.atan2(-AX.dx,-AX.dz);P.pitch=0;V.say('Three axes','The mark wanders. Throw when it crosses the middle.');return;}
 const cam=V.camera,d=new THREE.Vector3(game.ox,game.oy,-1).normalize().applyQuaternion(cam.quaternion);game.fly={a:AX.axes[game.n],p:cam.position.clone(),d,t:0};game.fly.a.visible=true;}});
function axes(dt){if(!game)return;if(Math.hypot(P.x-AX.x,P.z-AX.z)>3.4||Q.view()){stop('You step away from the line.');return;}
 game.t+=dt;const w=.052+.012*game.n;game.ox=w*(Math.sin(game.t*1.9)+.5*Math.sin(game.t*3.7+1));game.oy=w*.8*(Math.sin(game.t*2.3+2)+.4*Math.cos(game.t*4.1));
 const k=innerHeight/2/Math.tan(V.camera.fov*Math.PI/360);dot.style.display=game.fly?'none':'block';dot.style.transform='translate('+game.ox*k+'px,'+-game.oy*k+'px)';
 const f=game.fly;if(f){f.t+=dt;f.p.addScaledVector(f.d,dt*17);f.a.position.copy(f.p);f.a.rotation.set(-f.t*16,AX.f+Math.PI,0,'YXZ');
   const along=(f.p.x-AX.c.x)*AX.dx+(f.p.z-AX.c.z)*AX.dz;if(along>=0){f.p.addScaledVector(f.d,-along);f.a.position.copy(f.p);f.a.rotation.set(.35,AX.f+Math.PI,0,'YXZ');const r=f.p.distanceTo(AX.c),pt=r<.12?10:r<.24?7:r<.4?4:r<.62?2:0;if(!pt)f.a.visible=false;game.pts+=pt;game.n++;game.fly=null;Q.tell(null,pt===10?'Dead centre. 10':pt?pt+' points':'Into the grass.');
     if(game.n>=3){const a=A(),beat=Math.max(18,a.best),n=game.pts;if(n>beat||(n===30&&beat===30)){a.best=n;a.won++;const c=a.won===1?40:20;Q.coins(c);V.say(n+' points',a.won===1?'Somebody whistles. +'+c+' coins, and your mark goes on the post.':'A new best. +'+c+' coins.');}else V.say(n+' points','The best is '+beat+'.');Q.save();stop();}}}}

/* ---------- each frame ---------- */
const tick0=G.tick;let T1=0;
G.tick=function(dt,T){tick0(dt,T);if(!V.started)return;axes(dt);const b=A().boon,s=S();
 if(b==='Stag'||b==='Fox')G.speed=(s.boots?1.12:1)*(b==='Stag'?1.14:1)*(G.sneak?(b==='Fox'?.8:.45):1)*(G.block?.6:1);
 if(b==='Bear'&&s.hp<100&&s.hp>0){mend+=dt;if(mend>.9){mend=0;Q.heal(1);}}};
G.acts={A,PICS,AX,BOON,get game(){return game;}};
})();
