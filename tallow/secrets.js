// Tallow: things that make one region differ from the next. A clearing hidden behind thin growth (SEC), a twist some
// regions have (TWIST), and the stone that makes a region harder and richer (risk).
// Saved journeys from before this existed (P.v below 5) are left exactly as they were.
// ---------- the hidden clearing ----------
// It is always behind a tall edge, up and away from you, and packed with growth. Three blows on the thin spot clear it.
let sec=null;
const COVER=()=>['house','plank','shelf','page','brick','pane'].includes(TH.wall)?'rubble':'thick';
PROP.thick=bake(grp(g=>{foliage(g,[[0,.5,0,.68],[.5,.4,.3,.48],[-.5,.42,.2,.5],[.1,1.15,-.1,.55],[-.3,.95,-.38,.46]],G3,8,.95);for(let i=0;i<4;i++){const a=i*2.4,o=mesh(cyl(.035,.06,1.3,5),mat('#7a6a5a'),Math.sin(a)*.6,.85,Math.cos(a)*.55,g);o.rotation.set(Math.cos(a)*.7,0,-Math.sin(a)*.7)}}),110);
PROP.rubble=bake(heapB(),110);
LIVE_.push('thick','rubble');
// called while the region is planned: find a place for it beside a clearing
function planSecret(L,corr,okB){sec=null;if(!(P.v>=5))return;const H=L.filter(r=>['fight','elite','shrine'].includes(r.type)),b=mk('secret');for(let g=0;g<260;g++){const a=pick(H),dx=Math.random()<.5?-1:0,dz=dx?0:-1,gap=2,h=1,sa=dx?a.d:a.w,m=(dx?a.z:a.x)+4+(Math.random()*(sa-8)|0);
  if(dx){b.x=a.x-gap-b.w;b.z=m-4}else{b.z=a.z-gap-b.d;b.x=m-4}if(!okB(b))continue;const c=corr(a,b,dx,m,h);if(L.some(r=>r!=a&&(lap(r,b.x,b.z,b.w,b.d,5)||lap(r,c.x,c.z,c.w,c.d,3)))||links.some(q=>lap(q.c,b.x,b.z,b.w,b.d,3)||lap(q.c,c.x,c.z,c.w,c.d,3)))continue;
  b.dep=a.dep+1;L.push(b);sec={a,b,l:{a,b,dx,dz,m,h,gap,k:'mouth',c,sec:1},open:0,hits:3,doors:[],cells:[],cover:[],t:0};return}}
// what is in it, chosen when the region is furnished
function fillSecret(){if(!sec)return;const r=sec.b,c=(x,z)=>inC(r,x,z),n0=stuff.length,u=Math.random();if(u<.4)trio(...c(0,-.6),{luck:4,min:2});else if(u<.75){addPed(...c(-1.7,-.4),0,{luck:2,min:1});addPed(...c(1.7,-.4),0,{pot:1})}else for(const x of[-2,0,2])stuff.push({t:'chest',x:r.cx+.5+x,z:r.cz-.4,r:.6,ry:0,use:'chest',price:0,far:1,purse:1});
 for(const s of stuff.slice(n0))s.hid=1;const[p,m,l]=[sec.p,sec.l.m,sec.l];sec.x=(l.dx?p:m)+.5;sec.z=(l.dx?m:p)+.5;stuff.push({t:'weak',x:sec.x,z:sec.z,r:0,room:r});
 for(let z=0;z<r.d;z++)for(let x=0;x<r.w;x++)if(r.m[z*r.w+x]&&(x+z)%2==0)sec.cover.push([r.x+x+.5,r.z+z+.5,1.12]);for(const[x,z]of sec.cells)sec.cover.push([x+.5,z+.5,.92]);for(const q of sec.cover){q.push(rnd(TAU),Math.hypot(q[0]-sec.x,q[1]-sec.z)*.05,rnd(1.1,.9))}}
function hitWeak(x,z,r){if(!sec||sec.open||sec.cd>time||Math.hypot(x-sec.x,z-sec.z)>r+1.25)return;sec.cd=time+.18;sec.sh=.3;sec.hits--;SND.wood();spray(sec.x,1,sec.z,pick(TH.leaf),14,5,.17,1.1);if(sec.hits<=0)openSecret()}
function openSecret(quiet){const{a,b,l}=sec;if(sec.open)return;sec.open=1;sec.t=quiet?9:0;for(const s of stuff){if(s.t=='weak')s.gone=1;delete s.hid}for(const[x,z]of sec.cells)G[ix(x,z)]=1;links.push(l);a.ln.push(b);b.ln.push(a);a.doors.push(sec.doors[0]);b.doors.push(sec.doors[1]);if(a.lock&&!a.clear)gateCells(a,1);flow=null;cellK=-1;drawMap();if(quiet)return;SND.solve();SND.boom();shake(.45);slowT=Math.max(slowT,.2);META.sec=(META.sec||0)+1;saveMeta();later.push({t:.6,fn:saveRun})}
function drawCover(t){if(!sec)return;const dt=sec.lt?Math.min(.05,t-sec.lt):0;sec.lt=t;if(sec.open)sec.t+=dt;if(sec.open&&sec.t>1.6||Math.abs(sec.x-me.x)>32||Math.abs(sec.z-me.z)>32)return;sec.sh=Math.max(0,(sec.sh||0)-dt);const c=sec.col||(sec.col=['house','plank','shelf','page','brick','pane'].includes(TH.wall)?[new T.Color(TH.stone[0]),new T.Color(TH.stone[2])]:[new T.Color(TH.cap),new T.Color(TH.leaf[2])]),P_=PROP[COVER()];
 sec.cover.forEach((q,i)=>{const k=sec.open?1-clamp((sec.t-q[4])/.3,0,1):1;if(k<=0){if(!q.done){q.done=1;spray(q[0],.8,q[1],pick(TH.leaf),5,4,.17,1.2)}return}const w=sec.sh*.25*Math.sin(t*60+i),lane=q[2]<1;put(P_,q[0]+(lane?w:0),-.2*(1-k),q[1],q[3],[q[2]*(1+(1-k)*.3),q[2]*q[5]*k,q[2]*(1+(1-k)*.3)],0,0,c[lane?1:0])});
 // a thin place gives itself away: now and then something drops from it
 if(!sec.open&&!panel&&Math.random()<dt*2.2&&Math.hypot(sec.x-me.x,sec.z-me.z)<13)spray(sec.x+rnd(1.2,-1.2)*(sec.l.dx?0:1),1.6,sec.z+rnd(1.2,-1.2)*(sec.l.dx?1:0),pick(TH.leaf),2,1,.15,.5)}
// ---------- twists ----------
const TWIST={lost:{n:'Lost',d:'No map here. The gear is rarer'},hurry:{n:'Restless',d:'Everything is faster. Gold counts double'},crowd:{n:'Crowded',d:'Half as many enemies again. Every fight leaves more behind'},glass:{n:'Thin skin',d:'Every blow lands half as hard again. Yours too'},giants:{n:'Well fed',d:'They are bigger, slower and harder to kill. Twice the experience'},kind:{n:'A kind day',d:'You heal a little after every fight'}};
let twist='';const setTwist=()=>{twist=P.v>=5&&P.floor>1?seeded(P.seed*5+P.floor*613,()=>Math.random()<.55?pick(Object.keys(TWIST)):''):'';document.body.classList.toggle('lost',twist=='lost')};
const sayTwist=()=>{if(twist)say(TWIST[twist].n,TWIST[twist].d)};
// ---------- risk ----------
const risk=()=>P.risk==P.floor?1:0,luckT=()=>(twist=='lost'?2:0)+risk()*2+omenN()*.5;
const foeTweak=e=>{if(e.k=='dummy')return;let h=1;if(omen('hungry')&&!e.b.boss)h*=1.33;if(omen('proud')&&e.b.boss)h*=1.33;if(omen('hasty')&&!e.b.boss)e.sp*=1.16;if(risk()){h*=e.b.boss?1.2:1.35;e.d*=1.25}if(!e.b.boss){if(twist=='hurry')e.sp*=1.28;if(twist=='giants'){h*=1.45;e.s*=1.25;e.r*=1.15;e.sp*=.85}}if(RULE()=='polite'&&!e.b.boss)e.calm=rnd(8,6);e.mx*=h;e.hp*=h};
const xpK=()=>(twist=='giants'?2:1)*(risk()?1.5:1)*(1+omenN()*.12),goldK=()=>(twist=='hurry'?2:1)*(risk()?1.5:1)*(1+omenN()*.12);
PROP.idol=bake(grp(g=>{const m=mat('#6a6470'),d=mat('#4e4856');mesh(cyl(.95,1.05,.18,9),d,0,.09,0,g);const b=mesh(lathe([.62,.15],[.66,.7],[.54,1.5],[.4,2.1],[.2,2.4],[0,2.45]),m,0,0,0,g);b.scale.z=.72;for(const x of[-.2,.2]){const e=mesh(ball(.13,10),ink,x,1.72,.3,g);e.scale.set(1,.55,.5);glo(g,ball(.05,8),'#e85a4a',x,1.72,.37)}bx(ink,0,1.28,.4,.44,.07,.05,g);for(let i=0;i<5;i++)bx(bone,-.17+i*.085,1.28,.43,.05,.09,.03,g);for(const x of[-1,1]){const h=mesh(cone(.13,.7,7),bone,x*.34,2.32,0,g);h.rotation.z=-x*.7}for(let i=0;i<3;i++){const a=i*2.1+.6;mesh(cyl(.07,.08,.24,8),wax,Math.sin(a)*.8,.28,Math.cos(a)*.8,g);fire(Math.sin(a)*.8,.4,Math.cos(a)*.8,.3,g)}}),4);LIVE_.push('idol');
SHR.idol={r:1,name:'A stone that is listening',say:'Tell it you are not afraid. Everything left in this region gets tougher, and so does what it leaves you',go(s){P.risk=P.floor;tone(82,60,2.4,.4,'sawtooth');SND.roar();shake(.7);spray(s.x,1.7,s.z+.4,'#e85a4a',40,6,.14,1.6,emb);ring(s.x,s.z,.5,6,.7,'#e85a4a');say('It heard you','More gold, more experience, rarer gear, and two rewards from the boss');for(const e of E)foeTweak(e);build();saveRun()}};
// ---------- price tags ----------
const HEART=[[1,0,2,1],[5,0,2,1],[0,1,8,3],[1,4,6,1],[2,5,4,1],[3,6,2,1]],COIN=[[2,0,4,1],[1,1,6,1],[0,2,8,4],[1,6,6,1],[2,7,4,1]];
function priceTag(x,y,n,life,ok){const s=String(n),w=s.length*8-2+8+13,X=Math.round(x-w/2),Y=Math.round(y),f=(c,a,b,p,q)=>{oc.fillStyle=c;oc.fillRect(X+a,Y+b,p,q)},rim=life?'#8c2030':ok?'#c8902e':'#575369';f('#0b0a14',-1,1,w+2,16);f('#0b0a14',1,-1,w-2,20);f(rim,0,1,w,16);f(rim,1,0,w-2,18);f('#241c30',1,2,w-2,14);f('#241c30',2,1,w-4,16);f('#0b0a14',0,19,w,1);
 const I=life?HEART:COIN,c=life?'#e85a4a':ok?'#f9ad3a':'#7a7688';for(const[a,b,p,q]of I)f(c,5+a,5+b,p,q);if(life)f('#ff9a8a',6,6,2,1);else{f(ok?'#ffe27a':'#a9a8b2',7,6,3,1);f(ok?'#ffe27a':'#a9a8b2',6,7,1,2);f(ok?'#a8601e':'#4a4660',8,8,2,3)}digits(s,X+17+(s.length*8-2)/2,Y+4,life?'#ffb0a4':ok?'#fff0b8':'#a9a8b2',2)}
