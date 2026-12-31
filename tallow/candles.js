// Tallow: which candle you carry. One choice, made at the candle maker's stall on your way out of the village, and it
// changes the whole journey. The lantern over the gate burns in its colour. Every win puts another one on the stall.
// rules: asked for with omen(). w: how many wins it takes. P.cdl is the one you have, META.cdl the one you took last.
const CDL={
 plain:{n:'The Plain Candle',w:0,d:'The road as it is',up:'',c:'#ffd968'},
 black:{n:'The Black Candle',w:1,d:'It is night the whole way, and more of them are out',up:'What you find is rarer',rules:['company'],c:'#b070ff'},
 red:{n:'The Red Candle',w:2,d:'Bosses are much tougher and hardly rest',up:'You may take two things from every boss',rules:['proud'],c:'#ff5a3a'},
 twin:{n:'The Candle with Two Wicks',w:3,d:'Twice as many enemies, and everything costs double',up:'Twice as much gold',rules:['dear'],c:'#ffb03c'},
 short:{n:'The Short Candle',w:4,d:'It burns down in every region. Reach the boss after it is out and he leaves you scraps',up:'Reach him while it is still half and he leaves you his best',c:'#9ad06a'},
 cracked:{n:'The Cracked Candle',w:5,d:'You have a third less life',up:'Every third level you choose twice',rules:['frail'],c:'#8cd8ff'}};
const cdlOK=k=>!!CDL[k]&&(META.wins||0)>=CDL[k].w,cdl_=()=>CDL[P?.cdl]?P.cdl:'plain',is_c=k=>!!P&&P.cdl==k;
const crowdK=()=>is_c('twin')?1.9:is_c('black')?1.33:1,priceK=()=>omen('dear')?2:1;
// ---------- the short one ----------
const BURN=270,burn_=()=>!P.burn||P.burn.f!=P.floor?1:Math.max(0,P.burn.t/BURN);
const bossLoot=()=>{if(!is_c('short'))return{luck:risk()?5:3,min:2};const b=burn_();return b>.5?{luck:10,min:2}:b>0?{luck:risk()?5:3,min:2}:{luck:0,min:0}};
{const s0=step;step=function(dt){s0(dt);if(!is_c('short')||!playing||me.dead||TH.k=='yard'||bossR.lock||bossR.clear||seam&&!start.said)return;if(!P.burn||P.burn.f!=P.floor)P.burn={f:P.floor,t:BURN};const a=P.burn.t;P.burn.t=Math.max(0,a-dt);
  if(a>BURN/2&&P.burn.t<=BURN/2)say('Half of it is gone','');else if(a>0&&P.burn.t<=0){say('It has burned out','He will not leave you much');SND.wrong()}}}
// ---------- what they look like ----------
const cdFlame=(g,c,x,y,z,s=1)=>{glo(g,ball(.13*s,10),c,x,y+.12*s,z).scale.y=1.25;glo(g,cone(.112*s,.34*s,10),c,x,y+.34*s,z);glo(g,ball(.065*s,8),'#fff8e0',x,y+.1*s,z+.09*s)},
 cdWax=(g,c,d,r,h,drip=1)=>{const w=mat(c),e=mat(d);mesh(lathe([0,0],[r*1.05,0],[r*1.12,.05],[r,.16],[r*.96,h-.05],[r*.8,h],[0,h-.05]),w,0,0,0,g);if(drip)for(const[a,l]of[[.3,.34],[1.6,.5],[2.9,.24],[4.4,.42],[5.4,.2]]){const x=Math.sin(a)*r*.95,z=Math.cos(a)*r*.95,q=Math.min(l,h*.6);mesh(new T.CapsuleGeometry(r*.16,q,4,7),w,x,h-.06-q/2,z,g);mesh(ball(r*.21,7),e,x,h-.08-q,z,g)}mesh(cyl(.018,.022,.14,5),mat('#3a2a28'),0,h+.02,0,g)};
const CDM={
 plain(g){cdWax(g,'#fff3d6','#ecd8a8',.24,1.1);cdFlame(g,'#ffc23c',0,1.18,0)},
 black(g){cdWax(g,'#342c40','#4c4260',.24,1.1);cdFlame(g,'#a060f0',0,1.18,0)},
 red(g){cdWax(g,'#a8283a','#d84a4a',.27,1.0);cdFlame(g,'#ff6a3a',0,1.08,0,1.2)},
 twin(g){for(const s of[-1,1]){const q=new T.Group();q.position.set(s*.12,.45,0);q.rotation.z=-s*.42;g.add(q);cdWax(q,'#f0c878','#d8a04a',.17,.72,0);cdFlame(q,'#ffb03c',0,.8,0,.9)}cdWax(g,'#f0c878','#d8a04a',.25,.62)},
 short(g){mesh(lathe([0,0],[.52,0],[.5,.05],[.32,.09],[0,.1]),mat('#dce8b8'),0,0,0,g);cdWax(g,'#eef4cc','#c4d898',.33,.36);cdFlame(g,'#9ad84a',0,.44,0,1.25)},
 cracked(g){cdWax(g,'#e4eef4','#b8d0dc',.25,1.1);const k=mat('#2a3a4a');for(const[x,y,r,l]of[[-.05,.95,.5,.26],[.03,.76,-.55,.26],[-.04,.57,.5,.26],[.02,.4,-.6,.2]])bx(k,x,y,.235,.045,l,.05,g).rotation.z=r;cdFlame(g,'#8cd8ff',0,1.18,0)}};
const cdPics={},cdPic=k=>{if(!cdPics[k]){const w=new T.Group(),g=new T.Group();w.add(g);CDM[k](g);g.rotation.set(.12,-.3,0);w.updateMatrixWorld(true);const B=new T.Box3().setFromObject(w),z=B.getSize(new T.Vector3()),m=B.getCenter(new T.Vector3()),s=1.32/Math.max(z.x,z.y);w.scale.setScalar(s);w.position.set(-m.x*s,1.06-m.y*s,-m.z*s);cdPics[k]=shoot(w,34,34,1.42).toDataURL()}return cdPics[k]};
// ---------- the stall, on the left as you walk to the gate ----------
const CST=[VC_()[0]-3.5,VC_()[1]-12.4];function VC_(){return[118.5,118.5]}
PROP.cstall=bake(grp(g=>{const w=mat('#7a5a3e'),d=mat('#5a4030'),c=mat('#5a3a6e'),e=mat('#e0b050'),l=mat('#6e4a86');bx(w,0,.78,0,2.7,.12,1.0,g);bx(c,0,.42,.44,2.6,.66,.06,g);bx(e,0,.12,.48,2.6,.05,.03,g);for(const x of[-1.25,1.25]){for(const z of[-.42,.42])mesh(cyl(.06,.07,.8,7),d,x,.4,z,g);mesh(cyl(.055,.065,2.5,7),d,x,1.25,-.42,g);mesh(cyl(.055,.065,2.1,7),d,x,1.05,.42,g)}for(let i=0;i<7;i++){const x=-1.26+i*.42,m=i%2?l:c;bx(m,x,2.32,0,.42,.06,1.25,g).rotation.x=.42;bx(m,x,2.0,.6,.42,.26,.04,g);mesh(ball(.05,6),e,x,1.85,.61,g)}bx(w,0,1.0,-.28,2.3,.1,.34,g)}),2);LIVE_.push('cstall');
for(const k in CDM){PROP['cd_'+k]=bake(grp(CDM[k]),3);LIVE_.push('cd_'+k);PROP['cf_'+k]=bake(grp(g=>{cdFlame(g,CDL[k].c,0,0,0,1.5)}),2);LIVE_.push('cf_'+k)}
function stallOn(ox,oz,t){if(!P.yard&&TH.k=='yard'&&!stuff.some(s=>s.t=='cstall_'))stuff.push({t:'cstall_',x:CST[0]+.9,z:CST[1],r:1.1,use:'candle',keep:1});const x=CST[0]+ox,z=CST[1]+oz,L=Object.keys(CDL).filter(cdlOK),n=L.length;put(PROP.cstall,x,0,z,1.5708);L.forEach((k,i)=>{const u=(i-(n-1)/2)*Math.min(.62,2.1/n),mine=k==cdl_()&&!P.yard;put(PROP['cd_'+k],x+(mine?.2:-.05),.84,z-u,1.2,(mine?.62:.5)*(1+(mine?Math.sin(t*3)*.03:0)))});
 // the lantern over the gate
 if(!P.yard&&!DRM.on)put(PROP['cf_'+cdl_()],VC[0]+.5+ox,3.36,VG-.9+oz,.785,[1,1+Math.sin(t*9)*.07,1])}
// ---------- choosing ----------
function candleUI(){const w=META.wins||0;SND.xp(4);open_('cndl',`<h2>The candle maker</h2><p class="lead">You carry one to the end of the road. It decides what kind of journey this is.</p><div class="picks">${Object.keys(CDL).map(k=>{const q=CDL[k],ok=cdlOK(k);return`<button class="pk ${k==cdl_()?'on':''}" data-c="${k}" ${ok?'':'disabled'}><img src="${cdPic(k)}" alt=""><b>${ok?q.n:'Not made yet'}</b><span>${ok?q.d+'.':`Get to the end ${q.w-w} more time${q.w-w>1?'s':''}.`}</span>${ok&&q.up?`<em>${q.up}.</em>`:''}</button>`}).join('')}</div>`);
 $('cndl').querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{const k=b.dataset.c;P.cdl=META.cdl=k;saveMeta();shut();mouse=0;stats();me.hp=A.hpm;SND.fire();SND.lvl();ring(me.x,me.z,.3,3,.4,CDL[k].c);spray(me.x,1.3,me.z,CDL[k].c,26,5,.14,1.6,emb);say(CDL[k].n,CDL[k].d);build();shownNear=0;saveRun()});($('cndl').querySelector('.on')||$('cndl').querySelector('.pk')).focus({preventScroll:true})}
// what it does to the light, and the picture under the name of the region
// places that are dark already get less of it
const DIM_={garden:.45,home:.5,burnt:.5,marsh:.65,hollow:.6,wax:.4,cellar:.5};let ntK=0;const NT_=new T.Vector3(.2,.27,.6);
{const d0=drawItems;let was='';drawItems=function(dt,t){d0(dt,t);const on=is_c('black')&&playing&&!MN.st&&TH.k!='yard'?DIM_[TH.k]||1:0;ntK+=(on-ntK)*Math.min(1,dt*.9);if(Math.abs(on-ntK)<.004)ntK=on;post.uniforms.nt.value.set(1,1,1).lerp(NT_,ntK);
  const k=cdl_(),b=k=='short'?Math.ceil(burn_()*40):0,s=playing&&!MN.st&&k!='plain'?k+b:'';if(s!=was){was=s;const h=$('cdh');h.hidden=!s;if(s)h.innerHTML=`<img src="${cdPic(k)}" alt="${CDL[k].n}" title="${CDL[k].n}. ${CDL[k].d}">${k=='short'?`<span class="${b>20?'q':b?'':'z'}"><i><u style="width:${b*2.5}%"></u></i></span>`:''}`}}}
