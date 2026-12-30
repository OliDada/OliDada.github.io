// Tallow: bosses. Each one is a generator: it does something, then yields how many seconds to wait.
// e.go = {x,z,sp} walks towards a point, e.mv = [vx,vz] moves in a line, mark() warns the floor before it hurts.
const mid=()=>[bossR.cx+.5,bossR.cz+.5],toMe=e=>Math.atan2(me.x-e.x,me.z-e.z),mad=e=>e.hp<e.mx*.5;
const spot=()=>[bossR.x+2+Math.random()*(bossR.w-4),bossR.z+2+Math.random()*(bossR.d-4)];
const call=(e,k,n)=>{SND.fire();const m=E.filter(o=>o.hp>0&&!o.b.boss).length;for(let i=0;i<n&&m+i<9;i++){const[x,z]=spot();spray(x,.4,z,'#f9ad3a',8,3,.12,1.4,emb);spawn(k,x,z)}};
const pose_=(e,arm)=>e.want=arm;
const bossK=()=>bossR.kind;
const BOSS={
 // a big ram: easy to read, always tells you which way he is going
 *ram(e){for(;;){e.chase=1;yield .9;e.chase=0;const a=pick(['ram','ram','hop','lambs']);
   if(a=='ram'){for(let k=0;k<(mad(e)?2:1);k++){const f=toMe(e);e.f=f;e.aimL=f;e.want=1;SND.step();yield .28;SND.step();yield .28;SND.step();yield .34;e.aimL=null;e.ram=1;e.mv=[Math.sin(f)*15,Math.cos(f)*15];SND.roar();yield 1.7;e.ram=0;e.mv=null;yield .2}}
   if(a=='hop'){for(let i=0;i<(mad(e)?4:3);i++){e.want=1;e.crouch=1;for(let j=0;j<7;j++){e.f=turn(e.f,toMe(e),.5);yield .05}e.crouch=0;e.want=-1;const x=clamp(me.x,bossR.x+2,bossR.x+bossR.w-2),z=clamp(me.z,bossR.z+2,bossR.z+bossR.d-2);mark(x,z,2.2,.62,e.d,{big:1});e.arc={X:e.x,Z:e.z,x,z,t:0,d:.62,h:2.9};spray(e.x,.1,e.z,TH.soil[2],12,5,.18,.8);SND.swing(1);while(e.arc)yield .02;yield .2}}
   if(a=='lambs'){e.want=1;tone(300,240,.5,.2,'sawtooth');yield .6;e.want=0;call(e,'sheep',mad(e)?3:2);yield .8}yield .35}},
 // he whistles, and they come
 *herd(e){for(;;){const acts=mad(e)?['flock','flock','twin','rain','crook','call']:['flock','twin','rain','crook'];for(let q=0;q<2;q++){const a=pick(acts);e.want=1;yield .4;
    if(a=='flock'){for(let k=0;k<(mad(e)?4:3);k++){const ax=k%2,s=pick([-1,1]),gap=rnd(bossR.w-4,1);tone(1400,1900,.35,.13,'sine');yield .45;for(let i=0;i<bossR.w;i+=1.35)if(Math.abs(i-gap-1)>1.9){const u=(ax?bossR.z:bossR.x)+i+.6,v=ax?(s>0?bossR.x+.5:bossR.x+bossR.w-.5):(s>0?bossR.z+.5:bossR.z+bossR.d-.5);shot(ax?v:u,ax?u:v,ax?(s>0?Math.PI/2:-Math.PI/2):(s>0?0:Math.PI),7.5,e.d,{r:.45,c:'#e0d8c8',wool:1})}yield .85}}
    if(a=='twin'){for(let i=0;i<30;i++){for(const s of[-1,1])for(let j=0;j<2;j++)shot(e.x,e.z,i*.23*s+j*Math.PI,5.2,e.d*.8,{c:s>0?'#f9ad3a':'#c8323c'});if(i%3==0)SND.fire();yield .09}}
    if(a=='rain'){for(let i=0;i<20;i++){const[x,z]=i%4?spot():[me.x,me.z];mark(x,z,1.5,.9,e.d,{c:'#f9ad3a',burn:mad(e),cue:'drop'});yield .1}yield .6}
    if(a=='crook'){const s=pick([-1,1])*(mad(e)?1:.75);for(let k=0;k<3;k++)beams.push({e,a:k*TAU/3+.4,w:s,l:13,t:3.6,warn:.9,c:'#e85a4a',d:e.d});yield 4.2}
    if(a=='call'){call(e,'wsheep',3);yield .5}e.want=-1;yield .45}
   e.want=0;spray(e.x,1.5,e.z,'#3a3048',24,6,.18,1.2);e.hide=1;SND.fire();yield .35;[e.x,e.z]=spot();e.hide=0;spray(e.x,1.5,e.z,'#3a3048',24,6,.18,1.2);nova(e,10,5,rnd(TAU),{c:'#c8323c'});yield .7}},
 *king(e){for(;;){e.chase=1;yield 1.3;e.chase=0;const n=mad(e)?3:1;if(!FORCE)for(let i=0;i<n;i++){const f=toMe(e),r=mad(e)?3.1:2.9,D=Math.min(3.4,Math.hypot(me.x-e.x,me.z-e.z));mark(e.x+Math.sin(f)*D,e.z+Math.cos(f)*D,r,.8,e.d*1.2,{big:1});e.want=1;yield .8;e.want=-1;e.lean=.4;yield .3}
   yield .5;const a=pick(['nova','wicks','puddles']);if(a=='nova'){for(let i=0;i<(mad(e)?3:2);i++){e.want=1;yield .4;e.want=-1;nova(e,14,5,i*.22);yield .45}}
   if(a=='wicks'){e.want=1;yield .6;e.want=-1;call(e,'wick',mad(e)?5:3);yield .6}if(a=='puddles'){for(let i=0;i<7;i++){const[x,z]=i<2?[me.x,me.z]:spot();mark(x,z,1.7,1,e.d,{c:'#ead8ac',burn:1,cue:'drop'});yield .13}yield .7}}},
 *crab(e){for(;;){const s=pick([-1,1]);for(let i=0;i<3;i++){const f=toMe(e)+s*1.45;e.mv=[Math.sin(f)*5.5,Math.cos(f)*5.5];e.side=1;yield .38;fan(e,mad(e)?5:3,.3,5,{c:'#7cc8ac',r:.42});}e.mv=null;yield .4;
   if(Math.random()<.55){for(let k=0;k<(mad(e)?2:1);k++){const f=toMe(e);e.f=f;e.aimL=f;e.want=1;tone(200,500,.7,.15,'sawtooth');yield .75;e.aimL=null;e.ram=1;e.mv=[Math.sin(f)*17,Math.cos(f)*17];SND.roar();yield 1.6;if(e.ram){e.ram=0;e.mv=null}e.want=0;yield e.stun>0?e.stun:.4}}
   else{for(const q of[-1,1,-1]){const f=toMe(e)+q*.35;e.want=1;const D=Math.min(4,Math.hypot(me.x-e.x,me.z-e.z)+.5);mark(e.x+Math.sin(f)*D,e.z+Math.cos(f)*D,2,.55,e.d);yield .55;e.want=-1;yield .15}}
   if(mad(e)){for(let i=0;i<3;i++){nova(e,11,4.4,i*.29,{c:'#c0cacc',r:.34});yield .4}}yield .5}},
 *bloom(e){for(;;){const a=pick(['spiral','fans','vines','sprout']);if(a=='spiral'){e.want=1;const s=pick([-1,1]),k=mad(e)?4:3;for(let i=0;i<26;i++){for(let j=0;j<k;j++)shot(e.x,e.z,i*.21*s+j/k*TAU,5.2,e.d*.8,{c:j%2?'#d8649a':'#f9c84a'});if(i%3==0)SND.fire();yield .1}e.want=0;yield .4}
   if(a=='fans'){for(let i=0;i<4;i++){e.want=1;yield .28;e.want=-1;fan(e,i%2?6:5,.2,7.5,{c:'#d8649a'});yield .22}}
   if(a=='vines'){for(let k=0;k<(mad(e)?3:2);k++){const f=toMe(e);for(let i=1;i<9;i++){mark(e.x+Math.sin(f)*i*1.5,e.z+Math.cos(f)*i*1.5,1,.55,e.d,{c:'#8a6a50',thorn:1,cue:'mound'});yield .055}yield .35}}
   if(a=='sprout'&&E.filter(o=>o.hp>0).length<4){call(e,'eye',mad(e)?3:2);yield .4}
   yield .5;SND.roar();e.want=1;yield .35;e.hide=1;spray(e.x,.3,e.z,'#5e3831',24,6,.2);SND.slam();yield .7;for(let i=0;i<(mad(e)?3:2);i++){const x=clamp(me.x,bossR.x+2,bossR.x+bossR.w-2),z=clamp(me.z,bossR.z+2,bossR.z+bossR.d-2);mark(x,z,2.3,.75,e.d*1.2,{c:'#8a6a50',big:1,cue:'mound'});yield .75;e.x=x;e.z=z;spray(x,.3,z,'#5e3831',18,7,.2)}e.hide=0;e.sq=.6;yield 1}},
 *owl(e){for(;;){if(!FORCE)for(let k=0;k<(mad(e)?3:2);k++){e.want=1;yield .35;e.up=1;SND.swing();yield .4;e.hide=1;for(let i=0;i<7;i++){e.x+=(me.x-e.x)*.4;e.z+=(me.z-e.z)*.4;yield .1}const[x,z]=[clamp(me.x,bossR.x+2,bossR.x+bossR.w-2),clamp(me.z,bossR.z+2,bossR.z+bossR.d-2)];e.x=x;e.z=z;mark(x,z,2.6,.6,e.d*1.2,{big:1});yield .42;e.hide=0;e.up=0;yield .18;e.want=-1;nova(e,mad(e)?14:10,5.2,rnd(TAU),{c:'#c0e8ff'});yield .45}
   const a=pick(['fan','ice','ring']);if(a=='fan'){for(let i=0;i<3;i++){e.want=1;e.f=Math.atan2(me.x-e.x,me.z-e.z);yield .3;e.want=-1;fan(e,mad(e)?6:5,.31,6.2,{c:'#e0e8dc',arrow:1});yield .5}}
   if(a=='ice'){e.want=1;for(let i=0;i<(mad(e)?18:12);i++){const[x,z]=i%3?spot():[me.x,me.z];mark(x,z,1.35,.85,e.d,{c:'#c8bca4',ice:1,cue:'drop'});yield .11}e.want=0;yield .5}
   if(a=='ring'){for(let i=0;i<3;i++){const o=rnd(TAU);for(let j=0;j<20;j++)if(j%7)shot(e.x,e.z,o+j/20*TAU,4.6+i*.5,e.d*.8,{c:'#7c80cc'});SND.note(i);yield .55}}yield .6}},
 *stove(e){for(;;){e.chase=1;yield 1.1;e.chase=0;const a=pick(['ram','ram','stomp','bombs','jets']);
   if(a=='ram'){const f=toMe(e);e.f=f;e.aimL=f;e.want=1;tone(120,420,.8,.2,'sawtooth');yield .85;e.aimL=null;e.ram=2;e.mv=[Math.sin(f)*15,Math.cos(f)*15];SND.roar();yield 1.7;e.ram=0;e.mv=null}
   if(a=='stomp'){for(let i=0;i<(mad(e)?4:3);i++){e.want=1;yield .4;e.want=-1;SND.slam();ring(e.x,e.z,.6,3.2,.25,'#f9ad3a');if(Math.hypot(me.x-e.x,me.z-e.z)<2.5)hurt(e.d);nova(e,12,4.5+i*.4,i*.26);yield .35}}
   if(a=='bombs'){e.want=1;yield .5;e.want=-1;call(e,'bomb',mad(e)?4:3);yield 1.2}
   if(a=='jets'){e.want=1;const o=toMe(e)+.8;for(let k=0;k<(mad(e)?3:2);k++)beams.push({e,a:o+k/(mad(e)?3:2)*TAU,w:.85,l:11,t:3.6,warn:.8,c:'#f9ad3a',d:e.d});yield 3.7;e.want=0}yield .4}}};
function bossStep(e,dt,dx,dz,d){
 // a leap is one curve, moved every frame. It ignores slowing so it always lands with its shadow
 if(e.crouch)e.sq=Math.min(.42,(e.sq||0)+dt*4.5);if(e.arc){const a=e.arc;a.t=Math.min(1,a.t+dt/a.d);const u=a.t;e.x=a.X+(a.x-a.X)*u;e.z=a.Z+(a.z-a.Z)*u;e.jy=4*a.h*u*(1-u);e.sq=-.26*Math.sin(u*Math.PI);e.lean=(u-.5)*.7;e.f=Math.atan2(a.x-a.X,a.z-a.Z);if(u>=1){e.arc=null;e.jy=0;e.y=0;e.sq=.75;e.lean=0;shake(.55);cracks(e.x,e.z,2.2);SND.heavy()}}
 const sl=e.chill>0?.75:1;e.heat=(e.heat||0)*Math.exp(-dt*.5);if(me.dead||cere){e.run=0;return}
 if(e.stun>0){e.mv=null;e.chase=0;e.want=0;e.aimL=null;e.lean=.25;e.run=0;if(Math.random()<dt*10)spray(e.x+rnd(1,-1),e.s*1.6,e.z,'#fff2a8',1,1,.12,1,emb);if(!e.gen){e.gen=BOSS[e.k](e);e.wt=e.stun}return}
 if(!e.gen){e.gen=BOSS[e.k](e);e.wt=1.5}e.wt-=dt*sl*(mad(e)?1.18:1)*(omen('proud')?1.2:1);if(e.wt<=0){const r=e.gen.next();e.wt=r.value||.1}
 if(e.want>0&&!e.gl){e.gl=1;glint(e.x+.4*e.s,1.6*e.s+e.y,e.z,2)}if(!(e.want>0))e.gl=0;if(e.aimL!=null){if(Math.random()<dt*50)spray(e.x-Math.sin(e.f)*e.r,.08,e.z-Math.cos(e.f)*e.r,TH.soil[2],1,3.4,.2,.8);e.lean=.12+Math.sin(e.age*26)*.04}
 e.arm+=((e.want||0)-e.arm)*Math.min(1,dt*(e.want<0?18:7));let mx=0,mz=0;
 if(e.mv){[mx,mz]=e.mv;const x=e.x,z=e.z;const hit=move(e,mx*dt*sl,mz*dt*sl,Math.min(e.r,1.2));if(e.ram){if(Math.random()<.6)spray(e.x,.1,e.z,'#a9a8b2',2,4,.18,.6);if(d<e.r+.6){hurt(e.d*1.3)}if(hit||(Math.abs(e.x-x)+Math.abs(e.z-z)<.02)){SND.heavy();shake(.6);stop=.08;ring(e.x,e.z,.6,3.4,.3,'#fff3d6');spray(e.x,.5,e.z,'#8a889a',26,8,.2);const r=e.ram;e.ram=0;e.mv=null;stagger(e,r==2?3.4:1.7);if(r==1)nova(e,12,4.6,0,{c:'#c0cacc'})}}else{if(e.bite&&d<e.r+.65)hurt(e.d);if(hit)e.mv=null}}
 else if(e.chase&&d>2.2){mx=dx/d*e.sp*(mad(e)?1.35:1);mz=dz/d*e.sp*(mad(e)?1.35:1);move(e,mx*dt*sl,mz*dt*sl,1)}
 if(!e.ram&&e.aimL==null)e.f=turn(e.f,Math.atan2(dx,dz),dt*(e.side?5:4));e.y=e.b.fl?.2+Math.sin(e.age*2)*.12:e.jy?e.jy:e.up?Math.min(16,e.y+dt*42):e.y>0?Math.max(0,e.y-dt*(e.k=='owl'?70:30)):0;e.run=Math.min(1,Math.hypot(mx,mz)/4)}
function bossDown(e){if(P.floor<P.limit)setTimeout(ahead,40);META.last[TH.k]=e.k;if(!META.won.includes(e.k))META.won.push(e.k);saveMeta();if(P.drank!=P.floor)later.push({t:3,fn:()=>unlock('corbin')});SND.boom();SND.roar();stop=.3;slowT=1.1;shake(1);me.slow=1.4;haz=[];beams=[];shots=[];for(const o of E)if(o!=e&&o.hp>0){o.hp=0;slay(o,0,0,3)}for(let i=0;i<5;i++)later.push({t:.15+i*.16,fn:()=>blast(e.x+rnd(1.6,-1.6),e.z+rnd(1.6,-1.6),2.4)});for(let i=0;i<12;i++)drop('gold',e.x,e.z);drop('pot',e.x,e.z);
 P.hp+=15;stats();me.hp=Math.min(A.hpm,me.hp+50);later.push({t:1.3,fn:()=>{clearRoom();const[x,z]=mid();if(P.floor<P.limit){const o=[-4,4,-3,3,0].find(o=>open(Math.floor(x),Math.floor(z+o)));addPed(x,z+(o||0),0,{luck:3,min:2,l:P.floor+1});if(risk()){const[a,b]=near1(x-4,z+(o||0));addPed(a,b,0,{luck:4,min:2,l:P.floor+1})}if(A.hpm>=85&&Math.random()<.6){const[a,b]=near1(x+5,z+((o||0)<0?4.5:-4.5));later.push({t:.9,fn:()=>{dealer(a,b);spray(a,1,b,'#3a2e3c',26,4,.16,1.4);say('A man with a ledger','He does not want your gold');tone(110,104,1.4,.25,'sine')}})}}openRoad()}})}
