// Tallow: why anyone is on this road, and what changes each time someone gets to the end of it.
// Things go missing along the road, and somebody is keeping count. Each of them has lost something, gets it back, and
// finds one too many. The man with the ledger collects it all. The last name in his book is yours.
const TALE={
 wick:{lead:'The gate was open and the sheep are gone. They cannot have got far.',
  end:['You found the sheep','You bring them home. You count them twice. There is one too many.'],
  end7:['The book is shut','Every sheep he ever took walks out past you. You count them all, out loud. One of them is counting too.'],
  end8:['Forty-two','It was you. He counted you in with them, that morning at the gate. You cross it out, and the field is just a field.'],
  meadow:'My good field. It was a good field.',burnt:'Somebody left a fire going. Somebody always does.',frozen:'Mind where you put your feet, girl.',day:'Good morning. Good morning. Why are they all looking at the gate?',orchard:'No. Leave it. You do not know where it has been.',count:'So he had them on a list.',last:'That is my handwriting.'},
 hazel:{lead:'Six men went into the wood and did not come out. She has the list in her coat.',
  end:['All present','She finds them where the road bends, sitting in a row. She calls the names. Seven answer.'],
  end7:['Stood down','She takes their names out of his book one at a time. There is a seventh. It is in her own hand.'],
  end8:['At ease','She did not come out of the wood either. She reads it, folds it, and puts it in her coat. Then she goes home.'],
  meadow:'Waterlogged. We would have gone round.',burnt:'This was us. We did this.',frozen:'Three of them went through here. I heard it.',day:'Civilians. Weapons down. Weapons nearly down.',orchard:'Do not eat anything. That is an order. To me.',count:'Every army has one of these.',last:'Name. Rank. Go on, then.'},
 barley:{lead:'There was a farmer. Barley is nearly sure there was a farmer.',
  end:['The farmer','He is standing in the field with his arms out. He is very still. There are two of them.'],
  end7:['A man of straw','On the page it says: one farmer, one scarecrow. Someone has written them the wrong way round.'],
  end8:['Hello. I am a man','He was. He had a hat and a name and a field. He takes the hat back. The crows can keep the rest.'],
  meadow:'Wet to the knee. My knees are the worst part.',burnt:'No no no no no.',frozen:'Stiff. Good. Easier to stand.',day:'They wave. I wave. My arm stays up.',orchard:'I did not frighten these ones enough.',count:'Straw. One bundle. Is that me?',last:'I cannot read. It says Barley. How do I know that?'},
 corbin:{lead:'The birds went first. Then the deer. A wood with nothing in it is no use to a poacher.',
  end:['The birds','They come back all at once, and they all know his name. One of them says it in his voice.'],
  end7:['Off the hook','He opens every cage in the house. The last one is his size, and it is already open.'],
  end8:['One for the pot','He was always very quiet. Quiet enough that nobody noticed when he was taken. He whistles. Something whistles back, and it is only a bird.'],
  meadow:'Good for ducks. Nothing wrong with ducks.',burnt:'You do not burn a wood. Nobody burns a wood.',frozen:'Tracks. Mine. I have not been here.',day:'Too many eyes.',orchard:'It moved. The branch moved toward me.',count:'He has got better snares than I have.',last:'Nowhere to hide on a page.'},
 agnes:{lead:'She buried forty people this winter. This morning the graves were empty, and very tidy.',
  end:['All at rest','She puts each of them back and says the words. There is one grave more than there ought to be. It is open.'],
  end7:['Struck off','He never took the dead, he says. Only the ones nobody had said goodbye to. He turns the page towards her.'],
  end8:['Amen','Nobody buried the woman who buried everyone. She says the words for herself, slowly, and gets them right.'],
  meadow:'We held baptisms here. That is quite enough water.',burnt:'I smell candles. I smell a great many candles.',frozen:'They look so peaceful. Do not look so peaceful.',day:'I buried you. I buried you. I buried YOU.',orchard:'We were warned about this. At some length.',count:'Judge not, it says. He has judged, in columns.',last:'In the beginning was the word. This one, I think.'},
 tinder:{lead:'She only lit the one. Then the town was gone, and nobody will say it was not her.',
  end:['It was not you','She finds the first match, still in its box, not struck. Somebody else has been lighting things. There is one match too many.'],
  end7:['The oldest fire','He burned the town to make the candles. She burns the book to make it even. One page will not catch.'],
  end8:['Out','It was a cold night and a small fire, and she fell asleep beside it. That is all that happened. She lets it go out.'],
  meadow:'I hate this. I hate this one the most.',burnt:'I was not here. I would remember. I would remember this.',frozen:'It will not light. It will not LIGHT.',day:'It is all still standing. Look at it. It is all still here.',orchard:'Apple wood burns sweet.',count:'So much paper.',last:'Paper. Just paper. All the way to the edge.'},
 motley:{lead:'The best joke he ever told emptied a whole town. He would like to know how it ended.',
  end:['The house is full','They are all there, every seat, and nobody is laughing. He counts the house, as you do. There is one too many. It is on the stage.'],
  end7:['A tough room','The man with the ledger has never laughed. Motley tells him the joke. He writes it down, and then he stops writing.'],
  end8:['The punchline','Why did the fool walk all the way to the end of the road? He looks out at the empty page. Oh, he says. Oh, that is good.'],
  meadow:'The show has been rained off.',burnt:'I have died in warmer rooms. No, I have not.',frozen:'Slapstick! At last.',day:'My people! They still do not clap.',orchard:'An apple a day. Run.',count:'He is reading my notices. They are not kind.',last:'A blank page. Every writer I know is in here somewhere.'},
 forty:{lead:'He was counted, and then he was not. He has come to ask about it.',
  end:['Home','He finds his place by the fence. There is already someone in it, and they are very good at it.'],
  end7:['In the red','One sheep, it says. Paid. He has hands now. He turns the page and tears it out.'],
  end8:['Forty-one','Not lost. Not taken. He walked out through the gate because it was open and the morning was fine. He does it again.'],
  meadow:'I can swim. That is new.',burnt:'I smelled this from the pen.',frozen:'No grass. No grass anywhere.',day:'They are polite to me now.',orchard:'The others ate these. That was the last I saw of the others.',count:'He wrote us all down.',last:'No fence.'}};
for(const h of HEROES)for(const k of['meadow','burnt','frozen','day','orchard','count','last'])h.lines['w_'+k]=[TALE[h.id][k]];
Object.assign(HEROES[0].lines,{r6:['This is my hill. This was my hill.']});HO.tag='You are back where you set out. Something has been keeping it warm';
// ---------- omens: rules you take on yourself ----------
const OMENS=[{k:'hungry',n:'Hungry',d:'Enemies have a third more life'},{k:'sharp',n:'Sharp',d:'Every blow against you is a third worse'},{k:'dear',n:'Dear',d:'Everything costs half as much again'},{k:'company',n:'Company',d:'A third more enemies'},{k:'dry',n:'Bitter',d:'Potions heal half as much'},{k:'proud',n:'Proud',d:'Bosses have a third more life and do not wait'},{k:'hasty',n:'Hasty',d:'Everything moves faster'},{k:'frail',n:'Frail',d:'You set out with a third less life'}];
const omen=k=>P?.om?.includes(k),omenN=()=>P?.om?.length||0;
// ---------- between runs ----------
// what the win that was just had has opened. Told on the last screen
function opened(){const w=META.wins,d=META.deep||0,o=[];if(won.nu)o.push(['Forty-One','The one that was missing. He will go with you now']);if(!META.sitSaid){META.sitSaid=1;saveMeta();o.push(['Last year','Whoever gets to the end next time will find '+H_().n+' there, with everything you have on'])}if(w==1)o.push(['A longer road','Buttercup Hill lies on the way twice now. You will see'],['Forks','Some roads split. The Drowned Meadow and the Burnt Wood are down the other ones']);if(w==2)o.push(['Two more roads','The Frozen Marsh, and Tallow by Day']);if(w==3)o.push(['The Orchard','And something nastier in every crowd']);if(P.limit==7&&d==3)o.push(['Longer still','The Counting House and the Last Page are on the way']);if(w<=OMENS.length)o.push(['A dark candle: '+OMENS[w-1].n,OMENS[w-1].d+'. It stands in the first clearing. Light it if you want more from the road']);const g=GIFT[H_().id];if(won.gift)o.push([IT[g].n,'Can now be found on the road. '+IT[g].d]);return o}
const GIFT={wick:'pen',hazel:'medal',barley:'sack',corbin:'snare',agnes:'veil',tinder:'match',motley:'cards',forty:'horns',vane:'rod',digby:'dirt',bramble:'nest',pell:'strings'};
function won(){if(won.busy)return;won.busy=1;setTimeout(()=>won.busy=0,3000);const T_=TALE[H_().id],e=[H_().n+' stays',STAY[H_().id]];dropRun();META.wins++;if(P.limit==7)META.deep=(META.deep||0)+1;if(P.limit>=8)META.done=(META.done||0)+1;META.hw=META.hw||[];won.gift=!!GIFT[H_().id]&&!META.hw.includes(H_().id);if(won.gift)META.hw.push(H_().id);META.omBest=META.omBest||{};META.omBest[H_().id]=Math.max(META.omBest[H_().id]||0,omenN());won.nu=!META.un.includes('forty');if(won.nu)META.un.push('forty');saveMeta();playing=false;SND.grand();const L=opened();
 open_('end',`<h2>${e[0]}</h2><p class="lead">${e[1]}</p><p class="lead mut"><b>${title()}</b>. The whole road, ${P.kills} kills${omenN()?`, under ${omenN()} omen${omenN()>1?'s':''}`:''}.</p>${wall()}${L.length?`<h3>From now on</h3><div class="news">${L.map(([a,b])=>`<div><b>${a}</b><span>${b}.</span></div>`).join('')}</div>`:''}<button class="go" id="again">Set out again</button>`);$('again').onclick=()=>{panel=true;fade_(()=>{shut();panel=true;coin=Math.random();P=null;titleUI(1)})}}
// Omens are dark candles that stand in the first clearing, one more for every win. Light one and it goes with you.
// They stay as you left them for the next journey, and cannot be touched once you have killed something
function vigils(){const n=Math.min(OMENS.length,META.wins||0);if(P.floor>1||!n)return;const r=start,L=[];for(let z=r.z+1;z<r.cz-1;z++)for(let x=r.x+1;x<r.x+r.w-1;x++){const i=ix(x,z);if(M[i]&&G[i]==1&&!KEEP[i]&&!r.doors.some(d=>d.c.some(c=>Math.hypot(c[0]-x,c[1]-z)<3)))L.push([x+.5,z+.5])}
 L.sort((a,b)=>(a[0]-r.cx)**2+(a[1]-r.z)**2*2-(b[0]-r.cx)**2-(b[1]-r.z)**2*2);const got=[];for(const c of L){if(got.length>=n)break;if(got.every(q=>Math.hypot(q[0]-c[0],q[1]-c[1])>1.7))got.push(c)}got.forEach(([x,z],i)=>stuff.push({t:'vigil',x,z,r:.34,use:'omen',om:OMENS[i].k,ry:i}))}
const vigilCard=(s,k)=>{const q=OMENS.find(o=>o.k==s.om),on=omen(s.om),n=omenN();return`<div><b>${q.n}</b><p>${q.d}.</p><p class="mut">${on?`Lit. ${n*12}% more gold and experience, and rarer gear`:'Light it for 12% more gold and experience, and rarer gear'}.</p>${P.kills?'<p class="mut">It is too late to change it now.</p>':`<button>${k} ${on?'Put it out':'Light it'}</button>`}</div>`};
function lightVigil(s){if(P.kills){SND.wrong();return}const on=omen(s.om);P.om=on?P.om.filter(k=>k!=s.om):[...(P.om||[]),s.om];META.om=P.om.slice();saveMeta();if(on){SND.pot();spray(s.x,1.5,s.z,'#6e6b80',10,1.2,.12,2)}else{SND.fire();tone(98,96,1.4,.2,'sine');spray(s.x,1.5,s.z,'#c890ff',16,3,.12,2.4,emb);ring(s.x,s.z,.2,2.2,.4,'#a070d8')}
 if(s.om=='dear')for(const o of stuff)if(o.price&&o.ids)o.price=Math.round(on?o.price/1.5:o.price*1.5);stats();me.hp=A.hpm;build();shownNear=0;saveRun()}
// ---------- what the new gear does ----------
let snares=[],hitN=0;
function gearSlay(e,dx,dz){if(e.k=='dummy')return;if(has('pen')&&(me.penN=(me.penN||0)+1)>=8){me.penN=0;const f=me.f;tone(900,880,.6,.16,'triangle');for(let i=0;i<5;i++){const o=(i-2)*.8;runners.push({x:me.x-Math.sin(f)*2+Math.cos(f)*o,z:me.z-Math.cos(f)*2-Math.sin(f)*o,f,t:1.05,w:i*.06,h:new Set(),ph:i})}}
 if(has('veil')&&(me.veN=(me.veN||0)+1)>=10){me.veN=0;waves.push({x:me.x,z:me.z,r:.4,R:8,m:1.6,h:new Set(),c:'#d8ccae'});ring(me.x,me.z,.5,8,.5,'#ffe27a');tone(196,193,2.2,.3,'sine')}if(has('core')&&Math.random()<.09)drop('apple',e.x,e.z)}
function gearHit(e,cr,direct){if(!direct)return;if(has('eel')&&++hitN%5==0){let n=5;for(const o of foes(me.x,me.z,4.6))if(n-->0){zap(me,o);smite(o,.7,0,0,0,0)}noise(.1,5000,.14,2500,'highpass')}if(has('match')&&cr&&boomQ.length<20)boomQ.push([e.x,e.z,.08]);if(has('cards')&&Math.random()<.125*Math.max(.4,A.proc)){const f=me.f;for(let i=-2;i<3;i++)bolt(me.x,me.z,f+i*.2,.6,{look:'page',v:17,t:.6,r:.17,c:'#e070a8',kb:2,direct:0,p:2,s:i});SND.throw()}
 if(has('abacus')&&(me.ab=(me.ab||0)+Math.max(.4,A.proc))>=30){me.ab=0;word(me.x,me.z,'Paid in full');ring(me.x,me.z,.4,9,.5,'#ffd968');SND.coin();shake(.4);for(const o of foes(me.x,me.z,10))if(o.k!='dummy'){beamFx(o.x,o.z,0,.1,.5,'#ffd968');spray(o.x,1.6,o.z,'#ffd968',10,4,.12,1,emb);smite(o,4,0,0,0,0,{lift:4})}}}
const gearMult=()=>(has('medal')?1+Math.min(.45,.03*(me.skT>0?me.sk_:0)):1)*(has('skates')?1+(me.gl_||0)*.3:1);
function gearStep(dt){if(has('skates')){const v=Math.hypot(me.vx,me.vz),f=Math.atan2(me.vx,me.vz);if(v>3&&Math.abs(wrap(f-(me.glF??f)))<.6)me.gl_=Math.min(1,(me.gl_||0)+dt*.7);else me.gl_=Math.max(0,(me.gl_||0)-dt*2.5);me.glF=f;if(me.gl_>.6&&Math.random()<dt*20)spray(me.x,.06,me.z,'#e4f4fa',1,1.4,.1,.6)}
 for(const s of snares){s.t-=dt;if(s.t<0)continue;for(const e of foes(s.x,s.z,.8))if(!e.b.boss&&!e.b.air){s.t=-1;smite(e,1.6,0,0,0,0,{lift:3});e.froz=Math.max(e.froz||0,2);SND.clank();ring(s.x,s.z,.2,1.3,.2,'#e0d8c8');break}}snares=snares.filter(s=>s.t>0)}
let drawSnares=()=>{for(const s of snares)im(haloM,s.x,.03,s.z,.4,.75*Math.min(1,s.t),1,.75*Math.min(1,s.t),'#8fb04a')};
