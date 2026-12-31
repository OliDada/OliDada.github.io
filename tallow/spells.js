// Tallow: the button a spell sits on, how it fills up, and the drawings of the eight spells.
// They are drawn like the gear and the skills: small models, photographed. The same model floats where you find one.
const SPD={
 // a drain with its grate, and everything going round
 hole(g){TAC('#14121f')(g,cyl(.36,.36,.08,20),0,0,0,1.57);const m=TAC('#c0cacc');m(g,new T.TorusGeometry(.36,.075,8,24),0,0,.04);for(const a of[.4,1.97])TAC('#7b8398')(g,box,0,0,.05,0,0,a).scale.set(.7,.09,.07);for(let j=0;j<3;j++)for(let i=0;i<8;i++){const a=j*2.094+i*.24,r=.5+i*.035;glo(g,ball(.15-i*.014,8),i<3?'#c890ff':i<6?'#a070d8':'#6a4a9c',Math.cos(a)*r,Math.sin(a)*r,-.05)}},
 // one of the flock, from the front
 sheep(g){const w=TAC('#f0e8d8'),k=TAC('#3a2e34');for(const[x,y,r]of[[0,.24,.34],[-.33,.12,.26],[.33,.12,.26],[-.26,-.2,.26],[.26,-.2,.26],[0,-.28,.28],[0,.44,.22]])w(g,ball(r,9),x,y,-.1);k(g,ball(.27,12),0,-.06,.24).scale.set(.85,1.15,.8);for(const s of[-1,1]){const e=k(g,ball(.12,8),s*.34,.05,.18,0,0,s*-.5);e.scale.set(1.5,.6,.5);TAC('#fff3d6')(g,ball(.07,8),s*.11,.04,.44);TAC('#14121f')(g,ball(.034,6),s*.11,.03,.5)}w(g,ball(.16,8),0,.22,.28)},
 // stakes with a rail across
 fence(g){const b=TAC('#ece0c0'),d=TAC('#a89c80');for(const y of[-.16,.2])d(g,box,0,y,-.02,0,0,y*.2).scale.set(1.34,.13,.1);for(let i=0;i<4;i++){const x=-.48+i*.32,h=.86+(i%2)*.12;b(g,cyl(.09,.11,h,7),x,-.08,.06);b(g,cone(.1,.26,7),x,-.08+h/2+.12,.06);d(g,ball(.115,7),x,-.08+h/2,.06).scale.y=.45}},
 // an open mouth, and what comes out of it
 ray(g){const l=TAC('#c8323c');l(g,new T.TorusGeometry(.33,.12,8,20),-.36,0,0,0,.95,0).scale.y=1.2;TAC('#3a1020')(g,ball(.3,12),-.4,0,-.02).scale.set(.5,1.15,1);glo(g,cone(.34,1.1,12),'#ffd968',.28,0,.12).rotation.z=1.5708;glo(g,cone(.18,1.05,10),'#fff8d8',.28,0,.3).rotation.z=1.5708;for(const[x,y]of[[.62,.5],[.76,-.44],[.4,-.56]])glo(g,ball(.055,6),'#ffe27a',x,y,.1)},
 // it is on its way
 star(g){const r=TAC('#5a3230');r(g,ball(.32,8),-.24,-.26,.1);for(let i=0;i<6;i++)glo(g,ball(.075,6),i%2?'#ffe27a':'#f07838',-.24+Math.cos(i*1.05)*.22,-.26+Math.sin(i*1.05)*.22,.33);for(let i=0;i<7;i++){const k=i/6;glo(g,ball(.3-.036*i,9),['#ffe27a','#ffd04a','#f9ad3a','#f58f38','#f07838','#e85a4a','#c8323c'][i],-.08+k*.72,-.1+k*.72,-.1-k*.05)}},
 // the sand has stopped halfway down
 hold(g){const w=TAC('#a87848'),s='#ffd968';for(const y of[-.6,.6])w(g,cyl(.42,.42,.13,14),0,y,0);for(const x of[-.36,.36])w(g,cyl(.045,.045,1.1,6),x,0,0);const q=TAC('#bfe4f4');q(g,cone(.31,.5,14),0,.27,0,Math.PI);q(g,cone(.31,.5,14),0,-.27,0);glo(g,cone(.2,.24,10),s,0,.25,.16).rotation.x=Math.PI;glo(g,cone(.23,.17,10),s,0,-.42,.16);glo(g,ball(.045,6),s,0,-.06,.2);glo(g,ball(.04,6),s,0,-.2,.2)},
 // three of you
 many(g){[[-.42,.1,-.3,'#6a3a5c',.8],[.42,.1,-.3,'#6a3a5c',.8],[0,-.06,.15,'#f08ab8',1]].forEach(([x,y,z,c,k])=>{const m=TAC(c);m(g,lathe([.42*k,-.5],[.4*k,-.2],[.2*k,.08],[0,.1]),x,y,z);m(g,ball(.25*k,14),x,y+.28*k,z);for(const s of[-1,1])TAC(k==1?'#241d33':'#f0b0d0')(g,ball(.05,7),x+s*.095*k,y+.3*k,z+.23*k)})},
 // a full glass
 thirst(g){const m=TAC('#e0b050');m(g,cyl(.3,.34,.09,14),0,-.62,0);m(g,cyl(.065,.08,.42,8),0,-.4,0);m(g,ball(.11,8),0,-.34,0);m(g,lathe([.08,-.2],[.32,-.06],[.42,.2],[.42,.36],[.36,.36],[0,.3]),0,0,0);const r='#e8323c';glo(g,cyl(.37,.37,.07,16),r,0,.36,0);glo(g,ball(.11,9),r,0,.66,0);glo(g,cone(.1,.2,9),r,0,.78,0);glo(g,ball(.075,7),r,.27,.16,.36);glo(g,ball(.06,7),r,.27,.02,.38)}};
const spPics={},spPic=k=>{if(!spPics[k]){const w=new T.Group(),g=new T.Group();w.add(g);SPD[k](g);g.rotation.set(.12,-.24,0);w.updateMatrixWorld(true);const B=new T.Box3().setFromObject(w),z=B.getSize(new T.Vector3()),m=B.getCenter(new T.Vector3()),s=1.3/Math.max(z.x,z.y);w.scale.setScalar(s);w.position.set(-m.x*s,1.06-m.y*s,-m.z*s);spPics[k]=shoot(w,34,34,1.42).toDataURL()}return spPics[k]};
// ---------- the button ----------
const spNeed=()=>P.spell?SPELL[P.spell].need:1;
function castSpell(){if(!P.spell||me.chn)return;const q=SPELL[P.spell],a=aimPt(),f=Math.atan2(a.x-me.x,a.z-me.z),d=Math.hypot(a.x-me.x,a.z-me.z)||1,c=P.sch??q.need;if(c<q.need){SND.wrong();const n=Math.ceil(q.need-c);if(!(me.spW>time)){me.spW=time+.7;word(me.x,me.z,n==1?'One more':n+' more')}return}
 if(q.dur)me.chn={k:P.spell,t:q.dur,n:0};else if(q.go(f,d)=='no'){SND.wrong();return}P.sch=0;me.f=f;SND.throw();ring(me.x,me.z,.3,2.6,.3,q.c);spray(me.x,1.1,me.z,q.c,16,5,.13,1.6,emb)}
function charge_(n){if(!P.spell||me.chn)return;const need=SPELL[P.spell].need,c=P.sch??need;if(c>=need)return;P.sch=Math.min(need,c+n);if(P.sch>=need){SND.xp(9);const b=$('s-spell');b.classList.remove('full');void b.offsetWidth;b.classList.add('full')}}
let bossHp_=0;
function chargeStep(dt){const c=me.chn;if(c){if(me.dead||cere||c.k!=P.spell)me.chn=null;else{const a=aimPt(),f=Math.atan2(a.x-me.x,a.z-me.z);c.t-=dt;if((c.n-=dt)<=0){c.n=SPELL[c.k].ev;SPELL[c.k].go(f,Math.hypot(a.x-me.x,a.z-me.z))}if(c.t<=0)me.chn=null}}
 // a boss fills it a little at a time, or you would never have it when you want it most
 const b=E.find(e=>e.b.boss&&e.hp>0);if(!b){bossHp_=0;return}const h=b.hp/b.mx;if(bossHp_&&h<bossHp_)charge_((bossHp_-h)*22);bossHp_=h}
{const s0=gearSlay;gearSlay=function(e,dx,dz){s0(e,dx,dz);if(e.k!='dummy'&&!e.b.boss)charge_(e.champ?3:1)};
 const c0=cast;cast=function(k){if(k!='spell')return c0(k);if(me.dead||me.leap||panel||cere||me.gone>0||me.ram)return;castSpell()}}
