// Tallow: what bosses reach across the floor with, and other ways to open one than letting him run into something.
// A beam is {e, a, w, l, t, warn, c, d}. e says where it starts (from_ gives a point on the body), look says what it is:
// fire and ghost are breath, ray is a look, and yarn, tail and bough are made of something and hang from where they grow.
const from_=(e,r,u,f)=>({get x(){return handAt(e,r,u,f)[0]},get z(){return handAt(e,r,u,f)[2]},get y(){return handAt(e,r,u,f)[1]},get hp(){return e.hp},get stun(){return winded(e)||e.hide?1:0},r:0});
const HOT=['#fff2a8','#ffd24a','#f0862a','#d8481e','#7a2030'],COLD=['#f4fff4','#c8f8e0','#7cd8b8','#3c9a8c','#24505c'];
PROP.fpf_=bake(grp(g=>g.add(flameM(3,1,2))),260);PROP.fpc_=bake(grp(g=>g.add(flameM(3,1,2,3))),160);LIVE_.push('fpf_','fpc_');
const flameOn=(b,t)=>{const pal=b.pal||HOT,H=b.e.y??1.55,w=b.warn>0,X=Math.sin(b.a),Z=Math.cos(b.a),n=w?5:Math.ceil(b.l*5),L=w?1.7:b.l;for(let i=0;i<n;i++){const h=hs(i,(b.o_||b.id||0)*9+3),g=hs(i,7),v=.8+.45*h,u=(i/n+t*(w?1.5:1.25)*v+h)%1,d=u*L*(.86+.2*g),wide=.07+.36*Math.min(1,u*1.2),j=(g*2-1)*wide+Math.sin(t*23+i*5)*.07,fade=u>.72?Math.max(0,1-(u-.72)/.28):1,s=(w?.11:(.1+.17*Math.min(1,u*2.2))*(.4+.9*h))*fade*(1+.2*Math.sin(t*31+i*4)),x=b.e.x+X*d+Z*j,z=b.e.z+Z*d-X*j,y=H-(H-.7)*Math.min(1,u*1.9)+(hs(i,11)-.4)*.5*u+.35*Math.max(0,u-.6),c=u+(1-h)*.3-.12*Math.abs(g-.5);if(s<.03)continue;put(pal==COLD?PROP.fpc_:PROP.fpf_,x,y,z,0,s*2.6,0,0,ag_.setRGB(1-Math.min(1,Math.max(0,c*.85)),1,1))}if(!w&&!panel&&Math.random()<.8){const d=rnd(b.l,1);spray(b.e.x+X*d,.6,b.e.z+Z*d,pick(pal.slice(1,3)),1,2.2,.11,1.7,emb)}};
// ---------- things with a body: rope, tails, branches ----------
const ROPE_N=34,ROPE_K=8,ropes={};
const ROPE_C={yarn:(i,j)=>(i+j)%4<2?'#d8323c':'#8c1c30',tail:(i,j)=>i%3==0?'#8c4a50':j<4?'#e0a098':'#c87c7c',bough:(i,j)=>(i*3+j*5)%7<2?'#8a6448':(i+j)%5==0?'#3a2620':'#5e4230'};
const ropeOf=k=>{const g=new T.BufferGeometry(),n=(ROPE_N+1)*ROPE_K,c=new Float32Array(n*3),I=[];for(let i=0;i<=ROPE_N;i++)for(let j=0;j<ROPE_K;j++){new T.Color(ROPE_C[k](i,j)).toArray(c,(i*ROPE_K+j)*3);if(i<ROPE_N)I.push(i*ROPE_K+j,i*ROPE_K+(j+1)%ROPE_K,(i+1)*ROPE_K+j,(i+1)*ROPE_K+j,i*ROPE_K+(j+1)%ROPE_K,(i+1)*ROPE_K+(j+1)%ROPE_K)}
 g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('color',new T.BufferAttribute(c,3));g.setIndex(I);const o=new T.Mesh(g,unlit_(new T.MeshToonMaterial({vertexColors:true,gradientMap:ramp,side:T.DoubleSide})));o.castShadow=o.receiveShadow=true;o.frustumCulled=false;S.add(o);return o};
// how thick, how high and how far to the side it is, q of the way along. h0 is where it is held
const ROPE_S={yarn:(q,t,b)=>[.15+.03*Math.sin(q*60-t*9)+(q>.94?.13:0),b.h0*Math.pow(1-Math.min(1,q*2.1),2)+.42,Math.sin(q*13-t*11)*.17*q],
 tail:(q,t,b)=>[.27*(1-q*.86)+.04,.34+.3*Math.sin(q*5-t*9)*q*(1-q)*2,Math.sin(q*9-t*13)*.34*q],
 bough:(q,t,b)=>[(.46*(1-q*.8)+.05)*(1+.13*Math.sin(q*31)),b.h0*(1-q)+.5+.12*Math.sin(q*7+t*3),Math.sin(q*6.5+b.id*2)*.36*Math.sin(q*3.1)]};
PROP.twig_=bake(grp(g=>{const m=mat('#5e4230');foliage(g,[[0,.34,0,.3],[.2,.2,.12,.2]],['#8a5a1c','#b87e24','#e0a840'],7,.9);mesh(cyl(.03,.06,.5,5),m,0,.02,0,g)}),40);LIVE_.push('twig_');
const ropeOn=(b,t,o)=>{const S_=ROPE_S[b.look],w=b.warn>0,out=w?.16+.12*(1-b.warn/b.W):Math.min(1,.3+(b.age=(b.age||0)+.016)*5,b.t*5),L=b.l*out,X=Math.sin(b.a),Z=Math.cos(b.a),r0=b.r0||0,B=b.e.y??0,P_=o.geometry.attributes.position;b.h0=Math.max(0,B-.42);
 const at=q=>{const s=S_(q,w?t*2.4:t,b),d=r0+(L-r0)*q,x=b.e.x+X*d+Z*s[2]*out,z=b.e.z+Z*d-X*s[2]*out;return[x,s[1]+hgt(x,z),z,s[0]]};let p=at(0);
 for(let i=0;i<=ROPE_N;i++){const n=at(Math.min(1,(i+1)/ROPE_N)),c=at(i/ROPE_N);let dx=n[0]-p[0],dy=n[1]-p[1],dz=n[2]-p[2];const l=Math.hypot(dx,dy,dz)||1;dx/=l;dy/=l;dz/=l;const h=Math.hypot(dx,dz)||.01,ax=dz/h,az=-dx/h,ux=-dy*dx/h,uy=h,uz=-dy*dz/h,r=c[3]*(i==ROPE_N?.2:1);for(let j=0;j<ROPE_K;j++){const a=j/ROPE_K*TAU,s=Math.cos(a)*r,v=Math.sin(a)*r;P_.setXYZ(i*ROPE_K+j,c[0]+ax*s+ux*v,c[1]+uy*v,c[2]+az*s+uz*v)}
  if(b.look=='bough'&&!w&&i>5&&i%5==0){const s=i%10?1:-1;put(PROP.twig_,c[0],c[1]-hgt(c[0],c[2])+.1,c[2],b.a+s*1.1,.75+.4*(1-i/ROPE_N),.6)}p=c}
 P_.needsUpdate=true;o.geometry.computeVertexNormals();o.visible=true;
 if(!w&&!panel&&Math.random()<.7){const q=rnd(1,.25),c=at(q);spray(c[0],.08,c[2],b.look=='yarn'?'#d8323c':TH.soil[pick([1,2])],1,2.4,.15,1)}};
// ---------- a look you can feel ----------
const rayOn=(b,t)=>{const w=b.warn>0,X=Math.sin(b.a),Z=Math.cos(b.a),H=b.e.y??1.6,k=w?1-b.warn/b.W:1,L=w?b.l*Math.min(1,k*1.4):b.l,s=b.s||1,n=Math.ceil(L*(w?2.4:7)),pal=b.pal||['#fff4f6','#ff6a9a','#b02a68'];
 const y=d=>b.flat?H:H*Math.pow(1-Math.min(1,d/(b.l*.8)),1.4)+.3;
 for(let i=0;i<n;i++){const u=(i/n+t*(w?.5:1.7))%1,d=u*L;if(w){if((i+(t*9|0))%2)continue;im(orbM,b.e.x+X*d,y(d),b.e.z+Z*d,b.a,.045,.045,.16,pal[1]);continue}
  const a=d*1.5-t*24,q=(.2+.05*Math.sin(d*5+t*30))*s;im(orbM,b.e.x+X*d,y(d),b.e.z+Z*d,b.a,q*.8,q*.8,q*1.9,pal[0]);
  for(const v of[0,Math.PI])im(orbM,b.e.x+X*d+Z*Math.cos(a+v)*q*1.25,y(d)+Math.sin(a+v)*q*1.1,b.e.z+Z*d-X*Math.cos(a+v)*q*1.25,b.a,q*.36,q*.36,q*1.5,v?pal[2]:pal[1])}
 if(!w){const x=b.e.x+X*b.l,z=b.e.z+Z*b.l;for(let i=0;i<7;i++){const a=i*.9+t*9,r=(.3+.25*Math.sin(t*21+i*2))*s;im(orbM,x+Math.sin(a)*r,.2+.2*(i%3),z+Math.cos(a)*r,a,.2*s,.2*s,.2*s,pal[i%3])}im(orbM,b.e.x,H,b.e.z,b.a,.3*s,.3*s,.3*s,pal[0]);if(!panel&&Math.random()<.8)spray(b.e.x+X*rnd(b.l,2),.2,b.e.z+Z*rnd(b.l,2),pick(pal),2,3,.13,1.4,emb)}};
// her own look, thrown back at her by a mirror
const backAt=(s,e)=>beams.push({e:{x:s.x,z:s.z,y:1.9,hp:1,stun:0},a:Math.atan2(e.x-s.x,e.z-s.z),w:0,l:Math.hypot(e.x-s.x,e.z-s.z),t:.6,warn:0,d:0,look:'ray',s:1.6,flat:1,pal:['#ffffff','#dfe8ff','#a8c8f0']});
// ---------- what you strike with from a distance ----------
// a streak: thick in the middle, thin at both ends, and gone before you have looked at it. A second one in the same place is its bright heart
let streaks=[];beamFx=(x,z,f,l,w,c)=>{const p=streaks[streaks.length-1];if(p&&p.t>.129&&Math.abs(p.x-x)+Math.abs(p.z-z)<.05&&Math.abs(p.f-f)<.01){if(w<p.w)p.core=c;else{p.core=p.c;p.c=c;p.w=w}return}streaks.push({x,z,f,l,w,c,t:.13,h:Math.random()*9});if(streaks.length>50)streaks.shift();
 if(w>.15)for(let i=0;i<3;i++)spray(x+Math.sin(f)*l*rnd(1,.4),.9,z+Math.cos(f)*l*rnd(1,.4),c,1,3,.11,.6,emb)};
const streakOn=(s,t)=>{const k=s.t/.13,X=Math.sin(s.f),Z=Math.cos(s.f),st=clamp(s.w*.9,.12,.5),n=Math.max(2,Math.ceil(s.l/st));for(let i=0;i<n;i++){const u=(i+.5)/n,b=Math.pow(Math.sin(Math.min(1,u*1.08+.04)*Math.PI),.45),h=hs(i,s.h),r=s.w*.42*b*(.55+.45*k)*(.75+.5*h),o=(h-.5)*s.w*.35*(1-k*.6),x=s.x+X*u*s.l+Z*o,z=s.z+Z*u*s.l-X*o;if(k<.45&&h<.45-k)continue;im(orbM,x,.85+(h-.5)*s.w*.3,z,s.f,Math.max(.03,r),Math.max(.03,r),s.l/n*.75+r,s.c);if(s.core&&h>.2)im(orbM,x,.85+r*.75,z,s.f,Math.max(.03,r*.5),Math.max(.03,r*.5),s.l/n*.6,s.core)}};
let ROPE_U={};const beamLook=(b,t)=>{b.W??=Math.max(.01,b.warn);b.id??=Math.random()*9|0;if(b.look=='ray')rayOn(b,t);else if(b.look=='ghost'){b.pal=COLD;flameOn(b,t)}else if(ROPE_C[b.look]){const L=ropes[b.look]||(ropes[b.look]=[]),i=ROPE_U[b.look]=(ROPE_U[b.look]??-1)+1;ropeOn(b,t,L[i]||(L[i]=ropeOf(b.look)))}else flameOn(b,t)};
{const d0=drawItems;drawItems=function(dt,t){ROPE_U={};for(const k in ropes)for(const o of ropes[k])o.visible=false;d0(dt,t)}}
const reachDraw=(dt,t)=>{for(const b of balls_)ballOn(b,t);for(const s of streaks){streakOn(s,t);if(!panel)s.t-=dt}streaks=streaks.filter(s=>s.t>0);for(const s of high_)im(shadeM,s.x,.03,s.z,0,s.r,1,s.r,'#ffffff')};
// n of them round the body at even distances, turning together
const wheel=function*(e,M,n,o){const s=pick([-1,1]),a0=toMe(e)+(o.off??.9);tone(o.tone||150,(o.tone||150)*1.7,.7,.2,'sawtooth');for(let k=0;k<n;k++)beams.push({e:M,a:a0+k*TAU/n,w:s*(o.v||1),l:o.l||11,t:o.t||3.2,warn:o.warn||.85,c:'#fff',d:e.d*(o.d||1),look:o.look,r0:o.r0,s:o.s});e.hold=1;e.want=1;yield(o.warn||.85);e.want=o.arm??.4;for(let q=0;q<(o.t||3.2);q+=.2){noise(.12,o.hz||500,.1,200,'bandpass');yield .2;if(winded(e))break}e.want=0;e.hold=0;yield .3};
{const oa=oldAct;oldAct=function*(e,a,...r){
 // his crook unwinds: threads of red wool, spun out from the hook
 if(a=='crook'){yield*wheel(e,from_(e,.52,2.0,.1),mad(e)?4:3,{look:'yarn',v:mad(e)?1:.78,l:12.5,t:3.5,tone:220});return}
 // the lamp in his hand
 if(a=='lamp'){e.lamp=1;yield*wheel(e,from_(e,-.5,.8,.2),mad(e)?3:2,{look:'ghost',v:.82,l:11.5,t:3.3,tone:420,hz:1600,arm:1});e.lamp=0;return}
 // every tail there is, plaited into a few
 if(a=='tails'){yield*wheel(e,{get x(){return e.x},get z(){return e.z},y:.5,get hp(){return e.hp},get stun(){return winded(e)?1:0}},mad(e)?4:3,{look:'tail',v:mad(e)?1.25:.95,l:8.8,t:2.9,r0:.7,tone:700,hz:2400});return}
 // the lowest boughs come down and go round
 if(a=='sweep'){yield*wheel(e,{get x(){return e.x},get z(){return e.z},y:1.7,get hp(){return e.hp},get stun(){return winded(e)?1:0}},mad(e)?3:2,{look:'bough',v:mad(e)?1.05:.8,l:11.5,t:3.4,r0:1.1,tone:70,hz:240});return}
 yield*oa(e,a,...r)}}
// ---------- knock it back at him ----------
let balls_=[],high_=[];
const BALL_={iron:{p:'ballt',c:'#5a5e6c',w:'Caught it'},snow:{c:'#f0f4f6',w:'Snowed under'}};
PROP.snowb_=bake(grp(g=>{const w=mat('#f4f8fa'),b=mat('#9cc0dc'),d=mat('#4e3a30');mesh(lumpG(.8,.12,10,3),w,0,0,0,g);for(let i=0;i<13;i++){const u=1-(i+.5)/6.5,a=i*2.4,q=Math.sqrt(1-u*u);mesh(lumpG(.3,.14,7,i),i%2?b:w,Math.sin(a)*q*.66,u*.66,Math.cos(a)*q*.66,g)}for(let i=0;i<6;i++){const a=i*1.9,o=mesh(cyl(.03,.045,.8,5),d,Math.sin(a)*.6,Math.cos(i*2.1)*.5,Math.cos(a)*.6,g);o.rotation.set(a,i,a*.7)}for(let i=0;i<5;i++)mesh(lumpG(.13,.2,6,i),mat('#5a5e6c'),Math.sin(i*2.1)*.78,Math.cos(i*3)*.4,Math.cos(i*2.1)*.72,g)}),6);LIVE_.push('snowb_');
const ballOn=(b,t)=>{const y=b.y;if(b.look=='iron')put(PROP.ballt,b.x,y,b.z,t*7,1.25,t*9);else put(PROP.snowb_,b.x,y,b.z,b.f||0,b.r*1.15,t*7);im(shadeM,b.x,.03,b.z,0,b.r*.8,1,b.r*.8,'#ffffff')};
const hurl=function*(e,n,look){for(let i=0;i<n;i++){e.hold=1;e.f=toMe(e);const b={e,look,r:.82,x:e.x,z:e.z,y:3,held:1,t:6};balls_.push(b);e.want=1;SND.wood();for(let q=0;q<.75;q+=.03){yield .03;e.f=turn(e.f,toMe(e),.3);const h=handAt(e,0,2.35,.1);[b.x,b.y,b.z]=[h[0],h[1],h[2]]}
  e.want=-1;b.held=0;b.f=toMe(e);b.v=6.6;SND.throw();e.hold=0;while(balls_.includes(b)&&!winded(e)){yield .05;if(!b.ret)e.f=toMe(e)}e.want=0;if(winded(e)){yield 3.3;return 1}yield .35}return 0};
{const b0=breakAt;breakAt=function(x,z,r){b0(x,z,r);for(const b of balls_)if(!b.held&&!b.ret&&Math.hypot(b.x-x,b.z-z)<r+b.r+.35){b.ret=1;b.v=19;b.t=3;b.f=Math.atan2(b.e.x-b.x,b.e.z-b.z);hitStop(.07,1);shake(.35);SND.crit();SND.heavy();ring(b.x,b.z,.4,2.6,.25,'#fff3d6');spray(b.x,1,b.z,BALL_[b.look].c,16,8,.2,1.4)}};
 const s0=smite;smite=function(e,m,dx,dz,kb,direct=1,o={}){if(e?.glim>time&&direct){e.glim=0;e.brk=1;hitStop(.09,1);shake(.4);ring(e.x,e.z,.6,3.2,.25,'#fff3d6')}return s0(e,m,dx,dz,kb,direct,o)};
 const i0=itemStep;itemStep=function(dt){i0(dt);for(const b of balls_){if(b.held){if(b.e.hp<=0||winded(b.e))b.t=0;continue}b.t-=dt;b.y+=((b.ret?1.3:.85)-b.y)*Math.min(1,dt*6);const T_=b.ret?b.e:me,f=Math.atan2(T_.x-b.x,T_.z-b.z);b.f+=clamp(wrap(f-b.f),-1,1)*dt*(b.ret?14:1.15);b.x+=Math.sin(b.f)*b.v*dt;b.z+=Math.cos(b.f)*b.v*dt;if(Math.random()<dt*30)spray(b.x,.3,b.z,BALL_[b.look].c,1,2,.16,.9);
   const d=Math.hypot(T_.x-b.x,T_.z-b.z);if(!b.ret&&!b.gl&&d<3.4){b.gl=1;glint(b.x,1.6,b.z,2)}
   if(b.ret&&d<b.e.r+b.r){b.t=0;const e=b.e;if(!(e.inv>0)&&!e.hide&&e.half!=1){Object.assign(e,{mv:null,hold:0,want:0});wound(e,e.mx*.035,'#ffd968',1);if(e.hp<=0)slay(e,0,0,6);else opening(e,3.4,BALL_[b.look].w)}}
   else if(!b.ret&&d<b.r+.3&&!me.leap){hurt(b.e.d*1.15);b.t=0}else if(!inRoom(bossR,b.x,b.z,.4))b.t=0;
   if(b.t<=0){SND.boom();shake(.3);spray(b.x,.8,b.z,BALL_[b.look].c,26,8,.25,1.4);if(b.look=='iron')cracks(b.x,b.z,1.6)}}balls_=balls_.filter(b=>b.t>0&&b.e.hp>0)};
 const e0=enter;enter=function(w){balls_=[];high_=[];return e0(w)}}
// ---------- the moment before ----------
// he goes white for a blink just before it comes. A blow that lands in that blink stops him
const tell=function*(e,act,w,sec=3.2){e.mv=null;e.f=toMe(e);e.brk=0;e.want=1;e.hold=1;tone(140,300,.6,.2,'triangle');for(let q=0;q<.62;q+=.03){yield .03;e.f=turn(e.f,toMe(e),.25)}
 e.glim=time+.5;e.brk=0;glint(e.x,2.2*e.s,e.z,3);tone(1900,2300,.2,.12,'sine');for(let q=0;q<.48;q+=.03){e.flash=.05;yield .03;if(e.brk){e.glim=e.want=e.hold=0;opening(e,sec,w);yield sec;return 1}}
 e.glim=0;e.hold=0;yield*act(e);return 0};
const ramAt=v=>function*(e){const f=toMe(e);e.f=f;e.want=-1;e.ram=1;e.mv=[Math.sin(f)*v,Math.cos(f)*v];SND.roar();yield .62;e.mv=null;e.ram=0;e.want=0;yield .35};
// ---------- out of reach ----------
// up he goes. His shadow looks for you, stops, and then he is under it. o.see: how high he hangs, if he can be seen up there
const skyward=function*(e,n,o={}){e.want=1;e.hold=1;yield .4;e.shut='Out of reach';e.up=1;e.want=0;SND.swing();SND.roar?.();for(let i=0;i<8;i++)spray(e.x+rnd(1.4,-1.4),.1,e.z+rnd(1.4,-1.4),TH.soil[i%3],3,5,.22,1);const top=o.see||11,S_={x:e.x,z:e.z,r:e.r*1.5};high_.push(S_);
 for(let k=0;k<n;k++){e.up=1;for(let q=.05;q<1.01;q+=.05){e.jy=top*q*q;yield .02}if(!o.see)e.hide=1;
  for(let q=0;q<(o.look||1.5)+k*.1;q+=.03){yield .03;const d=Math.hypot(me.x-S_.x,me.z-S_.z)||1,v=Math.min(d,(o.v||7.6)*.03);const[x,z]=inB(S_.x+(me.x-S_.x)/d*v,S_.z+(me.z-S_.z)/d*v);S_.x=x;S_.z=z;S_.r=e.r*1.3+Math.sin(time*9)*.08;if(o.see){e.x=S_.x;e.z=S_.z;e.jy=top+Math.sin(time*5)*.3}if(((q/.03)|0)%(o.every||7)==0)o.drop?.(e,S_)}
  mark(S_.x,S_.z,o.r||2.6,.5,e.d*1.25,{big:1});tone(900,200,.45,.16,'sine');yield .32;e.x=S_.x;e.z=S_.z;e.hide=0;for(let q=0;q<1;q+=.13){e.jy=top*(1-q);yield .02}e.jy=0;e.up=0;e.sq=.5;shake(.6);SND.slam();cracks(e.x,e.z,2.4);quake(e,e.x,e.z,o.R||6.5,e.d*.7);o.land?.(e);
  if(k<n-1)yield .4}
 high_=high_.filter(s=>s!=S_);e.up=0;e.jy=0;e.shut=0;e.hold=0;opening(e,o.sec||3.3,o.w||'Winded');yield o.sec||3.3};
// ---------- who uses what ----------
const quill=(e,S_)=>{const a=rnd(TAU),d=rnd(3.6,1.4),[x,z]=inB(S_.x+Math.sin(a)*d,S_.z+Math.cos(a)*d);mark(x,z,.8,.75,e.d*.7,{c:'#e0e8dc',cue:'drop'})};
DU('owl',function*(e){yield*skyward(e,3,{w:'Head first',drop:quill});yield*oldAct(e,'fan');yield*oldAct(e,'ring');yield*swoops(e,2);yield*oldAct(e,'ice');yield*stalk(e,.6)},'Silence',function*(e){dimT=1;tone(420,60,1.2,.26,'sawtooth');yield .6},
 function*(e){dimT=1;for(let i=0;i<2;i++){yield*blink(e,6);glint(e.x,2.6,e.z,2.4);yield*oldAct(e,'fan')}dimT=0;yield*skyward(e,5,{w:'Head first',drop:quill,every:5,look:1.15,v:8.4});yield*oldAct(e,'ring');yield*oldAct(e,'ice');yield*swoops(e,2)});
// the Mill leaves the ground. Nobody told it that it could not
const coal=(e,S_)=>{const a=rnd(TAU),d=rnd(4,1),[x,z]=inB(S_.x+Math.sin(a)*d,S_.z+Math.cos(a)*d);mark(x,z,.95,.8,e.d*.7,{c:'#f08038',cue:'drop',burn:1})},fly_=(n,o={})=>function*(e){e.spin2=1;yield*skyward(e,n,{see:4.6,w:'Stuck fast',drop:coal,every:9,v:5.6,look:2,...o,land:e=>{nova(e,12,5,rnd(TAU),{c:'#f08038'})}});e.spin2=0};
DU('mill',function*(e){yield*slam_(e,2,2.8);yield*grind(e,3,.75);yield*fly_(2)(e);yield*stalk(e,.7);yield*charge(e,0,{v:15.5,w:'Sails jammed',t:3.6});yield*rainOn(e,8,'#f08038')},'It catches again',function*(e){blast(e.x,e.z,2.6);nova(e,18,6,0,{c:'#f08038'});yield .4},
 function*(e){yield*charge(e,0,{v:18,trail:1,w:'Sails jammed',t:3.6});yield*grind(e,3.6,1.05);yield*fly_(3,{look:1.6,v:6.4})(e);yield*laneRun(2,{d:e.d*.7,c:'#f08038',v:8});yield*leaps(e,2);yield*rainOn(e,12,'#f08038')});
// the Shepherd goes in among his own, and there are a great many of them
const among=function*(e,n){e.want=1;yield .4;spray(e.x,1.4,e.z,'#2b2440',40,7,.28,1.3);SND.fire();e.hide=1;e.shut='In among them';yield*laneRun(n,{d:e.d*.75,wool:1,v:7.4,r:.44,every:.85});yield 1;[e.x,e.z]=near1(bossR.cx,bossR.cz);e.hide=0;e.shut=0;spray(e.x,1.4,e.z,'#2b2440',40,7,.28,1.3);opening(e,3,'Counting them');yield 3};
DU('herd',function*(e){yield*oldAct(e,'flock');yield*blink(e,5);yield*oldAct(e,'twin');yield*oldAct(e,'crook');yield*among(e,4);yield*blink(e,5);yield*oldAct(e,'rain');yield*oldAct(e,'flock')},'He puts down the crook',function*(e){e.grd=1;spray(e.x,1.4,e.z,'#2b2440',60,9,.3,1.3);yield .4},
 function*(e){yield*tell(e,ramAt(19),'Caught him',2.8);yield*tell(e,ramAt(19),'Caught him',2.8);yield*oldAct(e,'flock');yield*leaps(e,3);yield*among(e,6);yield*blink(e,4);yield*oldAct(e,'crook');yield*tell(e,ramAt(20),'Caught him',2.8);yield*oldAct(e,'call')});
// what wears the Stag can be hit out of its stride
DU('stag',function*(e){yield*tell(e,ramAt(17),'Out of step');yield*oldAct(e,'roots');yield*tell(e,ramAt(17),'Out of step');yield*tell(e,ramAt(18),'Out of step');yield*stalk(e,1);yield*oldAct(e,'leaves');yield*leaps(e,2)},'Something climbs out',function*(e){spray(e.x,2,e.z,'#5e4634',50,9,.3,1.3);yield .4},
 function*(e){yield*ghostHunt(e,2);yield*oldAct(e,'ring');yield*tell(e,ramAt(19),'Out of step');yield*oldAct(e,'leaves');yield*tell(e,ramAt(20),'Out of step');yield*leaps(e,3);yield*stalk(e,.6)});
DU('gard',function*(e){yield*snips(e,2);yield*tell(e,e=>snips(e,3),'Dropped them');yield*oldAct(e,'sow');yield*oldAct(e,'water');yield*stalk(e,.8);yield*tell(e,e=>snips(e,3),'Dropped them');yield*oldAct(e,'rows')},'Grow',0,
 function*(e){yield*oldAct(e,'rows');yield*tell(e,e=>snips(e,4),'Dropped them');yield*leaps(e,2);yield*oldAct(e,'water');yield*tell(e,e=>snips(e,4),'Dropped them');yield*oldAct(e,'rows');yield*oldAct(e,'sow')});
DU('yeti',function*(e){yield*hurl(e,3,'snow');yield*rainOn(e,7,'#f0f4f6',1.35);yield*slam_(e,3);yield*stalk(e,.8);yield*hurl(e,3,'snow');yield*leaps(e,2)},'He takes off his head',0,
 function*(e){yield*roll_(e,8);yield*hurl(e,3,'snow');yield*rainOn(e,12,'#f0f4f6',1.35);yield*charge(e,0,{v:18,w:'Melting',t:3.8,hit:()=>warm(e)});yield*slam_(e,3,3.1);yield*hurl(e,4,'snow')});
DU('strong',function*(e){yield*slam_(e,2,2.8);yield*hurl(e,3,'iron');yield*stalk(e,.9);yield*slam_(e,3,2.8,{on:'bstrike',w:'Winner'});yield*flail(e,4)},'Anybody else?',0,
 function*(e){yield*flail(e,4.5);yield*hurl(e,4,'iron');yield*leaps(e,3,'bstrike','Winner');yield*rainOn(e,12,'#33363e',1.35);yield*slam_(e,3,3,{on:'bstrike',w:'Winner'});yield*hurl(e,3,'iron')});
// ---------- the King's candles ----------
// nothing touches him while they burn. Put them out yourself, or let him do it
PROP.bcandx=[copyM(PROP.bcand[0],10)];LIVE_.push('bcandx');
const wicks_=()=>stuff.filter(s=>s.t=='bcand'&&!s.gone&&inRoom(bossR,s.x,s.z)),snuff=s=>{s.t='bcandx';SND.fire();tone(700,180,.25,.12,'sine');spray(s.x,2.2,s.z,'#8a8694',12,2,.24,2.2);spray(s.x,2.2,s.z,'#f9ad3a',10,5,.14,1.3,emb)};
{const b0=breakAt;breakAt=function(x,z,r){b0(x,z,r);const e=E.find(e=>e.k=='king'&&e.shut);if(e)for(const s of wicks_())if(Math.hypot(s.x-x,s.z-z)<r+s.r+.4)snuff(s)}}
const vigil_=function*(e,first){const put_=stuff.filter(s=>s.t=='bcandx'&&inRoom(bossR,s.x,s.z));if(!first){e.want=1;yield .5;for(const s of put_){s.t='bcand';s.gone=0;spray(s.x,2.2,s.z,'#f9ad3a',14,5,.16,1.4,emb);SND.fire();yield .12}e.want=0}if(!wicks_().length)return;e.shut='Not while they burn';word(e.x,e.z,'Not while they burn');let k=0;
 const L=[e=>slam_(e,2,2.9),e=>oldAct(e,'nova'),e=>rainOn(e,7,'#ecdcb0',1.3),e=>stalk(e,1)];
 while(wicks_().length&&k<14){for(const v of L[k++%4](e)){yield v;for(const s of wicks_()){if(Math.random()<.16)spray(s.x+(e.x-s.x)*rnd(1),2.3,s.z+(e.z-s.z)*rnd(1),'#ffe27a',1,.6,.1,1.2,emb);if(haz.some(h=>h.big&&h.t<.06&&Math.hypot(h.x-s.x,h.z-s.z)<h.r+.3))snuff(s)}if(!wicks_().length)break}}
 for(const s of wicks_())snuff(s);e.shut=0;e.hold=0;e.want=0;dimT=1;e.dim_=1;SND.slam();opening(e,4.4,'In the dark');yield 4.4;dimT=0};
DU('king',function*(e){yield*vigil_(e,!e.vg_);e.vg_=1;yield*slam_(e,3,2.9);yield*oldAct(e,'puddles');yield*stalk(e,1);yield*oldAct(e,'wicks');yield*slam_(e,2,2.9);opening(e,1.4);yield 1.4},'He runs',function*(e){melts(e);dimT=0;yield .3},
 function*(e){yield*vigil_(e);yield*puddle(e,2);yield*slam_(e,3,3.1);yield*oldAct(e,'nova');yield*puddle(e,1);yield*leaps(e,3);yield*oldAct(e,'wicks')});
// ---------- her eyes ----------
{const g0=gaze;gaze=function*(e,n=1){const p0=beams.push;const M=[from_(e,0,1.62,.62),from_(e,0,1.62,-.4)];const it=g0(e,n);for(const v of it){for(const b of beams)if(b.e==e&&!b.look){const i=beams.filter(q=>q.look&&M.includes(q.e)&&q.t>0).length;Object.assign(b,{look:'ray',e:M[Math.min(1,i)],s:1.25,own:e})}const b=beams.find(b=>b.own==e&&b.e==M[0]&&b.t>0);if(b)e.f=b.a;yield v}}}

// ---------- faces that change ----------
// a head with other heads in the same place (h2, h3...). Only the one that is asked for is drawn, the rest stay out
const HEADS=['h','h2','h3','h4','h5'],faceOf={
 mayor:(e,t,w)=>e.hp<=0||winded(e)?3:w>0?2:e.talk?(Math.sin(t*15)+Math.sin(t*6.3)>-.2?1:0):e.mv&&w<0?2:e.half==2?4:0,
 strong:(e,t,w)=>e.hp<=0||winded(e)?2:w>0||e.spin||e.ram?1:0};
for(const k in faceOf){const a0=ANIM[k];ANIM[k]=(an,e,t,w,s)=>{a0(an,e,t,w,s);const H=an.h||[0,0,0],i=faceOf[k](e,t,w);HEADS.forEach((h,j)=>an[h]=j==i?H:false)}}
