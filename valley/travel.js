/* Going back somewhere you have already been.
   Every place you reach is remembered and ringed on the map. Click it and you are taken there: the hours pass, and now and then something
   on the road stops you half way. New places always have to be walked to the first time. Saved under `known`. */
(function(){
'use strict';
const V=window.__valley,G=V&&V.GAME;if(!V||!G||!G.qa||!V.WD||!V.wmap)return;
const Q=G.qa,P=V.P,S=()=>G.state();
const PLACES=[{id:'village',name:'The Village',x:V.V[0],z:V.V[1],r:46,stand:'meadow'},{id:'castle',name:'The Castle',x:V.GATEW.x,z:V.GATEW.z,r:60},{id:'inn',name:'The Inn',x:V.INN[0],z:V.INN[1],r:36},{id:'lake',name:'Lake Town',x:V.TOWN_C[0],z:V.TOWN_C[1],r:80},
 {id:'stones',name:'The stone circle',x:500,z:-300,r:34},{id:'wenna',name:'Wenna’s cottage',x:642,z:-250,r:36}]
 .concat(V.WD.places.filter(p=>p.kind!=='region'&&p.kind!=='blight').map(p=>({id:p.id,name:p.name,x:p.x,z:p.z,r:(p.r||30)+(p.kind==='town'?0:25)})));
const known=()=>{const s=S();if(!s.known){s.known={};
  // an older save: you have been where the story says you have been
  const st=s.story&&s.story.stage,i=['road','start','tell','ashford','aldous','clues','report','wenna','king2','end'].indexOf(st);
  if(i>=1){s.known.camp=1;}if(i>=3){s.known.village=1;s.known.castle=1;}if(i>=4){s.known.ashford=1;s.known.stones=1;}if(i>=8)s.known.wenna=1;}return s.known;};
// where you arrive: the nearest open point of a road to the middle of the place
function arrive(p){let best=null;for(const k in V.roads)for(const q of V.roads[k]){const d=Math.hypot(q[0]-p.x,q[1]-p.z);if((!best||d<best[0])&&V.allowed(q[0],q[1])&&!V.wallHit(q[0],q[1],.6)&&V.floorH(q[0],q[1])<-1e8)best=[d,q[0],q[1]];}return best&&best[0]<p.r+90?best:null;}
const fade=document.createElement('div');fade.style.cssText='position:fixed;inset:0;background:#0b0a10;opacity:0;pointer-events:none;transition:opacity .5s;z-index:60;display:flex;align-items:center;justify-content:center;color:#f0e6cf;font:italic 1.4rem Georgia,serif;text-align:center;padding:2rem';document.body.appendChild(fade);
const ask=document.createElement('div');ask.style.cssText='position:absolute;left:50%;bottom:22px;transform:translateX(-50%);display:none;gap:.7rem;align-items:center;background:#f0e2bc;color:#2e1c10;border:2px solid #5a4028;padding:.55rem .8rem;font:1.05rem Georgia,serif;box-shadow:0 4px 16px rgba(0,0,0,.5);white-space:nowrap;max-width:92vw';
const BTN='font:inherit;margin:0;padding:.35rem .8rem;border:1px solid #5a4028;cursor:pointer;min-height:38px;touch-action:manipulation;';
ask.innerHTML='<span></span><button type="button" data-go="1" style="'+BTN+'background:#7c2419;color:#f3e3bb">Go</button><button type="button" style="'+BTN+'background:none;color:#2e1c10">Stay</button>';
const wrap=document.getElementById('wmap'),frame=wrap&&wrap.querySelector('.frame'),cv=wrap&&wrap.querySelector('canvas');if(!cv)return;(frame||wrap).appendChild(ask);
let shown=[],pick=null,busy=false,since=0;
const reason=()=>S().jailed?'Not from in here.':Q.bounty()>0?'Not with the watch looking for you.':G.foes&&G.foes.some(f=>f.angry&&!f.dead&&!f.gone&&Math.hypot(f.x-P.x,f.z-P.z)<60)?'Not with something on your heels.':G.story&&G.story.data().stage==='road'?'Not yet. The others are counting on you.':'';
const hours=d=>{const h=d/5.5/V.DN.len*24;return h<1.5?'about an hour':h<12?'about '+Math.round(h)+' hours':'most of a day';};
function offer(p){pick=p;const d=Math.hypot(p.x-P.x,p.z-P.z),why=reason(),go=ask.querySelector('[data-go]');ask.style.display='flex';
 if(d<p.r+20){ask.firstChild.textContent='You are already at '+p.name.replace(/^The /,'the ')+'.';go.style.display='none';}
 else if(why){ask.firstChild.textContent=why;go.style.display='none';}
 else{ask.firstChild.textContent='Go back to '+p.name.replace(/^The /,'the ')+'? It takes '+hours(d*1.25)+'.';go.style.display='';}}
ask.addEventListener('click',e=>{const b=e.target.closest('button');e.stopPropagation();if(!b)return;const p=pick;ask.style.display='none';pick=null;if(b.dataset.go&&p)travel(p);});
for(const ev of ['pointerdown','pointerup','wheel'])ask.addEventListener(ev,e=>e.stopPropagation());
let down=null;
cv.addEventListener('pointerdown',e=>{down=[e.clientX,e.clientY];});
cv.addEventListener('pointerup',e=>{if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>7){down=null;return;}down=null;const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;let b=null,bd=V.coarse?34:24;for(const [p,px,py] of shown){const d=Math.hypot(px-x,py-y);if(d<bd){bd=d;b=p;}}if(b)offer(b);else{ask.style.display='none';pick=null;}});
const marks0=G.mapMarks;
G.mapMarks=function(g,proj,fs,W,H){const k=known();shown=[];for(const p of PLACES){if(!k[p.id])continue;const [x,y]=proj(p.x,p.z);shown.push([p,x,y]);const on=pick===p,r=Math.max(6,fs*.5)*(on?1.35:1);g.beginPath();g.arc(x,y,r,0,6.283);g.fillStyle=on?'#7c2419':'rgba(243,227,187,.95)';g.fill();g.lineWidth=2.5;g.strokeStyle='#7c2419';g.stroke();}
 if(marks0)marks0(g,proj,fs,W,H);
 const t='○  been there: '+(V.coarse?'tap':'click')+' to go back';g.textAlign='left';g.font='italic '+fs+'px "IM Fell English",Georgia,serif';g.lineWidth=3;g.strokeStyle='rgba(236,222,186,.9)';g.strokeText(t,fs,H-fs*2.7);g.fillStyle='#2e1c10';g.fillText(t,fs,H-fs*2.7);};
function put(x,z,yaw){P.x=x;P.z=z;P.air=false;P.vy=0;P.y=V.groundH(x,z);if(yaw!==undefined)P.yaw=yaw;P.pitch=.03;}
function travel(p,quick){if(busy)return false;const a=arrive(p);if(!a)return false;busy=true;const x0=P.x,z0=P.z,d=Math.hypot(a[1]-x0,a[2]-z0);
 let stop=null;since++;if(d>420&&since>=2&&Math.random()<.4){let b=null;const mx=x0+(a[1]-x0)*.55,mz=z0+(a[2]-z0)*.55;for(const r of V.WD.roads){if(r.id[0]==='_')continue;const R=V.roads[r.id];for(let i=24;i<R.length-24;i+=4){const q=R[i],e=Math.hypot(q[0]-mx,q[1]-mz);if((!b||e<b[0])&&V.allowed(q[0],q[1])&&!V.wallHit(q[0],q[1],1)&&!PLACES.some(w=>Math.hypot(w.x-q[0],w.z-q[1])<w.r+50))b=[e,q[0],q[1],R[i+3]];}}if(b&&b[0]<320){stop=b;since=0;}}
 V.wmap.show(false);G.modal=true;for(const k in V.keys)V.keys[k]=false;fade.textContent=stop?'You set out for '+p.name.replace(/^The /,'the ')+'…':'';fade.style.opacity=1;
 setTimeout(()=>{V.DN.tod=(V.DN.tod+d*1.25*(stop?.55:1)/5.5/V.DN.len)%1;
   if(stop)put(stop[1],stop[2],Math.atan2(-(stop[3][0]-stop[1]),-(stop[3][1]-stop[2])));else put(a[1],a[2],Math.atan2(-(p.x-a[1]),-(p.z-a[2])));
   Q.save();fade.style.opacity=0;fade.textContent='';G.modal=false;busy=false;
   if(stop){V.say('On the road','Something ahead.');if(window.__enc&&!window.__enc.EV)window.__enc.start();}else V.say(p.name,'');},quick?0:900);return true;}
let t=0;const tick0=G.tick;
G.tick=function(dt,T){tick0(dt,T);if(!V.started)return;if(!V.wmap.isOpen()&&ask.style.display!=='none'){ask.style.display='none';pick=null;}
 t-=dt;if(t>0||G.cine)return;t=.5;const k=known();for(const p of PLACES)if(!k[p.id]&&Math.hypot(p.x-P.x,p.z-P.z)<p.r+6){k[p.id]=1;V.say(p.name,/^(shrine|look)/.test(p.id)?'':'You have found it. It is on your map now.');if(Object.keys(k).length===2)Q.tell('scroll',V.coarse?'Places you have reached are ringed on your map. Tap one to go back.':'Places you have reached are ringed on your map (M). Click one to go back.');Q.save();}};
G.travel={known,places:PLACES,go:travel,arrive,reason};
})();
