// Tallow: the Rendering House. Where the candles are made, and what they are made of. The sheep go in at one end.
// All of it is iron, wood and heat, because the End of the Road comes after it and that is all wax.
// Its rule is the line: a rail with hooks runs across every room, and now and then it moves (LINE below).
// ---------- what stands about ----------
const wBox=new T.BoxGeometry(1,1,1),TW_=['#e8d8b0','#d8c496'],WKI='#3a3840',WKL='#5a5660';
// one candle hanging by its wick, straight down from (x,y,z), and a sack with a hook through the top of it
const hangC=(g,x,y,z,l=.42,r=.05,i=0)=>{mesh(cyl(.01,.01,.14,4),mat('#4a3a30'),x,y-.05,z,g);mesh(cyl(r*.8,r*1.05,l,8),mat(TW_[i&1]),x,y-.12-l/2,z,g);mesh(ball(r*1.05,7),mat(TW_[i&1]),x,y-.12-l,z,g)};
const sackG=(g,s=1)=>{const c=mat('#8a7458'),d=mat('#6e5a44'),r=mat('#4a382c'),i=mat(WKL);mesh(lathe([0,-1.0],[.2,-.98],[.34,-.8],[.38,-.5],[.3,-.1],[.26,.12],[.31,.32],[.24,.52],[.1,.64],[.13,.72],[0,.74]).scale(s,s,s*.86),c,0,0,0,g);for(const[y,q]of[[-.72,.375],[-.28,.35],[.12,.272],[.6,.13]]){const t=mesh(new T.TorusGeometry(q*s,.03*s,6,18),r,0,y*s,0,g);t.rotation.x=1.57;t.scale.y=.86}for(const a of[.5,2.3,4.4]){const m=mesh(cap(.035*s,.34*s),d,Math.sin(a)*.33*s,-.45*s,Math.cos(a)*.28*s,g);m.rotation.z=.2}mesh(new T.TorusGeometry(.11*s,.028*s,6,14,4.6),i,0,.84*s,0,g).rotation.z=-.7;mesh(cyl(.022*s,.022*s,.5*s,6),i,0,1.16*s,0,g)};
const brickRing=(g,r,h,n,c=['#7a4a40','#6a3e38','#8a5648'])=>{const rows=Math.round(h/.17);for(let j=0;j<rows;j++)for(let i=0;i<n;i++){const a=(i+(j%2)*.5)/n*TAU,m=bx(mat(c[(i*7+j*3)%3]),Math.sin(a)*r,.085+j*.17,Math.cos(a)*r,TAU*r/n-.02,.15,.16,g);m.rotation.y=a}};
// a lid of boiling fat, and what is under it
const vatB=(g,r,h,o={})=>{const i=mat(WKI),l=mat(WKL),f=mat('#d8bc7c'),f2=mat('#f0dcaa');brickRing(g,r*.92,.52,Math.round(r*15));mesh(cyl(r*.86,r*.86,.5,16),mat('#2a1a18'),0,.26,0,g);
 mesh(lathe([r*.72,.42],[r*.98,.62],[r*1.04,h*.62],[r,h-.06],[r*1.1,h],[r*1.1,h+.09],[r*.96,h+.09],[r*.94,h-.1]),i,0,0,0,g);for(const y of[.8,h-.22]){const t=mesh(new T.TorusGeometry(r*(y<1?1.02:1.03),.035,6,22),l,0,y,0,g);t.rotation.x=1.57}for(let q=0;q<10;q++){const a=q/10*TAU+.2;mesh(ball(.045,6),l,Math.sin(a)*r*1.05,h*.6,Math.cos(a)*r*1.05,g)}
 mesh(cyl(r*.95,r*.95,.05,20),f,0,h-.08,0,g);for(let q=0;q<7;q++){const a=q*2.4,d=r*.75*Math.sqrt((q+.5)/7);mesh(ball(.06+.05*(q%3),7),f2,Math.sin(a)*d,h-.06,Math.cos(a)*d,g).scale.y=.5}
 // the mouth of the fire, on the two sides you can see
 for(const ry of o.one?[.785]:[0,1.5708]){const q=new T.Group();q.rotation.y=ry;g.add(q);bx(i,0,.27,r*.94,r*.62,.46,.18,q);glo(q,wBox,'#ff9a34',0,.25,r*.94+.08).scale.set(r*.46,.28,.06);glo(q,wBox,'#ffe27a',0,.19,r*.94+.1).scale.set(r*.32,.12,.05);for(const x of[-1,0,1])bx(i,x*r*.14,.25,r*.94+.13,.03,.32,.03,q)}};
Object.assign(PROP,{
 wvat_:bake(grp(g=>vatB(g,.5,1.12)),70),
 // a table of moulds, some of them poured
 wmold_:bake(grp(g=>{const w=mat('#6a4c36'),d=mat('#4a3428'),m=mat('#6a6872'),k=mat('#4c4a54');bx(w,0,.72,0,1.06,.1,.94,g);for(const x of[-.42,.42])for(const z of[-.36,.36])bx(d,x,.34,z,.12,.68,.12,g);bx(d,0,.24,0,.9,.07,.76,g);for(let a=0;a<4;a++)for(let b=0;b<3;b++){const x=-.36+a*.24,z=-.27+b*.27,full=(a*5+b*3)%4;mesh(cyl(.09,.075,.42,9),full?m:k,x,.97,z,g);mesh(cyl(.07,.07,.02,9),mat(full?TW_[0]:'#1e1a20'),x,1.18,z,g);if(full==1)mesh(cyl(.012,.012,.12,4),mat('#4a3a30'),x,1.24,z,g)}bx(m,0,1.02,.395,1.0,.05,.03,g);for(let i=0;i<4;i++){const c=mesh(cyl(.05,.055,.5,8),mat(TW_[i&1]),-.3+i*.17,.31,.1,g);c.rotation.x=1.57}}),70),
 // barrels of it, one with the lid off
 wkeg_:bake(grp(g=>{const w=mat('#7a583e'),d=mat('#5e4230'),i=mat(WKL);for(const[x,z,h,r]of[[-.2,-.16,1.02,.36],[.3,.24,.74,.28]]){mesh(lathe([0,0],[r*.84,0],[r,h*.5],[r*.84,h],[r*.72,h],[r*.72,h-.08],[0,h-.08]),w,x,0,z,g);for(let k=0;k<9;k++){const a=k/9*TAU;bx(d,x+Math.sin(a)*r*.96,h/2,z+Math.cos(a)*r*.96,.025,h*.82,.03,g).rotation.y=a}for(const y of[.16,.5,.84]){const t=mesh(new T.TorusGeometry(r*(y==.5?1:.93)+.01,.028,5,18),i,x,h*y,z,g);t.rotation.x=1.57}mesh(cyl(r*.72,r*.72,.03,14),mat('#e0cc9c'),x,h-.05,z,g)}mesh(cap(.035,.2),mat(TW_[0]),-.2,.92,.2,g);mesh(cap(.03,.12),mat(TW_[1]),-.08,.94,.18,g)}),70),
 // on top of the walls: bundles of finished ones
 wtop:bake(grp(g=>{const r=mat('#8c2030');for(let i=0;i<7;i++){const c=mesh(cyl(.06,.065,.8,8),mat(TW_[i&1]),-.18+(i%4)*.12+(i>3?.06:0),.07+(i>3?.11:0),0,g);c.rotation.x=1.57}bx(r,0,.12,.14,.5,.25,.07,g);bx(r,0,.12,-.14,.5,.25,.07,g)}),420),
 wbund:bake(grp(g=>{for(let i=0;i<5;i++){const a=i*1.26;mesh(cyl(.055,.06,.42+.05*(i%3),8),mat(TW_[i&1]),Math.sin(a)*.09,.22,Math.cos(a)*.09,g).rotation.z=Math.sin(a)*.06}const t=mesh(new T.TorusGeometry(.145,.025,5,14),mat('#8c2030'),0,.2,0,g);t.rotation.x=1.57}),160),
 wbuck:bake(grp(g=>{mesh(lathe([0,0],[.2,0],[.27,.36],[.23,.36],[.21,.28],[0,.28]),mat(WKL),0,0,0,g);mesh(cyl(.21,.21,.03,12),mat('#d8bc7c'),0,.29,0,g);const h=mesh(new T.TorusGeometry(.25,.016,5,14,Math.PI),mat(WKI),0,.35,0,g);h.rotation.x=.9;mesh(cap(.03,.14),mat(TW_[0]),.14,.26,.2,g)}),160),
 wspl:bake(grp(g=>{for(const[x,z,r]of[[0,0,.34],[.3,.14,.18],[-.26,.2,.14]])mesh(cyl(r*.9,r,.05,14),mat('#c8ac74'),x,.025,z,g);mesh(cyl(.2,.24,.06,12),mat('#e0cc9c'),.02,.04,.02,g)}),160),
 wrail:bake(grp(g=>{const i=mat(WKI),l=mat(WKL);bx(i,0,0,0,1.02,.07,.16,g);bx(i,0,.13,0,1.02,.2,.05,g);bx(l,0,.24,0,1.02,.05,.2,g);mesh(cyl(.06,.06,.1,8),l,0,-.02,.1,g).rotation.x=1.57}),160),
 wpost:bake(grp(g=>{const w=mat('#4a3428'),i=mat(WKI);bx(w,0,2.05,0,.3,4.1,.3,g);bx(i,0,.12,0,.46,.24,.46,g);bx(i,0,3.6,0,.36,.12,.36,g);bx(i,0,2.0,0,.36,.12,.36,g);const b=bx(w,0,3.72,.3,.16,.14,.8,g);b.rotation.x=.8}),16),
 // the groove under it, worn into the floor
 wtrk:bake(grp(g=>{bx(mat('#2c2426'),0,.012,0,1.01,.02,.62,g);for(const z of[-.33,.33])bx(mat('#54505a'),0,.022,z,1.01,.03,.07,g);bx(mat('#8a7048'),.2,.024,.05,.34,.012,.24,g)}),160),
 wsack:bake(grp(g=>sackG(g)),40),
 whk:bake(grp(g=>{const i=mat(WKL),d=mat(WKI);mesh(new T.TorusGeometry(.2,.045,7,18,4.3),i,0,-.2,0,g).rotation.z=-2.73;mesh(cone(.045,.17,6),i,-.2,-.21,0,g).rotation.z=.25;mesh(cyl(.035,.035,.3,7),d,.0,.14,0,g)}),40),
 wlnk:bake(grp(g=>{const t=mesh(new T.TorusGeometry(.075,.024,6,10),mat(WKL),0,0,0,g);t.scale.y=1.35}),260),
 // what he throws, and what you can pull over on him
 bvat:bake(grp(g=>vatB(g,.56,1.34)),10)});
SCEN.wbig=bake(grp(g=>{vatB(g,1.35,2.5,{});const w=mat('#5e4230'),d=mat('#4a3428'),i=mat(WKI),l=mat(WKL);for(const x of[-1.75,1.75]){bx(w,x,2.2,-.5,.22,4.4,.22,g);const b=bx(d,x*.8,4.0,-.5,.14,1.1,.14,g);b.rotation.z=x>0?.8:-.8}bx(w,0,4.4,-.5,4.1,.24,.26,g);for(let k=0;k<5;k++)hangC(g,-.8+k*.4,4.2,-.5,.9,.1,k);mesh(cyl(.24,.24,3.4,10),i,-1.15,2.7,-1.15,g);mesh(cyl(.32,.32,.14,10),l,-1.15,4.35,-1.15,g);mesh(cyl(.3,.3,.12,10),l,-1.15,2.6,-1.15,g)}),40);
SCEN.wrack=bake(grp(g=>{const w=mat('#5e4230'),d=mat('#4a3428'),r=mat('#8c2030');for(const x of[-1.3,1.3])for(const z of[-.45,.45])bx(w,x,1.6,z,.16,3.2,.16,g);for(const x of[-1.3,1.3])for(const y of[.5,1.7,2.95])bx(d,x,y,0,.13,.13,1.0,g);for(const[y,l]of[[3.0,.8],[1.8,.85]])for(const z of[-.3,.3]){const p=mesh(cyl(.04,.04,2.7,6),d,0,y,z,g);p.rotation.z=1.57;for(let k=0;k<9;k++){hangC(g,-1.08+k*.27,y,z,l,.085,k+(z>0?1:0))}}for(let k=0;k<9;k+=2)bx(r,-1.08+k*.27,2.5,.3,.2,.12,.2,g)}),60);
SCEN.wsacks=bake(grp(g=>{const w=mat('#4a3428'),i=mat(WKI);for(const x of[-1.6,1.6]){bx(w,x,1.8,0,.22,3.6,.22,g)}bx(i,0,3.6,0,3.6,.16,.18,g);for(const x of[-1.0,0,1.0]){const q=new T.Group();q.position.set(x,1.95,0);q.rotation.y=x*2;q.rotation.z=x*.03;g.add(q);sackG(q,1)}}),50);
Object.assign(SCH,{wbig:4.4,wrack:3.2,wsacks:3.6});for(const k of['wbig','wrack','wsacks']){for(const q of SCEN[k])q.castShadow=false;SCENS.add(SCEN[k])}
LIVE_.push('wrail','wpost','wtrk','wsack','whk','wlnk','bvat','wsk2');PROP.wsk2=bake(grp(g=>sackG(g,.8)),6);
DECOR.push('wtop','wbund','wbuck','wspl');LUMPS.push('wvat_','wmold_','wkeg_');
// the barrels that break here hold candles
PROP.B_count=bake(grp(g=>{const m=mat('#fff'),i=mat(WKL);mesh(lathe([0,0],[.3,0],[.37,.36],[.31,.72],[.26,.72],[.26,.64],[0,.64]),mat('#7a583e'),0,0,0,g);for(const y of[.14,.58]){const t=mesh(new T.TorusGeometry(.345,.03,5,16),i,0,y,0,g);t.rotation.x=1.57}for(let k=0;k<6;k++){const a=k*1.05;mesh(cyl(.055,.055,.5,8),mat(TW_[k&1]),Math.sin(a)*.15,.74+.04*(k%3),Math.cos(a)*.15,g).rotation.set(Math.cos(a)*.14,0,-Math.sin(a)*.14)}}),130);LIVE_.push('B_count');CAMP_.count={...CAMP_.count,barrel:'wkeg_',c:['#7a583e','#e8d8b0','#5e4230','#d8c496'],k:'wood'};
// ---------- the walls: planks and iron straps, with what is drying along them ----------
{const w0=wallArt;wallArt=function(g,w,h){if(TH.wall!='works')return w0(g,w,h);const f=(c,x,y,a,b)=>{g.fillStyle=c;g.fillRect(x|0,y|0,Math.ceil(a),Math.ceil(b))},L=TH.leaf;f('#1c1414',0,0,w,h);
  for(let x=0,i=0;x<w;x+=11,i++){const c=sp(L.slice(0,3));f(c,x+1,0,10,h);f('#ffffff12',x+1,0,1,h);f('#00000038',x+9,0,2,h);for(let j=0;j<5;j++)f('#00000030',x+2+sr(6),sr(h),1,sr(12,4))}
  // the rod, and a row of them under it
  f('#17131a',0,6,w,17);for(let x=0;x<w;x+=44){f('#3a2a22',x,2,4,24);f('#5e4634',x,2,1,24)}for(let x=6,i=0;x<w;x+=6,i++){if(x%44<5||sr()<.1)continue;const l=10+(i*7%4),c=i%3?'#d8c496':'#e8d8b0';f('#4a3a30',x+1,6,1,2);f(c,x,8,3,l);f('#00000030',x+2,8,1,l);f('#fff3d6',x,9,1,l-3)}f('#5a5660',0,4,w,3);f('#8a8690',0,4,w,1);
  // iron along the foot, and soot
  for(const y of[29,h-9]){f('#3a3840',0,y,w,5);f('#5a5660',0,y,w,1);for(let x=5;x<w;x+=22)f('#7a7682',x,y+2,2,2)}for(let i=0;i<60;i++)f('#0000001c',sr(w),h-sr(h*.7),sr(12,3),sr(3,1));for(let i=0;i<10;i++){const x=sr(w);f('#d8c496',x,34,2,sr(9,3))}}}
{const c0=cliffArt;cliffArt=function(g,w){const k=TH.wall;if(k=='works'){TH.wall='brick';try{c0(g,w)}finally{TH.wall=k}}else c0(g,w)}}
// ---------- the region ----------
Object.assign(WORLD.count,{n:'The Rendering House',tag:'So this is what they are made of',mist:'#3a2624',boss:['chand','herd'],foes:['dipper','dipper','lard','chook','wsheep','shorn','hound'],rule:'line',rn:'The line does not stop',rd:'Hooks come across the floor while you fight. They do not care who they hit',
 stone:['#5e5a56','#524e4c','#6a6660','#565250'],wall:'works',leaf:['#4a342a','#553c30','#614638','#2a1c1a'],bud:['#ff9a34','#ffd968'],top:'wtop',cap:'#443a40',soil:['#54444a','#463840','#605056'],fr:'#5c5256',rug:null,
 sky:'#180e10',ground:['#1a1012','#2c181a','#44241f','#6e3a28'],hemi:['#e8cdb4','#4e3028',1.45],sun:['#ffe4c4',1.5],torch:[.95,.6,.3],scen:[['wbig',2],['wrack',1.5],['wsacks',2.2]],decor:['wbund','wbuck','wspl','wspl'],tree:'wrack',treeS:.8,haze:'#4a2622',hz:.62});
DRESS.count={lump:['wvat_','wmold_','wkeg_','wvat_'],edge:'railing',edgeC:'#5a5660',bush:'#6a4a2c',plank:'#5e4230'};
NEXT[5]=['count'];NEXT[6]=['wax'];
// what each of them says when they come in
for(const h of HEROES){const s={wick:'I always wondered what they put in them.',hazel:'Eyes front. Do not count the hooks.',barley:'Straw does not melt. I keep telling myself that.',corbin:'I know what a hook is for.',agnes:'Forgive us. We lit one every evening.',tinder:'So this is what burns.',motley:'I have died in worse rooms. Not many.',forty:'There are numbers on the sacks.',vane:'All this iron, and not one of them looking up.',digby:'So that is why there was never much to bury.',bramble:'Everything here used to eat grass.',pell:'Somebody let them all in and shut the door.',isak:'Too warm. Much too warm.',marit:'Do not look, girls.',wax:'That smell. That is me.'}[h.id];if(s)h.lines.w_count=s}
// ---------- who works there ----------
Object.assign(K_,{
 // wrapped up to the eyes, with a rod of wet candles over the shoulder
 dipper:model(24,P=>{const m=mat('#4a4038',{side:T.DoubleSide}),d=mat('#332c28',{side:T.DoubleSide}),ap=mat('#8a7050'),sk=mat('#a89880');P('b',[0,0,0],g=>{mesh(lathe([.4,.1],[.38,.28],[.33,.66],[.35,.98],[.3,1.16],[.14,1.26]),m,0,0,0,g);const a=mesh(lathe([.42,.16],[.395,.4],[.35,.72],[.365,.98]),ap,0,0,.03,g);a.scale.set(.86,1,1.02);for(const s of[-1,1])bx(d,s*.17,1.1,.2,.06,.34,.05,g).rotation.z=s*.2;const t=mesh(new T.TorusGeometry(.35,.035,6,18),d,0,.74,0,g);t.rotation.x=1.57});
  P('h',[0,1.24,.05],g=>{const h=mesh(ball(.215,12),d,0,.13,-.02,g);h.scale.set(.95,1.12,1);const w=mesh(ball(.185,12),mat('#c0b090'),0,.05,.075,g);w.scale.set(.98,.85,.9);const f=mesh(ball(.13,10),ink,0,.19,.11,g);f.scale.set(1.15,.5,.8);for(const s of[-1,1])glo(g,ball(.028,6),'#ffd08a',s*.062,.19,.205);const k=mesh(new T.TorusGeometry(.17,.05,6,16),mat('#8a7a5c'),0,-.05,.03,g);k.rotation.x=1.45});
  armP(P,-1,.33,1.1,m,sk,g=>{mesh(lathe([0,-.2],[.1,-.2],[.14,.02],[.12,.02],[0,-.03]),mat('#5a5660'),-.05,-.5,.18,g);mesh(cyl(.105,.105,.02,10),mat('#d8bc7c'),-.05,-.49,.18,g)});
  armP(P,1,.33,1.1,m,sk,g=>{const r=mesh(cyl(.028,.028,1.3,7),mat('#7a583e'),.06,-.36,.38,g);r.rotation.z=1.57;for(let i=0;i<5;i++){const x=-.44+i*.25;mesh(cyl(.045,.055,.4,8),mat(TW_[i&1]),x+.06,-.6,.38,g);mesh(ball(.055,7),mat(TW_[i&1]),x+.06,-.8,.38,g);mesh(cyl(.012,.012,.1,4),mat('#4a3a30'),x+.06,-.39,.38,g)}});leg(P,-.14,.3,d,mat('#2a2220'),.085);leg(P,.14,.3,d,mat('#2a2220'),.085)}),
 // what comes off the top of the vat
 lard:model(40,P=>{const s=mat('#d8c496'),l=mat('#f0e0b8'),d=mat('#a88a5c'),bo=mat('#f0ead8');P('b',[0,0,0],g=>{mesh(lathe([0,0],[.56,0],[.62,.1],[.54,.32],[.36,.54],[.3,.66],[.14,.8],[0,.84]),s,0,0,0,g);for(let i=0;i<7;i++){const a=i*.93;mesh(ball(.13+.03*(i%2),8),i%2?s:l,Math.sin(a)*.5,.09,Math.cos(a)*.5,g).scale.y=.62}for(let i=0;i<5;i++){const a=i*1.4+.4;mesh(cap(.05,.2),l,Math.sin(a)*.45,.42,Math.cos(a)*.45,g)}
   const b=mesh(cap(.055,.44),bo,-.3,.66,-.06,g);b.rotation.set(.3,0,.75);for(const q of[-1,1])mesh(ball(.075,7),bo,-.5+q*.03,.84+q*.05,-.12,g);const m=mesh(ball(.2,10),mat('#3a2420'),.04,.3,.5,g);m.scale.set(1.2,.55,.6);for(const q of[-1,1]){const e=mesh(ball(.075,8),ink,q*.16,.54,.345,g);e.scale.y=.85}bx(mat('#8c2030'),.42,.34,.36,.24,.07,.1,g).rotation.set(.2,.85,.5);mesh(cap(.02,.1),d,.4,.2,.34,g)})}),
 // a chain that has got loose, with the hook still on it
 chook:model(30,P=>{const i=mat(WKL),d=mat(WKI),li=mat('#8a8690');P('b',[0,0,0],g=>{for(const[r,y]of[[.36,.07],[.27,.19],[.18,.3]])for(let k=0,n=Math.round(r*44);k<n;k++){const a=k/n*TAU,m=mesh(new T.TorusGeometry(.078,.03,5,9),k%2?i:d,Math.sin(a)*r,y,Math.cos(a)*r,g);m.rotation.set(k%2?1.57:.3,a+1.57,0)}});
  P('h',[0,.3,0],g=>{const pt=[[0,0,0],[.02,.18,-.08],[0,.38,-.12],[-.02,.58,-.08],[0,.76,.03]];pt.forEach(([x,y,z],k)=>{for(const o of[0,.09]){const m=mesh(new T.TorusGeometry(.075,.03,5,10),(k*2+(o?1:0))%2?i:d,x,y+o,z+(o?.0:0),g);m.scale.y=1.35;m.rotation.y=o?1.57:0}});mesh(ball(.09,8),d,0,.93,.06,g);const h=mesh(new T.TorusGeometry(.24,.055,8,20,4.3),li,0,1.02,.3,g);h.rotation.set(0,1.57,0);h.rotation.order='YXZ';h.rotation.z=-1.1;const c=mesh(cone(.056,.2,7),li,0,1.26,.42,g);c.rotation.x=2.2})}),
 // the Chandler. Everything he wears hangs off him, and he keeps the ends
 chand:model(2,P=>{const co=mat('#34302e',{side:T.DoubleSide}),ap=mat('#6a4a34',{side:T.DoubleSide}),a2=mat('#523828'),sk=mat('#b89a84'),s2=mat('#96786a'),i=mat('#4a4852'),l=mat('#74707c'),st=mat('#26222a');
  P('b',[0,0,0],g=>{mesh(lathe([.42,.42],[.56,.55],[.66,.8],[.68,1.05],[.62,1.32],[.64,1.56],[.5,1.76],[.24,1.88]),co,0,0,0,g);const a=mesh(lathe([.62,.16],[.64,.4],[.7,.8],[.72,1.06],[.63,1.36]),ap,0,0,.04,g);a.scale.set(.88,1,1.03);bx(ap,0,1.5,.5,.62,.44,.1,g).rotation.x=-.14;for(const s of[-1,1])bx(a2,s*.26,1.72,.32,.1,.4,.09,g).rotation.x=-.7;
   const t=mesh(new T.TorusGeometry(.7,.06,7,26),a2,0,1.06,.02,g);t.rotation.x=1.57;mesh(cyl(.13,.13,.06,12),l,0,1.06,.73,g).rotation.x=1.57;for(let k=0;k<9;k++){const u=-1.35+k*.34;if(Math.abs(u)<.2)continue;const x=Math.sin(u)*.72,z=Math.cos(u)*.74;mesh(cyl(.05,.062,.3+.1*(k%3),8),mat(TW_[k&1]),x,.82-.04*(k%3),z,g);mesh(cyl(.012,.012,.1,4),st,x,1.02,z,g)}for(const[x,y,r]of[[.2,.62,.1],[-.24,.5,.13],[.05,.36,.09]]){const q=mesh(ball(r,8),mat('#4a3024'),x,y,.62,g);q.scale.z=.25}});
  P('h',[0,1.94,.12],g=>{const h=mesh(ball(.3,14),st,0,.14,-.04,g);h.scale.set(1,1.1,1);mesh(cyl(.22,.3,.18,12),s2,0,-.06,0,g);
   // the plate he wears against the heat, with one slit in it
   const m=mesh(lathe([0,-.3],[.17,-.29],[.26,-.16],[.29,.06],[.27,.3],[.17,.42],[0,.44]),i,0,.1,.1,g);m.scale.z=.82;bx(st,0,.2,.32,.36,.075,.08,g);for(const s of[-1,1])glo(g,ball(.032,6),'#ffb050',s*.09,.2,.36);bx(l,0,.27,.33,.42,.045,.06,g);bx(l,0,-.02,.335,.05,.3,.05,g);for(const s of[-1,1])for(const y of[-.1,.36])mesh(ball(.03,6),l,s*.18,y,.27-.04*(y>0),g);for(let k=0;k<4;k++)bx(st,-.09+k*.06,-.1,.325,.022,.1,.04,g);
   // stubs on the crown of it, burnt right down
   for(const[x,z,h_]of[[-.17,-.02,.16],[.0,-.08,.24],[.16,.0,.13]]){mesh(cyl(.075,.09,h_,9),mat(TW_[0]),x,.44+h_/2,z,g);mesh(ball(.1,8),mat(TW_[1]),x,.44,z,g).scale.y=.5;mesh(cap(.025,.1),mat(TW_[1]),x*1.3,.38,z+.09,g);mesh(cyl(.012,.012,.07,4),st,x,.46+h_,z,g)}});
  // bare arms, as thick as anybody else's legs. A ladle in one, and the long hook in the other
  P('al',[-.62,1.56,0],g=>{mesh(ball(.21,10),co,0,0,0,g);const u=mesh(cap(.155,.34),sk,-.08,-.3,.05,g);u.rotation.set(-.2,0,-.2);const f=mesh(cap(.14,.34),sk,-.12,-.66,.24,g);f.rotation.x=-.9;mesh(cyl(.165,.155,.18,10),a2,-.12,-.6,.18,g).rotation.x=-.9;mesh(ball(.145,9),s2,-.12,-.8,.46,g);const h=mesh(cyl(.035,.035,1.0,7),a2,-.12,-.82,.72,g);h.rotation.x=1.4;mesh(lathe([0,-.2],[.16,-.18],[.25,0],[.27,.06],[.22,.06],[.19,-.04],[0,-.05]),i,-.12,-.9,1.28,g);mesh(cyl(.21,.21,.02,12),mat('#e0c284'),-.12,-.87,1.28,g)});
  P('ar',[.62,1.56,0],g=>{mesh(ball(.21,10),co,0,0,0,g);const u=mesh(cap(.155,.34),sk,.08,-.3,.05,g);u.rotation.set(-.2,0,.2);const f=mesh(cap(.14,.34),sk,.12,-.66,.24,g);f.rotation.x=-.9;mesh(cyl(.165,.155,.18,10),a2,.12,-.6,.18,g).rotation.x=-.9;mesh(ball(.145,9),s2,.12,-.8,.46,g);const H=new T.Group();H.position.set(.12,-.8,.46);H.rotation.set(.12,0,-.34);g.add(H);mesh(cyl(.045,.045,2.7,8),mat('#5a4030'),0,.5,0,H);for(const q of[-.5,.55,1.5])mesh(cyl(.062,.062,.12,8),i,0,q,0,H);const k=mesh(new T.TorusGeometry(.32,.065,8,22,4.2),l,0,2.12,.3,H);k.rotation.order='YXZ';k.rotation.set(0,1.57,-.55);const c=mesh(cone(.065,.24,7),l,0,2.24,.62,H);c.rotation.x=2.9});
  leg(P,-.26,.5,st,mat('#1e1a1e'),.17);leg(P,.26,.5,st,mat('#1e1a1e'),.17)})});
Object.assign(FULL,{dipper:'soot',lard:'wax',chook:'soot',chand:'soot'});
Object.assign(KS,{
 dipper:{m:'dipper',s:1.04,hp:30,d:11,sp:2.9,r:.36,re:8.5,w:.5,cd:1.6,n:'Dipper',c:'#4a4038',ai:'shoot',sc:'#e8cf98',$:2},
 lard:{m:'lard',s:1,hp:34,d:13,sp:3.7,r:.46,re:6,w:.35,cd:.95,n:'Skimmings',c:'#d8c496',ai:'hop',$:2},
 chook:{m:'chook',s:1.08,hp:20,d:13,sp:4.7,r:.34,re:5.8,w:.36,cd:1.5,n:'Loose hook',c:'#5a5660',ai:'pounce',pack:2,$:1.4},
 chand:{m:'chand',s:1.32,hp:860,d:14,sp:2.9,r:.82,boss:1,n:'The Chandler',tag:'Nothing goes to waste',c:'#6a4a34'}});
Object.assign(ANIM,{chook(an,e,t,w){an.h=[e.jump?1.1:e.wt_>0?-.55:Math.sin(t*3+e.ph)*.14,0,Math.sin(t*2.2+e.ph)*.16]},
 chand(an,e,t,w,s){an.ar=[w>0?-1.25*w:w<0?-.95*w:Math.sin(t*1.5)*.05,0,0];an.al=[e.dip_?-1.5+Math.sin(t*14)*.12:Math.sin(t*1.5+1)*.06,0,e.dip_?.2:0];an.h=[.08+Math.sin(t*1.2)*.04,Math.sin(t*.7)*.14]}});
makeWhole();riseSet?.();
// ---------- the line ----------
// a rail across every room where there is a fight (three where the Chandler is), a groove in the floor under it, and now and then a row of
// sacks along it. L: {r, ax: 1 when it runs along x, c: where it lies across, a, b: its two ends, run: the row that is coming}
const LINE={L:[],t:5,G:[]},LGAP=2.5,LV=6.4,LY=4.35;
const lineRun=(l,o={})=>{if(l.run)return;l.run={t:-(o.warn||1.05),s:o.s||pick([-1,1]),n:o.n||Math.ceil((l.b-l.a)/LGAP*.8),v:o.v||LV,d:o.d||9*dK(),h:new Map(),miss:1+(Math.random()*3|0)}},
 lineAt=(l,k)=>{const q=l.run,u=q.v*q.t-k*LGAP-.6;return q.s>0?l.a+u:l.b-u};
{const f0=furnish;furnish=function(){f0();LINE.L=[];LINE.t=4.5;if(TH.rule!='line')return;seeded(P.seed*13+P.floor*57,()=>{for(const r of rooms){if(!['fight','elite','boss'].includes(r.type))continue;const want=r.type=='boss'?[1,1,0]:[r.w>=r.d?1:0],got=[];
   for(const ax of want){const W=ax?r.d:r.w,z0=ax?r.z:r.x;let b=null;for(let q=3;q<W-3;q++){const c=z0+q;if(r.doors.some(d=>(ax?d.dx:d.dz)&&d.c.some(([x,z])=>Math.abs((ax?z:x)-c)<3))||got.some(g=>g.ax==ax&&Math.abs(g.c-c)<5))continue;let n=0;for(let i=0;i<(ax?r.w:r.d);i++)if(G[ax?ix(r.x+i,c):ix(c,r.z+i)]!=1)n+=2.5;n+=Math.abs(q-W/2)*(r.type=='boss'?-.2:.35)+Math.random()*2.5;if(!b||n<b[0])b=[n,c]}
    if(!b)continue;const l={r,ax,c:b[1],a:(ax?r.x:r.z),b:(ax?r.x+r.w:r.z+r.d),run:null};got.push(l);LINE.L.push(l);for(const u of[l.a+.25,l.b-.25])stuff.push({t:'lpost_',x:ax?u:l.c+.5,z:ax?l.c+.5:u,r:.22,keep:1})}}})}}
{const r0=ruleStep;ruleStep=function(dt){r0(dt);if(RULE()!='line'||!LINE.L.length)return;const on=cur&&cur.lock&&!cur.clear;
  if(on&&!(cur.type=='boss'&&bossR.kind=='chand')&&(LINE.t-=dt)<0){LINE.t=rnd(9.5,7)*(cur.type=='boss'?1.6:1);const l=pick(LINE.L.filter(l=>l.r==cur));l&&lineRun(l)}
  for(const l of LINE.L){const q=l.run;if(!q)continue;const was=q.t;q.t+=dt;if(q.t<0){if((q.t*7|0)!=(was*7|0)){tone(rnd(980,760),rnd(620,480),.05,.05,'square');noise(.05,3200,.12,1800)}continue}if(was<0){SND.gate();shake(.12)}
   if(Math.random()<dt*9)tone(rnd(700,560),rnd(520,400),.05,.025,'square');let live=0;
   for(let k=0;k<q.n;k++){const u=lineAt(l,k),out=q.s>0?u>l.b:u<l.a;if(!out)live=1;if(out||(q.s>0?u<l.a:u>l.b)||k%4==q.miss)continue;const x=l.ax?u:l.c+.5,z=l.ax?l.c+.5:u,fx=l.ax?q.s:0,fz=l.ax?0:q.s;
    for(const e of E)if(e.hp>0&&!e.hide&&e.k!='dummy'&&!(e.b.boss)&&!(q.h.get(e)>time)&&Math.hypot(e.x-x,e.z-z)<e.r+.55){q.h.set(e,time+.9);smite(e,1.5,fx,fz,11,0);SND.heavy()}
    if(!me.dead&&!(q.h.get(me)>time)&&Math.hypot(me.x-x,me.z-z)<.82&&!(me.gone>0)){q.h.set(me,time+.8);const h=me.hp;hurt(q.d);if(me.hp<h){me.vx+=fx*13;me.vz+=fz*13;SND.heavy();shake(.35)}}}
   if(!live)l.run=null}}}
{const d0=drawItems;drawItems=function(dt,t){d0(dt,t);if(LINE.L.length&&TH.rule=='line'&&!cere)for(const l of LINE.L){const mx=(l.a+l.b)/2;if(Math.abs((l.ax?mx:l.c)-cv.x)>32||Math.abs((l.ax?l.c:mx)-cv.z)>32)continue;const ry=l.ax?0:-1.5708,q=l.run,sh=q&&q.t<0?Math.sin(t*70)*.025:q?Math.sin(t*46)*.012:0,X=u=>l.ax?u:l.c+.5,Z=u=>l.ax?l.c+.5:u;
   for(let u=l.a+.5;u<l.b;u++){put(PROP.wrail,X(u),LY+sh,Z(u),ry);if(G[l.ax?ix(u|0,l.c):ix(l.c,u|0)]==1)put(PROP.wtrk,X(u),0,Z(u),ry)}for(const u of[l.a+.25,l.b-.25])put(PROP.wpost,X(u),0,Z(u)-(l.ax?.3:0),0,[1,1.06,1]);
   if(!q||q.t<0)continue;for(let k=0;k<q.n;k++){const u=lineAt(l,k);if(u<l.a-.2||u>l.b+.2)continue;const g=clamp(Math.min(u-l.a,l.b-u)*1.6+.3,.05,1),sw=-q.s*.16+Math.sin(t*3.1+k*1.7)*.09,x=X(u),z=Z(u),e=k%4==q.miss,px=x+(l.ax?sw*2.2:0),pz=z+(l.ax?0:sw*2.2);
     put(PROP[e?'whk':'wsack'],px,e?2.6:1.62,pz,k*2.1,g,l.ax?0:-sw,l.ax?sw:0);for(let y=e?2.95:3.05,j=0;y<LY-.05;y+=.19,j++){const f=(LY-y)/2.7;put(PROP.wlnk,x+(l.ax?sw*2.2*f:0),y,z+(l.ax?0:sw*2.2*f),j%2?1.57:0,g)}}}
  // the hook he throws, and the chain it is on
  for(const g of LINE.G){const e=g.e,dx=g.x-e.x,dz=g.z-e.z,L=Math.hypot(dx,dz)||1;put(PROP.whk,g.x,1.25,g.z,g.f+1.57,1.35,1.4);for(let u=.9;u<L-.2;u+=.2)put(PROP.wlnk,e.x+dx/L*u,1.45-.2*Math.sin(u/L*3.1),e.z+dz/L*u,g.f+((u*5|0)%2?1.57:0),1,1.57)}}}
{const e0=enter;enter=function(w){LINE.G=[];return e0(w)}}
// ---------- the Chandler ----------
const tipVat=e=>()=>{if(e.hide||!(e.want>0||e.mv))return 0;const s=byIt(e,'bvat',1.05);if(!s)return 0;for(let i=0;i<5;i++){const a=i*1.26;spill(s.x+Math.sin(a)*.9,s.z+Math.cos(a)*.9,'wax',.9)}for(let i=0;i<4;i++)spray(s.x,1+i*.3,s.z,i%2?'#f0dcaa':'#ff9a34',14,5,.2,1.8,i%2?undefined:emb);noise(1,900,.4,200);caught(e,s,'Under his own vat',3.6);return 3.6};
const chandHit=(e,r,m=1.15)=>{const f=e.f,x=e.x+Math.sin(f)*2.1,z=e.z+Math.cos(f)*2.1;slashFx(e,f,r,'#d8ccb4',{d:1,roll:Math.PI/2,h:1.7});SND.slam();shake(.45);cracks(x,z,2);spray(x,.2,z,TH.soil[2],16,6,.2,1);if(Math.hypot(me.x-x,me.z-z)<2.15&&!me.leap){hurt(e.d*m);shove(toMe(e),11)}};
BOSS.chand=function*(e){for(;;){e.chase=1;yield .8;e.chase=0;const a=pick(mad(e)?['strike','gaff','ladle','line','line','dip','boil']:['strike','gaff','ladle','line','dip','boil']);
  // over the head and down
  if(a=='strike')for(let i=0;i<(mad(e)?3:2);i++){e.want=1;for(let q=0;q<11;q++){e.f=turn(e.f,toMe(e),.35);yield .05}const f=e.f;e.mv=[Math.sin(f)*15,Math.cos(f)*15];yield .16;e.mv=null;e.want=-1;chandHit(e,3.6);yield .32}
  // the hook on its chain. If it takes hold you come with it
  if(a=='gaff')for(let i=0;i<(mad(e)?3:2);i++){e.want=.7;tone(300,900,.4,.1,'sawtooth');for(let q=0;q<9;q++){e.f=turn(e.f,toMe(e),.45);yield .05}const f=e.f,g={e,x:e.x,z:e.z,f};LINE.G.push(g);e.want=-1;SND.throw();let got=0;for(let u=1;u<11&&!got;u+=.95){g.x=e.x+Math.sin(f)*u;g.z=e.z+Math.cos(f)*u;if(Math.hypot(me.x-g.x,me.z-g.z)<.95&&!me.leap&&!(me.inv>0)&&!(me.gone>0)&&!me.dead){got=1;hurt(e.d*.55);word(me.x,me.z,'Hooked')}else if(!fly(g.x,g.z)){SND.clank();break}yield .03}
    const L=Math.hypot(g.x-e.x,g.z-e.z);for(let u=L;u>1.6;u-=.8){g.x=e.x+Math.sin(f)*u;g.z=e.z+Math.cos(f)*u;if(got&&!me.dead&&!me.leap&&!(me.dash>0)){const x=g.x-me.x,z=g.z-me.z;move(me,x*.8,z*.8,.36);me.vx=me.vz=0}else got=0;yield .03}LINE.G=LINE.G.filter(q=>q!=g);if(got){e.want=1;yield .34;e.want=-1;e.f=toMe(e);chandHit(e,3.2,.9)}yield .3}
  // out of the ladle, still boiling
  if(a=='ladle'){e.dip_=1;yield .5;for(let i=0;i<(mad(e)?15:10);i++){const[x,z]=i%3==0?inB(me.x+me.vx*.35,me.z+me.vz*.35):inB(me.x+rnd(4.5,-4.5),me.z+rnd(4.5,-4.5));if(free(x,z)){mark(x,z,1.25,.85,e.d*.9,{c:'#e8cf98',cue:'drop'});later.push({t:.87,fn:()=>{spill(x,z,'wax',.85);spray(x,.3,z,'#f0dcaa',7,4,.15)}})}yield .11}e.dip_=0;yield .4}
  // he pulls the lever, and it is not one row this time
  if(a=='line'){const L=LINE.L.filter(l=>l.r==bossR&&!l.run);if(L.length){e.want=1;word(e.x,e.z,'Next');yield .4;e.want=-1;SND.wood();for(const l of mix(L).slice(0,mad(e)?3:2)){lineRun(l,{d:e.d*.9,v:mad(e)?7.6:6.4,n:Math.ceil((l.b-l.a)/LGAP)});yield .55}yield mad(e)?.9:1.6}}
  if(a=='dip'){e.dip_=1;SND.roar();yield .5;e.dip_=0;call(e,mad(e)?'lard':'dipper',2);yield .5}
  // he stamps, and every fire in the room answers
  if(a=='boil'){for(let i=0;i<(mad(e)?3:2);i++){e.want=1;yield .42;e.want=-1;SND.slam();shake(.5);cracks(e.x,e.z,2.4);nova(e,mad(e)?18:14,4.8+i*.5,i*.2,{c:'#ff9a34',r:.28});if(Math.hypot(me.x-e.x,me.z-e.z)<2.6&&!me.leap)hurt(e.d);yield .4}}yield .3}};
OLD.chand=BOSS.chand;
ground('chand',r=>{setThings(r,'bvat',5,{rad:.66,face:0,R0:5.4,R1:6.8,c:['#5a5660','#d8c496','#ff9a34']});for(const s of stuff)if(s.t=='bvat')s.ry=0;decal(r,[[['#2c2022','#3a2a28'],0,34,0,.6],[['#3a2a28','#2c2022'],60,64,0,.6],[['#3a2a28','#2c2022'],92,99,0,.6]])});
DU('chand',function*(e){yield*oldAct(e,'strike',tipVat(e));yield*oldAct(e,'ladle');yield*oldAct(e,'gaff',tipVat(e));yield*oldAct(e,'line');yield*oldAct(e,'strike',tipVat(e));opening(e,1.9,'Getting his breath');yield 1.9;yield*oldAct(e,'boil');yield*oldAct(e,'dip')},'Waste not',0,
 function*(e){yield*oldAct(e,'line');yield*oldAct(e,'strike',tipVat(e));yield*oldAct(e,'gaff',tipVat(e));yield*oldAct(e,'boil');yield*oldAct(e,'line');yield*oldAct(e,'ladle');yield*oldAct(e,'strike',tipVat(e));opening(e,2.1,'Getting his breath');yield 2.1;yield*oldAct(e,'dip')});
ARENA.chand={p:[['vat',4.2],['stack',3.8]],n:7,big:.82};
// a sheep that falls here gets up again, as it did on the hill (fights.js)
