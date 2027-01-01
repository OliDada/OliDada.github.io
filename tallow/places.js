// Tallow: the big open places. Each region has a pool of them (PLACES) and a journey draws three or four, so no two trips
// through the same region are alike. To add one: a line here. n: the name you see when you walk in. c: how the ground is
// tinted. mark: how much room its landmark needs. cut: 1 always in two heights, 0 never. full: no room for a second camp.
// do: what stands in it, each a recipe from COOK with its own settings.
{const stn=mat('#7a7486'),st2=mat('#5e586c'),mos=mat('#5e7c3a'),wd=mat('#7a5a3e'),wd2=mat('#5a4030'),bn=mat('#d8d0b8'),bn2=mat('#b8ac90'),cr=mat('#e8dcc0'),rd=mat('#a83c38'),D2=c=>mat(c,{side:T.DoubleSide});
 const g_=['#dbb27c','#bf9a6c','#f0d9a8'].map(c=>mat(c));
 Object.assign(PROP,{
 wheat:bake(grp(g=>{const P_=c=>new T.MeshToonMaterial({color:c,gradientMap:ramp}),d=P_('#a07838'),b=P_('#b88e48'),l=P_('#d0a656'),h=P_('#e2be74');for(let i=0;i<7;i++){const a=i*TAU/6,r=i<6?.235:0,x=Math.sin(a)*r,z=Math.cos(a)*r,y=.56+[.0,.09,.03,.12,.05,.1,.15][i];mesh(new T.CylinderGeometry(.135,.115,y,5),i%2?d:b,x,y/2,z,g);const e=mesh(new T.OctahedronGeometry(.14),i==3?h:l,x,y+.04,z,g);e.scale.set(1,1.35,1);e.rotation.z=-Math.sin(a)*.2;e.rotation.x=Math.cos(a)*.2}}),1500),
 menhir:bake(grp(g=>{const m=mesh(lathe([.5,0],[.52,.5],[.44,1.4],[.36,2.1],[.2,2.42],[0,2.46]),stn,0,0,0,g);m.scale.z=.62;m.rotation.z=.05;bx(st2,.05,1.2,.27,.5,.06,.05,g).rotation.z=.5;bx(st2,-.12,.7,.3,.3,.05,.05,g).rotation.z=-.4;const c=mesh(ball(.3,8),mos,.05,2.28,0,g);c.scale.set(1,.45,.7);const d=mesh(ball(.42,8),mos,.2,.1,.15,g);d.scale.y=.4}),14),
 headst:bake(grp(g=>{bx(stn,0,.42,0,.62,.84,.18,g);const t=mesh(cyl(.31,.31,.18,14),stn,0,.84,0,g);t.rotation.x=1.57;bx(st2,0,.72,.1,.3,.05,.02,g);bx(st2,0,.6,.1,.38,.04,.02,g);bx(st2,0,.5,.1,.24,.04,.02,g);const m=mesh(ball(.5,9),mat('#5a4a38'),0,-.08,.55,g);m.scale.set(.62,.36,1.1);const q=mesh(ball(.16,6),mos,-.2,.98,0,g);q.scale.y=.5}),70),
 pillar:bake(grp(g=>{bx(st2,0,.12,0,1.0,.24,1.0,g);bx(stn,0,.32,0,.82,.16,.82,g);mesh(lathe([.34,.4],[.31,1.2],[.3,2.0],[.24,2.3],[.1,2.42],[0,2.3]),stn,0,0,0,g);for(let i=0;i<8;i++){const a=i/8*TAU;bx(st2,Math.sin(a)*.32,1.2,Math.cos(a)*.32,.04,1.5,.04,g)}const c=mesh(ball(.24,7),mos,.12,2.3,.05,g);c.scale.y=.5;const d=mesh(ball(.4,8),mos,-.3,.24,.3,g);d.scale.y=.35}),14),
 wallbit:bake(grp(g=>{for(let r=0;r<4;r++)for(let i=0;i<(r>2?1:r>1?2:3);i++)bx([stn,st2,stn][(i+r)%3],-.33+i*.34+(r%2)*.1,.16+r*.3,0,.36,.28,.46,g);const c=mesh(ball(.3,7),mos,.1,.72,.1,g);c.scale.set(1.2,.4,.8)}),60),
 fence:bake(grp(g=>{for(const x of[-.42,.42]){mesh(cyl(.055,.07,.98,6),wd2,x,.49,0,g)}for(const y of[.38,.74]){const b=bx(wd,0,y,.05,1.08,.1,.05,g);b.rotation.z=y>.5?.03:-.03}}),160),
 rib:bake(grp(g=>{const a=mesh(new T.TorusGeometry(1.5,.13,7,16,Math.PI),bn,0,0,0,g);a.scale.y=1.25;for(const x of[-1.5,1.5])mesh(ball(.24,8),bn2,x,.08,0,g).scale.y=.6;const s=mesh(ball(.26,8),bn2,0,1.9,0,g);s.scale.z=1.7}),20),
 skullb:bake(grp(g=>{const h=mesh(ball(1,16),bn,0,.85,0,g);h.scale.set(1,.85,1.2);bx(bn,0,.35,1.15,1.0,.55,1.1,g);for(const x of[-.42,.42]){mesh(ball(.27,10),ink,x,.92,.95,g);mesh(cone(.2,1.2,8),bn2,x*2.3,1.55,-.1,g).rotation.z=-x*1.6}for(let i=0;i<5;i++)bx(bn2,-.4+i*.2,.08,1.72,.13,.24,.06,g)}),3),
 stallb:bake(grp(g=>{bx(wd,0,.42,0,2.3,.1,1.0,g);bx(wd2,0,.2,.42,2.2,.4,.08,g);for(const x of[-1.1,1.1])for(const z of[-.55,.55])mesh(cyl(.05,.06,z<0?2.2:1.75,6),wd2,x,z<0?1.1:.87,z,g);for(let i=0;i<6;i++){const b=bx(i%2?cr:rd,-1.04+i*.415,2.0,0,.42,.05,1.5,g);b.rotation.x=.3}for(let i=0;i<7;i++)mesh(ball(.13,7),mat(['#c8323c','#e0a040','#6e8f42'][i%3]),-.9+i*.3,.56,(i%2)*.3-.1,g)}),12),
 kiln:bake(grp(g=>{const e=mat('#8a7264'),d=mat('#6a5650');mesh(lathe([1.35,0],[1.3,.5],[1.0,1.3],[.5,1.85],[.22,1.95],[.2,2.1]),e,0,0,0,g);for(let i=0;i<9;i++){const a=i*2.4;mesh(ball(.3,7),i%2?d:e,Math.sin(a)*(1.2-i*.07),.2+i*.17,Math.cos(a)*(1.2-i*.07),g)}bx(ink,0,.35,1.22,.62,.62,.2,g);glo(g,ball(.26,9),'#7a2c14',0,.3,1.2).scale.z=.5;blaze(0,.1,1.3,.26,.5,g);fire(0,2.0,0,.6,g)}),5),
 hive:bake(grp(g=>{for(const x of[-.28,.28])bx(wd2,x,.16,0,.1,.32,.6,g);bx(cr,0,.52,0,.78,.42,.7,g);bx(mat('#d0c098'),0,.92,0,.74,.36,.66,g);bx(wd,0,1.15,0,.92,.1,.84,g);bx(ink,0,.4,.36,.34,.06,.02,g)}),40),
 statue:bake(grp(g=>{bx(st2,0,.2,0,.95,.4,.95,g);bx(stn,0,.48,0,.75,.18,.75,g);mesh(lathe([.38,.55],[.33,1.1],[.27,1.6],[.33,1.85],[.16,2.05]),stn,0,0,0,g);const h=mesh(ball(.21,10),stn,0,2.2,.02,g);h.scale.y=1.15;for(const x of[-1,1]){const a=mesh(cap(.075,.5),stn,x*.24,1.58,.18,g);a.rotation.set(-1.1,0,-x*.5)}for(const x of[-.08,.08])mesh(ball(.04,6),ink,x,2.23,.2,g);const c=mesh(ball(.3,8),mos,-.2,.6,.25,g);c.scale.y=.35}),30),
 spire:bake(grp(g=>{const a=mat('#bcdcee'),b=mat('#e8f6fc'),c=mat('#8ab4d0');for(const[x,z,h,r,t]of[[0,0,2.7,.42,0],[.4,.1,1.7,.27,.28],[-.38,.15,1.9,.28,-.24],[.05,-.36,1.4,.25,.05],[-.1,.42,1.0,.22,-.1]]){const o=mesh(cone(r,h,6),h>2?a:h>1.6?b:c,x,h/2-.05,z,g);o.rotation.z=-t;o.rotation.y=x*9}}),30),
 toad:bake(grp(g=>{mesh(lathe([.3,0],[.22,.4],[.2,.9],[.26,1.25]),cr,0,0,0,g);const c=mesh(new T.SphereGeometry(.85,16,8,0,TAU,0,1.6),D2('#a83428'),0,1.1,0,g);c.scale.y=.82;mesh(cyl(.8,.3,.12,14),mat('#d8c8a0'),0,1.1,0,g);for(let i=0;i<8;i++){const a=i*2.4,r=.18+i*.075;mesh(ball(.1,6),bn,Math.sin(a)*r,1.1+.7*Math.sqrt(Math.max(0,1-(r/.85)**2)),Math.cos(a)*r,g).scale.y=.5}}),40),
 scare:bake(grp(g=>{mesh(cyl(.05,.07,2.0,6),wd2,0,1.0,0,g);const a=mesh(cyl(.045,.045,1.7,6),wd2,0,1.42,0,g);a.rotation.z=1.57;mesh(lathe([.36,.75],[.3,1.2],[.24,1.55],[.08,1.62]),D2('#6a5a48'),0,0,0,g);mesh(ball(.2,9),mat('#d8b880'),0,1.78,0,g);mesh(cone(.4,.1,12),wd,0,1.92,0,g);mesh(cone(.2,.36,10),wd,0,2.08,0,g);for(const x of[-.85,.85])for(let i=0;i<4;i++){const s=mesh(cone(.03,.26,3),g_[0],x,1.36-i*.03,(i-1.5)*.06,g);s.rotation.z=x>0?-1.9:1.9}}),4),
 lamp_:bake(grp(g=>{mesh(cyl(.11,.17,.3,8),ink,0,.15,0,g);mesh(cyl(.05,.06,2.3,7),mat('#34303e'),0,1.3,0,g);bx(mat('#34303e'),0,2.42,0,.36,.06,.36,g);fire(0,2.48,0,.44,g);for(const[x,z]of[[-.15,-.15],[.15,-.15],[-.15,.15],[.15,.15]])bx(mat('#34303e'),x,2.62,z,.04,.4,.04,g);mesh(cone(.29,.24,4),mat('#34303e'),0,2.93,0,g).rotation.y=.785}),30),
 quillp:bake(grp(g=>{mesh(lathe([.42,0],[.46,.3],[.3,.6],[.26,.72],[.34,.8]),mat('#2a2838'),0,0,0,g);mesh(cyl(.24,.24,.04,10),ink,0,.76,0,g);const s=mesh(cyl(.03,.045,2.0,5),bn,.16,1.7,0,g);s.rotation.z=-.16;for(let i=0;i<9;i++)for(const q of[-1,1]){const f=mesh(cone(.1,.42-i*.02,4),i%3?cr:mat('#c8bca8'),.18+i*.03+q*.13,1.35+i*.16,0,g);f.scale.z=.25;f.rotation.z=q*-.75}}),14),
 // the smith's yard
 lean:bake(grp(g=>{const r1=D2('#7a4a34'),r2=D2('#8c5a3e');for(const[x,z,h]of[[-1.9,-1.1,2.9],[1.9,-1.1,2.9],[-1.9,1.3,2.2],[1.9,1.3,2.2]])mesh(cyl(.08,.1,h,7),wd2,x,h/2,z,g);for(const z of[-1.1,1.3])bx(wd2,0,z<0?2.85:2.15,z,4.1,.12,.12,g);for(let i=0;i<10;i++){const b=bx(i%2?r1:r2,-2.02+i*.45,2.56,.1,.44,.07,3.0,g);b.rotation.x=.29}}),2),
 rack:bake(grp(g=>{bx(wd2,0,.95,0,1.7,.09,.1,g);bx(wd2,0,.35,0,1.7,.09,.1,g);for(const x of[-.85,.85])bx(wd2,x,.6,0,.1,1.2,.16,g);for(let i=0;i<5;i++){const x=-.6+i*.3,b=bx(i%2?steel:steelD,x,1.0,.1,.09,1.0,.05,g);b.rotation.x=-.12;mesh(cone(.07,.2,4),i%2?steel:steelD,x,1.56,.04,g);bx(wd,x,.42,.16,.07,.3,.07,g);bx(iron,x,.6,.15,.24,.05,.07,g)}}),2),
 grind:bake(grp(g=>{for(const x of[-.24,.24])for(const z of[-.3,.3]){const l=mesh(cyl(.04,.05,.95,6),wd2,x,.42,z*.8,g);l.rotation.x=z*.8}const w=mesh(cyl(.42,.42,.16,18),stn,0,.8,0,g);w.rotation.z=1.57;const a=mesh(cyl(.04,.04,.74,6),iron,0,.8,0,g);a.rotation.z=1.57;bx(iron,.4,.66,0,.05,.32,.05,g);bx(wd,.52,.52,0,.26,.05,.05,g)}),2),
 trough:bake(grp(g=>{bx(wd2,0,.26,0,1.5,.5,.72,g);bx(mat('#2c5e7e'),0,.5,0,1.32,.04,.54,g);for(const x of[-.6,.6])bx(iron,x,.28,0,.07,.54,.76,g)}),2),
 hcart:bake(grp(g=>{const k=bx(wd,0,.78,0,1.9,.12,1.2,g);for(const z of[-.6,.6]){bx(wd2,0,1.02,z,1.9,.36,.07,g);for(const x of[-.35]){const w=mesh(new T.TorusGeometry(.5,.07,6,16),wd2,x,.5,z*1.2,g);for(let i=0;i<4;i++){const s=bx(wd2,x,.5,z*1.2,.06,.96,.05,g);s.rotation.z=i*.785}}}bx(wd2,.95,1.02,0,.07,.36,1.2,g);for(const z of[-.45,.45]){const h=mesh(cyl(.04,.05,1.5,6),wd2,1.6,.78,z,g);h.rotation.z=1.4}const c=mesh(ball(.62,12),D2('#a83c38'),-.1,1.12,0,g);c.scale.set(1.35,.62,.9);for(let i=0;i<4;i++){const s=mesh(cyl(.035,.035,1.5,5),i%2?steel:wd,-.5+i*.3,1.5,.1-i*.12,g);s.rotation.set(.3,0,-.5+i*.3)}mesh(ball(.09,6),mat('#f9c84a'),.5,1.4,.3,g);bx(iron,.1,1.42,.35,.3,.2,.2,g)}),2),
 awn:bake(grp(g=>{for(const x of[-4.6,0,4.6]){mesh(cyl(.07,.09,2.7,7),wd2,x,1.35,-.5,g);mesh(cyl(.06,.08,2.2,7),wd2,x,1.1,.75,g)}for(let i=0;i<18;i++){const b=bx(i%2?cr:rd,-4.7+i*.553,2.46,.12,.555,.05,1.65,g);b.rotation.x=.33;const t=mesh(cone(.27,.2,3),i%2?cr:rd,-4.7+i*.553,2.05,.93,g);t.rotation.set(3.14,0,0);t.scale.z=.12}bx(wd,0,.32,-.42,9.3,.64,.16,g)}),2),
 cobble:bake(grp(g=>{for(let i=0;i<46;i++){const a=i*2.4,r=.42*Math.sqrt(i)*1.25,m=mesh(cyl(.3+.07*(i%3),.34+.07*(i%3),.07,7),[stn,st2,mat('#8a8494')][i%3],Math.sin(a)*r,.015,Math.cos(a)*r,g);m.rotation.y=i}}),2)});
 PROP.wheat.tg=1;DECOR.push('wheat','menhir','headst','pillar','wallbit','fence','rib','skullb','stallb','kiln','hive','statue','spire','toad','scare','lamp_','quillp','lean','awn','cobble');SMALL.add(PROP.wheat);LIVE_.push('rack','grind','trough','hcart')}
const PLACES={
 hill:[{k:'wood',n:'Nettle Wood',c:[.74,.88,.7],full:1,cut:0,do:[['wood',34]]},
  {k:'mere',n:'The Mere',c:[.84,.98,.96],mark:11,cut:0,do:[['pond'],['copse',5]]},
  {k:'corn',n:'The Long Field',c:[1.1,1.04,.8],mark:7,do:[['house','mill',2.1,2.2],['bales',4],['field','wheat']]},
  {k:'high',n:'The High Pasture',c:[1.1,1.04,.84],mark:11,cut:1,do:[['ring','menhir',8,4.2],['lumps',7]]},
  {k:'fold',n:'The Sheepfold',c:[1.02,1,.86],mark:9,do:[['pen'],['pens',3],['bales',3],['copse',3]]},
  {k:'fairy',n:'The Toadstool Ring',c:[.82,.94,.82],mark:11,do:[['ring','toad',9,4.3],['put','toad',5,1],['copse',6],['small','shroom',60]]},
  {k:'chapel',n:'The Fallen Chapel',c:[.92,.98,.9],mark:11,do:[['ruin'],['graves',9],['copse',3]]}],
 meadow:[{k:'deep',n:'The Drowned Field',c:[.9,1,1],mark:11,cut:0,do:[['pond'],['copse',3]]},
  {k:'reeds',n:'The Reed Beds',c:[.92,1,.9],do:[['field','reeds',.5],['copse',3]]},
  {k:'street',n:'Nether Street',c:[.96,1,.96],mark:7,do:[['house','sunk',1.5,2],['put','sunk',2,2,1.1],['lumps',5]]},
  {k:'dry',n:'Dry Ground',c:[1.12,1.04,.84],cut:1,do:[['bales',3],['hedge',5],['lumps',6]]},
  {k:'fold',n:'The Lost Fold',c:[1,1,.94],mark:9,do:[['pen'],['pens',3],['copse',4]]},
  {k:'willow',n:'The Willows',c:[.84,.94,.88],full:1,cut:0,do:[['wood',20],['hedge',3]]}],
 amber:[{k:'wood',n:'The Deep Wood',c:[.78,.82,.86],full:1,cut:0,do:[['wood',34]]},
  {k:'stones',n:'The Standing Stones',c:[.96,.98,1],mark:11,do:[['ring','menhir',9,4.3],['wood',9]]},
  {k:'rot',n:'The Rot',c:[.88,.82,.86],do:[['put','toad',11,1],['small','shroom',80],['wood',8]]},
  {k:'fell',n:'The Felling',c:[1.12,1.04,.9],do:[['lumps',16,3],['small','stump',34],['wood',5]]},
  {k:'lodge',n:'The Poacher’s Lodge',c:[1,1,.94],mark:9,do:[['house','ruincot',1.7,2.1],['pens',2],['wood',9]]},
  {k:'pool',n:'The Still Pool',c:[.86,.92,.98],mark:11,cut:0,do:[['pond'],['wood',10]]}],
 burnt:[{k:'wood',n:'The Blackened Wood',c:[.8,.8,.84],full:1,cut:0,do:[['wood',30]]},
  {k:'kilns',n:'The Charcoal Yard',c:[.88,.86,.86],mark:9,do:[['house','kiln',1.25,1.7],['put','kiln',3,2],['lumps',8]]},
  {k:'spared',n:'The Spared Patch',c:[1.05,2.1,.8],do:[['small','flower',70],['put','amber',5,1,1.4],['small','leaves',30]]},
  {k:'lodge',n:'What Was the Lodge',c:[1,.96,.96],mark:9,do:[['house','ruincot',1.7,2.1],['wood',7],['lumps',5]]},
  {k:'ash',n:'The Ash Field',c:[1.1,1.05,1.05],do:[['field','wheat',0,'#6a5248'],['lumps',6]]},
  {k:'high',n:'Cinder Hill',c:[1.04,.94,.9],cut:1,mark:11,do:[['ring','menhir',7,4.2],['wood',6]]}],
 marsh:[{k:'water',n:'Black Water',c:[.84,.94,1],mark:11,cut:0,do:[['pond'],['wood',5]]},
  {k:'street',n:'The Drowned Street',c:[.94,.98,1],mark:7,do:[['house','sunk',1.6,2],['put','sunk',3,2,1.2],['put','wallbit',6,1],['wet',4]]},
  {k:'yard',n:'The Churchyard',c:[.96,1,.96],mark:9,do:[['house','steeple',1.55,2.3],['graves',18]]},
  {k:'reeds',n:'The Reed Beds',c:[.95,1.02,.86],do:[['field','reeds',.5],['wood',4],['wet',4]]},
  {k:'bones',n:'The Long Bones',c:[1.05,1,.95],mark:13,do:[['bones'],['wood',6],['wet',3]]},
  {k:'wood',n:'The Drowned Trees',c:[.8,.88,.86],full:1,cut:0,do:[['wood',30],['wet',5]]}],
 frozen:[{k:'lake',n:'The Frozen Lake',c:[.92,.98,1.04],mark:11,cut:0,do:[['pond'],['wood',5]]},
  {k:'spires',n:'The Icicles',c:[.94,1,1.05],mark:9,do:[['ring','spire',7,3.3],['put','spire',9,1]]},
  {k:'yard',n:'The White Churchyard',c:[1,1,1],mark:9,do:[['house','steeple',1.55,2.3],['graves',18]]},
  {k:'bones',n:'The Long Bones',c:[1,1,1],mark:13,do:[['bones'],['put','spire',4,1]]},
  {k:'wood',n:'The White Wood',c:[.88,.94,1],full:1,cut:0,do:[['wood',30]]},
  {k:'high',n:'Wind’s End',c:[1.02,1.02,1],cut:1,mark:11,do:[['ring','menhir',8,4.2],['lumps',7]]}],
 garden:[{k:'wood',n:'The Tall Ones',c:[.84,.84,.9],full:1,cut:0,do:[['wood',28]]},
  {k:'beds',n:'The Flower Beds',c:[1.05,.95,.95],do:[['rows','eyeflower',2,3,0,1.15],['put','statue',4,1]]},
  {k:'maze',n:'The Hedge Maze',c:[.94,.9,.94],full:1,do:[['maze']]},
  {k:'bones',n:'The Ribs',c:[1.05,.98,.95],mark:13,do:[['bones'],['put','fang',4,1,1.1]]},
  {k:'teeth',n:'The Teeth',c:[1,.9,.92],mark:11,do:[['ring','fang',10,4.3],['wood',7]]},
  {k:'crowd',n:'The Audience',c:[.98,.94,1],mark:7,do:[['house','idol',1.15,1.5],['crowd','statue',16]]}],
 orchard:[{k:'rows',n:'The Rows',c:[.95,1,.86],full:1,do:[['rows','fruit',4,4,1,1.35]]},
  {k:'hives',n:'The Hives',c:[1.05,1.02,.8],do:[['rows','hive',3,4,1,1.1,.55],['small','flower',50],['copse',3]]},
  {k:'yard',n:'The Cider Yard',c:[1.06,1,.84],mark:9,do:[['house','cottage',1.5,2.1],['lumps',12],['bales',3]]},
  {k:'fold',n:'The Goose Pen',c:[1,1,.9],mark:9,do:[['pen'],['pens',3],['wood',5]]},
  {k:'pond',n:'The Cider Pond',c:[1,.98,.9],mark:11,cut:0,do:[['pond'],['wood',6]]},
  {k:'grass',n:'The Long Grass',c:[1.02,1.04,.8],mark:5,do:[['house','scare',1.1,1],['field','wheat',0,'#b8c060'],['wood',4]]}],
 home:[{k:'wood',n:'Nettle Wood',c:[.86,.82,.9],full:1,cut:0,do:[['wood',32]]},
  {k:'corn',n:'The Long Field, Burned',c:[1.1,1,.96],mark:9,do:[['house','ruincot',1.8,2.1],['field','wheat',0,'#4a363a']]},
  {k:'fold',n:'The Empty Fold',c:[1,.96,.96],mark:9,do:[['pen'],['pens',4],['wood',3]]},
  {k:'graves',n:'Forty-One Graves',c:[1.05,1,1],full:1,do:[['graves',41]]},
  {k:'bones',n:'What the Hill Was',c:[1.05,.95,.95],mark:13,do:[['bones'],['wood',4]]},
  {k:'high',n:'The High Pasture',c:[1.1,.96,.94],cut:1,mark:11,do:[['ring','menhir',8,4.2],['lumps',6]]}],
 tallow:[{k:'market',n:'Market Square',c:[1.06,1,.98],mark:7,do:[['house','well',1.3,1.5],['rows','stallb',5,4,2,1]]},
  {k:'yard',n:'The Churchyard',c:[.92,1,.96],mark:5,do:[['house','statue',1.2,1],['graves',18]]},
  {k:'wax',n:'The Chandlery',c:[1.08,.98,.92],mark:11,do:[['ring','wax',8,4.2],['put','wax',7,1,.95],['small','candles',34]]},
  {k:'lamps',n:'Lamplighters’ Walk',c:[1,1,1.02],do:[['rows','lamp_',5,5,1,1],['lumps',7]]},
  {k:'store',n:'The Warehouses',c:[.95,.95,1],full:1,do:[['maze']]},
  {k:'fall',n:'The Old Town Hall',c:[1,1,1],mark:11,do:[['ruin'],['put','pillar',6,1],['lumps',5]]}],
 day:[{k:'market',n:'Market Day',c:[1.03,1,.98],mark:7,do:[['house','well',1.3,1.5],['rows','stallb',5,4,2,1]]},
  {k:'green',n:'The Town Green',c:[.86,1.1,.8],mark:5,do:[['house','statue',1.2,1],['rows','trees',6,6,1,1.3,.7],['small','flower',50]]},
  {k:'lamps',n:'Lamplighters’ Walk',c:[1,1,1],do:[['rows','lamp_',5,5,1,1],['lumps',7],['small','flower',30]]},
  {k:'store',n:'The Warehouses',c:[1,.98,.95],full:1,do:[['maze']]},
  {k:'hall',n:'The Town Hall Steps',c:[1.04,1.02,1],cut:1,do:[['rows','pillar',5,5,1,1,.6],['lumps',5]]}],
 last:[{k:'wood',n:'Crossed Out',c:[.96,.96,.98],full:1,cut:0,do:[['wood',28]]},
  {k:'leaves',n:'Loose Leaves',c:[1,1,1],mark:11,do:[['ring','pages',8,4.2],['put','pages',5,1,1]]},
  {k:'quills',n:'The Quill Stand',c:[1,.98,.95],mark:9,do:[['ring','quillp',6,3.2],['put','quillp',5,1]]},
  {k:'names',n:'All the Names',c:[.97,.97,1],full:1,do:[['graves',30]]},
  {k:'foot',n:'The Footnotes',c:[1,1,.97],full:1,do:[['maze']]},
  {k:'edge',n:'The Margin',c:[1,.96,.96],cut:1,do:[['lumps',9],['wood',6]]}]};
// ---------- the recipes ----------
// Never on a way, in a camp, or so close together that you could not walk between. q holds what they all need
const COOK={
 // trees wherever one fits and nobody is shut in by it
 wood(q,n){let had=0;for(let g=0;g<900&&had<n;g++){const[x,z]=q.any(1),big=had<n*.25;if(q.at.some(p=>Math.hypot(p[0]-x,p[1]-z)<(big?4.2:3.5))||!q.lay(q.disc(x,z,big?1.9:1.2),3,0))continue;had++;q.at.push([x,z]);q.put(TH.tree,x+.5,z+.5,rnd(1.05,.8)*(big?1.75:1.45)*(TH.treeS||1))}},
 copse(q,n){for(let g=0;g<220&&n>0;g++){const[x,z]=q.any(),s=rnd(2.5,1.2);if(!q.lay(q.disc(x,z,s),3))continue;n--;if(s>1.5)for(let i=0,m=s>2.1?3:1,a=rnd(TAU);i<m;i++)q.put(TH.tree,x+.5+Math.sin(i*2.1+a)*(m>1?1.1:0),z+.5+Math.cos(i*2.1+a)*(m>1?1.1:0),rnd(.95,.72)*1.55*(TH.treeS||1))}},
 hedge(q,n){for(let g=0;g<200&&n>0;g++){let[x,z]=q.any(),d=rnd(TAU);x+=.5;z+=.5;const s=new Set(),w=rnd(.25,-.25);for(let i=0;i<5+rnd(6);i++){s.add(Math.floor(x)+','+Math.floor(z));x+=Math.sin(d);z+=Math.cos(d);d+=w}if(q.lay([...s].map(k=>k.split(',').map(Number)),3))n--}},
 lumps(q,n,w=1){for(let g=0;g<260&&n>0;g++){const[x,z]=q.any(),C=[[x,z]],v=Math.random()<.5;for(let i=1;i<(w>1?w:1+Math.random()*2|0);i++)C.push(v?[x+i,z]:[x,z+i]);if(q.lay(C,3))n--}},
 bales(q,n){for(let g=0;g<300&&n>0;g++){const[x,z]=q.any();if(q.lay([[x,z],[x+1,z],[x,z+1],[x+1,z+1]],4)){n--;q.put('bale',x+1,z+1,1.25)}}},
 put(q,k,n,rad=1,s=1){for(let g=0;g<400&&n>0;g++){const[x,z]=q.any();if(q.at.some(p=>Math.hypot(p[0]-x,p[1]-z)<rad*2+2)||!q.lay(rad>1?q.disc(x,z,rad+.1):[[x,z]],4))continue;n--;q.at.push([x,z]);q.put(k,x+.5,z+.5,s*rnd(1.12,.86),rad>1?pick([0,.4,-.3]):undefined)}},
 small(q,k,n){for(let g=0;g<n*4&&n>0;g++){const x=q.r.x+1+Math.random()*(q.r.w-2),z=q.r.z+1+Math.random()*(q.r.d-2),i=ix(x|0,z|0);if(!M[i]||G[i]!=1||KEEP[i])continue;n--;q.put(k,x,z,rnd(1,.6))}},
 // one thing to steer by, in the ground that was kept for it
 house(q,k,s,rad){const[x,z]=q.r.mark;for(const[a,b]of q.disc(x,z,rad))if(M[ix(a,b)])G[ix(a,b)]=4;q.put(k,x+.5,z+.5,s,0);q.keep(x,z,Math.ceil(rad)+1)},
 ring(q,k,n,R){const[x,z]=q.r.mark;for(let i=0;i<n;i++){if(i==(n*.6|0))continue;const a=i/n*TAU,X=Math.round(x+Math.sin(a)*R),Z=Math.round(z+Math.cos(a)*R);if(!M[ix(X,Z)]||G[ix(X,Z)]!=1)continue;G[ix(X,Z)]=4;q.put(k,X+.5,Z+.5,rnd(1.1,.78),k=='wax'||k=='fang'?undefined:a)}q.keep(x,z,5)},
 pond(q){q.r.pond=q.r.mark;const[x,z]=q.r.mark;for(let b=-4;b<5;b++)for(let a=-4;a<5;a++)KEEP[ix(x+a,z+b)]|=2},
 wet(q,n){q.r.wet=n},
 // something you walk through: corn, reeds, long grass
 field(q,k,thin=0,c){const p=q.r.ph,C=c&&new T.Color(c);q.cells((x,z,i)=>{if(G[i]!=1||KEEP[i]||Math.sin(x*.33+p[0])+Math.sin(z*.4+p[1])+Math.sin((x+z)*.21+p[2])<-.35||![1,-1,N,-N].every(o=>M[i+o]))return;if(k!='wheat'){if(hs(x,z,31)>thin)q.put(k,x+rnd(),z+rnd(),rnd(1,.65));return}for(let j=0;j<2;j++){q.put(k,x+.25+j*.5+rnd(.12,-.12),z+.25+j*.5+rnd(.12,-.12)-(j?.1:0),rnd(1.1,.85),undefined,C);q.put(k,x+.75-j*.5,z+.25+j*.5,rnd(1.1,.85),undefined,C)}})},
 // in lines. hard: 1 stands in one cell, 2 is wide, 0 can be walked through
 rows(q,k,dx,dz,hard,s=1,most=.85){const r=q.r,ox=Math.random()*dx|0,oz=Math.random()*dz|0;for(let z=r.z+1+oz;z<r.z+r.d-1;z+=dz)for(let x=r.x+1+ox;x<r.x+r.w-1;x+=dx){if(Math.random()>most)continue;if(!hard){for(let j=0;j<2;j++)if(M[ix(x,z)]&&G[ix(x,z)]==1&&!KEEP[ix(x,z)])q.put(k,x+j*.8+.2,z+.5,s*rnd(1.1,.85));continue}if(q.lay(hard>1?[[x-1,z],[x,z],[x+1,z]]:[[x,z]],4,1))q.put(k,x+.5,z+.5,s*rnd(1.06,.94),k=='trees'||k=='fruit'?undefined:0)}},
 graves(q,n){const r=q.r,L=[];for(let z=r.z+2;z<r.z+r.d-2;z+=3)for(let x=r.x+2+(z%2);x<r.x+r.w-2;x+=2)L.push([x,z]);for(const[x,z]of mix(L)){if(n<=0)break;if(q.lay([[x,z]],4,0)){n--;q.put('headst',x+.5,z+.4,rnd(1.12,.88),rnd(.14,-.14))}}},
 // a pen of rails with a way in, round the place's middle ground, and smaller ones about
 pen(q,X,Z,w=3,d=3){if(X==null)[X,Z]=q.r.mark;const gap=Math.random()*4|0,C=[];for(let i=-w;i<=w;i++)for(const s of[-d,d])if(!(gap==(s>0?0:1)&&Math.abs(i)<2))C.push([X+i,Z+s,0]);for(let i=1-d;i<d;i++)for(const s of[-w,w])if(!(gap==(s>0?2:3)&&Math.abs(i)<2))C.push([X+s,Z+i,1]);for(const[x,z]of C)if(!M[ix(x,z)]||G[ix(x,z)]!=1||KEEP[ix(x,z)])return false;for(const[x,z,v]of C){G[ix(x,z)]=4;q.put('fence',x+.5,z+.5,1,v?Math.PI/2:0)}q.keep(X,Z,Math.max(w,d)+1);return true},
 pens(q,n){for(let g=0;g<160&&n>0;g++){const[x,z]=q.any(4);if(q.flat(x,z,3)&&COOK.pen(q,x,z,2+Math.random()*2|0,2))n--}},
 // four walls, most of them gone, and what held the roof up
 ruin(q){const[X,Z]=q.r.mark,gp=Math.random()*5|0;for(let i=-4;i<=4;i++)for(const[x,z,v]of[[X+i,Z-4,0],[X-4,Z+i,1],[X+i,Z+4,0],[X+4,Z+i,1]]){const h=hs(x,z,37);if(Math.abs(i)==4&&v||h<.38||KEEP[ix(x,z)]==1||Math.abs(i)<2&&z>Z-4&&x>X-4||!M[ix(x,z)]||G[ix(x,z)]!=1)continue;G[ix(x,z)]=4;q.put('wallbit',x+.5,z+.5,[1,.7+h*.75,1],v?Math.PI/2:0)}for(const[a,b]of[[-2,-2],[2,-2],[-2,2],[2,2]])if(hs(X+a,Z+b,38)>.25&&G[ix(X+a,Z+b)]==1){G[ix(X+a,Z+b)]=4;q.put('pillar',X+a+.5,Z+b+.5,rnd(1.05,.7),0)}q.keep(X,Z,5)},
 // something very big lay down here
 bones(q){const[X,Z]=q.r.mark,v=Math.random()<.5;for(let i=0;i<6;i++){const u=-3.6+i*1.5,s=[.8,1,1.1,1.05,.9,.7][i],w=1.5*s;for(const o of[-1,1]){const x=Math.floor(v?X+u:X+.5+o*w),z=Math.floor(v?Z+.5+o*w:Z+u);if(M[ix(x,z)])G[ix(x,z)]=4}}q.put('bcar',X+.5,Z+.5,4,v?0:Math.PI/2);const hx=v?X-6:X,hz=v?Z:Z+6;for(const[a,b]of q.disc(hx,hz,1.3))if(M[ix(a,b)]&&G[ix(a,b)]==1)G[ix(a,b)]=4;q.put('bskull',hx+.1,hz+.5,2.05,(v?0:Math.PI/2)+.16);q.keep(X,Z,6)},
 // hedges, crates or whatever this region has, in rows with gaps
 maze(q){const r=q.r,gz=4;for(let z=r.z+3;z<r.z+r.d-2;z+=gz){let x=r.x+2;while(x<r.x+r.w-2){const n=3+Math.random()*5|0,C=[];for(let i=0;i<n;i++)C.push([x+i,z]);if(Math.random()<.35)C.push([x,z+1]);for(const c of C)q.lay([c],3,0);x+=n+2+(Math.random()*2|0)}}},
 // they all face the same way
 crowd(q,k,n){const[X,Z]=q.r.mark;for(let R=3;R<13&&n>0;R+=2.6)for(let i=0;i<R*2.2&&n>0;i++){const a=i/(R*2.2)*TAU+R,x=Math.round(X+Math.sin(a)*R),z=Math.round(Z+Math.cos(a)*R);if(q.lay([[x,z]],4,1)){n--;q.put(k,x+.5,z+.5,rnd(1.05,.85),Math.atan2(X-x,Z-z))}}}};
function wild(F){const H=F.H;F.banks=[];F.trees=[];const T_=F.trees,cells=(r,f)=>{for(let z=r.z;z<r.z+r.d;z++)for(let x=r.x;x<r.x+r.w;x++)if(M[ix(x,z)])f(x,z,ix(x,z))};
 for(const r of F.W)cells(r,(x,z,i)=>{if(G[i]==1&&steep(H,x,z)){F.banks.push([x,z]);KEEP[i]=1;G[i]=5}});
 for(const r of F.W)for(const p of r.ramps||[])for(let q=p.lip-5;q<=p.lip+7;q++)for(let o=-1;o<7;o++)KEEP[ix(p.at+o,q)]=1;
 for(const r of rooms)if(r.open)for(let z=-1;z<r.d+1;z++)for(let x=-1;x<r.w+1;x++)KEEP[ix(r.x+x,r.z+z)]=1;
 for(const r of F.W){r.pond=null;const was=[],n0=T_.length,g0=new Map(),q={r,at:[],
   any:(g=3)=>[r.x+g+Math.random()*(r.w-2*g)|0,r.z+g+Math.random()*(r.d-2*g)|0],cells:f=>cells(r,f),put:(k,x,z,s=1,ry,c)=>T_.push([k,x,z,s,ry,c]),
   disc:(X,Z,rad)=>{const C=[],n=Math.ceil(rad);for(let z=-n;z<=n;z++)for(let x=-n;x<=n;x++)if(Math.hypot(x,z)<rad)C.push([X+x,Z+z]);return C},keep:(X,Z,n)=>{for(let z=-n;z<=n;z++)for(let x=-n;x<=n;x++)KEEP[ix(X+x,Z+z)]|=1},
   flat:(x,z,n)=>[[n,0],[-n,0],[0,n],[0,-n]].every(([a,b])=>Math.abs(H[(z+b)*N+x+a]-H[z*N+x])<.02),
   // set these cells to v, if they are free. g: how far from anything else
   lay(C,v,g=2){for(const[a,b]of C){const i=ix(a,b);if(!M[i]||G[i]!=1||[0,1,-1,N,-N].some(o=>KEEP[i+o]))return false;for(let z=-g;z<=g;z++)for(let x=-g;x<=g;x++){const j=ix(a+x,b+z);if(!M[j]||G[j]!=1&&G[j]!=5)return false}}for(const[a,b]of C)G[ix(a,b)]=v;return true}};
  cells(r,(x,z,i)=>g0.set(i,G[i]));for(const[k,...a]of r.spec.do)COOK[k](q,...a);
  // if that has shut anything off, start again with bare ground
  const D=bfs(rooms[0].cx,rooms[0].cz,3000);if([...r.doors.map(d=>d.c[1]),...rooms.filter(c=>c.in==r).map(c=>[c.cx,c.cz])].some(c=>D[ix(...c)]<0)){for(const[i,v]of g0)G[i]=v;T_.length=n0;r.pond=null}}
 const D_=bfs(rooms[0].cx,rooms[0].cz,3000);for(const r of F.W)cells(r,(x,z,i)=>{if(G[i]==1&&D_[i]<0)G[i]=3});for(const[x,z]of F.banks)G[ix(x,z)]=1}

// ---------- the smith's yard ----------
// workshop on the left, wares under the awning on the right, spells and the cart in front. r.wares: where each piece
// stands, so the cart can put something else there
function smithYard(r){const X=r.cx+.5,Z=r.z,at=(k,x,z,ry=0,s=1)=>fix(PROP[k],X+x,0,Z+z,ry,s),wall=(x0,x1,z)=>{for(let x=x0;x<=x1;x++){const i=ix(Math.floor(X+x),Math.floor(Z+z));if(G[i]==1)G[i]=4}};
 at('cobble',-4.6,5);at('lean',-5,3);at('awn',4.1,2.7,0,.92);wall(0,8,2.2);for(const[x,z]of[[-8.4,10.2],[8.2,12.4]])at('lamp_',x,z);
 stuff.push({t:'forge',x:X-5,z:Z+2.8,r:1.15},{t:'smith',x:X-2.5,z:Z+3.9,r:.6,use:'smith'},{t:'anvil',x:X-3.9,z:Z+5.5,r:.6},{t:'trough',x:X-7.2,z:Z+6.2,r:.7,ry:1.57},{t:'rack',x:X-7.7,z:Z+4.0,r:.6,ry:.9},{t:'grind',x:X-6.0,z:Z+7.9,r:.5,ry:.5},{t:'hcart',x:X-5.2,z:Z+11.6,r:1.0,ry:.35,use:'restock'});
 r.wares=[[X+.5,Z+5.4,'weapon'],[X+3.3,Z+5.4,'mate']];for(const w of r.wares)ware_(w);addPed(X+8.7,Z+5.4,12,{pot:1})}
// his spell stands in the same row, from the start. It comes last, so that journeys saved before it did still line up
{const f0=furnish;furnish=function(){f0();const r=rooms.find(r=>r.wares);if(!r)return;P.spS=P.floor;if(P.spAt?.[0]!=P.floor)P.spAt=[P.floor,spellPick()];addSpell(r.cx+6.5,r.z+5.4,P.spAt[1],Math.round((45+18*P.floor)*priceK()))}}
const wareP=()=>28+P.floor*7,ware_=w=>{const L=P.pool.filter(mate);
 // he always has one thing from the place you are in
 if(w[2]!='weapon'){const H_=P.pool.filter(k=>IT[k].t!='weapon'&&homeOf(k)==TH.k);if(H_.length&&!stuff.some(s=>s.ids&&s.use=='item'&&!s.gone&&s.price&&Math.hypot(s.x-w[0],s.z-w[1])<9&&homeOf(s.ids[0])==TH.k))return addPed(w[0],w[1],wareP(),{ok:k=>H_.includes(k)})}
 return addPed(w[0],w[1],wareP(),w[2]=='weapon'?{ok:k=>IT[k].t=='weapon'}:L.length&&Math.random()<.45?{ok:k=>L.includes(k)}:{})},
restockC=()=>Math.round((8+4*P.floor)*Math.pow(1.8,P.rs?.[0]==P.floor?P.rs[1]:0));
function restock(){const c=restockC(),r=cur;if(!r?.wares)return;if(P.gold<c){SND.wrong();return}P.gold-=c;P.rs=[P.floor,(P.rs?.[0]==P.floor?P.rs[1]:0)+1];SND.coin();SND.wood();
 r.wares.forEach((w,i)=>{const s=stuff.find(s=>s.use=='item'&&!s.gone&&s.ids&&Math.hypot(s.x-w[0],s.z-w[1])<.6),old=s?.ids||[];if(s){s.gone=1;s.use=null;if(s.g)S.remove(s.g);s.g=null}for(const p of stuff)if(p.t=='ped'&&!p.gone&&Math.hypot(p.x-w[0],p.z-w[1])<.6)p.gone=1;puff(w[0],w[1],'#e8dcc0');later.push({t:.18+i*.12,fn:()=>{if(cur!=r)return;const n=ware_(w);if(n)n.pop=1;for(const k of old)if(!P.pool.includes(k))P.pool.push(k);SND.found?.(0);build();saveRun()}})});shownNear=0;build()}
