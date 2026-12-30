// Tallow: what it looks like when something is caught, frozen, burning, dizzy or stuck. Things you can see on the body,
// instead of a coloured circle on the ground. Each one only draws; what it does is decided elsewhere.
{const I_=mat('#8a92a0'),D_=mat('#4c525e'),R_=mat('#7a4c34'),C1=mat('#a8e0f4'),C2=mat('#d8f6ff'),C3=mat('#6cb4d8'),lit=c=>new T.MeshBasicMaterial({color:c});
// one jaw of a trap, lying open. The other is the same one turned round
PG('jaw_',24,g=>{const m=mesh(new T.TorusGeometry(.52,.055,6,16,Math.PI).rotateX(Math.PI/2),I_,0,.06,0,g);for(let i=0;i<8;i++){const a=.2+i/7*(Math.PI-.4),c=mesh(cone(.062,.24,4),i%2?I_:mat('#c4ccd8'),Math.cos(a)*.52,.2,Math.sin(a)*.52,g);c.rotation.set(-Math.sin(a)*.22,0,Math.cos(a)*.22)}});
PG('jawb_',12,g=>{bx(D_,0,.05,0,1.28,.07,.13,g);mesh(cyl(.17,.19,.06,10),D_,0,.08,0,g);mesh(cyl(.12,.12,.04,10),R_,0,.12,0,g);for(const x of[-.62,.62])mesh(ball(.1,8),I_,x,.08,0,g);for(let i=0;i<5;i++)mesh(new T.TorusGeometry(.07,.024,5,8),I_,.78+i*.12,.05,.03*Math.sin(i*2),g).rotation.x=i%2?1.57:.5;mesh(cyl(.035,.05,.3,5),R_,1.42,.1,0,g).rotation.z=.3});
// ice that has grown up round somebody
PG('icep_',40,g=>{for(let i=0;i<9;i++){const a=i*.698,h=[1.25,.7,1.0,.55,1.15,.8,.6,1.05,.75][i],r=.5+.06*(i%3),c=mesh(cyl(.02,.17+.03*(i%2),h,5),[C1,C2,C3][i%3],Math.sin(a)*r,h*.42,Math.cos(a)*r,g);c.rotation.set(Math.cos(a)*.3,a,-Math.sin(a)*.3)}});
PG('iceb_',24,g=>{const m=mesh(new T.IcosahedronGeometry(.34,0),C2,0,.08,0,g);m.scale.set(1.5,.5,1.5)});
// a tongue of fire: red, orange, and yellow in the middle, leaning over at the tip
PG('flm_',90,g=>{for(const[c,r,h,z]of[['#d8431e',.2,.78,-.03],['#f58a26',.15,.58,.05],['#ffe27a',.09,.36,.12]]){const q=new T.LatheGeometry([[0,0],[.75,.08],[1,.26],[.72,.52],[.3,.8],[0,1]].map(([a,b])=>new T.Vector2(a*r,b*h)),7);const P_=q.attributes.position;for(let i=0;i<P_.count;i++){const y=P_.getY(i)/h;P_.setX(i,P_.getX(i)+y*y*.12)}mesh(q,lit(c),0,0,z,g)}});
PG('dizz_',30,g=>{const s=new T.Shape();for(let i=0;i<10;i++){const a=i/10*TAU,r=i%2?.075:.17;s[i?'lineTo':'moveTo'](Math.sin(a)*r,Math.cos(a)*r)}const e=new T.ExtrudeGeometry(s,{depth:.05,bevelEnabled:false});mesh(e,lit('#ffd84a'),0,0,-.025,g)});
PG('waxf_',3,g=>{const w=mat('#ecdcb0'),d=mat('#cdb27c');for(let i=0;i<8;i++){const a=i*.785,m=mesh(ball(.2+.05*(i%3),8),i%3?w:d,Math.sin(a)*.3,.1+.05*(i%2),Math.cos(a)*.3,g);m.scale.y=.85+.3*(i%2)}mesh(cyl(.26,.42,.3,10),w,0,.13,0,g)})}
// how wide a body is near the ground, so the jaws can close on the outside of it
const bodyW_={},wideOf=e=>{const k=e.b.m;if(bodyW_[k]===undefined){let w=0;const p=K_[k]?.find(p=>p.r=='b');if(p)for(const m of p.m){m.geometry.computeBoundingBox();const b=m.geometry.boundingBox;w=Math.max(w,Math.min(b.max.x-b.min.x,b.max.z-b.min.z)/2)}bodyW_[k]=w}return bodyW_[k]*e.s};
// a: 0 lying open, 1 snapped shut
const trapAt=(x,z,f,a,s,y=0,g=1.32)=>{put(PROP.jawb_,x,y,z,f,s);for(const q of[0,Math.PI])put(PROP.jaw_,x,y,z,f+q,s,-g*a)};
drawSnares=()=>{for(const s of snares){s.a=(s.a||0)+.016;const k=Math.min(1,s.a*5),out=clamp(1-s.t*1.6,0,1);trapAt(s.x,s.z,s.f??(s.f=hs(s.x*7|0,s.z*7|0,3)*TAU),Math.max(0,1-k),(.86+.2*Math.sin(k*Math.PI))*(1-out*.4),-.25*out)}};
{const g0=gearStep;gearStep=function(dt){const was=snares.filter(s=>s.t-dt>=0);for(const e of E)e.fz_=e.froz||0;g0(dt);for(const s of was)if(s.t==-1){const e=E.filter(e=>e.froz>=2&&!(e.fz_>=e.froz)).sort((a,b)=>Math.hypot(a.x-s.x,a.z-s.z)-Math.hypot(b.x-s.x,b.z-s.z))[0];if(e){e.snT=time+e.froz;e.sn0=time;e.snF=s.f||0;word(e.x,e.z,pick(['Snap','Got you','Mind your step']));SND.wood();shake(.22);spray(e.x,.15,e.z,TH.soil[2],16,5,.17,1.1);burst(e.x,.5,e.z,0,1,'#fff3d6',7,7);burst(e.x,.5,e.z,0,-1,'#fff3d6',7,7)}}}}
{const d0=drawItems;drawItems=function(dt,t){d0(dt,t);if(cere)return;
 for(const e of E){if(e.hide||e.sheep>0||Math.abs(e.x-me.x)>22||Math.abs(e.z-me.z)>22)continue;const live=e.hp>0,y=(e.lift||0)+(e.y||0),r=Math.max(.42,e.r)*(e.b.boss?1.05:1.25),sn=e.snT>time&&live;
  if(sn){const u=(time-e.sn0)/.11,a=u<1?u*u:1-.1*Math.exp(-(u-1)*.5)*Math.abs(Math.sin(u*2)),tug=Math.sin(t*23+e.ph)*.03;trapAt(e.x+tug,e.z,.785,a,Math.max(1.05,wideOf(e)*2.15+.2),y,.75)}
  // ice: shoots up, and breaks when it lets go
  const ice=e.froz>0&&live&&!sn;if(ice)e.iceK=Math.min(1,(e.iceK||0)+dt*9);else if(e.iceK>0){if(e.iceK>.6){spray(e.x,.8*e.s,e.z,'#c0ecfa',14,6,.2,1.2);spray(e.x,.4,e.z,'#6cb4d8',8,5,.16,1);tone(2100,1300,.09,.07,'triangle')}e.iceK=0}
  if(e.iceK>0){const k=e.iceK,p=k+.22*Math.sin(k*Math.PI);put(PROP.icep_,e.x,y-.05,e.z,e.ph,[r*1.5,p*e.s*(e.b.boss?1.5:1),r*1.5]);put(PROP.iceb_,e.x,y,e.z,e.ph,r*1.7*p)}
  else if(e.chill>0&&live)put(PROP.icep_,e.x,y-.12,e.z,e.ph,[r*1.25,.42*e.s,r*1.25]);
  if(e.burn>0&&live){const n=e.b.boss?6:3,q=Math.min(1,e.burn*3);for(let i=0;i<n;i++){const a=i/n*TAU+e.ph,w=.8+.28*Math.sin(t*(15+i*3)+i*2+e.ph),h=e.s*(i%2?.95:.5)*(e.b.tall||1);put(PROP.flm_,e.x+Math.sin(a)*r*.62,y+h,e.z+Math.cos(a)*r*.62,.785+Math.sin(t*7+i)*.5,[q*e.s*.95,q*w*e.s*1.05,q*e.s*.95])}}
  if((e.stun>0||winded(e))&&live&&!ice&&!sn){const h=(e.b.boss?2.35:1.75)*e.s+y;for(let i=0;i<3;i++){const a=t*4.2+i/3*TAU;put(PROP.dizz_,e.x+Math.sin(a)*(.34+.12*e.s),h+Math.sin(t*8+i*2)*.05,e.z+Math.cos(a)*(.34+.12*e.s),.785+Math.sin(t*5+i)*.6,1+.25*(e.s-1),0,t*3)}}}
 if(me.waxS>0&&!me.dead){const k=Math.min(1,me.waxS*2);put(PROP.waxf_,me.x,(me.y||0)-.04,me.z,me.x,[1.15,k*(1+.06*Math.sin(t*9)),1.15])}}}
// rings on the ground: a brush stroke that gets thin, not a perfect hoop
{const n=56,g=new T.BufferGeometry(),P_=[],I=[];for(let i=0;i<=n;i++){const u=i/n,a=u*TAU*.985,j=Math.sin(i*2.3)*.012+Math.sin(i*5.1)*.009,w=.035+.15*Math.pow(Math.abs(Math.sin(u*Math.PI*1.5+.5)),1.3);P_.push(Math.cos(a)*(1+j),Math.sin(a)*(1+j),0,Math.cos(a)*(1-w+j*1.5),Math.sin(a)*(1-w+j*1.5),0);if(i<n)I.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2)}g.setAttribute('position',new T.Float32BufferAttribute(P_,3));g.setIndex(I);g.computeVertexNormals();for(const o of rings){o.geometry=g;o.material.side=T.DoubleSide}}
{const r0=ring;ring=(...a)=>{const o=r0(...a);if(o)o.rotation.z=rnd(TAU);return o}}
