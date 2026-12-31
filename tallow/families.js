// Tallow: what makes a build. Every piece belongs to one of seven families, and wearing 2 or 4 of a family does
// something extra. Two pieces for the same place can be made into one at the smith, never three, and some pairs
// become something new. A fused item counts as both its pieces.
const FAM={
 fire:{n:'Fire',c:'#f07838',two:'One hit in four sets the enemy alight',four:'Burning enemies explode when they die',i:'.....#......|.....##.....|....###.....|...####..#..|..#####.##..|..########..|.##########.|.####..####.|.###....###.|.###....###.|..###..###..|...######...',L:'maul staff oil blunder crown apron ember trail light waxed soot match chimney bellows pan lamp kiln tongs matchs teapot'},
 storm:{n:'Storm',c:'#58b8e8',two:'Every eighth hit calls down lightning',four:'That lightning jumps to everyone nearby',i:'......#####.|.....#####..|....#####...|...#####....|..########..|.########...|.....####...|....####....|....###.....|...###......|...##.......|...#........',L:'lance flail echo drum storm pull bolt owlf eel medal rod cloud stilts umb vane2 kite compass'},
 grave:{n:'Grave',c:'#d8ccae',two:'Every kill gives you back a little life',four:'Enemies below a fifth of their life die when you hit them. Not bosses',i:'..########..|.##########.|.##########.|.#..####..#.|.#..####..#.|.####..####.|.####..####.|..########..|...######...|...#.##.#...|...#.##.#...|............',L:'bell scythe hymn fists twin corpse blood bile splint coin shears veil abacus dirt anchor plague widow inky mole ghosts skey locket'},
 wild:{n:'Wild',c:'#8fb04a',two:'You have 30 more life',four:'Every few seconds, roots burst up under enemies near you',i:'.#........#.|.##..#...##.|..##.#..##..|...#######..|....######..|.....####...|.....###....|..##.##.....|.######.....|..#####.....|.....##.....|.....##.....',L:'crook bow giant thorn league straw sack core horns snail bear wolf quilt mossc spider hare'},
 fool:{n:'Fool',c:'#e070a8',two:'One blow in six misses you',four:'One hit in ten does five times the damage',i:'.#........#.|.##......##.|.###.##.###.|..########..|..########..|..########..|...######...|.##########.|.#.##..##.#.|...##..##...|............|............',L:'lid knives sling jest snow bowl decoy dance dice iris cards snare strings balloon spring rod2 bucket magpie pick clogs wish'},
 frost:{n:'Frost',c:'#a4f0ea',two:'One hit in seven freezes the enemy for a moment',four:'When a frozen enemy dies, everyone next to them freezes too',i:'.....##.....|..#..##..#..|...#.##.#...|.#..####..#.|..########..|#####..#####|#####..#####|..########..|.#..####..#.|...#.##.#...|..#..##..#..|.....##.....',L:'shovel frost skates snowb gclock glass dead icic earm snowm globe'},
 flock:{n:'Flock',c:'#ffd34a',two:'A goose walks with you and bites whoever comes close',four:'Three geese. Whoever they bite takes a quarter more damage from you',i:'...###......|..#####.....|####.##.....|.##.###.....|....###.....|....###...##|...#########|..##########|..#########.|...#######..|.....#.#....|....##.##...',L:'cage moth hive nest pen shep third bunting bro skull whistle roost mice falcon crumbs'}};
for(const f in FAM)for(const k of FAM[f].L.split(' '))IT[k].f=f;
const famSvg=(f,on=1)=>svg_(FAM[f].i,on?FAM[f].c:'#5a5068');
const svg_=(i,c)=>{let d='';i.split('|').forEach((r,y)=>[...r].forEach((q,x)=>{if(q=='#')d+=`M${x} ${y}h1v1h-1z`}));return`<svg class="fi" viewBox="0 0 12 12" aria-hidden="true" style="fill:${c}"><path d="${d}"/></svg>`};
const fam=f=>A.fam[f]||0,famCount=ids=>{const o={};for(const k of ids)o[IT[k].f]=(o[IT[k].f]||0)+1;return o};
// pairs that become something new. The effect is looked for with has('+name')
const PAIRS={
 beacon:['bow','oil','The Beacon','Arrows explode where they hit'],vespers:['staff','hymn','Vespers','The burning wax hunts enemies down too'],toll:['maul','bell','The Great Toll','The blow to the ground rings out, twice as wide'],
 drawer:['knives','lid','The Wheel of Knives','Knives bounce off walls and go through two enemies'],harvest:['flail','scythe','The Harvester','Two chains swing at once, on opposite sides'],grape:['blunder','sling','Grapeshot','Nails fly further and bounce off walls'],
 crozier:['crook','lance','The Crozier','The long stab drags everyone in line towards you'],point:['fists','blunder','Point Blank','Every punch also fires nails'],
 mirrors:['twin','echo','The Hall of Mirrors','You also attack to both sides'],swarm:['moth','hive','The Swarm','Moths and bees live longer and bite five times'],flame:['crown','moth','Moths to a Flame','Your moths explode'],
 restless:['corpse','shep','The Restless Flock','Candles that fight for you explode when they burn out'],martyr:['blood','thorn','The Martyr','Every sixth attack throws thorns in all directions'],furnace:['drum','apron','The Furnace','Every fourth attack leaves a ring of fire'],
 blizzard:['storm','frost','Blizzard','Lightning freezes whoever it strikes'],gas:['ember','bile','Marsh Gas','Poison puddles blow up when they dry out'],
 comet:['trail','bolt','Comet Heels','Your dodge explodes at both ends'],doubles:['decoy','dance','Body Doubles','Your copies explode when they vanish'],
 family:['skull','bro','The Whole Family','Six skulls instead of three'],clock:['dice','glass','The Stopped Clock','Triple hits slow time for everyone else'],
 murder:['cage','scythe','A Murder','Everyone you kill turns into a crow'],winter:['snowm','gclock','The Long Winter','When the clock strikes, everyone near you freezes'],
 steeple:['umb','lance','The Steeple','When it opens, lightning strikes everyone in front of you'],flambe:['pan','oil','The Fry-Up','Every smack throws burning fat, and the ground keeps burning'],light:['lamp','iris','The Lighthouse','A beam goes round and round you and burns whoever it finds'],
 hedge:['mossc','thorn','The Hedge','While you stand still, thorns fly at whoever is close'],jack:['clogs','spring','Jack-in-the-Box','You come down in a burst of eight clogs'],undertaker:['mole','dirt','The Undertaker','Where you come up out of the ground, hands come up with you'],folly:['kite','rod','The Folly','Lightning comes down on enemies whether you stand still or not']};
const pairOf=ids=>{if(ids.length<2)return null;for(const k in PAIRS)if(ids.includes(PAIRS[k][0])&&ids.includes(PAIRS[k][1]))return k;return null};
let known=[];try{known=JSON.parse(STO('tallow-pairs')||'[]').filter(k=>PAIRS[k])}catch(e){}
const learn=k=>{if(!known.includes(k)){known.push(k);if(known.length>=3)unlock('motley');STO('tallow-pairs',JSON.stringify(known))}};
// something that would pair with what you wear or carry
const mate=k=>loose().some(w=>w!=k&&pairOf([w,k]));
// ---------- what the families do ----------
let roots=[],rootT=3;
function skyBolt(e,m=1.7){let x=e.x+rnd(2,-2),z=e.z+rnd(2,-2),y=9;for(let i=0;i<6;i++){const k=(i+1)/6,X=i<5?x+(e.x-x)*.45+rnd(.5,-.5):e.x,Z=i<5?z+(e.z-z)*.45+rnd(.5,-.5):e.z,Y=9*(1-k)+.4,o=bolts[bok++%40];o.position.set((x+X)/2,(y+Y)/2,(z+Z)/2);o.lookAt(X,Y,Z);o.scale.set(.17,.17,Math.hypot(X-x,Y-y,Z-z));o.material.uniforms.c.value.set('#eaf4ff');o.w0=.17;o.visible=true;o.t=.2;[x,y,z]=[X,Y,Z]}
 ring(e.x,e.z,.2,1.7,.25,'#a8b8ff');burst(e.x,.4,e.z,0,1,'#c8d2ff',7,6);burst(e.x,.4,e.z,0,-1,'#c8d2ff',7,6);fl.position.set(e.x,2,e.z);fl.intensity=16;noise(.28,6000,.32,300);tone(160,40,.2,.3,'square');shake(.2);smite(e,m,0,0,0,0);
 if(fam('storm')>=4)for(const o of foes(e.x,e.z,4.8).slice(0,6))if(o!=e){zap(e,o);smite(o,m*.6,0,0,0,0)}}
function famStep(dt){for(const r of roots)r.t+=dt;roots=roots.filter(r=>r.t<.75);if(fam('wild')<4||me.dead||(rootT-=dt)>0)return;const L=foes(me.x,me.z,6.5).filter(e=>e.k!='dummy').slice(0,5);if(!L.length){rootT=.4;return}rootT=2.6;SND.wood();shake(.16);for(const e of L){roots.push({x:e.x,z:e.z,t:0,f:rnd(6),s:Math.max(.8,e.s)});spray(e.x,.1,e.z,TH.soil[1],9,5,.15,1.2);smite(e,1.3,0,0,0,0,{lift:6});if(!e.b.boss){e.hit=Math.max(e.hit,.5);e.wind=0}}}
const boomAt=(x,z,r,m)=>{blast(x,z,r*.75);area(x,z,r,m,5,0)};
