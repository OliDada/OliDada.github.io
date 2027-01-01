// Tallow: finding gear. A chest, a hard fight or an offering gives one piece (one_), and it leans towards what suits you.
// Only a boss lays out three on one table, of which you may keep one (trio). The other two go back on the road.
// The options are the same as addPed's
function one_(x,z,o={}){const n=famCount(worn()),best=Object.keys(n).sort((a,b)=>n[b]-n[a])[0],full=t=>P.gear[t].length>1,u=Math.random(),w=u<.38?k=>IT[k].f==best&&!full(IT[k].t):u<.72?k=>!P.gear[IT[k].t].length||!full(IT[k].t)&&mate(k):()=>1,q=P.pool.some(k=>IT[k].q>=(o.min||0)&&w(k)),k=pull(o.luck||0,o.min||0,q?w:()=>1);if(!k){for(let i=0;i<8;i++)drop('gold',x,z);return[]}const[a,b]=near1(x,z);return[addPed(a,b,0,{ids:[k]})]}
const TRI_=[-2.3,0,2.3];
function trio(x,z,o={}){const n=famCount(worn()),best=Object.keys(n).sort((a,b)=>n[b]-n[a])[0],full=t=>P.gear[t].length>1,got=[],id=Math.round(x*64)*4096+Math.round(z*64);
 // one that suits what you are becoming, one for a place that still has room, one of anything. Never three for the same place
 const ways=[k=>IT[k].f==best&&!full(IT[k].t),k=>!P.gear[IT[k].t].length||!full(IT[k].t)&&mate(k),()=>1];
 for(const w of ways){const ok=k=>!got.some(g=>IT[g].t==IT[k].t),q=P.pool.some(k=>IT[k].q>=(o.min||0)&&w(k)&&ok(k));const k=pull(o.luck||0,o.min||0,k=>(q?w(k):1)&&ok(k));if(k)got.push(k)}
 if(!got.length){for(let i=0;i<8;i++)drop('gold',x,z);return[]}
 return mix(got).map((k,i)=>{const d=TRI_[got.length==1?1:i],[a,b]=near1(x+d*.7071,z-d*.7071),s=addPed(a,b,0,{ids:[k]});s.tri=id;s.x=a;s.z=b;s.b0=time+.3+i*.16;return s})}
// one is taken: the others are gone, and may turn up again later
function triTaken(s){const id=s.tri;if(!id)return;s.tri=0;const L=stuff.filter(o=>o.tri==id&&o!=s&&o.use);if(is_c('red')&&L.length>1&&!L.some(o=>o.t2)){for(const o of L)o.t2=1;return}for(const o of stuff)if(o.tri==id&&o!=s&&o.use){puff(o.x,o.z,'#e8dcc0');for(const k of o.ids||[])if(!P.pool.includes(k))P.pool.push(k);if(o.g)S.remove(o.g);o.g=null;o.use=null;o.ids=null;o.tri=0;o.gone=1}shownNear=0}
// how strong each weapon is next to the others. Measured: ten seconds of holding the button, at one enemy and at five
for(const[k,f]of Object.entries({staff:1.35,cage:1.35,sling:1.5,lance:1.35,hymn:1.2,blunder:1.12,knives:1.12,rod2:1.25,lid:1.3,bow:1.2,umb:1.12,bell:1.05,pan:1.05,scythe:.92,maul:.95}))IT[k].k*=f;
// where a boss lays his things out: the very middle of his clearing. Whatever he left standing there goes, and if the middle
// itself is no good (water, a hole) it is the nearest place where all of it fits
const SPOTS_=[-2.3,0,2.3].map(u=>[u*.7071,-u*.7071]);
function clearing(x,z){const fits=(X,Z)=>SPOTS_.every(([a,b])=>roomy(X+a,Z+b,.7));
 for(const s of stuff)if(!s.gone&&!s.use&&s.t!='isle'&&s.t!='dealer'&&s.t!='chest'&&(Math.hypot(s.x-x,s.z-z)<4.3||Math.hypot(s.x-x+5.1,s.z-z-5.1)<2.9)){puff(s.x,s.z,TH.soil?.[2]||'#c8b49a');if(s.g)S.remove(s.g);s.g=null;s.gone=1}
 let c=[x,z];if(!fits(x,z))far:for(let r=1;r<8;r++)for(let i=0;i<12;i++){const X=x+Math.round(Math.sin(i/12*TAU)*r),Z=z+Math.round(Math.cos(i/12*TAU)*r);if(fits(X,Z)){c=[X,Z];break far}}
 // you step back from where it comes up
 const[X,Z]=c;if(SPOTS_.some(([a,b])=>Math.hypot(me.x-X-a,me.z-Z-b)<1.1)&&roomy(X+1.5,Z+1.5,.4)){me.x=X+1.5;me.z=Z+1.5}return c}
// one floor under all three, so that it reads as one thing: stone, a red cloth with a sun on it, and four candles round the edge
PROP.table3=bake(grp(g=>{const st=mat('#a89a86'),sd=mat('#84786a'),c=mat('#a82c38'),cd=mat('#8c2030'),t=mat('#e0a840'),cr=mat('#f0dcb8'),wx=mat('#fff3d6'),ir=mat('#3a3038');
 mesh(cyl(3.75,3.85,.1,36),sd,0,.02,0,g);for(let i=0;i<22;i++){const a=i/22*TAU,o=bx(i%2?st:sd,Math.sin(a)*3.6,.08,Math.cos(a)*3.6,.94,.1,.42,g);o.rotation.y=a}
 mesh(cyl(3.3,3.3,.04,36),t,0,.075,0,g);mesh(cyl(3.16,3.16,.04,36),c,0,.082,0,g);mesh(cyl(2.02,2.02,.04,30),t,0,.088,0,g);mesh(cyl(1.92,1.92,.04,30),cd,0,.094,0,g);
 for(let i=0;i<16;i++){const a=i/16*TAU,l=i%2?.5:.85,o=mesh(cone(.13,l,3),t,Math.sin(a)*(1.02+l/2),.112,Math.cos(a)*(1.02+l/2),g);o.rotation.set(Math.PI/2,0,-a,'YXZ');o.rotation.order='YXZ';o.rotation.set(Math.PI/2,a,0);o.scale.z=.12}mesh(cyl(.98,.98,.04,20),cr,0,.1,0,g);
 for(const a of[.5,1.07,-.5,-1.07].map(q=>q*Math.PI*.5+(Math.abs(q)>1?Math.sign(q)*.55:0))){const x=Math.sin(a+Math.PI/4*0)*3.5,z=Math.cos(a)*3.5;mesh(cyl(.2,.26,.1,8),ir,x,.16,z,g);mesh(cyl(.05,.07,.95,8),ir,x,.6,z,g);mesh(cyl(.2,.08,.09,10),t,x,1.08,z,g);mesh(cyl(.1,.11,.42,9),wx,x,1.32,z,g);mesh(ball(.07,6),wx,x+.09,1.2,z+.05,g)}}),3);LIVE_.push('table3');
const CNDS_=[.5,1.07,-.5,-1.07].map(q=>q*Math.PI*.5+(Math.abs(q)>1?Math.sign(q)*.55:0)).map(a=>[Math.sin(a)*3.5,Math.cos(a)*3.5]);
// a dark cloth for the man with the ledger, as wide as what he has brought
PROP.cloth2=bake(grp(g=>{const a=mat('#2c2436'),b=mat('#8c2030');bx(b,0,.02,0,5.5,.03,1.75,g);bx(a,0,.035,0,5.3,.03,1.55,g);for(const z of[-.64,.64])bx(b,0,.052,z,5.3,.012,.06,g)}),2);LIVE_.push('cloth2');
// it comes up out of the ground: the floor first, then one after the other
const pedUp=s=>{if(!s.b0)return 0;const k=(time-s.b0)/.42;if(k>=1){s.b0=0;SND.land?.(2);spray(s.x,.1,s.z,'#c8b49a',8,3,.14,.8);return 0}return k<=0?-9:-1.15*Math.pow(1-k,3)+Math.sin(k*Math.PI)*.16};
let dais=null;
{const s0=drawSpec;drawSpec=function(t){s0(t);if(!dais||dais.lv!=level||t-dais.t<.5)return;const c=.7071;CNDS_.forEach(([a,b],i)=>{const X=dais.x+a*c+b*c,Z=dais.z-a*c+b*c,f=1+Math.sin(t*13+i*2)*.14;im(orbM,X,1.66,Z,0,.1,.17*f,.1,'#f9ad3a');im(orbM,X,1.63,Z,0,.055,.1*f,.055,'#fff3d6')})}}
{const el_=document.createElement('div');el_.id='take1';el_.textContent='Take one';el_.hidden=true;document.body.appendChild(el_);const d0=drawItems;drawItems=function(dt,t){d0(dt,t);const m=new Map();for(const s of stuff)if(s.tri&&!s.gone&&s.use){m.has(s.tri)||m.set(s.tri,[]);m.get(s.tri).push(s)}let show=null;for(const L of m.values()){if(L.length<2)continue;const x=L.reduce((a,s)=>a+s.x,0)/L.length,z=L.reduce((a,s)=>a+s.z,0)/L.length;if(Math.hypot(x-me.x,z-me.z)>26)continue;if(L.every(s=>Math.abs((s.x-x)*.7071+(s.z-z)*.7071)<.3)&&(dais?.lv!=level||dais.id!=L[0].tri))dais={lv:level,id:L[0].tri,x,z,t:L.some(s=>s.b0)?t:-9};if(Math.hypot(x-me.x,z-me.z)<13)show=[x,z,is_c('red')&&L.length>2]}
  if(dais&&dais.lv==level){const k=Math.min(1,(t-dais.t)/.5),q=k<1?1-Math.pow(1-k,3)*Math.cos(k*5):1;put(PROP.table3,dais.x,0,dais.z,.785,[Math.max(.02,q),1,Math.max(.02,q)],0,0,norm1);}
  const D_=stuff.find(s=>s.t=='dealer'&&!s.gone&&!s.ghost);if(D_){if(D_.rug==null){const L=stuff.filter(s=>s.life&&s.use);D_.rug=L.length==2&&Math.abs(L[0].x+L[1].x-2*D_.x)<1.2&&Math.abs(L[0].z+L[1].z-2*D_.z)<1.2?[(L[0].x+L[1].x)/2,(L[0].z+L[1].z)/2]:0}if(D_.rug)put(PROP.cloth2,D_.rug[0],0,D_.rug[1],.785)}
  const on=show&&!panel&&!cere&&playing&&!me.dead;el_.hidden=!on;if(on){el_.textContent=show[2]?'Take two':'Take one';const[a,b]=scr(show[0],3.5,show[1]),r=el.getBoundingClientRect();el_.style.transform=`translate(-50%,-50%) translate(${Math.round(r.left+a*r.width/RW)}px,${Math.round(r.top+b*r.height/RH)}px)`}}}
