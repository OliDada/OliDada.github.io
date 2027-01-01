// Tallow: how a spell is cast, and how a potion is drunk. What a spell does is in finds.js. Here is only what you see first:
// the weapon goes away, both hands go up, the thing itself grows between them over a seal on the ground, and then it is let go.
// me.cst: {k, f, d, t, T: how long the hands are up, rel: seconds since it was let go}
const CST_T=.3,CST_FLY={hole:.2,sheep:.2};
// ---------- what is drawn ----------
// a seal: two rings and eight signs, lying down. Colour comes from the spell
PROP.seal=bake(grp(g=>{const m=mat('#fff'),r=(a,b)=>{const o=mesh(new T.RingGeometry(a,b,28).rotateX(-Math.PI/2),m,0,0,0,g);return o};r(.92,1);r(.56,.61);for(let i=0;i<8;i++){const a=i/8*TAU,q=new T.Group();q.position.set(Math.sin(a)*.765,0,Math.cos(a)*.765);q.rotation.y=a;g.add(q);const b=(x,z,w,d)=>bx(m,x,0,z,w,.012,d,q);[[[0,0,.05,.22],[.05,-.08,.1,.05]],[[-.06,0,.05,.2],[.06,0,.05,.2],[0,0,.12,.05]],[[0,.08,.2,.05],[0,-.02,.05,.16]],[[0,0,.18,.05],[0,-.08,.1,.05],[0,.08,.1,.05]]][i%4].forEach(p=>b(...p))}}),6);
// the long word, one letter at a time
for(const[i,L]of Object.entries([[[-.22,0,.14,.8],[.05,.33,.45,.14],[.05,0,.35,.14],[.05,-.33,.45,.14]],[[-.24,0,.14,.8],[.24,0,.14,.8],[0,0,.4,.14]],[[0,.33,.66,.14],[0,-.05,.14,.7]],[[-.24,0,.14,.8],[.1,-.33,.5,.14]],[[0,.33,.5,.14],[-.24,0,.14,.55],[.24,0,.14,.55],[0,-.33,.5,.14]]]))PROP['ltr'+i]=bake(grp(g=>{const m=mat('#fff');for(const[x,y,w,h]of L)bx(m,x,y,0,w,h,.16,g)}),8);
PROP.plus_=bake(grp(g=>{const m=mat('#fff');bx(m,0,0,0,.34,.11,.11,g);bx(m,0,0,0,.11,.34,.11,g)}),12);
LIVE_.push('seal','ltr0','ltr1','ltr2','ltr3','ltr4','plus_');
const cstG={},cstM=k=>{if(!cstG[k]){const g=new T.Group(),q=new T.Group();SPD[k](q);g.add(q);g.q=q;g.visible=false;S.add(g);cstG[k]=g}return cstG[k]};
const flaskG=grp(g=>{const gl=mat('#dff0ec'),r=mat('#d8323c'),c=mat('#a87848');mesh(ball(.17,12),r,0,0,0,g);mesh(ball(.185,10),gl,0,.03,0,g).scale.set(1,.55,1);mesh(cyl(.06,.075,.17,8),gl,0,.2,0,g);mesh(cyl(.085,.085,.05,8),gl,0,.29,0,g);g.cork=mesh(cyl(.055,.05,.08,7),c,0,.34,0,g)});flaskG.visible=false;S.add(flaskG);
// ---------- casting ----------
castSpell=function(){if(!P.spell||me.chn||me.cst)return;const k=P.spell,q=SPELL[k],a=aimPt(),c=P.sch??q.need;if(c<q.need){SND.wrong();const n=Math.ceil(q.need-c);if(!(me.spW>time)){me.spW=time+.7;word(me.x,me.z,n==1?'One more':n+' more')}return}
 me.whirl=0;me.sw=0;P.sch=0;me.cst={k,c:q.c,f:Math.atan2(a.x-me.x,a.z-me.z),d:Math.hypot(a.x-me.x,a.z-me.z)||1,t:0,rel:-1,fly:null,pay:q.need};tone(220,660,CST_T,.16,'sine');noise(CST_T,900,.1,3200,'bandpass')};
const cstGo=c=>{const q=SPELL[c.k];if(q.dur){me.chn={k:c.k,t:q.dur,n:0};c.rel=0}else if(q.go(c.f,c.d)=='no'){SND.wrong();P.sch=c.pay;me.cst=null;word(me.x,me.z,'Nobody there')}};
let ltrs=[],ltrT=0;
function castStep(dt){const c=me.cst;ltrs=ltrs.filter(l=>(l.u+=dt*15)<l.L);if(!c){if(me.cstP>0)me.cstP=Math.max(0,me.cstP-dt*6);return}if(me.dead||cere||P.spell!=c.k){if(!me.dead&&c.rel<0)P.sch=c.pay;me.cst=null;return}me.cstP=Math.min(1,(me.cstP||0)+dt*9);me.cd=Math.max(me.cd,.06);
 if(c.rel<0||me.chn){const a=aimPt();c.f=Math.atan2(a.x-me.x,a.z-me.z);c.d=Math.hypot(a.x-me.x,a.z-me.z)||1}me.f=turn(me.f,c.f,dt*22);c.t+=dt;
 if(c.rel<0&&c.t>=CST_T){c.rel=0;SND.throw();ring(me.x,me.z,.3,2.8,.32,c.c);ring(me.x,me.z,.2,1.7,.22,'#fff3d6');spray(me.x,1.9,me.z,c.c,22,5,.14,1.5,emb);flash_(me.x,me.z,8);shake(.16);me.sq=.3;const fl=CST_FLY[c.k];if(fl){const L=Math.min(c.d,9),x=me.x+Math.sin(c.f)*L,z=me.z+Math.cos(c.f)*L;c.fly={t:0,T:fl,x0:me.x,z0:me.z,x,z}}else{cstGo(c);if(!me.cst)return}}
 else if(c.rel>=0)c.rel+=dt;
 if(c.fly){c.fly.t+=dt;if(c.fly.t>=c.fly.T){c.fly=null;cstGo(c);if(!me.cst)return}}
 if(me.chn){c.rel=.01;if(c.k=='ray'&&(ltrT-=dt)<=0){ltrT=.085;ltrs.push({u:1.3,L:me.lwL||13,f:c.f,i:Math.random()*5|0,w:rnd(.32,-.32),p:rnd(6)})}}else if(c.rel>.24&&!c.fly)me.cst=null}
{const c0=chargeStep;chargeStep=function(dt){c0(dt);castStep(dt);drinkStep(dt)}}
// ---------- drinking ----------
function drinkStep(dt){const d=me.drk;if(!d)return;if(me.dead){me.drk=null;return}d.t+=dt;if(!d.out&&d.t>.42){d.out=1;spray(me.x,1.6+me.y,me.z,'#d8323c',10,3,.1,1.4);ring(me.x,me.z,.3,2.2,.4,'#ff9aa4');tone(523,784,.2,.1,'triangle');for(const id of['hp','s-potion']){const b=$(id);if(b){b.classList.remove('gulp');void b.offsetWidth;b.classList.add('gulp')}}word(me.x,me.z,'+'+d.n)}if(d.t>1.5)me.drk=null}
{const c0=cast;cast=function(k){const n=P?.pot,h=me.heal||0;c0(k);if(k=='potion'&&(me.heal||0)>h&&me.dkT>.8)me.drk={t:0,n:Math.round(Math.min(me.heal,A.hpm-me.hp))}}}
// ---------- the body ----------
// hands: where they go, measured from the feet. [left, right]
const mixP=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k),HND_U=[[-.2,2.12,.16],[.2,2.12,.16]],HF=[[-.24,1.34,.62],[.24,1.34,.62]],HD=[[-.26,.62,.5],[.26,.62,.5]],HR=[[-.3,1.3,.62],[.3,1.3,.62]];
{const p0=heroPose;heroPose=function(dt,t){const g=hg,c=me.cst,d=me.drk,dr=d&&d.t<.55;g.pz=null;if(c&&!me.ride){const u=Math.min(1,c.t/.14),e=c.rel<0?0:1-Math.pow(1-Math.min(1,c.rel/.09),2),to=c.k=='ray'?HR:c.k=='fence'?HD:c.k=='thirst'||c.k=='hold'||c.k=='star'?HND_U:HF;g.pz=[0,1].map(i=>{const a=mixP([HND_U[i][0],1.1,.4],HND_U[i],u);return mixP(a,to[i],e)})}
  else if(dr&&!me.ride){const k=Math.min(1,d.t/.1)*Math.min(1,(.55-d.t)/.1);g.pz=[null,mixP([.3,.95,.4],[.1,1.78,.34],k)]}
  p0(dt,t);const hide=!!g.pz;if(hide||g.pzW){for(const w of g.wps||[])w.visible=!hide;g.pzW=hide}
  if(c&&!me.ride){const e=c.rel<0?0:Math.min(1,c.rel/.08);g.rotation.x+=c.rel<0?-.14*Math.min(1,c.t/.15):c.k=='ray'?-.06+Math.sin(t*40)*.012:.2*Math.max(0,1-c.rel*4);g.head.rotation.x+=c.rel<0?-.4:c.k=='ray'?-.1:0;if(c.rel<0)g.position.y+=.1*Math.sin(Math.min(1,c.t/CST_T)*Math.PI*.5)}
  else if(dr)g.head.rotation.x+=-.5*Math.min(1,d.t/.12)}}
{const d0=drawItems;drawItems=function(dt,t){d0(dt,t);for(const k in cstG)cstG[k].visible=false;flaskG.visible=false;if(MN.st&&MN.st!='pick')return;const c=me.cst,y0=me.y||0;
  if(c){const q=Math.min(1,c.t/.2),e=1-Math.pow(1-q,3),col_=cA.set(c.c),fade=c.rel>=0&&!me.chn?Math.max(0,1-c.rel*4):1,s=1.55*e*(1+(c.rel>=0&&!me.chn?c.rel*2.2:0));if(fade>0){put(PROP.seal,me.x,.035+y0,me.z,t*1.7,[s,1,s],0,0,col_);put(PROP.seal,me.x,.045+y0,me.z,-t*2.6,[s*.55,1,s*.55],0,0,WHITE_)}
   if(c.k=='ray'&&me.chn){const p=1+Math.sin(t*22)*.06;for(const[a,z,r,w]of[[.78,1.05,1,0],[1.05,.62,-1.6,1]])put(PROP.seal,me.x+Math.sin(me.f)*a,1.5+y0,me.z+Math.cos(me.f)*a,me.f,[z*p,1,z*p],Math.PI/2,0,w?WHITE_:cA.set(c.c))}
   const g=cstM(c.k),F=c.fly,up=c.k=='star'&&c.rel>=0;if(c.rel<0||F||up||c.k=='fence'&&c.rel<.14||c.k=='thirst'&&me.chn){g.visible=true;const gr=Math.min(1,c.t/.24),bk=1+1.7*Math.pow(gr-1,3)+.7*Math.pow(gr-1,2);let x=me.x+Math.sin(me.f)*.14,y=2.72+y0,z=me.z+Math.cos(me.f)*.14,s_=.95*Math.max(.05,bk);if(F){const u=F.t/F.T;x=F.x0+(F.x-F.x0)*u;z=F.z0+(F.z-F.z0)*u;y=2.72+(.5-2.72)*u*u+Math.sin(u*Math.PI)*.7;spray(x,y,z,c.c,2,1,.13,1,emb)}else if(up){y+=c.rel*46;s_*=1+c.rel;spray(x,y-.6,z,pick(['#ffe27a','#f07838']),3,1.4,.15,.6,emb)}else if(c.k=='fence'&&c.rel>=0){x+=Math.sin(me.f)*c.rel*6;z+=Math.cos(me.f)*c.rel*6;y-=c.rel*16}
    g.position.set(x,y,z);g.rotation.y=Math.PI/4;g.q.rotation.y=Math.sin(t*5)*.25;g.scale.setScalar(s_*.8)}}
  // held breath: the glass hangs over you for as long as it lasts, and turns over as it starts
  if(me.hold>0&&!c){const g=cstM('hold'),k=Math.min(1,me.hold*3);g.visible=true;g.position.set(me.x,2.95+y0+Math.sin(t*3)*.05,me.z);g.rotation.y=Math.PI/4;g.q.rotation.set(0,Math.sin(t*2)*.3,0);g.scale.setScalar(.72*k)}
  for(const l of ltrs){const X=Math.sin(l.f),Z=Math.cos(l.f),w=l.w+Math.sin(l.u*1.1+l.p)*.3,s=.62*Math.min(1,(l.u-1)*.9,(l.L-l.u)*.9+.1);put(PROP['ltr'+l.i],me.x+X*l.u+Z*w,1.6+Math.sin(l.u*1.7+l.p)*.22+y0,me.z+Z*l.u-X*w,Math.PI/4,s,-.5,Math.sin(l.p+t*6)*.25,cA.set(l.i%2?'#8c2030':'#3a1020'))}
  const d=me.drk;if(d){if(d.t<.55){const k=Math.min(1,d.t/.1),q=mixP([.3,.95,.4],[.1,1.84,.4],k),s=Math.sin(me.f),o=Math.cos(me.f);flaskG.visible=true;flaskG.position.set(me.x+o*q[0]+s*q[2],q[1]+y0+.06,me.z-s*q[0]+o*q[2]);flaskG.rotation.set(-2.1*Math.min(1,d.t/.16),me.f,0,'YXZ');flaskG.cork.visible=d.t<.05;flaskG.scale.setScalar(1.15)}
   else{const u=(d.t-.55)/.5;if(u<1){const s=Math.sin(me.f+2.2),o=Math.cos(me.f+2.2);flaskG.visible=true;flaskG.position.set(me.x+s*u*1.9,1.7+y0+2.2*u-3.8*u*u,me.z+o*u*1.9);flaskG.rotation.set(u*9,me.f,u*4);flaskG.cork.visible=false}else if(!d.brk){d.brk=1;SND.pot();spray(me.x+Math.sin(me.f+2.2)*1.9,.15,me.z+Math.cos(me.f+2.2)*1.9,'#dff0ec',12,4,.13,1.2)}}
   // what it does for you, in the oldest sign there is
   if(d.t>.35)for(let i=0;i<9;i++){const u=(d.t-.35-i*.07)/.75;if(u<=0||u>=1)continue;const a=i*2.4+u*1.6,r=.55+.25*Math.sin(i*3);put(PROP.plus_,me.x+Math.sin(a)*r,.3+y0+u*2.3,me.z+Math.cos(a)*r,Math.PI/4,1.25*Math.min(1,u*6,(1-u)*3),-.5,0,cA.set(i%3?'#e85a4a':'#fff3d6'))}}}
 // sparks that gather in the hands, and what is being drunk from somebody
 const s0=drawSpec;drawSpec=function(t){s0(t);const c=me.cst;if(!c)return;const y0=me.y||0;if(c.rel<0)for(let i=0;i<12;i++){const u=(c.t/CST_T*1.5-i*.045);if(u<=0||u>=1)continue;const a=i*2.4+u*3.4,r=(1-u)*(1-u)*2;im(orbM,me.x+Math.sin(a)*r,.3+y0+u*2.3,me.z+Math.cos(a)*r,0,.1*(1-u*.4),.1*(1-u*.4),.1*(1-u*.4),i%3?c.c:'#fffaf0')}
  if(c.k=='thirst'&&me.chn){const e=foes(me.x,me.z,7.5).find(e=>e.k!='dummy');if(e)for(let i=0;i<16;i++){const u=(t*1.5+i/16)%1,h=Math.sin(u*Math.PI)*1.5,w=Math.sin(u*9+i%2*Math.PI)*.22*(1-u),s=.17*(1-u*.45);im(orbM,e.x+(me.x-e.x)*u+w,.9+y0+(2.5-.9)*u+h,e.z+(me.z-e.z)*u-w,0,s,s,s,i%4?'#c8323c':'#ff9aa4')}}}}
