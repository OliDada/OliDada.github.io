// Tallow: the dream. On the road to the Rendering House you blink, and you are back on the stage in the square, where it began.
// Everybody stands exactly where they stood. It is dark, and none of them move. Then somebody is standing behind you: you, the one who said no.
// It is not a region. The road you were on is put aside as it is (DRM.k), and when it is over you are standing on it again, on the same spot.
// The same square is lit for real at the very end (finVillage in finale.js), so this is what happens if nobody comes.
// DRM.on: 0 no, 1 it is quiet, 2 the fight, 3 all the lights come on for a moment. P.drm: 1 when it has begun, 2 when it is behind you
OPEN.delete('home');delete RISE.home;delete ARENA.you;
{const r=WORLD.yard.rise;WORLD.home={...WORLD.yard,k:'home',i:6,n:'The Village',tag:'Nobody has moved',boss:['you'],lights:0,amb:'wrong',song:6};if(r)WORLD.home.rise=r;else delete WORLD.home.rise}
DRESS.home={...DRESS.yard};for(const k in IT)if(IT[k].home=='home')IT[k].home='count';
Object.assign(KS.you,{n:'You, This Morning',tag:'You said no. They let you',c:'#8a9cc8',hp:560});
const DSAY={wick:'I set out this morning. I know I did.',hazel:'Nobody move. Good. Why is nobody moving?',barley:'They are all standing like me.',corbin:'Not one bird.',agnes:'Lord, let somebody blink.',tinder:'It is out. It is really out.',motley:'I have had audiences like this.',forty:'Forty. Who is that in my place?',vane:'No wind at all.',digby:'Nobody has died. That is worse.',bramble:'Even the grass is holding still.',pell:'I shut that gate. I know I did.',isak:'Stiff as winter, all of them.',marit:'The geese would never stand for this.',wax:'I was never here. So who is that?'};
const DR9=9.2,DRN=new T.Vector3(.25,.3,.58),drmAt=()=>[VC[0]+.5,VC[1]+.5];
const drmGone=()=>{for(const s of stuff)s.g&&S.remove(s.g);for(const d of drops)d.g&&S.remove(d.g);for(const d of decoys)S.remove(d.g);E=[];haz=[];beams=[];pools=[];drops=[];shots=[];mine=[];waves=[];balls=[];lobs=[];roots=[];zones=[];soon=[];later=[];boomQ=[];decoys=[];LINE.G=[];me.hold=0;clearSpec();dismount();Object.assign(me,{vx:0,vz:0,dash:0,leap:null,ram:null,whirl:0,chg:0,sw:0,y:0,gone:0,fall:0});flow=null;cellK=-1};
const drmNear=()=>{ewes.forEach((e,i)=>{e.x=me.x-.8-i*.3;e.z=me.z+.6});pals.forEach(p=>{p.x=me.x;p.z=me.z});broP.x=me.x-1;broP.z=me.z;cv.x=me.x;cv.z=me.z;fixAt=-9;lqDirty=true};
const fading_=()=>!!$('mnfd')?.on; // only one fade at a time: a second one would never happen
function dreamIn(dev){if(DRM.on||DRM.go)return;if(fading_()){setTimeout(()=>dreamIn(dev),80);return}DRM.go=1;if(!dev){P.drm=1;saveRun()}tallowMusic_('quiet',true);tone(196,98,1.6,.16,'sine');fade_(()=>{DRM.go=0;unpeek();
  const k=DRM.k={w:worldNow(),seam,stuff:stuff.slice(),ponds,spills:spills.slice(),HVo,HX,HZ,cur,x:me.x,z:me.z,f:me.f,zoom:zoomT,line:LINE.L,near:drops.filter(d=>!d.got).length};
  drmGone();S.remove(level);if(seam)S.remove(seam.old.level);stuff.length=0;ponds=[];spills.length=0;seam=null;HVo=null;LINE.L=[];level=null;
  G=new Uint8Array(N*N);M=new Uint8Array(N*N);KEEP=new Uint8Array(N*N);TALL=new Uint8Array(N*N);
  const s=P.seed,v=P.vil;P.seed=YSEED;P.yard=1;P.vil=0;try{seeded(YSEED+7919,()=>buildFloor(1,'home','E'))}finally{P.seed=s;P.vil=v;delete P.yard}
  bossR.exits=[];bossR.kind='you';cur=start;start.seen=true;start.clear=true;look(TH);lay(TH);const[x,z]=drmAt();me.x=x;me.z=z;me.f=.785;me.inv=1;
  Object.assign(DRM,{on:1,t:0,fl:0,look:0,k,q:0,said:0,half:0,flat:0});VL.ch=0;muster();gather();drmNear();cam0();zoomK=zoomT=1.1;setPP();drawMap();$('ttl').textContent=TH.n;build(1);tallowMusic_('region',TH.song);tallowMusic_('quiet',false);later.push({t:1.6,fn:()=>say(TH.n,TH.tag)},{t:5,fn:()=>{word(me.x,me.z,DSAY[H_().id]||'Hello?')}})},'#07060d')}
// the lights catch, and go out again
const drmFlick=(t=.5)=>{DRM.fl=t;SND.fire();noise(.3,2400,.18,700)};
// everybody has stepped back, and the stage is not there any more
function drmFight(){DRM.on=2;DRM.t=0;drmFlick(.55);const[cx,cz]=drmAt(),R_=DR9+.9;DRM.flat=1;HV=new Float32Array(N*N);
 for(const p of folk_){const X=p.x-cx,Z=p.z-cz,d=Math.hypot(X,Z);if(d<R_+1.9){const q=R_+(p.k%3)*.85;p.x=cx+X/d*q;p.z=cz+Z/d*q;p.f=Math.atan2(-X,-Z)}}for(const g of crew){const X=g.position.x-cx,Z=g.position.z-cz,d=Math.hypot(X,Z)||1,q=R_-.35;g.position.x=cx+X/d*q;g.position.z=cz+Z/d*q;g.rotation.y=Math.atan2(-X,-Z)}
 const w=19;Object.assign(start,{type:'boss',clear:false,x:VC[0]-9,z:VC[1]-9,w,d:w,m:new Uint8Array(w*w).fill(1),area:w*w,doors:[]});for(let z=0;z<w;z++)for(let x=0;x<w;x++)if(G[ix(start.x+x,start.z+z)]!=4)M[ix(start.x+x,start.z+z)]=G[ix(start.x+x,start.z+z)]=1;
 zoomT=1;lock(start);const e=E.find(e=>e.k=='you');if(e){e.x=cx;e.z=cz;e.f=toMe(e);e.wt=2;e.age=9}}
// it is over: for one breath the whole square is awake
function drmLight(){DRM.on=3;DRM.t=0;DRM.flat=0;HV=VL.H;DRM.look=0;haz=[];shots=[];for(const o of E)if(o.hp>0){o.hp=0;slay(o,0,0,2)}SND.grand();cheer(3);for(const[i,q]of[392,523,659,784].entries())tone(q,q,1.6,.12,'triangle',i*.08)}
function dreamOut(){if(DRM.go||fading_())return;DRM.go=1;fade_(()=>{DRM.go=0;const k=DRM.k,dev=P.dev;drmGone();const L=level;DRM.on=0;DRM.k=null;folk_=[];VL.on=0;noCrew();junk(L);for(const s of stuff)s.g&&S.remove(s.g);stuff.length=0;
  setWorld(k.w);S.add(level);HVo=k.HVo;HX=k.HX;HZ=k.HZ;seam=k.seam;if(seam){S.add(seam.old.level);lay(TH,seam.old.TH,seam.F,seam.dx,seam.dz);look(seam.old.TH)}else{lay(TH);look(TH)}for(const s of k.stuff){stuff.push(s);if(s.g&&!s.gone)S.add(s.g)}ponds=k.ponds;spills.length=0;for(const s of k.spills)spills.push(s);LINE.L=k.line;cur=k.cur;me.x=k.x;me.z=k.z;me.f=k.f;me.inv=1.5;P.drm=2;
  drmNear();cam0();zoomK=zoomT=k.zoom;setPP();drawMap();$('ttl').textContent=(seam&&!start.said?seam.old.TH:TH).n;build(1);tallowMusic_('region',TH.song);
  if(dev){devList(`${KS.you.n}: that was a dream`);return}
  // what it leaves behind lies a few steps on
  const F=seam?seam.F:frameIn(start,start.in),[u,o]=uoF(F,me.x,me.z),[X,Z]=seam?posF(F,Math.min(ROADL-4,u+5),roadShape(P.floor-1,F.dir).pz(Math.min(ROADL-4,u+5)|0)):[me.x+3,me.z+3];const[x,z]=near1(X,Z);
  later.push({t:.5,fn:()=>say('You are on the road','You never left it')},{t:1.1,fn:()=>{trio(x,z,bossLoot());spray(x,1,z,'#c8d4f0',26,5,.16,1.6);SND.item();for(let i=0;i<10;i++)drop('gold',x,z);drop('pot',x,z);saveRun()}})},'#fff3d6')}
{const s0=step;step=function(dt){s0(dt);if(!playing||FIN.on)return;
  if(!DRM.on){if(TH.k=='count'&&!P.drm&&!P.dev&&seam&&!DRM.go&&!me.dead&&!me.leap&&!panel&&uoF(seam.F,me.x,me.z)[0]>ROADL*.3)dreamIn();return}
  if(me.dead)return;const[cx,cz]=drmAt(),D=Math.hypot(me.x-cx,me.z-cz);DRM.t+=dt;if(DRM.fl>0)DRM.fl-=dt;
  if(DRM.on==1){if(D>13.5){me.x=cx+(me.x-cx)/D*13.5;me.z=cz+(me.z-cz)/D*13.5}if(!DRM.go&&!me.leap&&DRM.t>4.5&&(D>6.2||DRM.t>14))drmFight()}
  if(DRM.on==2){for(const e of[me,...E]){const X=e.x-cx,Z=e.z-cz,d=Math.hypot(X,Z),R_=e==me?DR9:DR9-.3;if(d>R_&&!(e.gone>0)){e.x=cx+X/d*R_;e.z=cz+Z/d*R_;if(e.mv)e.mv=null}}const e=E.find(e=>e.k=='you');if(e&&e.half&&!DRM.half){DRM.half=1;DRM.look=1;drmFlick(.8)}}
  if(DRM.on==3&&DRM.t>1.9)dreamOut()};
 const b0=bossDown;bossDown=function(e){if(!DRM.on)return b0(e);const was=new Set(later);b0(e);later=later.filter(l=>was.has(l)||!(l.t>1.29&&l.t<1.31));later.push({t:.9,fn:()=>{clearRoom();drmLight()}})};
 const a0=ahead;ahead=function(){if(!DRM.on)return a0()};const r0=road;road=function(){if(DRM.on){mistW=0;return}r0()};const v0=saveRun;saveRun=function(){if(!DRM.on)v0()};
 // whoever stopped in the middle of it starts it again. And dying in it is dying
 const l0=loadRun;loadRun=function(d){l0(d);if(P.drm==1&&TH.k=='count')later.push({t:1.2,fn:()=>dreamIn()})};
 const e0=enter;enter=function(w){if(DRM.on||DRM.k){const k=DRM.k;DRM.on=0;DRM.go=0;DRM.k=null;DRM.flat=0;folk_=[];noCrew();if(k){junk(k.w.level);if(k.seam)junk(k.seam.old.level)}}return e0(w)};
 const d0=drawItems;drawItems=function(dt,t){d0(dt,t);if(!DRM.on)return;const on=DRM.on==3?1:DRM.fl>0&&Math.sin(DRM.fl*47)+Math.sin(DRM.fl*31)>.2?.8:0;DRM.q+=(on-DRM.q)*Math.min(1,dt*(on?26:9));post.uniforms.nt.value.copy(DRN).lerp(gX.set(1,1,1),DRM.q);const[x,z]=drmAt();post.uniforms.np.value.set(x,z,0,0);
  if(DRM.on!=2){const[a,b]=vAt(0,2.95);put(PROP.vstand,a,0,b,.785);put(PROP.vsnuf,a,.72,b,.4)}}}
// what is left of last year's, on the stand where the new one ought to be
PROP.vsnuf=bakeP(grp(g=>{mesh(lathe([0,0],[.4,0],[.36,.06],[.3,.16],[.25,.2],[0,.16]),mat('#d8c496'),0,0,0,g);mesh(cyl(.018,.028,.2,5),ink,.02,.26,0,g).rotation.z=-.3}),1);LIVE_.push('vsnuf');
// a boss to fight on its own from the list (dev.js): the dream stands in front of the Rendering House
{const f0=devFight;devFight=function(k,b){if(k!='home')return f0(k,b);f0('count','chand');DV.k=k;DV.b=b;const w=()=>{if(TH.k=='count'&&P.dev&&playing&&!DRM.on){E=[];dreamIn(1);setTimeout(()=>{DV.k=k;DV.b=b;dvBar();if(DRM.on==1)DRM.t=4},900)}else setTimeout(w,60)};setTimeout(w,380)}}
