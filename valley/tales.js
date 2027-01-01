/* People worth talking to.
   Two kinds of thing live here. TALES are particular people with a story of their own: something they want, something they are not
   saying, a choice that is yours, and often somebody else, somewhere else, whose side of it you have not heard. CHATS are small true
   moments for everybody else: one odd thing you could ask about, and two ways to answer. OVERHEARD are scraps of talk between two
   people who have not noticed you.
   Dialogue goes through people.js; options that start with "t:" are ours. Progress is saved under `tales`. */
(function(){
'use strict';
const V=window.__valley,G=V&&V.GAME,THREE=window.THREE;
if(!V||!G||!G.qa||!G.social||!V.WD)return;
const Q=G.qa,P=V.P,C=window.ValleyPeopleCore,S=()=>G.state();
const D=()=>{const s=S();if(!s.tales)s.tales={f:{},chat:{}};return s.tales;},F=()=>D().f;
const PL=id=>V.WD.places.find(p=>p.id===id);
const trust=(n,k)=>{const m=G.social.memory(n);m.trust=Math.max(-100,Math.min(100,m.trust+k));};
const set=(k,v)=>{F()[k]=v===undefined?1:v;};
const pay=(c,why)=>{Q.coins(c);Q.tell('coin',(c>0?'+':'−')+Math.abs(c)+' coins'+(why?', '+why:''));};
const gain=(k,n)=>{Q.give(k,n||1);Q.tell(k,'+'+(n||1)+' '+(Q.ITEMS[k]?Q.ITEMS[k].n.toLowerCase():k));};
const past=(...st)=>G.story&&st.includes(G.story.data().stage);
const BACK=[['return','Something else.']];

/* ======================================================================== the people */
// at: [x, z, how far to look]; job: which people will do; nodes: what is said, and what you may say back
const spot=id=>{const p=PL(id);return p?[p.x,p.z,(p.r||40)+50]:null;};
const T={
 marta:{at:[V.TOWN_C[0],V.TOWN_C[1],130],roles:/woman|fisher/,name:['Marta','Pike'],job:'net mender',
  hail:'You there. You walk a lot of roads, by the look of those boots. Come here a moment.',
  hello:f=>f.marta==='truth'?'I hung his coat out this morning. For the moths. Then I gave it to the priest.':f.marta==='lie'?'I set one plate last night. First time in two years I got it right.':f.marta?'Anything? No. You would have said.':'Mind the net. Sit, if you can find a dry bit.',
  open:f=>f.tam&&!/truth|lie/.test(f.marta)?[['found','I found Tam.']]:f.marta?[]:[['start','You wanted something?']],
  nodes:{
   start:{say:'Two years ago my husband’s boat came back without him. Not a plank broken. The oars were shipped, tidy, and his boots were in the bottom, side by side.',opts:[['boots','His boots were off?'],['sorry','He drowned, then. I am sorry.']]},
   sorry:{say:'That is what the priest says. The priest has never rowed. You do not take your boots off to drown.',opts:[['boots','You think he walked away.']]},
   boots:{say:'I think a man who puts his boots side by side has somewhere to be. His name is Tam. Big ears. Whistles when he is lying. If you are ever out as far as Westmill, or past it, look at the ears.',fx(){set('marta','ask');},opts:[['yes','If I see him, what do I say?']]},
   yes:{say:'Nothing. Come and tell me. I have had two years to work out what I would say, and I keep changing it.',opts:BACK},
   found:{say:'Do not dress it up. Is he dead?',opts:[['truth','He is alive. He is a miller, in Westmill.'],['lie','He is dead, Marta. Drowned. I saw the grave.']]},
   truth:{say:'A miller. He is afraid of flour. He says it gets in his... No. No, I see. So it was me, then, and not the water. Well. That is worse, and I can stop looking at the lake. Take this. I was keeping it for his headstone.',fx(n){set('marta','truth');pay(45,'from Marta');trust(n,20);},opts:BACK},
   lie:{say:'A grave. With his name on it? Good. That is good. Somebody was kind, then. I will take the lamp out of the window tonight. Thank you. You did not have to come all this way to say it.',fx(n){set('marta','lie');trust(n,20);},opts:BACK}}},

 tam:{at:spot('westmill'),roles:/villager|farmer|merchant/,name:['Tam','Ferrier'],job:'miller',
  hail:'(He is whistling. He stops when he sees you looking at his ears.)',
  hello:f=>f.marta==='truth'?'You told her. I saw it on you before you were off the bridge. How did she look?':f.marta==='lie'?'So I am dead. I thought I would feel lighter.':f.tam?'Keep your voice down.':'Flour is by the sack. If you want less than a sack you want the baker.',
  open:f=>f.marta==='ask'&&!f.tam?[['start','Do you know a woman called Marta Pike?']]:f.marta==='truth'?[['how','She said you are afraid of flour.']]:f.tam?[]:[['ears','Anyone ever tell you about your ears?']],
  nodes:{
   ears:{say:'My mother, daily. She said God gave me two handles in case He needed to pick me up in a hurry.',opts:BACK},
   start:{say:'Pike? No. No Pikes here. (He starts to whistle, very quietly, and then notices that he is doing it.)',opts:[['whistle','You are whistling, Tam.'],['boots','She still has your boots.']]},
   whistle:{say:'...Is she well? No, do not tell me. Is she?',opts:[['why','She thinks you drowned. Why did you go?']]},
   boots:{say:'She kept them? They let in water. I told her for years they let in water.',opts:[['why','Why did you go, Tam?']]},
   why:{say:'I went out one morning and the lake was flat, and I thought: I could do this every day until I die. And then I thought: that is exactly what I am going to do. I was on the far bank before I had finished being frightened. Here, forty coins. Tell her I am dead. It is kinder. She could marry.',fx(){set('tam');},opts:[['take','Keep your money. I will think about what to tell her.'],['coins','Forty coins, then.']]},
   take:{say:'That is worse. At least if you took the money I would know what you were.',opts:BACK},
   coins:{say:'Thank you. Say it was quick. She will ask if it was quick.',fx(){if(!F().tampaid){set('tampaid');pay(40,'from Tam');}},opts:BACK},
   how:{say:'I am. It gets in my ears. (He looks at the mill for a while.) I might walk up to the lake. Not to go in. Just to where you can see the smoke.',opts:BACK}}},

 joan:{at:[V.INN[0],V.INN[1],30],shop:'inn',name:['Joan','Kettle'],job:'innkeeper',
  hail:'Oi. You have an honest face. That is rare enough in here to be useful.',
  hello:f=>f.ring==='done'?'The one who listens. First bowl is on the house, and before you ask, yes, there are mushrooms in it.':f.ring?'Well? Which of them was it?':'If it is wet, wipe your feet. If it is not wet, wipe them anyway.',
  open:f=>f.ring==='done'?[]:f.ring?[['name','I know who took your ring.'],['again','Tell me again what happened.']]:[['start','You look as though you have lost something.']],
  nodes:{
   start:{say:'My mother’s ring. I take it off for the dough. Last night it was on the shelf when I served the stew, and gone by the time they were singing. Three of them sat near enough to reach. They are all still here, because it rained, and because none of them has paid.',fx(){set('ring','ask');},opts:[['who','Who are the three?'],['stew','What was in the stew?']]},
   stew:{say:'Mushrooms. I never put mushrooms in, my mother thought they were unlucky. Last night was the first time in twenty years. Look where it got me.',opts:[['who','Who are the three?']]},
   who:{say:'Ask them yourself, they are sitting right there trying to look like furniture. Do not say you came from me. They will know, but do not say it.',opts:BACK},
   again:{say:'On the shelf when I served the stew. Gone by the singing. New stew, mind you, first one I have ever made with mushrooms. Three of them near enough. One of them is a liar, and the other two are only drunk.',opts:BACK},
   name:{say:'Go on, then. Quietly. If I throw out the wrong one I lose a customer.',opts:f=>[['s0','It was '+susp(0)+'.'],['s1','It was '+susp(1)+'.'],['s2','It was '+susp(2)+'.']]},
   s0:{say:'The singer? I heard that voice all night from the kitchen. I wish it had stopped long enough to steal something. No. Listen to them again.',opts:BACK},
   s2:{say:'No, that one could not steal a nap. Listen to them again. Somebody told you something they should not have known.',opts:BACK},
   s1:{say:'Left before the stew, and yet knew what was in it. Ha! You clever thing. Wait there. (There is a short conversation behind the kitchen door, and the sound of a ladle.) It was in the boot. They always think of the boot. Here, this is yours, and there is a bed upstairs with your name on it, if it were not that I have never asked your name.',fx(n){set('ring','done');pay(35,'from Joan');trust(n,25);S().gear.room=S().gear.room||true;Q.tell(null,'You now have a bed at the inn, free, for good.');},opts:BACK}}},
 susp0:{at:[V.INN[0],V.INN[1],14],inside:true,name:['Piers','Lark'],job:'traveller',when:f=>f.ring==='ask',
  hello:()=>'If this is about the singing, I regret nothing.',open:()=>[['start','Where were you when the stew came round?']],
  nodes:{start:{say:'On this table. On it, not at it. I sang the one about the bishop, and then the one about the bishop’s sister, and by the end the whole room was with me, except the sour one, who had gone. I did not eat. You cannot sing on stew.',opts:BACK}}},
 susp1:{at:[V.INN[0],V.INN[1],14],inside:true,name:['Godwin','Rook'],job:'traveller',when:f=>f.ring==='ask',
  hello:()=>'I am having a quiet drink. I had a quiet drink yesterday as well.',open:()=>[['start','Did you see anything last night?']],
  nodes:{start:{say:'Me? I was away early. Gone before the food came out, more is the pity. Mushroom stew, on a wet night, and I missed it. No, I saw nothing. Ask the singer.',opts:[['sure','You left before the stew was served?']]},sure:{say:'Well before. I told you. Why are you looking at me like that?',opts:BACK}}},
 susp2:{at:[V.INN[0],V.INN[1],14],inside:true,name:['Mabel','Sedge'],job:'carter',when:f=>f.ring==='ask',
  hello:()=>'Is it still raining? It was raining when I sat down. That was yesterday, I think.',open:()=>[['start','Were you here for the stew last night?']],
  nodes:{start:{say:'Two bowls. I remember because I ate the second one with my forehead. The fellow in the corner was up at the counter when it came, asking Joan for salt. Funny. You ask for salt when you have a bowl.',opts:BACK}}},

 edric:{at:[V.GATEW.x,V.GATEW.z,120],roles:/guard|soldier/,name:['Osric','Wren'],job:'gate guard',
  hail:'Halt. No, go on, you are all right. I am meant to say it to somebody every hour.',
  hello:f=>f.osric==='told'?'I taught the new boy the second verse. He sings it flat. It is nearly right.':f.osric?'Nothing on the east road today. I would have seen.':'Stand up straight when you talk to a guard. That was a joke. Nobody ever knows.',
  open:f=>f.osric==='told'?[]:f.osric&&past('wenna','king2','end','report')?[['news','Osric. I have been to Ashford.']]:f.osric?[]:[['start','You keep looking east.']],
  nodes:{
   start:{say:'My brother rode out with Ranulf’s patrol. Edric. He is nineteen. He sings on a horse, on watch, in chapel, in the bath. The captain put him at the back so the enemy would hear him last.',fx(){set('osric');},opts:[['song','What does he sing?'],['back','I am sure he will be back.']]},
   back:{say:'Everyone is sure. You are the ninth. It is a kind thing to say, and I have started to hate it. Sorry.',opts:[['song','What does he sing?']]},
   song:{say:'The one about the goose who went to court. There are eleven verses, and he made up four of them, and those are not for the chapel. If you hear a goose song out there, coming from anywhere, anywhere at all, you follow it. Promise me that.',opts:[['promise','I promise.'],['cannot','I cannot promise that.']]},
   promise:{say:'Good. That is one more pair of ears than yesterday.',fx(n){set('goose');trust(n,10);},opts:BACK},
   cannot:{say:'No. That is honest. Listen out anyway.',fx(n){trust(n,6);},opts:BACK},
   news:{say:'Say it fast.',opts:[['truth','I found their shield, and a letter. Not him. But there may be a way they are alive.'],['soft','There was no sign of him. That could be good.']]},
   truth:{say:'Under the hill. Alive, under the... Right. (He puts the end of his spear down very carefully.) When the king sends people in there, I am going. I do not care what he says. Take this, it is Edric’s, he left it because it rattled. Bring it back to him yourself.',fx(n){set('osric','told');gain('draught',2);trust(n,30);},opts:BACK},
   soft:{say:'You looked at your feet before you said that. It is all right. Come back when you can say the other thing.',opts:BACK}}},

 maren:{role:'queen',name:['Maren','Queen Maren',1],job:'queen',
  hail:null,
  hello:f=>f.maren?'You again. Tell me something, or stand there and be restful. Either will do.':'Do not bow. I have seen four hundred people bow this month, and I could draw you the tops of their heads.',
  open:f=>f.maren?[]:[['start','Is there something you would rather I did?']],
  nodes:{
   start:{say:'Yes. Everyone who walks up that carpet tells my husband what he would like to hear. Tell me one true thing about this hall. Anything. I will know if it is not true.',opts:[['cold','It is freezing. Your guards have blue hands.'],['fear','Everyone in here is afraid of something in the east, and nobody will say so.'],['fine','It is the finest hall I have ever seen.']]},
   fine:{say:'And how many have you seen? (She waits.) One. There, that was the true thing, and I had to fetch it myself. Try again another day.',opts:BACK},
   cold:{say:'They have. I have asked for a second hearth for three winters, and been told about the cost of stone. In a castle. Thank you. Buy yourself some gloves. Buy one of them some too.',fx(n){set('maren','cold');pay(30,'from the queen');trust(n,15);},opts:BACK},
   fear:{say:'(She does not look at the king.) His grandmother used to put salt on the east windows. He thinks I do not know that he has started doing it. Whatever you find out there, tell him all of it. If he makes the face, keep talking.',fx(n){set('maren','fear');pay(30,'from the queen');trust(n,20);},opts:BACK}}},

 bess:{at:spot('oakhurst'),shop:'inn',name:['Bess','Hollin'],job:'innkeeper',
  hail:'Seven stools at that end are taken. Yes, I know they look empty.',
  hello:f=>f.bess?'Seven stools. I dust them.':'Welcome to Oakhurst. Sit anywhere except there.',
  open:f=>f.bess?[]:[['start','Whose are the empty stools?']],
  nodes:{
   start:{say:'The night shift, from the silver mine. Seven of them, every morning for eleven years, black as boots and wanting eggs. Twelve days ago I cooked seven plates of eggs.',opts:[['search','Has nobody gone to look?'],['eggs','What did you do with the eggs?']]},
   eggs:{say:'(She laughs, and it surprises her.) I ate them. All of them. I sat there and ate fourteen eggs, and I was so angry with them for being late.',opts:[['search','Has nobody gone to look?']]},
   search:{say:'Hew the smith went. He came back and shut his forge for a day, and he will not tell me what he heard. Heard, he said. Not saw. You could ask him. He likes strangers. He thinks we are all fools.',fx(n){set('bess');trust(n,8);},opts:BACK}}},

 hew:{at:spot('oakhurst'),shop:'smith',name:['Hew','Cobb'],job:'blacksmith',
  hail:null,
  hello:f=>f.hew==='done'?'Three knocks. I count them in my sleep.':f.hew?'Is it lit?':'If it is bent I can straighten it. If it is broken I can weld it. If it is stupid I can sell you another one.',
  open:f=>f.hew==='lit'?[['lit','I hung the lantern.']]:f.hew==='done'||f.hew?[]:[['start',f.bess?'Bess says you went up to the mine.':'You look like you have not slept.']],
  nodes:{
   start:{say:'My brother Alf is down there. I got as far as the mouth. There is a cold comes out of it, and I shouted his name, and I waited. And something said it back. Not an echo. An echo does not wait until you have started to walk away.',opts:[['said','What did it sound like?'],['do','What do you want me to do?']]},
   said:{say:'Like somebody trying the word on. I have hit hot iron every day since I was nine, and I ran.',opts:[['do','What do you want me to do?']]},
   do:{say:'Nothing brave. Take this lantern and hang it on the post at the mouth, so if they come up in the dark they know which way is out. I made it to burn for a month. I cannot seem to walk it there.',fx(){set('hew','carry');Q.tell('candle','You take Hew’s lantern');},opts:[['go','I will hang it.']]},
   go:{say:'If you hear anything, do not answer it. I mean that kindly.',opts:BACK},
   lit:{say:'And? You heard it. I can see you did.',opts:[['three','Something knocked. Three times.'],['no','Nothing. It was quiet.']]},
   no:{say:'You are a poor liar and I am glad of it. Here. That is for the walk.',fx(n){set('hew','done');pay(40,'from Hew');trust(n,15);},opts:BACK},
   three:{say:'Three. (He sits down on the anvil.) When we were boys we had one wall between our beds. Three knocks meant, are you awake. Two meant yes. ...I have to think. Take this. You have done more than you know. Three. God help me, he is awake.',fx(n){set('hew','done');set('alf');pay(60,'from Hew');trust(n,30);},opts:BACK}}},

 anselm:{at:spot('monastery'),roles:/priest/,name:['Anselm','Brother Anselm',1],job:'monk',
  hail:'Psst.',
  hello:f=>f.anselm?'I am not speaking. This is not speaking. This is breathing with corners on it.':'(He puts a finger to his lips, looks both ways, and then:) Thank heavens. A person.',
  open:f=>f.anselm?[]:[['start','Are you allowed to talk?']],
  nodes:{
   start:{say:'I have taken a vow of silence. It is going very badly. This is the ninth day, and so far I have been silent for about forty minutes, and I was asleep for some of those. What is happening out there? Is there still cheese?',opts:[['bells','Why has the monastery stopped ringing its bells?'],['cheese','There is still cheese.']]},
   cheese:{say:'(He closes his eyes for a moment.) Good. Good. We have a brother who makes it, but he makes it as a penance.',opts:[['bells','Why has the monastery stopped ringing its bells?']]},
   bells:{say:'Ah. That one I really should not. ...We rang for vespers. And when we stopped, it went on. Not our bell. Lower. From the south, from under the hill where they dig the silver. The abbot counted it. It rang the same number we had. He said, then we will not ask it any more questions.',fx(n){set('anselm');trust(n,12);},opts:[['why','It answered you?']]},
   why:{say:'The abbot says it is the wind. The abbot has also moved his bed away from the wall. Take these, I grow them where he cannot see. And if anyone asks, I was a tree.',fx(){gain('herb',4);},opts:BACK}}},

 sibyl:{at:spot('amberley'),roles:/woman/,name:['Sibyl','Quill'],job:'weaver',
  hail:'You are looking at the trees. Everyone looks at the trees. Go on, ask.',
  hello:f=>f.sibyl?'Back for another one? I have eleven. I only tell the good three.':'Welcome to Amberley, where it has been autumn for ninety years, and we still have not finished sweeping.',
  open:f=>f.sibyl?[]:[['start','Why are the trees gold?']],
  nodes:{
   start:{say:'Three stories. You may have all of them, but you must tell me which one you believe. The first: a king lay dying, and asked for one more autumn, and the valley misunderstood how many. The second: a girl was told to wait for someone until the leaves fell. She was very stubborn. So they did not.',opts:[['third','And the third?']]},
   third:{say:'The third: there is something wrong with the soil. So. Which is it?',opts:[['king','The king.'],['girl','The girl.'],['soil','The soil.']]},
   king:{say:'A romantic, and a royalist. You will die poor. Here, before you do.',fx(n){set('sibyl','king');gain('apple',2);trust(n,8);},opts:[['truth','Which one is true?']]},
   girl:{say:'(She is quiet for a moment.) That is the one my grandmother told. She used to stand at the end of the lane in the evenings. We thought it was for the air.',fx(n){set('sibyl','girl');gain('apple',2);trust(n,14);},opts:[['truth','Which one is true?']]},
   soil:{say:'Ha! My husband says the soil. Married nineteen years. I tell people it was the pigeons he came for.',fx(n){set('sibyl','soil');gain('apple',2);trust(n,8);},opts:[['truth','Which one is true?']]},
   truth:{say:'I dye cloth for a living, my love. When I was six I found my grandmother up a ladder at midnight with a bucket of my yellow, painting one single leaf. I never asked. I tell you, though, I have looked at a great many leaves since.',opts:BACK}}},

 feudA:{at:spot('highfold'),roles:/farmer|villager/,name:['Leof','Barrow'],job:'goat farmer',
  hail:'If you are going down to the castle, I have a message for a thief.',
  hello:f=>f.feud==='done'?'She wrote back. Four words. That is three more than last year.':f.feud?'Did you say it? In those words?':'Highfold. Highest village in the valley, and still not far enough from my sister.',
  open:f=>f.feud==='reply'?[['reply','Agnes sent an answer.']]:f.feud?[]:[['start','What did your sister do?']],
  nodes:{
   start:{say:'Took the good pan. When Mother died. I turned round to see to a goat, and when I turned back there was a nail in the wall and no pan. She is grand now, she counts spoons for the king. You go to the castle and you find Agnes Barrow, and you tell her: Leof says you are a thief, and your dumplings were always hard.',opts:[['exact','I will tell her exactly that.'],['pan','You have not spoken since, over a pan?']]},
   pan:{say:'Eight years. It was a very good pan. (He looks at the goats.) She used to do the voices, when she told a story. Nobody does the voices now. Never mind. Thief. Dumplings. Go on.',opts:[['exact','I will take it to her.']]},
   exact:{say:'Good. And look at her face when you say dumplings.',fx(){set('feud','sent');},opts:BACK},
   reply:{say:'Well? What does the thief say?',opts:f=>[['r1',f.feudsaid==='hard'?'She says the pan is burnt through, and it serves you right.':'She says she still has the pan. She has never once cooked in it.']]},
   r1:{say:f=>f.feudsaid==='hard'?'Burnt through! She let it... (He stops.) She used it, then. Every day, to burn it through. Huh. I had her down as keeping it on a wall. Here. Buy yourself something hot.':'Never cooked in... Then what did she take it for? (A long silence. One of the goats coughs.) Oh. Oh, the daft woman. She wanted the same thing I wanted. Here, take this, I need to go and find a pen. I need to find out if I can write.',fx(n){set('feud','done');pay(F().feudsaid==='hard'?25:55,'from Leof');trust(n,20);},opts:BACK}}},
 feudB:{court:true,roles:/queenlady|noble|woman|maid/,name:['Agnes','Barrow'],job:'keeper of the king’s spoons',
  hail:null,
  hello:f=>f.feud==='sent'?'You smell of goat. Did my brother send you?':f.feud?'Four hundred and twelve. Do not speak to me, I am at four hundred and twelve.':'If you touch a spoon I will know which hand.',
  open:f=>f.feud==='sent'?[['start','I have a message from Leof.']]:[],
  nodes:{
   start:{say:'(She puts down the spoon she is holding.) Eight years. Go on, then. What does he say?',opts:[['hard','He says you are a thief, and your dumplings were hard.'],['soft','He says nobody does the voices any more.']]},
   hard:{say:'HARD? He ate nine! He ate nine, and then he cried because there was not a tenth! You tell him the pan burnt through years ago, and it serves him right.',fx(){set('feud','reply');set('feudsaid','hard');},opts:BACK},
   soft:{say:'(She picks up the spoon, and polishes it, and polishes it.) He would never say that. You asked him something, and he said it to the goats. ...I still have it. The pan. I have never cooked in it. It has the dent on the handle where she used to knock it, to call us in. Tell him that.',fx(n){set('feud','reply');set('feudsaid','soft');trust(n,25);},opts:BACK}}},

 dunstan:{at:spot('brackenford'),roles:/villager|farmer/,name:['Dunstan','Hale'],job:'hero',
  hail:'Mind yourself on that road, friend! I killed a wolf there, you know. Size of a cow.',
  hello:f=>f.dunstan==='kind'?'Size of a cow. (He winks at you. It is a very bad wink.)':f.dunstan==='mean'?'I am only a hedger. Do you want a hedge?':'You will have heard of me. No? Well, you are not from here.',
  open:f=>f.dunstan?[]:[['start','Tell me about this wolf.']],
  nodes:{
   start:{say:'Size of a cow. Eyes like lamps. I had only a hedging knife, and one of my shoes. We looked at each other for an hour. Then I went for it, and it was over like that.',opts:()=>[['teeth','How many claws on a wolf’s front foot?'],...(Q.count('pelt')>0?[['pelt','(Show him a wolf pelt.) This size?']]:[]),['wow','That is a remarkable story.']]},
   wow:{say:'It is, is it not? It gets better every year. I mean, I remember it better.',opts:[['teeth','How many claws on a wolf’s front foot?']]},
   teeth:{say:'...Six. (He watches your face.) Four. It was dark.',opts:[['kind','Five. If anyone else asks, it is five.'],['mean','You have never seen a wolf in your life.']]},
   pelt:{say:'(He touches it with one finger.) It is so small. (Very quietly.) There were children on that road. I told them I had killed it, so they would go home past the wood and not be frightened. And then everyone was so pleased with me.',opts:[['kind','It was a good lie. Keep it.'],['mean','People should know the truth.']]},
   kind:{say:'You are a decent sort. Here, they keep giving me these, because of the wolf. I cannot eat them all. I have tried.',fx(n){set('dunstan','kind');gain('cheese',2);trust(n,25);},opts:BACK},
   mean:{say:'No. No, that is fair. (He takes a wolf’s tooth off a string round his neck. It is a sheep’s.) I will tell them tomorrow. It was nice, though.',fx(n){set('dunstan','mean');trust(n,-4);},opts:BACK}}},

 tib:{place:'camp',roles:/child/,name:['Tib','Fletcher'],job:'child',
  hail:'Are you going back there? To our house?',
  hello:f=>f.tib==='done'?'He has a stable now. It is a boot.':f.tib==='have'?'What have you got? What is it? What is it?':'Mam says I am not to bother people.',
  open:f=>f.tib==='have'?[['give','I found somebody in Ashford who was asking for you.']]:f.tib?[]:[['start','You can bother me.']],
  nodes:{
   start:{say:'I left Button. He is a horse. He is this big, and he has three legs because of an accident. I put him by the church wall so he could see, and then there was the bell, and Mam picked me up and she does not pick me up any more, I am too big, and she ran.',opts:[['look','If I am ever in Ashford, I will look for him.'],['gone','Button may not be there any more, Tib.']]},
   gone:{say:'He is, though. He is made of the same as the door. Dad made him out of the bit that was left over. (He thinks.) If the door burned then he might be a bit burned. I would not mind a bit burned.',opts:[['look','I will look by the church wall.']]},
   look:{say:'You have to call him or he gets scared. You do not have to do it loud.',fx(){set('tib','ask');},opts:BACK},
   give:{say:'BUTTON! (He holds the little horse against his neck with both arms, and says something to it that you are not meant to hear.) He says it was very loud, and then it was very quiet, and then there was you. (He digs in his pocket.) This is my second best stone. It is yours now. You cannot say no, because I already said it.',fx(n){set('tib','done');trust(n,50);const m=V.NPCS.find(q=>q.story==='maud');if(m&&m.person)trust(m,30);Q.give('stone');Q.tell(null,'+1 second best stone');},opts:BACK}}}
};
if(!Q.ITEMS.stone)Q.ITEMS.stone={n:'Second best stone',v:0,quest:true,keep:true,use:'Look',said:'Grey, with a white line round it, all the way. You can see why it was second best. You can see it was close.'};
if(!Q.ICON.stone)Q.ICON.stone=Q.ICON.coin;
const susp=i=>{const n=T['susp'+i].npc;return n?n.first:'that one';};

/* ======================================================================== small moments for everyone else */
// [who (by job), what you notice, what they say, [your answer, theirs], [your answer, theirs]]
const CH=[
 [/farmer|shepherd|woodcutter|carter|hedger/,'What happened to your hand?','Goose. Do not laugh. Everybody laughs, and then they meet the goose.',['I am not laughing.','You are, though. In the eyes. It is all right. She has laid an egg since, so we are speaking again.'],['What did you do to the goose?','I said good morning to it. In what I now understand was the wrong tone.']],
 [/farmer/,'Is that a good field or a bad field?','That is my father’s field. He said it was a bad field every day of his life, and he would have killed any man who agreed with him.',['Looks good to me.','(He nods slowly.) He would have liked you. He would have told you that you were wrong.'],['It looks terrible.','Ha! Out. Get out. Come back tomorrow.']],
 [/farmer/,'You are talking to that turnip.','I was asking it a question. My wife is at her sister’s, and the dog has stopped listening.',['What did it say?','It said to stop worrying about the rain. Turnips always say that. They are for the rain.'],['Is everything all right?','She comes back on market day. It is only four days. It is a very quiet house, though, four days.']],
 [/weaver|mender|launderer/,'Whose shirt is that?','The steward’s. You learn a great deal from a shirt. This one cries at supper, and wipes his nose on the left.',['Should you be telling me that?','No. But you should see what I am not telling you. That is in the wash basket.'],['What does my shirt say?','That you sleep outside, you were raised by somebody who cared about collars, and you have not eaten a proper meal since the new moon. Am I close?']],
 [/weaver|mender/,'You have sewn that pocket shut.','On purpose. It is my husband’s. He keeps putting snails in it, for the garden, and forgetting.',['He sounds kind.','He is kind to snails. I would like to be a snail, some weeks.'],['Will he notice?','He has not noticed the last three.']],
 [/gardener/,'What are you growing?','Patience, mostly. Also leeks. The leeks are doing better.',['How long do leeks take?','All of it. They take all of it.'],['And the patience?','Slugs got it.']],
 [/fisher/,'Caught anything?','A cold. And a boot. And yesterday a different boot, for the other foot, so I am one more bite away from being well dressed.',['What size?','Hers. That is the strange part. My wife lost those boots in the river the summer we met.'],['No fish, then?','There is a big one. He knows my name. I will not say his, he might be listening.']],
 [/fisher/,'Why do you fish with your back to the lake?','He gets suspicious if you look at him.',['Who does?','(Without turning round.) Do not look. Big fellow. Grey. He has been laughing at me since Easter.'],['Does it work?','It has not worked yet. But he is worried. I can feel that he is worried.']],
 [/baker/,'That loaf looks like the king.','It does, does it not? I did not mean it to. I have been trying to sell it all day, and nobody dares cut it.',['I would cut it.','Then you are a traitor, and it is two coins.'],['You could eat it yourself.','I got as far as the chin. I felt watched.']],
 [/greengrocer|trader/,'Do people really haggle over an apple?','A woman once talked me down so far that I paid her to take it. I think about her most days.',['Did you marry her?','(He points with his thumb. A woman behind him lifts one hand without looking up.) Thirty years. I have never won.'],['What did she say?','Nothing! She just looked at it, and then at me, and she sighed.']],
 [/watchkeeper|soldier|royal guard|gate guard/,'What are you guarding?','Officially, the peace. In practice, that door. I do not know what is behind it. I asked once, and the captain said, a wall.',['Have you looked?','It is a wall. But they were very serious about it.'],['Is it dull?','I have given every stone in that tower a name. That one is Gerald. He is new.']],
 [/watchkeeper|soldier|gate guard/,'Ever had to draw that sword?','Once. It stuck. We both stood there while I pulled. In the end he helped me, and then he went quietly.',['He helped you?','He held the scabbard. Nice fellow. Three months, he got.'],['Does it still stick?','I would rather you did not mention it where the bandits can hear.']],
 [/soldier|watchkeeper|royal guard/,'You look tired.','Night watch. Something walks the east wall about the third hour. We have all heard it. We have all agreed that it is a cat.',['Is it a cat?','It is a cat with boots on.'],['Has anyone gone to see?','We drew straws. The straws went missing.']],
 [/priest|monk/,'What do you pray for?','Today? For the woman at the back who snores in my sermons. She has not come for two weeks. I find I preach very badly to people who are awake.',['Maybe she is ill.','I took soup. She said she was only tired. Then she asked how the sermon was, and I started to tell her, and she was asleep. It was the best I have felt all month.'],['Maybe the sermons improved.','(He laughs so hard he has to hold on to something.) No. No, that will not be it.']],
 [/child/,'What are you hiding?','Nothing. (Something in the pocket croaks.) That is my stomach.',['Does your stomach have a name?','Sir Humphrey.'],['Your stomach is trying to get out.','He does that. He wants to see the world, but he always goes to the same puddle.']],
 [/child/,'What are you looking at?','That cloud was a pig, and now it is my uncle. It did not have to change very much.',['I see a boat.','(A long look.) No. But thank you for trying.'],['Does your uncle know?','He is a bit deaf. So I say it quite often.']],
 [/child/,'Want to hear a secret?','I want to TELL you a secret. Grown-ups always get it the wrong way round. All right. The scarecrow by the mill has moved.',['Moved where?','Nearer.'],['Are you sure?','I put a stone where his foot was. The stone is still there.']],
 [/child/,'Should you not be at home?','I am running away. I am only allowed to go as far as the well, though.',['Good luck out there.','Thank you. If my mother asks, I went that way. And I will be back for supper.'],['Why are you running away?','There was a parsnip.']],
 [/innkeeper/,'Heard anything good?','A man told me yesterday that he had been dead for an hour once, and it was mostly like waiting for soup.',['Did you believe him?','He tipped like a man who had seen something.'],['What kind of soup?','That is what I asked! He could not remember. Useless.']],
 [/traveller|trader|pedlar/,'Where are you going?','I thought I was going north. Then I asked a man, and he said I had been going north for two days, and that was why I was in the south.',['Do you want directions?','No, no. I do so much better when I do not know. I met you, did I not?'],['Where did you want to go?','(Honestly surprised.) Do you know, you are the first to ask that. I shall have to think of somewhere.']],
 [/traveller|carter|trader/,'How is the road?','Long in the middle. The ends are all right.',['Seen anything strange?','A cow on a bridge, looking down at the water like it had lost a ring. I took my hat off. It seemed the thing to do.'],['Any trouble?','Two men wanted my purse. I showed them what was in it. They gave me an apple.']],
 [/court|steward|noble/,'What does a steward do all day?','I stand where a decision was made, and look as though it was a good one.',['Was it?','(Through a perfectly still smile.) They have put the armoury above the kitchens. In August we could not get into it for the smell of onions.'],['It sounds restful.','I have not sat down since the harvest feast. I think I may have forgotten which parts bend.']],
 [/court|adviser/,'What is the gossip?','The herald is in love. He announced the wrong duke three times on Tuesday. She was standing by the pillar.',['Who is she?','She polishes the pillar. She has been polishing that one pillar since the spring. You may draw your own conclusions.'],['Does she know?','Everyone knows. The pillar knows.']],
 [/herald/,'You have a very fine voice.','THANK YOU. Sorry. Thank you. It only has the one size.',['Does it hurt?','ONLY WHEN I am tender. My poor mother. I told her I loved her once, and the pigeons left.'],['Announce me.','(Delighted, he draws breath.) ...I do not know your name. Nobody ever tells me a name. They just point.']],
 [/jester/,'Are you ever sad?','Professionally, no. On Thursdays, after the washing up, a little.',['Is it a good job?','I am the only one in here who can call him an idiot to his face. I have done it twice a day for ten years, and he has thanked me every time. Somebody ought to worry about that.'],['Tell me a joke.','A king walks into a hall. ...No, that is it. That is the job.']],
 [/woodcutter/,'You missed one.','I did not miss it. I have been not cutting that one down for fourteen years. We have an arrangement.',['What does the tree do?','It does not fall on my house. I consider that generous.'],['Why that one?','I proposed under it. She said she would think about it. She is a careful thinker, my wife. It was November by then.']],
 [/shepherd/,'Do they have names?','They have numbers. (He looks round, and lowers his voice.) That is Duchess. That one is Little Margaret. If the farmer asks, they have numbers.',['Which is your favourite?','You cannot ask me that in front of them.'],['What is that one called?','Mutton. It was a joke, and now I cannot look at her.']],
 [/shepherd|farmer/,'What do you make of the weather?','See that ewe? When she lies down, it rains. When she stands up, it also rains. She is not a very good ewe, but I like to feel I am doing something.',['It looks clear today.','Do not say it where she can hear.'],['Have you tried asking her?','She just looks at me like I owe her money.']],
 [/herbalist/,'What is that one for?','That is for a cough. That is for a broken heart, which is to say it is the same as the cough one, with honey. And that one is parsley.',['Does the heart one work?','It gives them something to hold in both hands. I have come to think that is most of it.'],['What does parsley do?','It is parsley. It is for soup. Are you all right?']],
 [/blacksmith/,'Is it true you can tell a man by his horseshoe?','No. I can tell a horse by it. I can tell a man by whether he holds the horse himself, or tells his boy to.',['What about me?','You walked. That is either very honest or very poor.'],['Ever been wrong?','About a man? Once. I married him to my sister.']],
 [/launderer|gardener|weaver|mender|carter|farmer|trader/,'Were you singing just now?','No. (A pause.) Was it good?',['It was lovely.','Do not tell anyone. They will want it at weddings, and I only know the one, and it is about a hanging.'],['It was loud.','That is what I was told in church. I have been asked to sing only on the inside.']],
 [/launderer|gardener|weaver|mender|carter|farmer|trader/,'You look like you have lost something.','I walked in here for a reason. That was this morning.',['Try walking out and coming in again.','I have been doing that. The neighbours have started to nod.'],['Was it important?','I had an expression on my face like it was. I remember the expression.']],
 [/launderer|gardener|weaver|mender|carter|farmer|trader|woodcutter/,'Who are you waving at?','That woman on the hill. She waves every evening, so I wave. We have done it for six years. I have no idea who she is.',['You could go and meet her.','And what if we do not get on? No. We have something very good here.'],['Maybe she is waving at someone else.','(The hand comes down slowly.) I am going to forget you said that.']],
 [/launderer|gardener|weaver|mender|carter|farmer|trader|woodcutter|fisher/,'That is a lot of candles.','For the east window. My mother did it, and I laughed at her. Then Ashford burned, and I went and bought candles.',['Does it help?','I sleep. Whether the candles have anything to do with it, I would rather not test.'],['What are you afraid of?','I do not know. That is what I do not like about it. I was always very good at knowing.']],
 [/launderer|gardener|weaver|mender|carter|farmer|trader|woodcutter/,'Is that your dog?','No. He comes at noon, he looks at me as though I have disappointed him, and he goes. I have started putting on a clean shirt.',['Have you fed him?','He will not take food. I think he only comes for the judgement.'],['What is his name?','I call him Father.']],
 [/launderer|gardener|weaver|mender|carter|farmer|trader/,'Why is there a chair in the road?','I am waiting for my brother. He said he would be back by dinner. He did not say which.',['How long has it been?','It is a comfortable chair. (A pause.) Four years. He is a bad judge of time, always was.'],['I hope he comes.','So do I. I have thought of something very rude to say to him, and I would hate to waste it.']],
 [/launderer|gardener|weaver|mender|carter|farmer|trader|woodcutter/,'What would you do with a hundred coins?','Mend the roof. (A long pause.) No, I would buy a hat. A terrible one, with a feather. And sit under the hole in it.',['Buy the hat.','You are a dangerous person. I like you.'],['Mend the roof.','That is what the roof says.']],
 [/launderer|gardener|weaver|mender|carter|farmer|trader|fisher/,'Have we met?','You have one of those faces. I thought you were my cousin until you started listening.',['What is your cousin like?','Exactly like you, but he owes me a goat.'],['I will take that kindly.','Do. He is the handsome one. He would have to be.']],
 [/royal guard/,'Can you move?','(Without moving his lips.) No.',['Does your nose itch?','(A very long silence. His eyes begin to water.) Why would you do that? Why would you do that to a person?'],['Is it hard, standing still?','(Barely a whisper.) The queen drops grapes on purpose, to see if we look. I have looked twice. She knows.']],
 [/king/,'Do you enjoy being king?','(He glances at the queen, who is looking at the ceiling.) I wanted to keep bees.',['You could keep bees.','I asked. There was a committee. They have been on it since spring, and there are now two committees.'],['Kings can do what they like.','That is what I thought too. I was nine, and I was very much looking forward to it.']]
];

/* ======================================================================== scraps of talk between two people */
const OV=[
 ['He said what?','He said it was the best pie he had ever eaten.','And what is wrong with that?','I gave him the dog’s.'],
 ['You are standing on my foot.','I know. I was waiting to see how long you would be polite about it.'],
 ['They say it was hounds, at Ashford.','They say it was fire.','My cousin says the ground opened.','Your cousin said that about the harvest dance.'],
 ['If I tell you, you have to promise not to look.','I promise.','Behind you.','...You said not to look. Now I cannot think about anything else.'],
 ['I am not saying he is stupid.','What are you saying?','I am saying he put the ladder down to climb it.'],
 ['Did you hear the bell last night?','What bell?','Good. That is what I told my wife. What bell.'],
 ['How is your mother?','Better. She threw a shoe.','Oh, thank God.'],
 ['There is a new one in the cells.','What did he do?','Took a wheel of cheese, and would not say where he hid it.','So where is it?','They can smell it. That is the worst part.'],
 ['I dreamed about the Old Wood again.','The same one?','It was nearer this time.','...Do not tell the children.'],
 ['She asked me to dance.','And?','I said I would think about it.','You FOOL.'],
 ['That is the one who walked out of Ashford.','That one? I thought they would be taller.'],
 ['Do you ever think there is more than this?','More than what?','Turnips.','...What, like swedes?']
];

/* ======================================================================== finding who is who */
const all=()=>G.social.all;let bound=false;const CHAT=new Map();
function bind(){if(bound||!all()[0]||!all()[0].person)return;bound=true;
 const ROYAL={king:'king',queen:'queen',royalguard:'royal guard',jester:'jester',herald:'herald'};for(const n of all())if(ROYAL[n.role])n.person.job=ROYAL[n.role];
 const used=new Set(),org=n=>n.origin||[n.x,n.z];
 for(const id in T){const t=T[id];let c=all().filter(n=>!used.has(n)&&!n.foe&&!n.wall&&n.talk!==false&&!n.encKey&&!(n.story&&id!=='maren'&&id!==n.story));
   if(t.role)c=c.filter(n=>n.role===t.role);else{if(t.shop)c=c.filter(n=>n.shop===t.shop);else c=c.filter(n=>!n.shop);if(t.roles)c=c.filter(n=>t.roles.test(n.role));
     if(t.court)c=c.filter(n=>n.court);if(t.inside)c=c.filter(n=>V.floorH(org(n)[0],org(n)[1])>-1e8);
     const p=t.place?PL(t.place):null,at=p?[p.x,p.z,40]:t.at;if(at){const d=n=>Math.hypot(org(n)[0]-at[0],org(n)[1]-at[1]);c=c.filter(n=>d(n)<at[2]).sort((a,b)=>d(a)-d(b)||(a.personId<b.personId?-1:1));}}
   const n=c[0];if(!n){t.npc=null;continue;}used.add(n);t.npc=n;n.tale=id;const [f,l,full]=t.name;n.first=f;n.name=full?l:f+' '+l;n.person.first=f;if(!full)n.person.surname=l;n.person.job=t.job;}
 // everyone else gets two small moments, spread so that neighbours do not share them
 const count=CH.map(()=>0),near=CH.map(()=>[]);
 for(const n of all().filter(n=>!n.tale&&!n.foe&&!n.wall&&n.talk!==false&&!n.story&&n.role!=='witch'&&!n.encKey).sort((a,b)=>C.hash(a.person.id)-C.hash(b.person.id))){
   const o=org(n),fit=CH.map((c,i)=>i).filter(i=>CH[i][0].test(n.person.job)).map(i=>[count[i]+(near[i].some(q=>Math.hypot(q[0]-o[0],q[1]-o[1])<130)?50:0)+(C.hash(n.person.id+i)%100)/101,i]).sort((a,b)=>a[0]-b[0]).slice(0,2).map(q=>q[1]);
   for(const i of fit){count[i]++;near[i].push(o);}CHAT.set(n,fit);}}

/* ======================================================================== the conversation */
const live=n=>{const t=n.tale&&T[n.tale];return t&&(!t.when||t.when(F()))?t:null;};
function hello(n){bind();const t=live(n);return t?t.hello(F()):null;}
function hail(n){bind();const t=live(n);if(!t||!t.hail||n._hailed)return null;if(!t.open(F()).length)return null;n._hailed=1;return t.hail;}
function options(n){bind();const out=[],t=live(n);if(t)for(const [k,l] of t.open(F()))out.push(['t:'+n.tale+':'+k,l]);
 const fit=CHAT.get(n);if(fit){const d=D().chat[n.person.id]||0;if(d<fit.length)out.push(['t:chat:start',CH[fit[d]][1]]);}
 return out;}
let talkN=null,chatI=-1,lastSay='';
function followups(n,topic){const [,id,k]=topic.split(':');
 if(id==='chat'){const c=CH[chatI];return k==='start'&&c&&talkN===n?[['t:chat:a',c[3][0]],['t:chat:b',c[4][0]]]:BACK;}
 const t=T[id],nd=t&&t.nodes[k];if(!nd)return BACK;const o=typeof nd.opts==='function'?nd.opts(F()):nd.opts;return (o||BACK).map(([q,l])=>[q==='return'?q:'t:'+id+':'+q,l]);}
function choose(n,topic){const [,id,k]=topic.split(':');
 if(id==='chat'){const fit=CHAT.get(n)||[];if(k==='start'){talkN=n;chatI=fit[D().chat[n.person.id]||0];return CH[chatI][2];}
   if(chatI<0||talkN!==n)return 'Where were we?';const c=CH[chatI];D().chat[n.person.id]=(D().chat[n.person.id]||0)+1;chatI=-1;trust(n,3);return (k==='a'?c[3]:c[4])[1];}
 const t=T[id],nd=t&&t.nodes[k];if(!nd)return 'Hm.';const f=F(),line=typeof nd.say==='function'?nd.say(f):nd.say;
 if(nd.fx){const key='fx_'+id+'_'+k;if(!f[key]){f[key]=1;nd.fx(n);}}Q.save();if(G.quests)G.quests.refresh();return line;}

/* ======================================================================== what you have promised to do about it */
const who=id=>T[id].npc;
let SPOT={};
function errands(){if(!bound)return [];const f=F(),o=[],E=(title,text,to)=>o.push({title,text,to:to||null});
 if(f.marta==='ask'&&!f.tam)E('The man with the ears','Marta Pike’s husband left his boots in the boat and has not been seen for two years. She thinks he is alive. Look in Westmill, or past it.',PL('westmill'));
 if(f.tam&&!/truth|lie/.test(f.marta))E('The man with the ears','Tam is a miller in Westmill, and would rather be dead. Marta is waiting in Lake Town. What you tell her is up to you.',who('marta'));
 if(f.ring==='ask')E('The ring on the shelf','Joan’s ring went missing at the inn between the stew and the singing. Talk to the three who sat near it. One of them knows something they should not.',who('joan'));
 if(f.hew==='carry')E('A light at the mine','Hang Hew’s lantern on the post at the mouth of the silver mine. If you hear anything, do not answer.',SPOT.mine);
 if(f.hew==='lit')E('A light at the mine','Something in the mine knocked three times. Tell Hew, in Oakhurst.',who('hew'));
 if(f.feud==='sent')E('The good pan','Leof of Highfold has a message for his sister Agnes, who counts the king’s spoons. You may choose how much of it to deliver.',who('feudB'));
 if(f.feud==='reply')E('The good pan','Take Agnes’s answer back up to Leof in Highfold.',who('feudA'));
 if(f.tib==='ask')E('Button','Tib left a three-legged wooden horse by the church wall in Ashford. You have to call him, or he gets scared.',SPOT.horse);
 if(f.tib==='have')E('Button','Take the little horse back to Tib, at the camp.',who('tib'));
 return o;}
function journal(){const e=errands();return e.length?'<h3>People</h3>'+e.map(q=>'<div class="q"><div class="qt"><b>◆</b><span>'+q.title+'</span></div><div class="qh" style="margin-top:.3rem">'+q.text+'</div></div>').join(''):'';}

/* ======================================================================== the lantern, and Button */
const enc=window.__enc;
{const m=PL('mine');if(m&&enc){let b=null;for(let a=0;a<6.28;a+=.12)for(let r=4;r<15;r+=1){const x=m.x+Math.cos(a)*r,z=m.z+Math.sin(a)*r;if(!V.allowed(x,z)||V.trees.some(t=>Math.hypot(t[0]-x,t[1]-z)<t[2]+.6))continue;const q=r+V.roadDist(x,z)*.12;if(!b||q<b[0])b=[q,x,z];}
  const [,x,z]=b||[0,m.x,m.z-10],y=V.terrainH(x,z),g=new THREE.Group();g.position.set(x,y,z);V.scene.add(g);
  const post=new THREE.Mesh(new THREE.BoxGeometry(.16,2.3,.16),V.M.wood);post.position.y=1.1;g.add(post);const arm=new THREE.Mesh(new THREE.BoxGeometry(.7,.1,.1),V.M.wood);arm.position.set(.28,2.15,0);g.add(arm);
  const lamp=new THREE.Mesh(new THREE.BoxGeometry(.28,.36,.28),V.M.lit);lamp.position.set(.55,1.85,0);lamp.visible=false;g.add(lamp);
  SPOT.mine={x,z,lamp};let knock=0;
  enc.SPOTS.push({x,z,reach:2.8,label:'hang the lantern',btn:'Hang',ok:()=>F().hew==='carry',act(){set('hew','lit');lamp.visible=true;Q.save();
    V.say('The mine','The light goes a little way in, and stops.');clearTimeout(knock);let i=0;const k=()=>{if(i++<3){Q.tell(null,'Knock.');knock=setTimeout(k,1300);}else V.say('','From inside. A long way down.');};knock=setTimeout(k,5600);}});}
 const c=window.__ashNight&&window.__ashNight.church;if(c&&enc){let b=null;for(let a=0;a<6.28;a+=.15)for(let r=6;r<16;r+=1){const x=c.x+Math.cos(a)*r,z=c.z+Math.sin(a)*r;if(!V.allowed(x,z)||V.wallHit(x,z,.7)||V.trees.some(t=>Math.hypot(t[0]-x,t[1]-z)<t[2]+.5))continue;if(!b||r<b[0])b=[r,x,z];}
  if(b){const [,x,z]=b,y=V.terrainH(x,z),g=new THREE.Group(),mt=new THREE.MeshLambertMaterial({color:0x9a6a3a});g.position.set(x,y,z);g.rotation.y=.8;V.scene.add(g);
   const bx=(w,h,d,px,py,pz)=>{const q=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mt);q.position.set(px,py,pz);g.add(q);};bx(.34,.14,.12,0,.2,0);bx(.1,.2,.1,.17,.32,0);bx(.17,.1,.1,.24,.4,0);bx(.05,.15,.05,-.13,.07,.04);bx(.05,.15,.05,.12,.07,.04);bx(.05,.15,.05,.12,.07,-.04);
   SPOT.horse={x,z,g};enc.SPOTS.push({x,z,reach:2.6,label:'call Button',btn:'Call',ok:()=>F().tib==='ask',act(){set('tib','have');g.visible=false;Q.save();V.say('Button','Three legs, one of them a little burned. He was facing the road.');}});}}}

/* ======================================================================== each frame: overheard talk */
let ovT=8,play=null;
function overhear(dt){if(play){play.t-=dt;if(Math.hypot(play.a.x-P.x,play.a.z-P.z)>16||Q.view()||G.modal){play=null;return;}
   if(play.t<=0){if(play.i>=play.l.length){play=null;return;}G.speak(play.i%2?play.b:play.a,play.l[play.i]);play.t=1.5+play.l[play.i].length*.055;play.i++;}return;}
 ovT-=dt;if(ovT>0||G.modal||Q.view()||!G.sheathed)return;ovT=1.5;
 const ok=n=>n.person&&!n.foe&&!n.sleep&&!n.down&&!n.dead&&!n.wall&&!n.conversing&&n.talk!==false&&n.sp.visible&&n.role!=='child'&&!n.encKey&&!n.camp&&n.role!=='king'&&n.role!=='queen'&&!n.hunt&&!n.rep;
 const c=all().filter(n=>ok(n)&&Math.hypot(n.x-P.x,n.z-P.z)<12&&Math.abs(n.y-P.y)<3);
 for(const a of c)for(const b of c){if(a===b||Math.hypot(a.x-b.x,a.z-b.z)>6)continue;const d=D();d.ov=(d.ov===undefined?Math.floor(Math.random()*OV.length):d.ov+1)%OV.length;
   a.face=Math.atan2(b.x-a.x,b.z-a.z);b.face=Math.atan2(a.x-b.x,a.z-b.z);play={a,b,l:OV[d.ov],i:0,t:0};ovT=55;return;}}
const tick0=G.tick;let slow=0;
G.tick=function(dt,T0){tick0(dt,T0);if(!V.started)return;bind();if(!bound)return;overhear(dt);slow-=dt;if(slow<=0){slow=1;const f=F();if(SPOT.mine)SPOT.mine.lamp.visible=/lit|done/.test(f.hew||'');if(SPOT.horse)SPOT.horse.g.visible=!/have|done/.test(f.tib||'');}};
G.tales={hello,hail,options,followups,choose,errands,journal,T,CH,OV,bind,SPOT};
})();
