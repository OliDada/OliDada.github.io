// Tallow: what the game remembers in this browser. Two things: the journey you are on (tallow-run), and everything
// that outlasts it (tallow-meta): who you have unlocked, records, and which boss you met last in each region.
// A region is grown from a seed, so a saved journey rebuilds the same map and then marks what you have done in it.
// STO.bad: the browser would not write. STO.mem: what it refused, so that it can still go in a file. STO.first: what was there when the game began. STO.after: the second copy (settings.js).
// An app around the game can bring its own place to keep things: window.tallowDisk, with the same three functions as localStorage
const STO=(k,v)=>{try{const D=window.tallowDisk||localStorage;if(v===undefined)return D.getItem(k);v===null?D.removeItem(k):D.setItem(k,v);STO.bad=0;STO.after?.()}catch(e){if(v!==undefined){STO.bad=1;STO.mem[k]=v}return null}};STO.mem={};STO.first=STO('tallow-meta');
const META=(()=>{let m={};try{m=JSON.parse(STO('tallow-meta')||'{}')}catch(e){}return{un:[],runs:0,wins:0,best:1,last:{},won:[],...m}})(),saveMeta=()=>saveMeta.off?.()||STO('tallow-meta',JSON.stringify(META));
// run f with chance fixed by a number, so it comes out the same every time
const seeded=(s,f)=>{const o=Math.random;let a=s>>>0;Math.random=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};try{return f()}finally{Math.random=o}};
let playing=false,snap0=null,base0=0,saveT=0;
const copy=o=>JSON.parse(JSON.stringify(o));
const markRegion=()=>{snap0=copy({pool:P.pool,gear:P.gear,bag:P.bag,boon:P.boon||{},risk:0})};
function saveRun(){if(!playing||!P||!P.floor||P.dev||P.yard||!snap0||me.dead||cere)return;const busy=cur&&cur.lock&&!cur.clear;
 STO('tallow-run',JSON.stringify({v:1,hero:H_().id,P,snap:snap0,hp:Math.max(1,Math.round(me.hp)),mp:Math.round(me.mp),t:Math.round(time),
  rooms:rooms.map(r=>(r.seen?1:0)+(r.clear&&!(r.bellRung&&r.lock&&!r.clear)?2:0)),at:busy?0:rooms.indexOf(cur),boss:!bossR.shut,
  stuff:stuff.slice(0,base0).map(s=>s.gone?1:s.use===null&&(!s.room||s.room.clear)?[s.t,s.out||0]:0),
  extra:stuff.slice(base0).filter(s=>s.ids&&s.use=='item').map(s=>[s.x,s.z,s.ids,s.price||0,s.life||0,s.tri||0]),spells:stuff.filter(s=>s.use=='spell').map(s=>[s.x,s.z,s.sp,s.price||0]),dealer:(q=>q&&[q.x,q.z])(stuff.find(s=>s.t=='dealer'&&!s.ghost))||null}))}
const savedRun=()=>{try{const d=JSON.parse(STO('tallow-run'));return d&&d.v==1&&d.P.v>=7&&HEROES.some(h=>h.id==d.hero)&&d.P.pool.concat(...Object.values(d.P.gear)).every(k=>IT[k])?d:null}catch(e){return null}};
const dropRun=()=>P?.dev||STO('tallow-run',null);
// before 13 the way home was a region of its own, and the Rendering House was the Counting House. Whoever was in one of those begins the Rendering House
const toWorks=d=>{const q=d.P,i=q.floor-1;q.v=13;q.bk={...q.bk,count:'chand',home:'you'};if(q.limit==8&&q.floor<7)q.limit=7;if(!['home','count','last'].includes(q.route[i]))return d;q.route[i]=i==q.limit-1?'wax':'count';return{...d,P:{...q,spS:0,late:null},rooms:[],stuff:[],extra:[],spells:[],dealer:null,boss:false,at:-1}};
function loadRun(d){if(d.P.v>=12&&d.P.v<13)d=toWorks(d);HERO=HEROES.findIndex(h=>h.id==d.hero);P={...d.P,...copy(d.snap)};
 // saved before the regions were opened up, or before every boss had its own arena: the ground is new, so begin this region again with everything you have
 if(d.P.v<12){d=toWorks(d);P.v=13;P.late=null;P.limit=d.P.limit;P.route=d.P.route;P.bk=d.P.bk;d={...d,P:{...d.P,v:13,spS:0},rooms:[],stuff:[],extra:[],spells:[],dealer:null,boss:false,at:-1}}begin(P);Object.assign(P,{pool:d.P.pool,gear:d.P.gear,bag:d.P.bag,straw:d.P.straw,sack:d.P.sack,boon:d.P.boon,risk:d.P.risk});
 rooms.forEach((r,i)=>{r.seen=!!(d.rooms[i]&1);if(d.rooms[i]&2)r.clear=true;if(r.seen)for(const p of r.dum||[])spawn('dummy',p[0],p[1])});
 d.stuff.forEach((q,i)=>{const s=stuff[i];if(!s||!q)return;if(q===1){if(s.t=='weak')openSecret(1);else{if(s.g)S.remove(s.g);s.g=null;s.use=null;s.ids=null;s.tri=0}s.gone=1;return}if(s.g)S.remove(s.g);Object.assign(s,{use:null,ids:null,pot:null,price:0,g:null,t:q[0],out:q[1]})});
 if(d.P.spS==d.P.floor)for(const s of stuff)if(s.use=='spell'){s.gone=1;s.use=null;S.remove(s.g);s.g=null}
 for(const[x,z,ids,price,life,tri]of d.extra){const s=addPed(x,z,price,{ids});if(life)s.life=life;if(tri)s.tri=tri}for(const[x,z,k,price]of d.spells||[])if(SPELL[k])addSpell(x,z,k,price);if(d.dealer)stuff.push({t:'dealer',x:d.dealer[0],z:d.dealer[1],r:.5,ry:.785});if(d.boss){for(const q of bossR.exits)for(let o=-1;o<2;o++)G[ix(...cellF(q.F,0,o))]=1;bossR.shut=false;signs();ahead()}
 const r=rooms[d.at];if(r&&r!=start&&r.seen&&r.clear){[me.x,me.z]=near1(r.cx+.5,r.cz+2.5);cur=r}redo();me.hp=Math.min(A.hpm,d.hp);me.mp=d.mp;time=d.t;later=later.filter(l=>!l.fn);talkT=3;herd();cam0();drawMap();build()}
for(const ev of['pagehide','beforeunload'])addEventListener(ev,saveRun);document.addEventListener('visibilitychange',()=>document.hidden&&saveRun());
// ---------- unlocking ----------
const open_h=i=>!HEROES[i].goal||META.un.includes(HEROES[i].id);
function unlock(id){if(P?.dev||META.un.includes(id))return;const i=HEROES.findIndex(h=>h.id==id);if(i<0)return;META.un.push(id);saveMeta();toast(i)}
let toastQ=[];function toast(i){toastQ.push(i);if(toastQ.length==1)nextToast()}
function nextToast(){const i=toastQ[0];if(i==null)return;const h=HEROES[i],o=$('toast');o.innerHTML=`<img src="${face_(i)}" alt=""><div><small>New character. ${h.goal}: done</small><b>${h.n}</b><span>${h.d}.</span><span class="how">Play as ${h.n} the next time you set out from the village.${FOLK[h.id]?'':' '+h.gear.map(k=>IT[k].n).join(' and ')+' can turn up on the road from now on.'}</span></div>`;o.hidden=false;SND.found(3);setTimeout(()=>{o.hidden=true;toastQ.shift();setTimeout(nextToast,300)},6800)}
// ---------- how much to draw ----------
// auto starts full and steps down if the picture cannot keep up. 0 full, 1 lighter, 2 lightest. Shadows are always
// redrawn every frame: skipping frames makes them stutter behind whoever casts them
let QS=STO('tallow-quality')||'auto',QL=0,qSum=0,qN=0,qBad=0;
const applyQ=()=>{const m=sun.shadow.map,s=[2048,1024,1024][QL];if(sun.shadow.mapSize.x!=s){sun.shadow.mapSize.set(s,s);if(m){m.dispose();sun.shadow.map=null}}fixAt=-9;size()};
const setQ=q=>{QS=q;STO('tallow-quality',q);QL=q=='light'?2:0;qSum=qN=qBad=0;applyQ()};
function watchQ(ms){if(QS!='auto'||panel||QL>1||document.hidden||ms>400)return;qSum+=ms;if(++qN<90)return;const a=qSum/qN;qSum=qN=0;if(a>23.5){if(++qBad>1){qBad=0;QL++;applyQ()}}else qBad=0}
