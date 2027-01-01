// Tallow: who you can be. To add someone: an entry here, then clothes for that id in hero() in models.js.
// gear: what they always set out with. hp, sp: life and speed. walk: how the body moves. voice: pitch of the mumbling.
// lines: what they say. Each kind of moment picks one at random.
let HERO=0;
const HEROES=[
 {id:'wick',n:'Abel',d:'A shepherd. He left the gate open',gear:['crook','light'],hp:100,sp:6,voice:125,
  trait:'The one that stayed',say:'A ghostly ewe follows him and charges at enemies. Another joins at levels 5, 10 and 15',
  walk:{f:12.5,bob:.1,roll:.05,lean:.1,loll:.05},
  lines:{start:['Forty-one, forty-two. That is not right.','I only closed my eyes for a minute.'],fight:['Easy now. Easy.','You are not one of mine.','Come by!'],boss:['That one is not mine either.','Stay behind me, girl.'],low:['Not yet. I have not finished counting.','Who will shut the gate?'],streak:['Thirty-one, thirty-two...','That is a flock.'],item:['Somebody will want this back.','This will do.'],dodge:['Too slow, old thing.'],won:['One less.','Back to sleep with you.'],r2:['The birds have stopped.'],r3:['There is a church under there.'],r4:['Every light on. What a waste.'],r5:['Do not look at the flowers.'],r6:['This is my hill. This was my hill.']}},
 {id:'hazel',n:'Hazel',d:'A hare who went to war. She has walked this road before',gear:['lance','league'],hp:85,sp:6.7,voice:215,
  trait:'Drilled',say:'Every kill in a row makes her attack faster, and more so with each level',
  walk:{f:14,bob:.075,roll:.045,lean:.2,loll:.03},
  lines:{start:['Same road. Same boots.','I said I would not come back here.'],fight:['Form up. Oh. Right.','Left one first.','Quickly, then.'],boss:['Bigger. Slower.','I know you. You do not know me.'],low:['I have had worse.','Keep standing. Keep standing.'],streak:['Do not stop.','Next. Next. Next.'],item:['Standard issue it is not.','I will carry it.'],dodge:['Predictable.'],won:['Down. Move on.','Nobody will write that one down.'],r2:['We lost six men in this wood.'],r3:['Mind the water. It minds you.'],r4:['I was billeted here once.'],r5:['This was a graveyard last time.'],r6:['So that is where the road goes.']}},
 {id:'barley',n:'Barley',d:'Nobody hired him. He was just in the field',gear:['maul','bowl'],hp:125,sp:5.6,voice:78,
  trait:'Only straw',say:'Once in each region, the blow that should kill him only makes him fall over. Every level adds extra life',
  walk:{f:10,bob:.17,roll:.17,lean:.02,loll:.22},
  lines:{start:['Hello. I am a man.','Field is over there. I am over here. Good.'],fight:['Shoo.','Crows. Big ones.','I was put here for this.'],boss:['Very big crow.','Shoo?'],low:['I am coming out of myself.','Straw everywhere. Mine.'],streak:['Shoo! Shoo! Shoo!','So many hats.'],item:['For me? For me.','I will wear it like a man.'],dodge:['Wind took me.'],won:['Field is quiet.','They lie down so easily.'],back:['I got up. Do men get up?','Put me back in the wrong order.'],r2:['Trees. Tall sticks with no coat.'],r3:['Wet. I do not like wet.'],r4:['Fire. Fire. Fire. Walk quickly.'],r5:['They look at me like I look at crows.'],r6:['My field! Who burned my field?']}},
 {id:'corbin',n:'Corbin',d:'A poacher. The forest owes him nothing',goal:'Beat a boss without drinking a potion in that region',gear:['bow','decoy'],hp:85,sp:6.3,voice:150,
  trait:'Patience',say:'Stand still for a moment and the next attack hits more than twice as hard',
  walk:{f:13,bob:.05,roll:.03,lean:.2,loll:.02},
  lines:{start:['Quiet feet.','I was never here.'],fight:['Hold your breath.','One each.','Upwind. Good.'],boss:['That will feed a village.','Big heart. Big target.'],low:['Should have stayed up the tree.','Not like this. Not in the open.'],streak:['Do not count them. It is bad luck.'],item:['Finders.','Nobody saw that.'],dodge:['Missed me.'],won:['Leave the small ones.','Pluck them later.'],r2:['My wood. My trees. What did they do to it?'],r3:['Nothing here worth eating.'],r4:['I do not like roofs.'],r5:['Do not pick anything.'],r6:['The birds are upside down.']}},
 {id:'agnes',n:'Sister Agnes',d:'She buried everyone here. Most of them stayed',goal:'Reach the third region',gear:['hymn','skull'],hp:90,sp:5.8,voice:235,
  trait:'Last rites',say:'Every twelfth kill, a bell tolls. It strikes everything in sight and gives her back a quarter of her mana',
  walk:{f:11.5,bob:.04,roll:.02,lean:.06,loll:.02},
  lines:{start:['I have a list. It is getting longer.','Forgive me. I am going to be loud.'],fight:['Kneel.','You were buried once already.','Page nine.'],boss:['I will need a larger hole.','And who sent you?'],low:['Not today. I have the evening service.','I can hear the bell.'],streak:['Amen. Amen. Amen.'],item:['Lost property.','For the poor. I am the poor.'],dodge:['Providence.'],won:['Rest. I mean it this time.','Sleep.'],r2:['The leaves have no business being that red.'],r3:['My church. They sank my church.'],r4:['Who is lighting all of these?'],r5:['I did not plant this.'],r6:['This is not on the map of any heaven.']}},
 {id:'tinder',n:'Tinder',d:'A salamander. She was told not to',goal:'Beat a boss while wearing four Fire pieces',gear:['oil','trail'],hp:90,sp:6.2,voice:195,
  trait:'Fireproof',say:'Burning ground heals her, and she hits a third harder while standing near a fire',
  walk:{f:14,bob:.1,roll:.06,lean:.16,loll:.06},
  lines:{start:['It was cold. That is all I said.','I brought matches.'],fight:['Warm up.','Dry wood. Lovely.','Stand still, it catches better.'],boss:['Ooh. That will burn for days.','How dry are you?'],low:['I have gone out worse than this.','Just embers. Just embers.'],streak:['Look at it go!'],item:['Does it burn?','I will find out.'],dodge:['Sparks fly.'],won:['Ash.','Smells like home.'],r2:['Oh. Oh, all of this is so dry.'],r3:['Wet. Horrible. Wet.'],r4:['A whole town of candles. Finally.'],r5:['Flowers burn too.'],r6:['I did not do this one. I swear.']}},
 {id:'motley',n:'Motley',d:'The town fool. The town is gone. The joke is not',goal:'Put together three different pairs of gear that turn into something new',gear:['knives','dice'],hp:95,sp:6.3,voice:170,
  trait:'A new trick',say:'In every new region his weapon turns into another one, never a worse one',
  walk:{f:13.5,bob:.13,roll:.11,lean:.03,loll:.14},
  lines:{start:['Knock knock.','Stop me if you have heard this one.'],fight:['Tough crowd.','Pick a card. Any card. Too late.','And for my next trick.'],boss:['Your Majesty. You have something on your face. It is me.','Heckler.'],low:['It only hurts when I laugh.','That was not in the script.'],streak:['Encore! Encore!'],item:['Ta-da.','It was behind your ear.'],dodge:['Behind you!'],won:['You have been wonderful.','Nobody claps any more.'],r2:['Why did the birds stop? No, I am asking.'],r3:['This place has gone downhill.'],r4:['I used to be funny here.'],r5:['Everyone is a critic.'],r6:['I do not get this one.']}},
 {id:'forty',n:'Forty-One',d:'The one that was missing',goal:'Finish a journey',gear:['fists','bear'],hp:115,sp:6.1,voice:62,
  trait:'Head down',say:'Dodging is a charge that hurts everyone in the way and throws them aside',
  walk:{f:12,bob:.12,roll:.09,lean:.14,loll:.05},
  lines:{start:['...','I was counted. Then I was not.'],fight:['Baa.','I have hands now.','Move.'],boss:['You are not the shepherd.','I remember you.'],low:['...counting...','Not back in the pen.'],streak:['One. Two. Three. Asleep.'],item:['Mine.','Hands are useful.'],dodge:['Too woolly.'],won:['Quiet.','Now you jump the fence.'],r2:['I came this way.'],r3:['I drank here. It was a mistake.'],r4:['They made candles. Do not ask from what.'],r5:['I ate one of these. It is still looking.'],r6:['Home. Who is that in my place?']}}];
try{HERO=clamp(+localStorage.getItem('tallow-hero')||0,0,HEROES.length-1)}catch(e){}
const H_=()=>HEROES[HERO],is=id=>HEROES[HERO].id==id;
// ---------- talking ----------
let talkT=4,bub=null;
function speak(k,p=1,wait=9){if(talkT>0||Math.random()>p||panel||cere)return;const L=H_().lines[k];if(!L)return;const s=pick(L);talkT=wait;bub?.o.remove();const o=document.createElement('div');o.className='bub';o.textContent=s;$('labels').append(o);bub={o,t:1.3+s.length*.055};const v=H_().voice,n=Math.min(9,s.split(' ').length+1);for(let i=0;i<n;i++)tone(v*rnd(1.25,.85),v*rnd(1.1,.75),.085,.075,'sawtooth',i*.1+rnd(.02))}
