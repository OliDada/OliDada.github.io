// Tallow: trying somebody out before you choose them. It happens on the stage in the village (village.js), on three straw
// men, with everything they own. P.yard is set while you do, and nothing you do there is kept.
const DRM={on:0},YSEED=4242,YARD_MEN=[[3.1,.9],[2.5,-2.3],[-2.9,1.6]];
const yardRun=()=>Object.assign(fresh(),{yard:1,seed:YSEED,floor:1,route:['yard'],ins:['E'],om:[],un:0});
const yardMen=()=>{E=[];start.dum=[];for(const[x,z]of YARD_MEN)spawn('dummy',start.cx+.5+x,start.cz+.5+z)};
// fades to a colour, does something nobody should see, and comes back
const fade_=(f,c='#0b0a14')=>{let o=$('mnfd');if(!o){o=document.createElement('div');o.id='mnfd';document.body.append(o)}if(o.on)return;o.on=1;o.style.background=c;o.className='on';setTimeout(()=>{f();setTimeout(()=>{o.className='';o.on=0},60)},240)};
// ---------- trying things out ----------
let yIn=-9,yAt=null,yDo={att:0,rm:0},yBusy=0;
const yNear=()=>E.filter(e=>e.hp>0).sort((a,b)=>Math.hypot(a.x-me.x,a.z-me.z)-Math.hypot(b.x-me.x,b.z-me.z))[0];
// from a card on the right, so it works without knowing the keys, and on a phone
function yTry(k){if(MN.lock||MN.st!='pick'||MN.air)return;wakeSnd();const n=yNear();yAt=n?{x:n.x,z:n.z,t:k=='rm'?1.6:1.2}:null;yBusy=2.4;if(yAt&&mode=='mouse'){aim.x=yAt.x;aim.z=yAt.z}if(k!='ride'&&me.ride)dismount();
 if(k=='spec'){me.lcd=0;me.mp=100;if(n)me.f=Math.atan2(n.x-me.x,n.z-me.z);yCast()}if(k=='att')yDo.att=1.25;if(k=='rm')yDo.rm=1.3;if(k=='ride'){if(me.ride)dismount();else{MN.rd=1;mount()}}}
const yCast=()=>{const p=panel;panel=false;try{special()}finally{panel=p}};
function yKey(k,e){if(MN.lock||MN.air)return false;if(k=='shift'){if(!e.repeat){if(me.ride)dismount();else{me.lcd=Math.min(me.lcd,0);me.mp=100;yCast()}yBusy=2.4}return true}
 if(k=='r'){if(!e.repeat)yTry('ride');return true}
 if(k==' '){if(!e.repeat){const p=panel;panel=false;try{cast('dash')}finally{panel=p}yBusy=1.2}return true}return false}
function yardStep(dt){time+=dt;const act=K.att||K.rmb||K.pw||Math.hypot(...moveS)>.1;if(act){yBusy=Math.max(yBusy,1.8)}yBusy-=dt;me.mp=Math.min(100,me.mp+dt*40);me.lcd=Math.min(me.lcd,.7);me.rcd=Math.min(me.rcd||0,.6);me.hp=A.hpm;me.inv=0;
 const held=K.att,tw=K.tw;if(yAt&&(yAt.t-=dt)>0){aim.x=yAt.x;aim.z=yAt.z;yIn=time}else yAt=null;
 if(yDo.att>0){yDo.att-=dt;K.att=1;if(mode!='mouse')me.f=yAt?Math.atan2(yAt.x-me.x,yAt.z-me.z):me.f}if(yDo.rm>0){yDo.rm-=dt;K.tw=yDo.rm>.25?1:0}
 // left alone, whoever it is turns round and looks at you
 if(yBusy<=0&&mode=='mouse'){const a=.785+(MN.mx-.5)*1.3;aim.x=me.x+Math.sin(a)*3;aim.z=me.z+Math.cos(a)*3}
 // marks on the boards do not stay for ever: there is nobody here to walk away from them
 {const n=spills.length;for(const s of spills)s.yt=(s.yt||0)+dt;spills=spills.filter(s=>s.yt<3.2);if(spills.length!=n)lqDirty=true}
 if(me.ride)MN.rd=0;const p=panel;panel=false;try{heroStep(dt);foeStep(dt);restStep(dt);findStep(dt)}finally{panel=p}K.att=held;K.tw=tw&&yDo.rm>0?1:0;drops=[];if(yBusy<=0&&!me.ride&&mode!='mouse')me.f=turn(me.f,.785,dt*4);
 // nobody walks off
 const X=me.x-start.cx-.5,Z=me.z-start.cz-.5,d=Math.hypot(X,Z);if(d>VR-.35&&!me.leap){me.x-=X/d*(d-VR+.35);me.z-=Z/d*(d-VR+.35)}
 if(yBusy<=0&&d>.6&&!me.ride&&!me.leap&&!(me.gone>0)){move(me,-X*Math.min(1,dt*1.6),-Z*Math.min(1,dt*1.6),.36)}
}
let yClear=()=>{me.ride=null;MN.rd=0;yDo.att=yDo.rm=0;yAt=null;yBusy=0;specP=null;clearSpec();mine=[];waves=[];balls=[];lobs=[];zones=[];soon=[];later=[];boomQ=[];holes=[];fence=[];stars=[];grabs=[];runners=[];me.hold=0;me.whirl=0;me.chg=0;me.dash=0;me.gone=0;me.ram=null;me.leap=null;me.sw=0;me.vx=me.vz=0;K.tw=0;decoys.forEach(d=>S.remove(d.g));decoys=[];pals=[];drops=[];for(const e of E)if(e.k=='dummy')e.hp=e.mx};

{const h0=hurt;hurt=function(...a){if(!P?.yard)return h0(...a)}}
