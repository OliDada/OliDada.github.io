// Tallow: the third version of each of the first five regions. How they look, what stands in them, and the one rule each
// of them has. Who lives there is in wilds.js. A crossroads offers two of the three, never all of them.
// ---------- things beyond the clearings ----------
{const bone_=mat('#e4dccc'),bleach=mat('#a89c90'),bleachD=mat('#7c7068'),wh=mat('#f0e8dc'),rdd=mat('#c04038'),ylw=mat('#e0a840'),dkw=mat('#4a3a34'),gl=mat('#a8d4cc'),fr=mat('#e8ece4'),pot=mat('#b0603c'),potD=mat('#8a4830'),lf=mat('#3f7a4a'),lfD=mat('#2c5a3c'),pip=mat('#5a6a64'),pipD=mat('#3e4a48'),rust=mat('#8a5238'),waxM=mat('#e8d8b0');
 const D2=c=>mat(c,{side:T.DoubleSide});
 Object.assign(SCEN,{
 // a striped tent
 marquee:bake(grp(g=>{const a=D2('#f0e6d4'),b=D2('#b8403c');for(let i=0;i<12;i++){const q=new T.Mesh(new T.CylinderGeometry(1.25,1.3,1.1,1,1,true,i/12*TAU,TAU/12),i%2?a:b);q.position.y=.55;g.add(q);const r=new T.Mesh(new T.CylinderGeometry(.06,1.45,1.0,1,1,true,i/12*TAU,TAU/12),i%2?a:b);r.position.y=1.6;g.add(r)}mesh(cyl(.03,.03,.7,5),dkw,0,2.35,0,g);const f=mesh(cone(.13,.4,3),ylw,.2,2.55,0,g);f.rotation.z=-1.57;f.scale.z=.2;bx(ink,0,.45,1.27,.5,.8,.06,g)}),60),
 // a pole with ribbons
 maypole:bake(grp(g=>{mesh(cyl(.05,.08,3.2,7),wh,0,1.6,0,g);const c=['#c04038','#e0a840','#4a7a9a','#6e8f42'].map(c=>mat(c));for(let i=0;i<8;i++){const a=i/8*TAU,q=mesh(cyl(.022,.022,2.9,4),c[i%4],Math.sin(a)*.62,1.72,Math.cos(a)*.62,g);q.rotation.set(-Math.cos(a)*.44,0,Math.sin(a)*.44)}const w=mesh(new T.TorusGeometry(.2,.07,6,14),mat('#6e8f42'),0,3.1,0,g);w.rotation.x=1.57}),20),
 // very big, very old, and something lives on it that gives light
 hollowt:bake(grp(g=>{const b=mat('#2e2a3c'),d=mat('#201d2c'),l=['#1c2c3c','#24384a','#2e4a58'].map(c=>mat(c));mesh(lathe([.95,0],[.6,.35],[.46,1.0],[.5,1.9],[.7,2.4]),b,0,0,0,g);for(let i=0;i<7;i++){const a=i/7*TAU,r=mesh(cone(.16,1.0,5),d,Math.sin(a)*.8,.1,Math.cos(a)*.8,g);r.rotation.set(Math.cos(a)*1.3,0,-Math.sin(a)*1.3)}const h=mesh(ball(.3,10),ink,0,.75,.42,g);h.scale.set(.8,1.5,.5);for(let i=0;i<13;i++){const a=i*2.4,r=.35+i*.075;const c=mesh(ball(.62-.02*i,7),l[i%3],Math.sin(a)*r,2.7+Math.sin(i*1.7)*.4,Math.cos(a)*r,g);c.scale.y=.62}for(const[a,y,s]of[[.5,1.1,.2],[-.7,.85,.16],[.9,.6,.13],[-1.1,1.45,.17],[.1,1.65,.14]]){const c=glo(g,new T.SphereGeometry(s,9,5,0,TAU,0,1.5),'#7ce8d0',Math.sin(a)*.5,y,Math.cos(a)*.5);if(c.scale)c.scale.y=.6}}),150),
 glowcap:bake(grp(g=>{const s=mat('#c8d8d4');for(const[x,z,h,r]of[[0,0,1.1,.5],[.55,.2,.7,.32],[-.42,.35,.5,.24]]){mesh(cyl(.09*r*2,.13*r*2,h,7),s,x,h/2,z,g);const c=glo(g,new T.SphereGeometry(r,11,6,0,TAU,0,1.6),'#58c8b8',x,h-.05,z);c.scale.y=.7;for(let i=0;i<4;i++)glo(g,ball(r*.14,5),'#d8fff0',x+Math.sin(i*1.7)*r*.6,h+r*.5,z+Math.cos(i*1.7)*r*.6)}}),60),
 // the sea left it here
 boatw:bake(grp(g=>{const q=new T.Group();q.rotation.z=.42;q.position.y=.18;g.add(q);for(let k=0;k<5;k++)for(const s of[-1,1]){const w=.34+k*.13,o=mesh(cyl(w,w,2.4+k*.12,3,1),k%2?bleach:bleachD,s*(.12+k*.12),.12+k*.17,0,q);o.scale.set(.12,1,.5);o.rotation.x=1.57;bx(k%2?bleach:bleachD,s*(.2+k*.13),.14+k*.18,0,.09,.2,2.1+k*.16,q).rotation.z=-s*.45}for(let i=0;i<5;i++){const r=mesh(new T.TorusGeometry(.62,.045,5,10,Math.PI),dkw,0,.78,-.9+i*.45,q);r.rotation.z=Math.PI}bx(dkw,0,.1,0,.14,.16,2.7,q);const m=mesh(cyl(.05,.07,2.3,6),bleachD,0,1.5,.2,q);m.rotation.x=.08;const y=mesh(cyl(.03,.03,1.2,5),bleachD,0,2.0,.28,q);y.rotation.z=1.4;const c=D2('#c8bca8');const t=mesh(cone(.45,1.0,3),c,.1,1.45,.26,q);t.scale.z=.08}),50),
 seabones:bake(grp(g=>{for(let i=0;i<5;i++){const s=[.7,1,1.05,.9,.65][i],r=mesh(new T.TorusGeometry(.85*s,.07,6,12,Math.PI),bone_,0,0,-1.2+i*.6,g);r.scale.y=1.3}const b=mesh(cyl(.09,.06,3.1,6),bone_,0,1.05,0,g);b.rotation.x=1.57}),40),
 saltst:bake(grp(g=>{const s=mat('#ece0d4'),d=mat('#c4b0a8');mesh(lathe([.6,0],[.42,.4],[.34,1.0],[.5,1.4],[.62,1.6],[.4,1.75],[0,1.8]),s,0,0,0,g);for(const y of[.3,.8,1.45])mesh(cyl(.45-.05*y,.47-.05*y,.07,12),d,0,y,0,g)}),50),
 // what is under a town
 pipew:bake(grp(g=>{for(const[x,z,h,r]of[[0,0,2.3,.32],[.72,.25,1.5,.2],[-.6,.3,1.1,.24]]){mesh(cyl(r,r,h,12),x?pipD:pip,x,h/2,z,g);for(const y of[.25,h-.2])mesh(cyl(r*1.25,r*1.25,.14,12),rust,x,y,z,g);const e=mesh(new T.TorusGeometry(r*1.1,r,8,8,1.57),x?pipD:pip,x+r*1.1,h,z,g);e.rotation.z=1.57;mesh(cyl(r*.8,r*.8,.05,12),ink,x+r*1.12,h+r*1.1,z,g).rotation.z=1.57}}),80),
 waxcol:bake(grp(g=>{const d=mat('#c8b080');mesh(lathe([.9,0],[.55,.25],[.32,.9],[.3,1.7],[.5,2.3],[0,2.35]),waxM,0,0,0,g);for(let i=0;i<9;i++){const a=i*2.4;mesh(cap(.08,.4+.2*(i%3)),i%2?waxM:d,Math.sin(a)*.4,1.95-(i%3)*.12,Math.cos(a)*.4,g)}for(let i=0;i<5;i++){const a=i*1.3+.4;mesh(ball(.25,7),d,Math.sin(a)*.75,.06,Math.cos(a)*.75,g).scale.y=.4}}),60),
 // a little house of glass, and a plant that needs a bigger one
 glassh:bake(grp(g=>{bx(mat('#8a7a70'),0,.18,0,2.0,.36,1.5,g);bx(gl,0,.85,0,1.86,1.0,1.36,g);const r=mesh(cyl(.86,.86,1.96,3).rotateY(1.5708),gl,0,1.45,0,g);r.rotation.set(0,0,1.57);r.scale.set(.62,1,.95);for(const x of[-.95,-.48,0,.48,.95]){for(const z of[-.7,.7])bx(fr,x,.85,z,.06,1.05,.06,g);}for(const z of[-.7,.7])for(const y of[.38,.9,1.36])bx(fr,0,y,z,1.96,.06,.06,g);for(const x of[-.95,.95])for(const z of[-.35,0,.35])bx(fr,x,.85,z,.06,1.0,.06,g);bx(fr,0,1.95,0,2.0,.08,.08,g)}),50),
 bigpot:bake(grp(g=>{mesh(lathe([.4,0],[.55,.6],[.66,.66],[.66,.8],[.5,.8],[.5,.7],[0,.7]),pot,0,0,0,g);mesh(cyl(.07,.1,1.1,6),mat('#6a5438'),0,1.2,0,g);for(let i=0;i<9;i++){const a=i/9*TAU,l=mesh(cone(.2,1.15,4),i%2?lf:lfD,Math.sin(a)*.5,1.85-(i%2)*.15,Math.cos(a)*.5,g);l.scale.z=.3;l.rotation.order='YXZ';l.rotation.set(1.75+(i%2)*.25,a,0)}}),70)});
 for(const k of['marquee','maypole','hollowt','glowcap','boatw','seabones','saltst','pipew','waxcol','glassh','bigpot'])for(const q of SCEN[k])q.castShadow=false;
 Object.assign(SCH,{marquee:2.7,maypole:3,hollowt:3.1,glowcap:1.6,boatw:2.2,seabones:1.4,saltst:1.8,pipew:2.4,waxcol:2.4,glassh:2,bigpot:2.4});
 // ---------- things in them ----------
 const bellM=mat('#d8a23c'),cap_='#58c8b8';
 Object.assign(PROP,{
 fbell:bake(grp(g=>{for(const x of[-.55,.55]){mesh(cyl(.06,.08,2.2,7),wh,x,1.1,0,g);for(let i=0;i<4;i++)mesh(cyl(.085,.085,.16,7),rdd,x,.35+i*.5,0,g)}const b=mesh(cyl(.05,.05,1.35,6),dkw,0,2.15,0,g);b.rotation.z=1.57;for(let i=0;i<5;i++){const f=mesh(cone(.1,.22,3),[rdd,ylw,mat('#4a7a9a')][i%3],-.4+i*.2,2.02,.05,g);f.rotation.x=Math.PI;f.scale.z=.2}}),30),
 fbellb:bake(grp(g=>{mesh(lathe([0,-.02],[.1,-.03],[.17,-.2],[.2,-.48],[.31,-.64],[.27,-.66],[0,-.55]),bellM,0,0,0,g);mesh(ball(.07,7),iron,0,-.68,0,g)}),30),
 bshroom:bake(grp(g=>{mesh(lathe([.34,0],[.22,.2],[.2,.42]),mat('#c8d8d4'),0,0,0,g);const c=glo(g,new T.SphereGeometry(.78,15,8,0,TAU,0,1.65),cap_,0,.34,0);c.scale.y=.62;mesh(cyl(.72,.3,.1,14),mat('#9ab8b4'),0,.33,0,g);for(let i=0;i<8;i++){const a=i*2.4,r=.16+i*.065;const q=glo(g,ball(.075,6),'#d8fff0',Math.sin(a)*r,.34+.47*Math.sqrt(Math.max(0,1-(r/.78)**2)),Math.cos(a)*r);q.scale.y=.5}}),60),
 bank:bake(grp(g=>{const s=mat('#f2e2c6'),d=mat('#d8bc98');const a=mesh(cyl(1.75,2.15,.2,22),d,0,.06,0,g);const b=mesh(cyl(1.6,1.75,.08,22),s,0,.17,0,g);for(let i=0;i<6;i++){const q=i*2.4;mesh(ball(.06+.02*(i%3),6),i%2?mat('#e8a898'):mat('#c8b0a4'),Math.sin(q)*(.4+i*.17),.22,Math.cos(q)*(.4+i*.17),g).scale.y=.6}}),40),
 pane:bake(grp(g=>{bx(mat('#8a7a70'),0,.12,0,1.7,.24,.24,g);bx(gl,0,.95,0,1.56,1.45,.05,g);for(const x of[-.8,0,.8])bx(fr,x,.95,0,.08,1.5,.1,g);for(const y of[.27,.95,1.68])bx(fr,0,y,0,1.7,.08,.1,g);for(const[x,y]of[[-.5,1.3],[.34,.6],[.5,1.38]]){const s=bx(mat('#f4fcf8'),x,y,.035,.05,.42,.01,g);s.rotation.z=-.6}}),60),
 paneb:bake(grp(g=>{bx(mat('#8a7a70'),0,.12,0,1.7,.24,.24,g);for(const x of[-.8,.8])bx(fr,x,.45,0,.08,.6,.1,g);for(const[x,h]of[[-.55,.3],[-.3,.16],[.1,.24],[.4,.12],[.62,.34]]){const c=mesh(cone(.1,h,3),gl,x,.24+h/2,0,g);c.scale.z=.25}}),60),
 bunt:bake(grp(g=>{mesh(cyl(.035,.045,1.0,6),wh,-.5,.4,0,g);mesh(ball(.06,6),ylw,-.5,.93,0,g);for(let i=0;i<4;i++){const u=(i+.5)/4,f=mesh(cone(.09,.22,3),[rdd,ylw,mat('#4a7a9a'),wh][i],-.5+u,.74-.1*Math.sin(u*Math.PI),0,g);f.rotation.x=Math.PI;f.scale.z=.2}const s=mesh(cyl(.01,.01,1,3),wh,0,.82,0,g);s.rotation.z=1.57}),600),
 pipet:bake(grp(g=>{const p=mesh(cyl(.2,.2,1.9,10),pip,0,.14,0,g);p.rotation.z=1.57;for(const x of[-.6,.6])mesh(cyl(.27,.27,.14,10),rust,x,.14,0,g).rotation.z=1.57;bx(rust,0,.42,0,.06,.3,.06,g);const w=mesh(new T.TorusGeometry(.13,.03,5,12),rust,0,.58,0,g);w.rotation.x=1.57}),300),
 shell_:bake(grp(g=>{const a=mat('#e8a898'),b=mat('#f4e4d4');for(let i=0;i<5;i++){const q=mesh(cone(.07,.3,4),i%2?a:b,-.12+i*.06,.12,0,g);q.rotation.z=.5-i*.25;q.scale.z=.4}mesh(ball(.09,7),mat('#c8b0a4'),.3,.05,.12,g).scale.y=.6;const s=mesh(cone(.09,.26,7),b,-.32,.08,.16,g);s.rotation.z=1.4}),90),
 weed_:bake(grp(g=>{for(let i=0;i<6;i++){const a=i*2.4,q=mesh(cone(.05,.45+.1*(i%3),4),i%2?mat('#3f6a58'):mat('#5a8468'),Math.sin(a)*.18,.18,Math.cos(a)*.18,g);q.rotation.set(Math.cos(a)*.5,0,-Math.sin(a)*.5);q.scale.z=.4}}),90),
 lilcap:bake(grp(g=>{for(const[x,z,h,r]of[[0,0,.3,.14],[.2,.1,.2,.1],[-.16,.14,.16,.08]]){mesh(cyl(.025,.035,h,5),mat('#c8d8d4'),x,h/2,z,g);const c=glo(g,new T.SphereGeometry(r,8,5,0,TAU,0,1.6),cap_,x,h-.02,z);c.scale.y=.75}}),120),
 rosette:bake(grp(g=>{for(let i=0;i<8;i++){const a=i/8*TAU;mesh(ball(.07,6),i%2?rdd:ylw,Math.sin(a)*.14,.05,Math.cos(a)*.14,g).scale.y=.5}mesh(ball(.09,8),wh,0,.08,0,g).scale.y=.5;bx(rdd,.12,.03,.28,.08,.02,.3,g).rotation.y=.3;bx(ylw,-.1,.03,.27,.08,.02,.28,g).rotation.y=-.3}),90),
 waxpud:bake(grp(g=>{for(const[x,z,r]of[[0,0,.34],[.34,.16,.2],[-.28,.2,.18],[.1,-.3,.2]])mesh(ball(r,9),waxM,x,.02,z,g).scale.y=.2;mesh(cyl(.07,.09,.2,7),waxM,.05,.14,0,g)}),90),
 potsh:bake(grp(g=>{mesh(lathe([.13,0],[.19,.24],[.23,.26],[.22,.33],[.16,.33],[0,.28]),pot,0,0,0,g);for(let i=0;i<5;i++){const a=i*2.4,l=mesh(cone(.05,.3,4),i%2?lf:lfD,Math.sin(a)*.08,.46,Math.cos(a)*.08,g);l.rotation.set(Math.cos(a)*.5,0,-Math.sin(a)*.5)}const s=mesh(cone(.12,.2,4),potD,.34,.05,.14,g);s.rotation.z=1.3}),90)});
 LIVE_.push('fbell','fbellb','bshroom','bank','pane','paneb');DECOR.push('bunt','pipet','shell_','weed_','lilcap','rosette','waxpud','potsh')}
// ---------- the places ----------
Object.assign(WORLD,{
 fair:rel(HI,{k:'fair',n:'Shearing Day',tag:'There are prizes. Everybody wins one, sooner or later',mist:'#f0d49c',boss:['champ'],foes:['psheep','psheep','pig','shearer','fiddler','crow'],rule:'bells',rn:'Bells on ropes',rd:'Hit one and everybody near it stops for a moment. So do you, if you are standing there',
  gr:['#94a044','#87943c','#a2ae52','#d0c878','#6e7c32'],path:['#b8906c','#a07a58'],leaf:['#4a6430','#627c3a','#88984a','#c8b85c'],bud:['#c04038','#f0d060'],cap:'#88984a',soil:['#8a6442','#74523a','#9c7450'],fr:'#94a044',stone:['#a89c80','#988c72','#b8ac8e','#8a7e66'],
  sky:'#d89c68',ground:['#8a8a3c','#a09c48','#bcb05c','#e4d084'],scale:.09,hemi:['#fff0d4','#8a7a4a',1.6],sun:['#ffe0a4',2],scen:[['marquee',2.2],['trees',2.4],['maypole',.7],['bale',1.6]],decor:['rosette','flower','rosette','windfall'],song:1,tree:'trees',shade:.44}),
 hollow:rel(AM,{k:'hollow',n:'The Hollow Wood',tag:'It is a long way up to where the leaves are',mist:'#34506c',boss:['lampmoth'],foes:['mothl','mothl','spore','spore','hsnail','stump','spit'],rule:'bounce',rn:'Big mushrooms',rd:'Run into one and it throws you. It throws them too, and harder',
  gr:['#2f4450','#283b48','#38505a','#4c7878','#20303c'],path:['#5a6478','#485266'],leaf:['#1a2838','#22364a','#2c4a5a','#4a7a80'],bud:['#7ce8d0','#c8fff0'],top:'crown',cap:'#22364a',soil:['#38344a','#2c2a3c','#46425a'],fr:'#2f4450',stone:['#5c6478','#50586a','#687086','#464e60'],moss:.5,
  sky:'#141c30',ground:['#141e30','#1a2a3c','#223a4a','#34606a'],scale:.11,hemi:['#a8c4dc','#2c3450',1.45],sun:['#c0d4f0',1.75],torch:[.4,1.1,1],scen:[['hollowt',5],['glowcap',1.4]],decor:['lilcap','stump','lilcap','reed'],post:'post',lights:0,amb:'wood',song:2,tree:'hollowt',treeS:.95,shade:.5}),
 flats:rel(MA,{k:'flats',n:'The Salt Flats',tag:'The sea went out one morning and has not said when',mist:'#ecc8b4',boss:['whale'],foes:['hcrab','hcrab','gull','gull','salted','clam','ghost'],rule:'tide',rn:'The tide',rd:'It comes in, and it goes out. When you see it climbing, get up on something dry',
  gr:['#dfc4b0','#d3b6a2','#e8d2c0','#f8ece0','#c4a494'],path:['#b4927a','#a08068'],moss:0,wall:'plank',leaf:['#8a7c70','#a09084','#b8a898','#d0c4b4'],bud:['#f0e4d4','#e8a898'],top:'stake',cap:'#a89c90',soil:['#a47e68','#8e6a58','#b89078'],fr:'#dcc4a4',stone:['#c4aca0','#b49c92','#d4beb0','#a48e84'],
  sky:'#7cb4b4',ground:['#c8a890','#d4b89c','#dfc8ac','#f0dfc8'],flow:0,scale:.07,hemi:['#fff0e8','#a08a90',1.55],sun:['#ffeee4',1.7],torch:[.4,.32,.3],scen:[['boatw',1.5],['saltst',2],['seabones',1.4]],decor:['shell_','weed_','shell_','bones'],post:'post',lights:0,amb:'marsh',song:3,tree:'saltst',treeS:.8,shade:.36}),
 below:rel(TA,{k:'below',n:'Tallow Below',tag:'This is where it all runs down to',mist:'#22342e',boss:['ratking'],foes:['rat','rat','roach','roach','waxman','lampman','candle','bomb'],rule:'wax',rn:'Dripping wax',rd:'Watch for the shadow. If it lands on you it sets, and you crawl until you dodge out of it',
  stone:['#66605a','#58534e','#746e66','#4a4642'],floor:'slab',path:0,moss:.18,wall:'brick',leaf:['#4a5850','#34403c','#5c6c62','#8a5238'],bud:['#f9ad3a','#ffd968'],top:'pipet',cap:'#54504c',soil:['#4c4844','#403c3a','#5a5650'],fr:'#66605a',rug:['#3a4c44','#22302a','#8a6a3a','#5a3a2c'],
  sky:'#0c1412',ground:['#0e1c18','#142a22','#1e3e30','#3c7050'],flow:.2,scale:.15,hemi:['#c0c8bc','#3c4a42',1.4],sun:['#f0e4c8',1.3],torch:[1.1,.85,.45],scen:[['pipew',4],['waxcol',2.4]],decor:['waxpud','candles','bones','waxpud'],post:'post',lights:1,amb:'town',song:4,tree:'waxcol',treeS:.7,shade:.6}),
 glass:rel(GA,{k:'glass',n:'The Glasshouse',tag:'Everything in here was cut from something else',mist:'#a8d8c0',boss:['grafter'],foes:['potted','potted','can','graftm','wasp','spit','maw'],rule:'glass',rn:'Panes of glass',rd:'They break away from whoever breaks them, and it goes a long way',
  stone:['#b8bca8','#a4aa98','#ccd0bc','#90978a'],gr:['#5c8a54','#50794a','#6a9860','#a8c878','#426a42'],path:['#c8c0a4','#aca68c'],moss:0,wall:'pane',leaf:['#7ab0a4','#e8ece4','#5a8a6a','#3f7a4a'],bud:['#e07898','#f0d060'],top:'leaf',cap:'#8ab084',soil:['#7a5a44','#664a3a','#8c6a50'],fr:'#5c8a54',
  sky:'#7ab4a4',ground:['#3c7458','#4c8a64','#64a474','#a4d494'],flow:0,scale:.12,hemi:['#eafff0','#6a9a7a',1.6],sun:['#fffce0',1.7],torch:[1,1,1],scen:[['bigpot',4],['glassh',1.6]],decor:['potsh','flower','potsh','bush'],post:'gatep',lights:0,amb:'birds',song:5,tree:'bigpot',treeS:.8,shade:.42})});
for(const k of['fair','hollow','flats','below','glass'])WORLD[k].k=k;
for(const[k,c,a]of[['fair','#f0c880',.34],['hollow','#2c5470',.42],['flats','#f0d0bc',.36],['below','#1c342c',.48],['glass','#a4dcb8',.32]])WORLD[k].haze=c,WORLD[k].hz=a;
WORLD.hollow.pl=1.35;WORLD.below.pl=1.2;
Object.assign(DRESS,{fair:{lump:['fruitcrates','sacks','fruitcrates'],edge:'bunt',bush:'#88984a',plank:'#a8845c'},hollow:{lump:['mossrock','mstump'],edge:'leaf',bush:'#2c4a5a',edgeC:'#3a6a70',plank:'#5c6478',tree:'#ffffff'},
 flats:{lump:['snowrock'],edge:'soft',bush:'#5a8468',edgeC:'#5a8468',plank:'#b8a898',wood:'#a89c90'},below:{lump:['crates','sacks','crates'],edge:'railing',bush:'#4a5a4a',edgeC:'#5a4034',plank:'#5a5048'},glass:{lump:['planter','planter','fruitcrates'],edge:'soft',bush:'#5a8a54',edgeC:'#6aa060',plank:'#c8c0a4'}});
Object.assign(UNL,{fair:1,hollow:1,flats:2,below:2,glass:3});Object.assign(twin_,{fair:'hill',hollow:'amber',flats:'marsh',below:'tallow',glass:'garden'});
NEXT[1].push('hollow');NEXT[2].push('flats');NEXT[3].push('below');NEXT[4].push('glass');
for(const k of['fair','hollow','flats','below','glass'])OPEN.add(k);
for(const[k,L]of Object.entries({fair:'bunting medal bowl balloon crumbs shears',hollow:'moth lamp nest bear spring hive',flats:'anchor compass ghosts core sack eel',below:'waxed bile plague bucket oil skey',glass:'knives glass thorn quilt splint shovel'}))for(const i of L.split(' '))if(IT[i]&&!['shears','nest','shovel','sack','core'].includes(i))IT[i].home=k;
const VERSE={wick:['They gave a ribbon to a ram. A ram.','I could stand up in that tree. All of us could.','Somebody has let the sea out.','I do not like it under a roof. I do not like it under a street.','Do not touch the glass. Do not touch anything.'],
 hazel:['A fair. Good. Crowds are easy to lose someone in.','Night. Good cover. Bad company.','No cover. None at all. Keep moving.','Sewers. It is always sewers in the end.','Nobody throws anything. I mean it.'],
 barley:['They stuffed me for one of these once.','The mushrooms are bigger than me. That is new.','Dry. Lovely. Dry. What is that noise?','Wax and straw. Stay away from the candles.','Birds cannot get in here. I would be out of work.'],
 corbin:['I have won things here. Not in my own name.','I know this wood. I never knew it was this tall.','You can see a man for miles. I hate that.','Rats I can live with. That many is a crowd.','Everything in here is somebody else\'s.'],
 agnes:['I judged the jam one year. There were consequences.','What a lovely light. Do not follow it.','The tide comes for everyone, dear.','So this is where the prayers drain to.','People in glass houses. Well. Quite.'],
 tinder:['They always want me to do the bonfire.','It is so dark. I could help with that.','Nothing here burns. Nothing. It is restful.','All this wax. All this wax and nobody lit it.','It is too warm in here and I did not do it.'],
 motley:['A crowd! A stage! Oh. It is that sort of crowd.','I have played darker rooms. No. No I have not.','The tide waits for no man. It has not met my agent.','Every career comes to this eventually.','One stone. I shall throw just the one.'],
 forty:['Forty of us went up on that table. I counted.','The leaves are too high. All of them.','Salt lick. All of it. All of it is salt lick.','It smells of us down here. It smells of all of us.','So much green, and a man with scissors.'],
 vane:['High wire, three o\'clock. I remember that.','I could climb that. Give me a minute.','No roofs. Not a one. What do they do for work?','Wrong way. I go up. This is the wrong way.','I put in one of those panes. Mind the third.'],
 digby:['They bury the losers round the back.','Soft ground. Deep roots. Good digging.','You cannot bury a man in this. He comes up again.','I dug this. Not all of it. The first bit.','Good soil. I know where they got it.'],
 bramble:['There were songs. I remember there were songs.','This is where it kept me.','I have never seen the edge of anything before.','Shh. They are all holding tails.','They cut them and they grow. They cut them and they grow.'],
 pell:['I was second prize.','Somebody up there is holding the lights.','Nothing to hang from. Not for miles.','Strings rot down here. Good.','Do not bump into it. I am only wood.']};
for(const h of HEROES)['fair','hollow','flats','below','glass'].forEach((k,i)=>{if(VERSE[h.id])h.lines['w_'+k]=[VERSE[h.id][i]]});
Object.assign(PLACES,{
 fair:[{k:'show',n:'The Show Ring',c:[1.04,1,.94],mark:11,cut:0,do:[['pen'],['small','rosette',9]]},
  {k:'stalls',n:'The Stalls',c:[1.02,1,.96],mark:8,do:[['house','marquee',1.5,2],['rows','stallb',5,4,2,1]]},
  {k:'pole',n:'The Maypole',c:[1,1.02,.92],mark:8,do:[['house','maypole',1.5,.8],['bales',6],['small','rosette',7]]},
  {k:'pens',n:'The Pens',c:[.98,1,.94],do:[['pens',5],['bales',5]]},
  {k:'hay',n:'The Hay Field',c:[1.08,1.02,.82],do:[['bales',11],['lumps',5]]},
  {k:'camp',n:'The Tents',c:[1,.99,.95],full:1,do:[['put','marquee',5,2.2,1.25],['wood',4]]}],
 hollow:[{k:'wood',n:'Under the Tall Trees',c:[.88,.92,1],full:1,cut:0,do:[['wood',26]]},
  {k:'ring',n:'The Ring',c:[1,1.06,1.04],mark:10,do:[['ring','glowcap',9,4],['wood',5]]},
  {k:'caps',n:'The Lantern Field',c:[.96,1.05,1.05],do:[['put','glowcap',12,1.1,1.3],['small','lilcap',12]]},
  {k:'stones',n:'The Quiet Stones',c:[1,1,1.04],mark:10,cut:1,do:[['ring','menhir',7,3.8],['wood',6]]},
  {k:'one',n:'The Old One',c:[.9,.96,1.02],mark:9,do:[['house','hollowt',2.5,2.4],['put','glowcap',5,1]]},
  {k:'roots',n:'The Roots',c:[.94,.98,1],do:[['copse',7],['lumps',8]]}],
 flats:[{k:'wreck',n:'The Wreck',c:[1,.99,.98],mark:10,do:[['house','boatw',2.3,2.6],['put','saltst',5,1]]},
  {k:'bones',n:'The Long Bones',c:[1.03,1.01,1],mark:13,do:[['bones'],['put','saltst',4,1]]},
  {k:'pillars',n:'The Salt Pillars',c:[1.04,1.02,1.02],cut:1,do:[['put','saltst',14,1,1.2]]},
  {k:'boats',n:'The Harbour',c:[.98,.98,.98],do:[['put','boatw',5,2,1.35],['small','shell_',12]]},
  {k:'shelf',n:'The Shelf',c:[1.02,1,.98],cut:1,do:[['lumps',11],['small','weed_',14]]},
  {k:'bare',n:'Nothing at All',c:[1.05,1.02,1],cut:1,mark:9,do:[['ring','seabones',5,3.6],['small','shell_',10]]}],
 below:[{k:'main',n:'The Main Drain',c:[.96,1,1],do:[['rows','pillar',5,5,1,1,.6]]},
  {k:'pipes',n:'The Pipes',c:[1,1,.98],do:[['put','pipew',9,1.4,1.1],['lumps',4]]},
  {k:'wax',n:'The Wax Falls',c:[1.05,1.02,.92],mark:8,do:[['ring','waxcol',6,3.2],['put','waxcol',5,1.1],['small','waxpud',10]]},
  {k:'store',n:'The Lost Stores',c:[1,.98,.96],do:[['lumps',12]]},
  {k:'well',n:'The Bottom of the Well',c:[.94,1,1.02],mark:8,do:[['house','well',1.6,1.5],['small','waxpud',8],['lumps',5]]},
  {k:'crypt',n:'The Old Crypt',c:[.98,.98,1.02],do:[['graves',16],['put','pillar',4,1]]}],
 glass:[{k:'beds',n:'The Beds',c:[1,1.02,.96],do:[['rows','planter',4,3,1,1,.7]]},
  {k:'palm',n:'The Palm House',c:[.96,1.04,.94],full:1,cut:0,do:[['put','bigpot',14,1.2,1.25]]},
  {k:'house',n:'The Little Glasshouse',c:[1.03,1.03,1],mark:9,do:[['house','glassh',1.9,2.2],['put','bigpot',5,1.1,1.1]]},
  {k:'pots',n:'The Potting Yard',c:[1.04,1,.94],do:[['lumps',9],['small','potsh',16]]},
  {k:'maze',n:'The Clipped Hedges',c:[.98,1.03,.96],full:1,do:[['maze']]},
  {k:'roses',n:'The Rose Garden',c:[1.03,.99,.97],mark:9,do:[['put','statue',4,1],['small','flower',26],['hedge',5]]}]});
// ---------- the rules ----------
// Everything that belongs to a rule is put out when the region is furnished, in the fights and in the big places
const RSET={bells:['fbell',.62,1,2.2],bounce:['bshroom',.72,2,1.9],glass:['pane',.6,3,2.1],tide:['bank',0,3,2.6]};
{const f0=furnish;furnish=function(){f0();const q=RSET[RULE()];if(!q)return;seeded(P.seed*7+P.floor*131,()=>{const[k,r,n0,gap]=q;for(const R_ of rooms){if(['start','smith','secret','puzzle','shrine','treasure'].includes(R_.type)&&!R_.open||R_.type=='field')continue;
  const boss=R_.type=='boss',n=boss?n0+(k=='pane'?3:2):R_.open?n0:R_.wild?Math.round(n0*2.2):n0+(R_.area>170?1:0);for(let i=0,g=0;i<n&&g<160;g++){const x=R_.x+rnd(R_.w-3,3),z=R_.z+rnd(R_.d-3,3);if(!roomy(x,z,k=='bank'?1.5:1.25)||R_.wild&&KEEP[ix(x|0,z|0)]||R_.wild&&rooms.some(o=>o.open&&inRoom(o,x,z,-1))||Math.hypot(x-R_.cx,z-R_.cz)<(boss?4:2.4)||stuff.some(s=>Math.hypot(s.x-x,s.z-z)<(s.t==k?boss?5:4.2:gap))||(R_.doors||[]).some(d=>d.c&&Math.hypot(d.c[1][0]-x,d.c[1][1]-z)<3.4))continue;
   i++;stuff.push({t:k,x,z,r,ry:k=='pane'?Math.random()<.5?0:1.5708:k=='fbell'?.785:rnd(6),rl:1})}}})}}
// ---- the tide
const TD={t:14,y:-9,in:0};let tideM=null;
const dryAt=(x,z)=>stuff.some(s=>s.t=='bank'&&Math.hypot(s.x-x,s.z-z)<1.95);
const tideOn=o=>TD.in&&RULE()=='tide'&&!(o.b&&(o.b.air||o.b.boss))&&hgt(o.x,o.z)<TD.y+.02&&!dryAt(o.x,o.z)&&!(o==me&&(me.leap||me.fall>0));
function tideStep(dt){const on=RULE()=='tide'&&!seam&&!(bossR&&(bossR.clear||cur==bossR));if(!on){TD.t=16;TD.in=0;TD.y+=(LAND-1-TD.y)*Math.min(1,dt*1.4);if(tideM)tideM.visible=TD.y>LAND-.4;return}
 const base=cur&&cur.lock&&!cur.clear?hgt(cur.cx+.5,cur.cz+.5):0,o=TD.t;TD.t-=dt;const quiet=quiet_();
 // 16 seconds or so dry, 4 climbing, 8 in, 3 going out
 if(TD.t<0&&o>=0){SND.gate();tone(110,108,2.6,.3,'sine');tone(165,163,2,.14,'sine');word(me.x,me.z,'The tide');noise(3.4,500,.22,120)}
 const T_=-TD.t;let want=LAND-1;if(T_>0&&T_<4)want=LAND+(base+.13-LAND)*Math.pow(T_/4,.8);else if(T_>=4&&T_<12)want=base+.13+Math.sin(time*1.6)*.02;else if(T_>=12&&T_<15)want=base+.13+(LAND-base-1)*((T_-12)/3)**1.5;else if(T_>=15)TD.t=rnd(quiet?26:19,15);
 TD.y+=(want-TD.y)*Math.min(1,dt*9);const was=TD.in;TD.in=T_>=3.9&&T_<12.2?1:0;if(TD.in&&!was)noise(1.6,900,.3,200);
 if(TD.in){if(tideOn(me)&&!me.dead){if(Math.hypot(me.vx,me.vz)>2&&Math.random()<dt*14)spray(me.x,.15,me.z,'#dff4ee',2,2,.13,1);if(!quiet&&!(me.tdT>time)){me.tdT=time+1.1;hurt(3.2*dK())}}
  for(const e of E)if(e.hp>0&&!e.hide&&!e.b.wet&&!(e.tdT>time)&&tideOn(e)){e.tdT=time+.9;tick(e,.4,'#7cc8d8');spray(e.x,.2,e.z,'#dff4ee',3,2.4,.12,1)}}
 if(!tideM){const c=canvas(128,128,(g,w)=>{g.fillStyle='#3f9a9c';g.fillRect(0,0,w,w);const f=(k,x,y,a,b)=>{g.fillStyle=k;g.fillRect(x|0,y|0,a|0,b|0)};for(let i=0;i<26;i++)f('#4fb0ac',Math.random()*w,Math.random()*w,8+Math.random()*22,2);for(let i=0;i<14;i++)f('#328488',Math.random()*w,Math.random()*w,10+Math.random()*26,3);for(let i=0;i<9;i++)f('#d8f4ec',Math.random()*w,Math.random()*w,4+Math.random()*9,1)});c.wrapS=c.wrapT=T.RepeatWrapping;c.repeat.set(12,12);tideM=new T.Mesh(new T.PlaneGeometry(96,96).rotateX(-Math.PI/2),new T.MeshBasicMaterial({map:c,transparent:true,opacity:.93}));tideM.frustumCulled=false;tideM.renderOrder=6;S.add(tideM)}
 tideM.visible=TD.y>LAND-.4;tideM.position.set(Math.round(me.x/8)*8,TD.y,Math.round(me.z/8)*8);tideM.material.map.offset.set(Math.sin(time*.35)*.012,time*.004)}
// ---- bells on ropes
function toll(s){if(s.cdT>time)return;s.cdT=time+7;s.sw=1;for(const q of[1,1.5,2.02])tone(392*q,390*q,1.9/q,.22/q,'triangle');shake(.18);for(const r of[2,3.6,5])ring(s.x,s.z,.3,r,.42,'#ffe9b0');
 for(const e of foes(s.x,s.z,5)){if(e.k=='dummy')continue;if(e.b.boss){if(!(e.blT>time)){e.blT=time+9;e.ram=0;e.mv=null;stagger(e,1.5)}}else{e.stun=Math.max(e.stun||0,1.9);e.hit=Math.max(e.hit,1.9);e.wind=0}}
 if(Math.hypot(me.x-s.x,me.z-s.z)<3.2&&!me.dead){me.daze=time+.75;me.cd=Math.max(me.cd,.7);me.vx=me.vz=0;word(me.x,me.z,'Ringing')}}
// ---- glass
function shatter(s,f,by){if(s.gone)return;s.gone=1;SND.smash(1);noise(.35,7000,.4,3000,'highpass');for(let i=0;i<4;i++)tone(rnd(3400,1900),rnd(1500,900),.2,.05,'triangle',i*.03);shake(.2);
 for(let i=0;i<3;i++)spray(s.x,.5+i*.5,s.z,i%2?'#dff4ee':'#8ac8bc',9,6,.15,1.1);for(let i=0;i<9;i++){const a=f+rnd(.8,-.8);if(by)bolt(s.x,s.z,a,1.15,{v:rnd(17,12),t:rnd(.6,.35),c:'#c8f0e4',r:.17,kb:4,direct:0,p:1});else shot(s.x,s.z,a,rnd(9,6),7*dK(),{c:'#c8f0e4',r:.17,t:.7})}
 if(!by)area(s.x,s.z,1.5,1.5,6,0)}
// everything that breaks barrels breaks and rings these as well
const hitThings=(x,z,r)=>{for(const s of stuff)if(s.rl&&!s.gone&&Math.hypot(s.x-x,s.z-z)<r+(s.t=='pane'?.75:.55)){if(s.t=='fbell')toll(s);else if(s.t=='pane')shatter(s,Math.atan2(s.x-me.x,s.z-me.z),1)}};
{const b0=breakAt;breakAt=function(x,z,r){b0(x,z,r);const k=RULE();if(k=='bells'||k=='glass')hitThings(x,z,r)}}
let dripT=2;
{const r0=ruleStep;ruleStep=function(dt){r0(dt);tideStep(dt);const k=RULE();if(me.waxS>0){me.waxS-=dt;if(Math.random()<dt*9)spray(me.x+rnd(.3,-.3),rnd(1.6,.4),me.z+rnd(.3,-.3),'#e8d8b0',1,.4,.13,.4);if(me.dash>0||me.leap){me.waxS=0;spray(me.x,1,me.z,'#e8d8b0',22,7,.18,1.2);SND.smash(1)}}
  if(!RSET[k]&&k!='wax')return;const busy=cur&&cur.lock&&!cur.clear||E.some(e=>e.hp>0&&!e.idle&&e.k!='dummy'&&Math.hypot(e.x-me.x,e.z-me.z)<11);
  if(k=='wax'&&busy&&(dripT-=dt)<0){dripT=rnd(1.7,.8);const a=rnd(TAU),d=Math.random()<.4?0:rnd(6.5),x=me.x+Math.sin(a)*d+me.vx*.5,z=me.z+Math.cos(a)*d+me.vz*.5;if(free(x,z)){mark(x,z,1.05,1.1,2.5*dK(),{cue:'drop',c:'#e8d8b0'});later.push({t:1.11,fn:()=>{spill(x,z,'wax',.7);spray(x,.2,z,'#e8d8b0',14,4,.18,.9);noise(.12,500,.2,120);if(Math.hypot(me.x-x,me.z-z)<1.25&&!(me.dash>0)&&!me.leap&&!me.dead){me.waxS=4;word(me.x,me.z,'Stuck')}for(const e of real_(x,z,1.1))if(!e.b.boss){e.froz=Math.max(e.froz||0,1.7);smite(e,.6,0,0,0,0)}}})}}
  if(k=='bounce')for(const s of stuff){if(s.t!='bshroom')continue;if(s.sq>0)s.sq=Math.max(0,s.sq-dt*3);const dx=me.x-s.x,dz=me.z-s.z,d=Math.hypot(dx,dz)||.01;if(d<s.r+.52&&!me.leap&&!me.dead&&!(me.bnT>time)&&(me.dash>0||(steer[0]*dx+steer[1]*dz)/d<-.35)){me.bnT=time+.5;
     let f=Math.atan2(steer[0]||-dx,steer[1]||-dz),L=0;for(const l of[5.6,4.8,4,3.2,2.6])if(landAt(me.x+Math.sin(f)*l,me.z+Math.cos(f)*l)){L=l;break}if(!L){f=Math.atan2(dx,dz);for(const l of[4.5,3.4,2.4,1.6])if(landAt(me.x+Math.sin(f)*l,me.z+Math.cos(f)*l)){L=l;break}}
     if(L){s.sq=1;hop(f,L);me.leap.h=1.6+L*.32;me.leap.d*=1.25;me.inv=Math.max(me.inv,.35);const l0=me.leap.land;me.leap.land=()=>{l0();area(me.x,me.z,1.9,1.6,9,0)};tone(180,620,.28,.24,'sine');tone(90,310,.28,.2,'triangle');spray(s.x,.7,s.z,'#7ce8d0',12,4,.12,1.8,emb)}}
    for(const e of E)if(e.hp>0&&e.hit>0&&!e.b.boss&&!(e.bnT>time)){const v=Math.hypot(e.vx,e.vz),ex=e.x-s.x,ez=e.z-s.z,q=Math.hypot(ex,ez)||.01;if(v>2.5&&q<s.r+e.r+.35){e.bnT=time+.4;s.sq=1;smite(e,1.1,0,0,0,0);const u=Math.min(19,Math.max(12,v*1.5));e.vx=ex/q*u;e.vz=ez/q*u;e.lv=9;e.hit=.6;tone(200,560,.2,.18,'sine');spray(s.x,.7,s.z,'#7ce8d0',7,3,.11,1.6,emb)}}}
  if(k=='bells')for(const s of stuff)if(s.t=='fbell'){if(s.sw>0)s.sw=Math.max(0,s.sw-dt*.55);for(const e of E)if(e.b.boss&&e.ram&&Math.hypot(e.x-s.x,e.z-s.z)<e.r+1.1)toll(s)}
  if(k=='glass')for(const s of stuff)if(s.t=='pane'&&!s.gone){for(const q of shots)if(q.t>0&&Math.hypot(q.x-s.x,q.z-s.z)<.8){q.t=0;shatter(s,Math.atan2(q.vx,q.vz),0);break}if(s.gone)continue;for(const e of E)if(e.hp>0&&(e.hit>0||e.b.boss&&(e.ram||e.mv))&&Math.hypot(e.vx,e.vz)+(e.mv?9:0)>3.5&&Math.hypot(e.x-s.x,e.z-s.z)<e.r+.85){shatter(s,e.mv?Math.atan2(e.mv[0],e.mv[1]):Math.atan2(e.vx,e.vz),e.b.boss?0:1);if(!e.b.boss)smite(e,1.6,0,0,0,0);break}}}}
// the parts that move, and what is left of a broken pane
{const d0=drawItems;drawItems=function(dt,t){d0(dt,t);const k=RULE();if(!RSET[k])return;for(const s of stuff){if(!s.rl||Math.abs(s.x-me.x)>26||Math.abs(s.z-me.z)>26)continue;if(s.t=='fbell'&&!s.gone){const w=s.sw||0;put(PROP.fbellb,s.x,2.1,s.z,s.ry,1,Math.sin(t*11)*.75*w+Math.sin(t*1.3+s.x)*.05,0)}else if(s.t=='pane'&&s.gone)put(PROP.paneb,s.x,0,s.z,s.ry)}}}
// a journey can begin in any version of the first region that you have opened
const firsts=()=>{const w=META.wins||0;return['hill','meadow','fair'].filter(k=>!UNL[k]||w>=UNL[k])},firstOf=()=>{const L=firsts();return L[Math.min(L.length-1,coin*L.length|0)]};
// after setting off, the coin is tossed again. Most of the time it will be somewhere else
const nextCoin=k=>{const L=firsts(),n=L.length,i=L.indexOf(k),o=Math.random()<.85&&n>1?(i+1+Math.random()*(n-1)|0)%n:Math.max(0,i);return(o+.5)/n};
