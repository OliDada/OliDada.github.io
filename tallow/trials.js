// Tallow: challenges. Each one puts a piece of gear or a spell on the road for good. What has been done is kept in
// META.tr. Until then lockedGear (grips.js) and spellPick (finds.js) leave the prize out.
// k is its name in the save, g the prize (sp: a spell), d what to do. boss: beating that boss is all it takes.
const TRIALS=[
 {k:'clean',sp:'hold',d:'Beat a boss without being hit'},
 {k:'bait',sp:'star',d:'Catch a boss out four times in one fight, using what stands around him'},
 {k:'crowd',sp:'hole',d:'Kill twelve enemies within three seconds'},
 {k:'clean5',sp:'many',d:'Beat five different bosses without being hit',n:5,of:()=>(META.cl||[]).length},
 {k:'eel',g:'rod2',d:'Beat Long Margaret',boss:1},
 {k:'btoad',g:'bellows',d:'Beat Mother Bottomless',boss:1},
 {k:'strong',g:'drum',d:'Beat the Strongest Man',boss:1},
 {k:'mill',g:'kiln',d:'Beat the Mill',boss:1},
 {k:'bigcap',g:'mossc',d:'Beat Grandfather Cap',boss:1},
 {k:'ferry',g:'anchor',d:'Beat the Ferryman',boss:1},
 {k:'yeti',g:'quilt',d:'Beat the One Nobody Built',boss:1},
 {k:'captain',g:'compass',d:'Beat the Captain',boss:1},
 {k:'jack',g:'gclock',d:'Beat the Man in the Clock',boss:1},
 {k:'clog',g:'waxed',d:'Beat the Blockage',boss:1},
 {k:'hornet',g:'hive',d:'Beat Her Majesty',boss:1},
 {k:'mirror',g:'iris',d:'Make Aunt Iris look at herself'},
 {k:'parry',g:'twin',d:'Against You, This Morning: dodge the third blow in a row at the last moment'},
 {k:'late',g:'ghosts',d:'Twelve perfect dodges in one region'},
 {k:'rich',g:'magpie',d:'Carry 1000 gold at once'},
 {k:'dry',g:'teapot',d:'Beat four bosses in one journey without drinking a potion in their region'},
 {k:'light',g:'bucket',d:'Reach the fourth region wearing four pieces or fewer'},
 {k:'crea',g:'wish',d:'Wear six of one family'},
 {k:'fast',g:'hare',d:'Finish a journey in under forty minutes'},
 {k:'all12',g:'glass',d:'Catch out twelve different bosses with their own arena',n:12,of:()=>(META.ct||[]).length}];
META.tr=META.tr||[];
const didTrial=k=>META.tr.includes(k);
// what you had already managed before there were challenges counts
for(const t of TRIALS)if(!didTrial(t.k)&&(t.boss&&META.won.includes(t.k)||t.k=='crea'&&(META.crea||[]).length))META.tr.push(t.k);saveMeta();
{const l0=lockedGear;lockedGear=()=>{const o=l0(),mine=H_().gear;for(const t of TRIALS)if(t.g&&!didTrial(t.k)&&!mine.includes(t.g))o.add(t.g);return o};
 const s0=spellPick;spellPick=function(){const no=TRIALS.filter(t=>t.sp&&!didTrial(t.k)).map(t=>t.sp),had=P.spSeen||[];if(Object.keys(SPELL).filter(k=>!no.includes(k)&&k!=P.spell&&!had.includes(k)).length==0)P.spSeen=[];P.spSeen=[...new Set([...(P.spSeen||[]),...no])];const k=s0();if(no.includes(k)){const L=Object.keys(SPELL).filter(q=>!no.includes(q)&&q!=P.spell);const q=pick(L);P.spSeen=[q];return q}P.spSeen=P.spSeen.filter(q=>!no.includes(q));return k}}
const trialPic=t=>t.sp?spellIcon(t.sp):pic(t.g),prizeOf=t=>t.sp?SPELL[t.sp]:IT[t.g];
function trial(k){if(didTrial(k)||!playing||P.dev)return;const t=TRIALS.find(t=>t.k==k);META.tr.push(k);saveMeta();if(t.g&&P.pool&&!P.pool.includes(t.g)&&!worn().includes(t.g)&&!P.bag.some(b=>b.ids.includes(t.g)))P.pool.splice(Math.random()*P.pool.length|0,0,t.g);toast(t)}
// the same card that tells you about a new companion
{const n0=nextToast;nextToast=function(){const t=toastQ[0];if(t==null||typeof t=='number')return n0();const o=$('toast'),q=prizeOf(t);o.innerHTML=`${trialPic(t)}<div><small>Challenge done: ${t.d[0].toLowerCase()+t.d.slice(1)}</small><b>${q.n}</b><span>${q.d}.</span><span class="how">${t.sp?'A new spell. It can turn up':'New gear: '+({weapon:'a weapon',helm:'a hat',body:'a coat',hands:'gloves',boots:'boots',charm:'a charm'})[q.t]+'. You can find it'} on the road from now on.</span></div>`;o.hidden=false;SND.found(3);setTimeout(()=>{o.hidden=true;toastQ.shift();setTimeout(nextToast,300)},6800)}}
// ---------- keeping an eye on things ----------
let bout=null,killT=[],lateN=[0,0];
const caughtOut=e=>{if(!bout||bout.e!=e)return;bout.n++;if(bout.n>=4)trial('bait');META.ct=META.ct||[];if(!META.ct.includes(e.k)){META.ct.push(e.k);saveMeta()}if(META.ct.length>=12)trial('all12');if(e.k=='bloom')trial('mirror')};
{const i0=itemStep;itemStep=function(dt){i0(dt);if(!playing||!P)return;P.tm=(P.tm??time)+dt;const e=bossR&&bossR.shut&&cur==bossR?E.find(e=>e.b.boss&&e.hp>0):null;if(e&&(!bout||bout.e!=e))bout={e,n:0,hit:0,seen:0};
  if(e&&e.open_>time&&e.openT>=3.25&&bout.seen!=e.open_){bout.seen=e.open_;if(!/Dizzy|Mind/.test(e.openW||''))caughtOut(e)}
  if(e&&e.k=='you'&&e.openW=='You knew that one'&&e.open_>time)trial('parry');
  if(P.kills>(P.kSeen||0)){for(let i=P.kSeen||0;i<Math.min(P.kills,(P.kSeen||0)+40);i++)killT.push(time);P.kSeen=P.kills;killT=killT.filter(t=>time-t<3&&t<=time);if(killT.length>=12)trial('crowd')}
  if(P.gold>=1000)trial('rich');if(A.crea)trial('crea');if(P.floor==4&&!P.lt_&&cur){P.lt_=1;if(worn().length<=4)trial('light')}};
 const h0=hurt;hurt=function(v){const h=me.hp,p=me.pdT;h0(v);if(bout&&me.hp<h)bout.hit=1;if(me.pdT!=p&&me.pdT==time){if(lateN[0]!=P.floor)lateN=[P.floor,0];if(++lateN[1]>=12)trial('late')}};
 const b0=bossDown;bossDown=function(e){const b=bout&&bout.e==e?bout:null;b0(e);const t=TRIALS.find(t=>t.k==e.k&&t.boss);if(t)trial(t.k);if(b&&!b.hit){trial('clean');META.cl=META.cl||[];if(!META.cl.includes(e.k)){META.cl.push(e.k);saveMeta()}if(META.cl.length>=5)trial('clean5')}if(P.drank!=P.floor){P.dry=(P.dry||0)+1;if(P.dry>=4)trial('dry')}bout=null};
 const w0=won;won=function(){if(!won.busy&&P.tm<2400)trial('fast');return w0()}}
// ---------- the list ----------
const trialsHTML=()=>{const n=TRIALS.filter(t=>didTrial(t.k)).length;return`<h2>Challenges</h2><p class="lead">${n} of ${TRIALS.length} done. Each one puts something new on the road.</p><div class="trl">${[...TRIALS].sort((a,b)=>didTrial(a.k)-didTrial(b.k)).map(t=>{const d=didTrial(t.k),q=prizeOf(t);return`<div class="tr${d?' ok':''}"><i>${trialPic(t)}</i><div><b>${d?q.n:t.sp?'A spell':'A '+({weapon:'weapon',helm:'hat',body:'coat',hands:'pair of gloves',boots:'pair of boots',charm:'charm'})[q.t]}</b><p>${t.d}${t.n&&!d?` <u>${Math.min(t.n,t.of())} of ${t.n}</u>`:''}</p></div></div>`}).join('')}</div>`};
{const t0=titleUI;titleUI=function(q){t0(q);if(MN.st!='title')return;const b=document.createElement('button');b.className='go alt';b.id='trb';b.textContent='Challenges';$('how').before(b);b.onclick=()=>{const c=$('mnc'),old=[...c.children];wakeSnd();const d=document.createElement('div');d.id='mnh';d.innerHTML=trialsHTML()+'<button class="go">Back</button>';for(const o of old)o.hidden=true;c.append(d);d.querySelector('.go').onclick=()=>{d.remove();for(const o of old)o.hidden=false};d.querySelector('.go').focus({preventScroll:true})}}}
const trialBtn=()=>{$('ptr').onclick=()=>{open_('pause',trialsHTML()+'<div class="two"><button class="go">Back</button></div>');$('pause').querySelector('.go').onclick=()=>{shut();pause()}}};
