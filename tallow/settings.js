// Tallow: settings, and looking after what is saved. One screen, from the title and from the pause menu. Everything on it is
// remembered (tallow-set). Saves live in the browser (save.js), are copied to a second place in it, and can be put in a file.
const SET=(()=>{let s={};try{s=JSON.parse(STO('tallow-set')||'{}')||{}}catch(e){}const n=(v,d)=>Number.isFinite(v)?clamp(Math.round(v),0,10):d;return{fx:n(s.fx,10),mu:n(s.mu,10),shake:typeof s.shake=='boolean'?s.shake:null,keys:s.keys&&typeof s.keys=='object'?s.keys:{}}})();
const saveSet=()=>STO('tallow-set',JSON.stringify(SET)),loud=n=>Math.pow(n/10,1.5);
if(SET.shake!=null)noShake=!SET.shake;setFx(loud(SET.fx));window.tallowVol_=loud(SET.mu);
// ---------- keys ----------
// the game only ever hears the keys it was made with. A key you have chosen is turned into one of those on its way in (trKey)
const ACTS=[['up','Walk up','w'],['left','Walk left','a'],['down','Walk down','s'],['right','Walk right','d'],['dash','Dodge',' '],['leap','Ability, and mount','shift'],['spell','Spell','r'],['potion','Potion','q'],['use','Pick up, talk','e'],['bag','Gear','tab'],['att','Attack, as well as the mouse','#att',''],['rmb','Second attack, as well as the mouse','#rmb','']];
const NOKEY=/^(escape|enter|meta|control|alt|altgraph|capslock|contextmenu|dead|unidentified|process|f\d+|[+=0-]|p)$/,keyOf=a=>typeof SET.keys[a[0]]=='string'?SET.keys[a[0]]:a[3]??a[2];
const keyName=k=>!k?'None':({' ':'Space',shift:'Shift',tab:'Tab',arrowup:'Up arrow',arrowdown:'Down arrow',arrowleft:'Left arrow',arrowright:'Right arrow',backspace:'Backspace',delete:'Delete'}[k]||(k.length==1?k.toUpperCase():k[0].toUpperCase()+k.slice(1)));
let KMAP={};
function keysNow(){for(const id in SET.keys){const a=ACTS.find(a=>a[0]==id),k=SET.keys[id];if(!a||typeof k!='string'||k.length>12||k&&NOKEY.test(k)||/[<>"&]/.test(k))delete SET.keys[id]}
 KMAP={};for(const a of ACTS)if(a[2][0]!='#'&&keyOf(a)!=a[2])KMAP[a[2]]='';for(const a of ACTS)if(keyOf(a))KMAP[keyOf(a)]=a[2];
 for(const[id,k]of[['leap','leap'],['spell','spell'],['dash','dash'],['potion','potion'],['alt','potion'],['use','use'],['bag','bag']])KEYS.mouse[id]=keyName(keyOf(ACTS.find(a=>a[0]==k)));
 const m=ACTS.slice(0,4).map(a=>keyName(keyOf(a)));movK=m.every(k=>k.length==1)?m.join(''):m.join(', ');labelKeys()}
trKey=k=>KMAP[k]??k;keysNow();
// give an action a key. Whoever had it before gets the old one in return, so nothing is ever left without
function setKey(id,k){const a=ACTS.find(a=>a[0]==id),old=keyOf(a),b=ACTS.find(q=>q!=a&&keyOf(q)==k);if(b)SET.keys[b[0]]=old;SET.keys[id]=k;for(const k_ in K)K[k_]=0;keysNow();saveSet()}
// ---------- the second copy ----------
// the same browser, another drawer. If the first one is empty or broken when the game starts, this one is put back
const KEPT=['tallow-meta','tallow-run','tallow-pairs','tallow-coin','tallow-hero','tallow-told','tallow-set','tallow-zoom','tallow-quality','tallow-chair'];
const keepAll=()=>Object.fromEntries(KEPT.map(k=>[k,STO.bad&&k in STO.mem?STO.mem[k]:STO(k)]).filter(q=>q[1]!=null));
const isMeta=s=>{try{const m=JSON.parse(s);return!!m&&typeof m=='object'&&Array.isArray(m.un)}catch(e){return false}};
const drawer=(mode,f)=>new Promise((ok,no)=>{const r=indexedDB.open('tallow',1);r.onupgradeneeded=()=>r.result.createObjectStore('s');r.onerror=()=>no(r.error);r.onsuccess=()=>{const d=r.result,t=d.transaction('s',mode),q=f(t.objectStore('s'));t.oncomplete=()=>{ok(q.result);d.close()};t.onerror=t.onabort=()=>{no(t.error);d.close()}}});
let drawT=0;
(async()=>{if(window.tallowDisk)return;try{const c=await drawer('readonly',s=>s.get('all'));if(!isMeta(STO.first)&&c&&isMeta(c['tallow-meta'])&&!sessionStorage.getItem('tallow-back')){sessionStorage.setItem('tallow-back','1');putBack(c);return}
 STO.after=()=>{clearTimeout(drawT);drawT=setTimeout(()=>{if(!P?.dev)drawer('readwrite',s=>s.put(keepAll(),'all')).catch(()=>{})},700)};if(isMeta(STO('tallow-meta')))STO.after()}catch(e){}})();
// ask the browser not to throw it away when it is short of room. Firefox puts the question to you, so there it waits until you save a file
const holdOn=()=>navigator.storage?.persist?.().catch(()=>false);if(META.runs>0&&!/firefox/i.test(navigator.userAgent))holdOn();
function putBack(d){playing=false;saveMeta.off=()=>true;STO.after=null;for(const k of KEPT)STO(k,d[k]??null);location.reload()}
// ---------- a file ----------
function toFile(){saveMeta();saveRun();holdOn();const b=new Blob([JSON.stringify({game:'tallow',v:1,at:new Date().toISOString(),data:keepAll()})],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=`tallow-save-${new Date().toISOString().slice(0,10)}.json`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),9000)}
// a file can come from anywhere, and names out of a save end up on the page: nothing that looks like markup gets in
const clean_=v=>typeof v=='string'?!/[<>"&]/.test(v)&&v.length<400:v===null||typeof v!='object'||Object.entries(v).every(([k,q])=>clean_(k)&&clean_(q));
function readFile(txt){let f;try{f=JSON.parse(txt)}catch(e){return null}if(f?.game!='tallow'||!f.data||typeof f.data!='object'||!isMeta(f.data['tallow-meta']))return null;const d={};
 for(const k of KEPT){const s=f.data[k];if(s==null)continue;if(typeof s!='string')return null;let v=s;try{v=JSON.parse(s)}catch(e){}if(!clean_(v))return null;d[k]=s}
 const m=JSON.parse(d['tallow-meta']);return{d,at:new Date(f.at),n:HEROES.filter(h=>!h.goal||m.un.includes(h.id)).length,w:Number(m.wins)||0,run:!!d['tallow-run']}}
// ---------- the screen ----------
const fstep_=(id,n,v,max)=>`<div class="sr"><b>${n}</b><span class="stp"><button data-s="${id}" data-d="-1" aria-label="${n}, less">&minus;</button><span class="pips" data-p="${id}" role="img" aria-label="${v} of ${max}">${Array.from({length:max},(_,i)=>`<i class="${i<v?'on':''}"></i>`).join('')}</span><button data-s="${id}" data-d="1" aria-label="${n}, more">+</button></span></div>`;
const pick2=(id,n,L,v)=>`<div class="sr"><b>${n}</b><span class="seg">${L.map(([k,t])=>`<button data-c="${id}" data-v="${k}" aria-pressed="${k===v}">${t}</button>`).join('')}</span></div>`;
const zoomV=()=>clamp(Math.round((zoomT-.8)/.2)+1,1,10),musicV=()=>window.tallowMusic?.on===false?0:SET.mu;
let wait=null; // a key is being asked for
function settingsUI(from,note=''){const o=$('sett'),top=o.hidden?0:o.scrollTop;
 const hands=matchMedia('(pointer:coarse)').matches&&mode=='touch';
 o.innerHTML=`<div><div class="sh"><h2>Settings</h2><button class="go" id="sx">Back</button></div><div class="sg"><section><h3>Sound</h3>${fstep_('fx','Effects',SET.fx,10)}${fstep_('mu','Music',musicV(),10)}
 <h3>Picture</h3>${fstep_('zoom','Zoom',zoomV(),10)}${pick2('q','Detail',[['auto','Auto'],['full','Full'],['light','Light']],QS)}${pick2('shake','Shaking',[['1','On'],['0','Off']],noShake?'0':'1')}${document.fullscreenEnabled?pick2('full','Full screen',[['1','On'],['0','Off']],document.fullscreenElement?'1':'0'):''}
 <h3>Your progress</h3><p class="hint">${STO.bad?'This browser is not letting the game save. Save to a file before you leave, or you will start over next time.':'It is saved in this browser as you go. A file keeps it safe if the browser is cleared, and moves it to another computer or phone.'}</p><div class="two"><button id="sf">Save to a file</button><button id="sl">Load from a file</button></div><div id="stm" aria-live="polite">${note}</div></section>
 ${hands?'':`<section><h3>Keys</h3><div class="ks">${ACTS.map(a=>`<div class="sr"><b>${a[1]}</b><button data-k="${a[0]}" aria-label="${a[1]}: ${keyName(keyOf(a))}. Change">${keyName(keyOf(a))}</button></div>`).join('')}</div><button id="sd">Put the keys back</button></section>`}</div></div>`;
 for(const q of document.querySelectorAll('.over'))q.hidden=q!=o;o.classList.toggle('t',from=='title');o.hidden=false;o.scrollTop=top;panel=true;tallowMusic_('quiet',false);
 const again=(sel,n='')=>{settingsUI(from,n);(sel&&o.querySelector(sel))?.focus({preventScroll:true})},say=t=>$('stm').innerHTML=t?`<p>${t}</p>`:'';
 const put=(id,v)=>{v=clamp(v,0,10);if(id=='fx'){SET.fx=v;setFx(loud(v));SND.item()}else if(id=='mu'){SET.mu=v;window.tallowVol_=loud(v);tallowMusic_('volume',loud(v));if((v>0)!=(window.tallowMusic?.on!==false))tallowMusic_('toggle',v>0)}else{zoomTo(.8+(Math.max(1,v)-1)*.2);if(!MN.st){zoomK=zoomT;setPP()}}saveSet()},now=id=>id=='fx'?SET.fx:id=='mu'?musicV():zoomV();
 for(const b of o.querySelectorAll('[data-s]'))b.onclick=()=>{put(b.dataset.s,now(b.dataset.s)+ +b.dataset.d);again(`[data-s="${b.dataset.s}"][data-d="${b.dataset.d}"]`)};
 for(const p of o.querySelectorAll('[data-p]')){const id=p.dataset.p,at=e=>{const r=p.getBoundingClientRect(),v=clamp(Math.ceil((e.clientX-r.left)/r.width*10),0,10);if(v!=now(id)){put(id,v);[...p.children].forEach((i,n)=>i.className=n<now(id)?'on':'')}};p.onpointerdown=e=>{p.setPointerCapture(e.pointerId);at(e)};p.onpointermove=e=>{if(p.hasPointerCapture(e.pointerId))at(e)}}
 for(const b of o.querySelectorAll('[data-c]'))b.onclick=()=>{const v=b.dataset.v,c=b.dataset.c;if(c=='q')setQ(v);if(c=='shake'){SET.shake=v=='1';noShake=!SET.shake;saveSet();if(SET.shake)shake(.3)}const sel=`[data-c="${c}"][data-v="${v}"]`;if(c=='full'){Promise.resolve(v=='1'?document.documentElement.requestFullscreen():document.fullscreenElement&&document.exitFullscreen()).catch(()=>{}).then(()=>!o.hidden&&again(sel))}else again(sel)};
 for(const b of o.querySelectorAll('[data-k]'))b.onclick=()=>{if(wait)wait(null);b.textContent='Press a key';b.classList.add('ask');
  const key=e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)wait(e.key.toLowerCase())},off=()=>wait&&wait(null);
  wait=k=>{wait=null;removeEventListener('keydown',key,true);removeEventListener('pointerdown',off,true);if($('sett').hidden)return;const sel=`[data-k="${b.dataset.k}"]`;if(k&&k!='escape'&&!NOKEY.test(k)&&!/[<>"&]/.test(k)){setKey(b.dataset.k,k);again(sel)}else if(k&&k!='escape'){again(sel);const q=o.querySelector(sel);q.textContent='Not that one';setTimeout(()=>q.isConnected&&!q.classList.contains('ask')&&(q.textContent=keyName(keyOf(ACTS.find(a=>a[0]==b.dataset.k)))),1100)}else{b.textContent=keyName(keyOf(ACTS.find(a=>a[0]==b.dataset.k)));b.classList.remove('ask')}};
  addEventListener('keydown',key,true);addEventListener('pointerdown',off,true)};
 if($('sd'))$('sd').onclick=()=>{SET.keys={};keysNow();saveSet();again('#sd')};
 $('sf').onclick=()=>{toFile();say('Saved. Look among your downloads.')};
 $('sl').onclick=()=>{const i=document.createElement('input');i.type='file';i.accept='.json,application/json';i.onchange=async()=>{const f=i.files[0];if(!f)return;const r=f.size<3e6?readFile(await f.text()):null;if(!r){say('That is not a Tallow save, or it is damaged. Nothing was changed.');return}
   say(`From ${isNaN(r.at)?'some time ago':r.at.toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})}: ${r.n} of ${HEROES.length} people${r.w?`, ${r.w} finished ${r.w==1?'journey':'journeys'}`:''}${r.run?', and one under way':''}. It takes the place of everything you have here.`);const d=document.createElement('div');d.className='two';d.innerHTML='<button id="sy">Load it</button><button id="sn">Leave it</button>';$('stm').append(d);d.scrollIntoView({block:'nearest'});$('sy').onclick=()=>putBack(r.d);$('sn').onclick=()=>say('')};i.click()};
 $('sx').onclick=()=>{if(wait)wait(null);mnPad=1;o.hidden=true;if(from=='pause'){shut();pause()}else{$('title').hidden=false;$('sets')?.focus({preventScroll:true})}}}
addEventListener('keydown',e=>{if(e.key=='Escape'&&!wait&&!$('sett').hidden&&!e.defaultPrevented){e.preventDefault();e.stopImmediatePropagation();$('sx').click()}},true);
document.addEventListener('fullscreenchange',()=>{if(!$('sett').hidden)for(const b of $('sett').querySelectorAll('[data-c=full]'))b.setAttribute('aria-pressed',String((b.dataset.v=='1')==!!document.fullscreenElement))});
