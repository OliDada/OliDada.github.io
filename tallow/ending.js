// Tallow: the end of the road. A country made of what the great candle has lost in a year, and at its foot whoever was chosen last time.
// They stayed to look after it, and it set around them. They will not let go of it (chair.js has how they fight), and when they do, the
// candle itself gets up. It is its own life bar: it burns down as you hurt it. Then you light the new one, and stay.
const stranger_='#ead8ac';
WORLD.wax=rel(WORLD.tallow,{k:'wax',i:9,song:8,n:'The End of the Road',tag:'It has been burning for a year',mist:'#6a4a5a',boss:['chair'],foes:['wick','wick','candle','waxman','hood','guard'],rule:'',short:1,
 stone:['#d8bc88','#c8a870','#e8d0a0','#b89460'],floor:'grass',gr:['#8f5c48','#845242','#9a6650','#b88058','#6e4238'],path:['#6a4034','#5a342c'],moss:0,wall:'hedge',leaf:['#b48c54','#d0ac70','#e6cc98','#fff0c8'],bud:['#fff2a8','#f9ad3a'],top:'leaf',cap:'#e6cc98',soil:['#7a4a3c','#643a32','#8c5846'],fr:'#8f5c48',rug:['#8f5c48','#845242','#9a6650','#6e4238'],
 sky:'#2a1e38',ground:['#2c2040','#3a2a4c','#54385a','#8a5a5e'],flow:0,scale:.14,hemi:['#f0dcd0','#6a4a60',1.5],sun:['#fff0d4',1.75],torch:[.4,.34,.2],scen:[['waxcol',4]],decor:['waxpud','candles','waxpud','bones'],post:'post',lights:1,amb:'town',tree:'waxcol',treeS:.8,shade:.5,haze:'#6a3c50',hz:.42});
WORLD.wax.k='wax';WORLD.wax.haze='#6a3c50';WORLD.wax.hz=.42;DRESS.wax={lump:['waxlump'],edge:'soft',bush:'#e6cc98',edgeC:'#f0dcb0',plank:'#b89468',wood:'#7a5a48'};
CAMP_.wax=CAMP_.tallow;PROP.T_wax=PROP.T_tallow;PROP.B_wax=PROP.B_tallow;RIM_.wax=0;
SCEN.waxlump=SCEN.waxlump||PROP.waxlump||bake(grp(g=>{const w=mat('#e6cc98'),l=mat('#f8e8c0'),d=mat('#b8905a');mesh(lathe([.62,0],[.52,.3],[.4,.75],[.3,1.05],[.12,1.15]),w,0,0,0,g);mesh(lathe([.4,0],[.34,.3],[.24,.6],[.1,.7]),l,.42,0,.24,g);mesh(lathe([.36,0],[.3,.2],[.18,.42],[0,.46]),d,-.42,0,.22,g);for(let i=0;i<6;i++){const a=i*1.05;mesh(cap(.075,.4),l,Math.sin(a)*.4,.5,Math.cos(a)*.4,g)}const p=mesh(ball(.72,10),d,0,0,.05,g);p.scale.y=.12}),220);
PROP.waxlump=SCEN.waxlump;DECOR.push('waxlump');
// how long a journey is, and what the last part of it is
NEXT[6]=['count','last'];
{const x0=exitsOf;exitsOf=f=>{if(f!=P.limit-1||P.route[P.limit-1]&&P.route[P.limit-1]!='wax')return x0(f);const o=x0(f);return{[Object.keys(o)[0]]:'wax'}}}
// ---------- who was chosen last time ----------
const okSit=s=>s&&HEROES.some(h=>h.id==s.h)&&SL.every(t=>Array.isArray(s.g[t])&&s.g[t].every(k=>IT[k]))&&s.g.weapon.length&&(!s.sp||SPELL[s.sp]);
let chCol=new T.Color('#2c2636'),chK=.16,chShut='In the chair';
PROP.wseat_=bake(grp(g=>{const w=mat('#ead8ac'),l=mat('#fff3d6'),d=mat('#c8a468');mesh(lathe([1.25,0],[.95,.2],[.72,.5],[.66,.78],[.5,.86],[0,.84]),w,0,0,0,g);for(let i=0;i<11;i++){const a=i/11*TAU;mesh(cap(.1,.25+(i*7%5)*.09),i%2?l:w,Math.sin(a)*.7,.55-(i%3)*.1,Math.cos(a)*.7,g)}for(let i=0;i<5;i++){const a=i*1.3+.4,q=mesh(ball(.42,9),i%2?w:d,Math.sin(a)*1.1,.02,Math.cos(a)*1.1,g);q.scale.y=.25}for(const s of[-1,1])mesh(lathe([.3,0],[.24,.8],[.16,1.3],[.05,1.5]),l,s*.62,0,-.42,g)}),3);LIVE_.push('wseat_');
{const g0=GROUND.chair;GROUND.chair=r=>{if(TH.k!='wax'){chCol.set('#2c2636');chK=.16;chShut='In the chair';FULL.chair='soot';return g0(r)}clearOut(r);
  const mine_=okSit(META.sit)?META.sit:null;sitter=mine_?{...mine_,lost:Math.min(META.sitLost||0,chOrder(mine_).length)}:{...chMake(['corbin','hazel','digby','agnes'][P.seed%4],null),lost:2};chG=null;chCol.set(stranger_);chK=mine_?.3:.78;chShut='Stuck fast';FULL.chair='wax';
  KS.chair.n=mine_?chHero(sitter).n+', last year':'Somebody, long ago';KS.chair.tag=mine_?'You remember this one':'Nobody in the village remembers the name';
  const x=r.cx+.5,z=r.cz+.5;CN.x=x-3.1;CN.z=z-3.1;CN.at=r;chSeat={t:'wseat_',x:x-1.15,z:z-1.15,r:.62,ry:Math.PI/4,keep:1};stuff.push(chSeat,{t:'cand_',x:CN.x,z:CN.z,r:2.1,keep:1});
  decal(r,[[['#fff0c8','#f4e0b0'],0,62,0,1.6],[['#e0b878','#c89a5c'],62,69,0,1.6]])}}
// ---------- the great candle ----------
// k: how tall it stands (1 is new), fl: its flame, dk: how dark the world is without it, face: whether it has opened its eyes
const CN={x:0,z:0,y:0,f:Math.PI/4,k:1,fl:1,dk:0,face:0,on:0,at:null,g:null};
KS.cand={m:'you',s:2,hp:1800,d:10.5,sp:2.5,r:1.55,boss:1,n:'The Great Candle',tag:'It is not finished',c:'#f0d9a8'};FULL.cand='wax';
const candMake=()=>{const G=new T.Group(),b=new T.Group(),f=new T.Group(),c=greatCandle(6.4,1.35),l=flameM(1,1.05,3.1),L2=flameM(1,.42,1.5),d=mat('#3a2024'),e=mat('#fff2a8'),dr=mat('#c89a5c'),lt=mat('#fff3d6');b.add(c);
 // a face that ran: two hollows with something lit inside, and a mouth that keeps falling open
 for(const s of[-1,1]){const h=mesh(ball(.3,12),d,s*.5,.1,1.24,f);h.scale.set(1,1.45,.5);h.rotation.z=s*.18;const q=mesh(ball(.1,8),e,s*.48,.02,1.42,f);q.scale.z=.5;mesh(cap(.12,.55),lt,s*.86,.36,1.2,f).rotation.z=s*.35;mesh(cap(.09,.7),dr,s*.42,-.78,1.36,f)}
 const m=mesh(ball(.42,12),d,0,-1.05,1.24,f);m.scale.set(.85,1.35,.5);f.mouth=m;for(const x of[-.18,.05,.22])mesh(cap(.06,.3+Math.abs(x)),lt,x,-.72,1.46,f);
 const arm=s=>{const o=new T.Group();o.position.set(s*1.35,0,.2);mesh(cap(.24,1.1),lt,s*.3,-.5,.1,o).rotation.z=s*.5;mesh(cap(.2,.8),mat('#f0d9a8'),s*.62,-1.35,.3,o).rotation.x=-.4;for(let i=-1;i<2;i++)mesh(cap(.07,.4),lt,s*.66+i*.14,-1.9,.55,o);f.add(o);return o};f.arms=[arm(-1),arm(1)];
 G.add(b,f,l);G.b=b;G.f=f;G.l=l;S.add(G);return G};
{const d0=drawItems;drawItems=function(dt,t){d0(dt,t);const on=TH.k=='wax'&&CN.at&&CN.at==bossR&&!MN.st;if(CN.g)CN.g.visible=on;if(CN.nw)CN.nw.visible=on;if(!on){return}if(!CN.g)CN.g=candMake();const e=E.find(e=>e.k=='cand'),g=CN.g;
  if(e){const u=.3+.7*Math.max(0,e.hp/e.mx);CN.k+=((e.hp>0?u:.1)-CN.k)*Math.min(1,dt*4);CN.x=e.x;CN.z=e.z;CN.y=e.y||0;CN.f=e.f;CN.face=clamp(CN.face+(e.hp>0?dt*1.4:-dt*3),0,1);CN.fl+=((e.hp>0?1+.25*(1-u):0)-CN.fl)*Math.min(1,dt*(e.hp>0?5:3))}
  const q=e?e.sq||0:0,H=6.4*CN.k*(1-q*.3),w=1+(1-CN.k)*.18+q*.16;g.position.set(CN.x,hgt(CN.x,CN.z)+CN.y,CN.z);g.rotation.set(e?(e.lean||0)*.35:0,CN.f,e&&e.up_>0?Math.sin(t*34)*.03*e.up_:0,'YXZ');g.b.scale.set(w,CN.k*(1-q*.3),w);g.f.visible=CN.face>.02;const s=Math.min(1,.55+CN.k*.6)*CN.face;g.f.scale.set(s*w,s,w*(.96+.04*CN.face));g.f.position.set(0,Math.max(1.75,H*.62),0);
  if(e){const a=e.arm||0;g.f.mouth.scale.y=1.35+Math.max(0,a)*.9+Math.sin(t*3)*.12;g.f.arms.forEach((o,i)=>{const z=i?1:-1;o.rotation.set(a>0?-1.9*a:a<0?.7:Math.sin(t*2+i)*.12,0,z*(a>0?.5*a:.06*Math.sin(t*2.4+i)))})}
  g.l.position.y=H*.985+.05;g.l.visible=CN.fl>.03;g.l.scale.setScalar(Math.max(.01,CN.fl));if(!panel&&CN.fl>.3&&Math.random()<dt*7)spray(CN.x+rnd(.4,-.4),H+CN.y+1.6,CN.z+rnd(.4,-.4),pick(['#f9ad3a','#ffe27a']),1,1.2,.13,3.4,emb);
  if(!e&&CN.over)CN.face=0;if(cur==bossR&&(bossR.lock||CN.over)&&!CN.z0){CN.z0=zoomT;zoomT=Math.min(zoomT,.8)}if(CN.nw){CN.nl.visible=CN.lit>0;CN.nl.scale.setScalar(Math.max(.01,CN.lit||0))}
  if(CN.dk>0||CN.dkw){CN.dkw=CN.dk>0;const k=CN.dk;post.uniforms.dk.value.set(1-.62*k,1-.52*k,1-.2*k)}}}
{const p0=poseYou;poseYou=function(e,dt,t){if(e.k!='cand')return p0(e,dt,t)}}
{const e0=enter;enter=function(w){Object.assign(CN,{k:1,fl:1,y:0,f:Math.PI/4,dk:0,face:0,at:null,lit:0});if(CN.nw){S.remove(CN.nw);CN.nw=null}CN.over=0;if(CN.z0){zoomT=CN.z0;CN.z0=0}me.stay_=0;return e0(w)}}
// ---------- how it fights ----------
const cSpeed=e=>.62+.38*Math.max(0,e.hp/e.mx),flSrc=e=>({get x(){return e.x},get z(){return e.z},get y(){return 1.6+2.2*CN.k},get hp(){return e.hp},get stun(){return winded(e)?1:0}});
const cHop=function*(e,n){for(let i=0;i<n;i++){yield*jumpOn(e,2.8,.74*cSpeed(e)+.12);quake(e,e.x,e.z,i==n-1?10:6.5,e.d*.8);spill(e.x+rnd(1,-1),e.z+rnd(1,-1),'wax',1.9);for(let j=0;j<5;j++)spill(e.x+rnd(3.4,-3.4),e.z+rnd(3.4,-3.4),'wax',rnd(.9,.4));spray(e.x,.4,e.z,'#fff3d6',26,8,.22,1.2);yield .28*cSpeed(e)}};
const cRain=function*(e,n){e.want=1;yield .4;e.want=-1;for(let i=0;i<n;i++){const[x,z]=i%3?inB(me.x+rnd(4.4,-4.4),me.z+rnd(4.4,-4.4)):inB(me.x+me.vx*.3,me.z+me.vz*.3);mark(x,z,1.25,.85,e.d*.85,{c:'#fff3d6',cue:'drop'});later.push({t:.86,fn:()=>{spill(x,z,'wax',1.1);spray(x,.2,z,'#fff3d6',9,4,.16)}});yield .13*cSpeed(e)}e.want=0;yield .5};
const cArms=function*(e,n,t,back){e.want=1;SND.fire();yield .5;const a=toMe(e)+Math.PI/n,s=pick([-1,1]),src=flSrc(e),B=[];for(let i=0;i<n;i++){const b={e:src,a:a+i/n*TAU,w:s*.62,l:10.5,t,warn:.6,c:'#f9ad3a',d:e.d*.85,fire:1};B.push(b);beams.push(b)}e.hold=1;let q=0;while(q<t+.6){if(back&&q>t*.5&&B[0].w*s>0)for(const b of B)b.w*=-1;yield .1;q+=.1;if(winded(e))break}e.hold=0;e.want=0;yield .25};
const cSpit=function*(e,n){for(let i=0;i<n;i++){e.want=1;e.f=toMe(e);yield .34*cSpeed(e);e.want=-1;SND.fire();nova(e,14,6.2,rnd(TAU),{c:i%2?'#ffb03c':'#ffe27a',r:.28});yield .32*cSpeed(e)}e.want=0};
const cSwat=function*(e){yield*stalk(e,.9)};
duel('cand',function*(e){e.shut='Getting up';e.up_=1;e.hold=1;for(let i=0;i<16;i++){shake(.12+i*.02);spray(e.x+rnd(2,-2),.2,e.z+rnd(2,-2),'#fff3d6',5,5,.2,1.2);if(i%4==0)SND.step();yield .1}SND.roar();e.up_=0;e.shut=0;e.hold=0;e.sq=.5;
  for(let n=0;;n++){yield*cHop(e,2);yield*cSwat(e);yield*cRain(e,12);if(n%2)yield*cSpit(e,3);else yield*cArms(e,3,3.4,0);yield*cHop(e,1);opening(e,2.6,'Guttering');yield 2.6}},
 turning('It is burning down',function*(e){for(let i=0;i<30;i++){const a=i/30*TAU,[x,z]=inB(e.x+Math.sin(a)*rnd(9,5),e.z+Math.cos(a)*rnd(9,5));spill(x,z,'wax',rnd(1.8,1));if(i%3==0)yield .04}call(e,'s:wick',4)},function*(e){const n=e.rn=(e.rn||0)+1;
  yield*cHop(e,3);yield*cArms(e,n%2?4:3,3.6,1);yield*cSwat(e);yield*cRain(e,18);yield*cSpit(e,4);if(n%2==0)call(e,'s:wick',4);yield*cHop(e,1);opening(e,2.3,'Guttering');yield 2.3}));
// ---------- what happens, in order ----------
{const b0=bossDown;bossDown=function(e){
  if(e.k=='chair'&&TH.k=='wax'){SND.boom();stop=.25;slowT=1;shake(.8);me.slow=1.2;haz=[];beams=[];shots=[];me.hp=Math.min(A.hpm,me.hp+A.hpm*.4);drop('pot',e.x,e.z);spray(e.x,1,e.z,'#fff3d6',50,8,.22,1.4);later.push({t:.02,fn:()=>{for(const q of spills)if(q.k=='soot')q.k='wax';lqDirty=true}});for(const o of E)if(o!=e&&o.hp>0){o.hp=0;slay(o,0,0,3)}
   say(okSit(META.sit)&&!P.dev?'They let go':'He lets go','');later.push({t:2.6,fn:()=>{SND.fire();shake(.4);CN.fl=1.7}});later.push({t:3.6,fn:()=>{for(const s of stuff)if(s.t=='cand_'||s==chSeat)s.gone=1;chSeat=null;const c=spawn('cand',CN.x,CN.z);bossR.boss=c;c.f=CN.f;SND.roar();say(c.b.n,c.b.tag);tallowMusic_('boss',true)}});return}
  if(e.k=='cand'){SND.boom();SND.roar();stop=.35;slowT=1.3;shake(1);me.slow=1.6;haz=[];beams=[];shots=[];quakes=[];for(const o of E)if(o!=e&&o.hp>0){o.hp=0;slay(o,0,0,3)}for(let i=0;i<7;i++)later.push({t:.15+i*.15,fn:()=>{spill(e.x+rnd(3,-3),e.z+rnd(3,-3),'wax',2);spray(e.x+rnd(1,-1),1,e.z+rnd(1,-1),'#fff3d6',26,8,.24,1.3)}});me.hp=A.hpm;CN.over=1;CN.dead=[e.x,e.z];tallowMusic_('quiet',true);
   later.push({t:1.6,fn:()=>{CN.fl=0;SND.pot();noise(.9,700,.3,120);CN.dim=1}});later.push({t:3.4,fn:()=>{clearRoom();const[x,z]=near1(...CN.dead);if(CN.nw)S.remove(CN.nw);const g=CN.nw=newCandle(),l=CN.nl=flameM(1,.62,1.9);l.position.y=2.15;g.add(l);g.position.set(x,hgt(x,z),z);g.rotation.y=.785;S.add(g);CN.lit=0;stuff.push({t:'nwc_',x,z,r:.55,use:'light_'});say('It is out','And everything has gone very quiet')}});return}
  return b0(e)}}
{const i0=itemStep;itemStep=function(dt){i0(dt);if(TH.k!='wax')return;if(CN.over&&tipOn)tip('');if(CN.dim){CN.dk+=((CN.dim>0?1:0)-CN.dk)*Math.min(1,dt*(CN.dim>0?1.6:4));if(CN.dim<0&&CN.dk<.01){CN.dk=0;CN.dim=0}}if(me.stay_){me.stay_+=dt;CN.lit=Math.min(1.25,CN.lit+dt*2.2);if(Math.random()<dt*18)spray(CN.nw.position.x,2.6,CN.nw.position.z,pick(['#ffe27a','#f9ad3a']),1,2.4,.14,3.2,emb)}}}
{const o0=openRoad;openRoad=function(){if(TH.k=='wax')return;return o0()};
 const u0=use;use=function(){if(!near_||near_.use!='light_')return u0();near_.use=null;near_=null;me.stay_=.01;me.vx=me.vz=0;K.att=0;me.f=Math.atan2(CN.nw.position.x-me.x,CN.nw.position.z-me.z);CN.dim=-1;SND.fire();SND.grand();shake(.4);const{x,z}=CN.nw.position;for(let i=0;i<3;i++)later.push({t:i*.4,fn:()=>ring(x,z,.6,4+i*2.5,.8,i%2?'#ffe27a':'#fff3d6')});later.push({t:3.6,fn:()=>{fade_(()=>{if(P.dev){me.stay_=0;devList('The new candle is lit');return}ended()},'#fff3d6')}})};
 const h0=heroStep;heroStep=function(dt){if(me.stay_>0){me.vx=me.vz=0;me.sw=0;return}return h0(dt)}}
// whoever stayed is weaker every time they are asked to
const sitLoss_=()=>{if(!P.dev&&TH.k=='wax'&&okSit(META.sit)){META.sitLost=(META.sitLost||0)+1;saveMeta()}};
const STAY={wick:'He counts the drips. He never gets to the end of them.',hazel:'She stands to attention. Somebody has to.',barley:'He has always been good at standing still.',corbin:'Nothing to catch out here. He sits down anyway, and is quiet.',agnes:'She says a prayer for it every evening. It has not gone out yet.',tinder:'She was told never to play with fire. Nobody said anything about looking after it.',motley:'It is a good audience. It does not leave.',forty:'Forty-one, somebody says, a long way off. He stays where he is.',vane:'No wind here. For once he can look one way.',digby:'He digs a little trench for the wax to run in. It helps.',bramble:'Things do not grow here. She talks to it until something does.',pell:'He guards it. Nobody has told him to stop.',isak:'It is warm. He moves his chair back a little further every day.',marit:'The geese will not come this close. She waves to them.',wax:'One candle, looking after another. It is not the worst thing they made him for.'};
function ended(){const h=H_();META.sit=chMine();META.sitLost=0;panel=true;playing=false;for(const o of document.querySelectorAll('.over'))o.hidden=true;tellIt(()=>won(),endTold(h))}
riseSet();
