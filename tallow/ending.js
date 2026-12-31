// Tallow: the end of the road. A country made of what the great candle has lost in a year, and at its foot whoever was chosen last time.
// They stayed to look after it, and it set around them. They will not let go of it (chair.js has how they fight), and when they do, the
// candle itself gets up. It is its own life bar: it burns down as you hurt it. Then you light the new one, and stay.
const stranger_='#ead8ac';
WORLD.wax=rel(WORLD.tallow,{k:'wax',i:9,song:8,n:'The End of the Road',tag:'It has been burning for a year',mist:'#6a4a5a',boss:['chair'],foes:['wick','wick','candle','waxman','hood','guard'],rule:'',short:1,
 stone:['#d8bc88','#c8a870','#e8d0a0','#b89460'],floor:'grass',gr:['#8f5c48','#845242','#9a6650','#b88058','#6e4238'],path:['#6a4034','#5a342c'],moss:0,wall:'hedge',leaf:['#b48c54','#d0ac70','#e6cc98','#fff0c8'],bud:['#fff2a8','#f9ad3a'],top:'leaf',cap:'#e6cc98',soil:['#7a4a3c','#643a32','#8c5846'],fr:'#8f5c48',rug:['#8f5c48','#845242','#9a6650','#6e4238'],
 sky:'#2a1e38',ground:['#2c2040','#3a2a4c','#54385a','#8a5a5e'],flow:0,scale:.14,hemi:['#f0dcd0','#6a4a60',1.5],sun:['#fff0d4',1.75],torch:[.4,.34,.2],scen:[['waxcol',4]],decor:['waxpud','candles','waxpud','bones'],post:'post',lights:1,amb:'town',tree:'waxcol',treeS:.8,shade:.5,haze:'#6a3c50',hz:.42});
WORLD.wax.k='wax';WORLD.wax.haze='#6a3c50';WORLD.wax.hz=.42;DRESS.wax={lump:['waxlump'],edge:'soft',bush:'#e6cc98',edgeC:'#f0dcb0',plank:'#b89468',wood:'#7a5a48'};
CAMP_.wax=CAMP_.tallow;PROP.T_wax=PROP.T_tallow;PROP.B_wax=PROP.B_tallow;RIM_.wax=0;
SCEN.waxlump=SCEN.waxlump||PROP.waxlump||bake(grp(g=>{const w=mat('#e6cc98'),l=mat('#f8e8c0'),d=mat('#b8905a');mesh(lathe([.62,0],[.52,.3],[.4,.75],[.3,1.05],[.12,1.15]),w,0,0,0,g);mesh(lathe([.4,0],[.34,.3],[.24,.6],[.1,.7]),l,.42,0,.24,g);mesh(lathe([.36,0],[.3,.2],[.18,.42],[0,.46]),d,-.42,0,.22,g);for(let i=0;i<6;i++){const a=i*1.05;mesh(cap(.075,.4),l,Math.sin(a)*.4,.5,Math.cos(a)*.4,g)}const p=mesh(ball(.72,10),d,0,0,.05,g);p.scale.y=.12}),220);
PROP.waxlump=SCEN.waxlump;DECOR.push('waxlump');
// how long a journey is, and what the last part of it is
NEXT[6]=['count']; // the Last Page is not on the road any more. It is still in WORLD (worlds.js) for something hidden
// the road ends there
{const x0=exitsOf;exitsOf=f=>{if(f>=P.limit)return{};if(f!=P.limit-1||P.route[P.limit-1]&&P.route[P.limit-1]!='wax')return x0(f);const o=x0(f);return{[Object.keys(o)[0]]:'wax'}}}
// ---------- who was chosen last time ----------
const okSit=s=>s&&HEROES.some(h=>h.id==s.h)&&SL.every(t=>Array.isArray(s.g[t])&&s.g[t].every(k=>IT[k]))&&s.g.weapon.length&&(!s.sp||SPELL[s.sp]);
let chCol=new T.Color('#2c2636'),chK=.16,chShut='In the chair';
PROP.wseat_=bake(grp(g=>{const w=mat('#ead8ac'),l=mat('#fff3d6'),d=mat('#c8a468');mesh(lathe([1.25,0],[.95,.2],[.72,.5],[.66,.78],[.5,.86],[0,.84]),w,0,0,0,g);for(let i=0;i<11;i++){const a=i/11*TAU;mesh(cap(.1,.25+(i*7%5)*.09),i%2?l:w,Math.sin(a)*.7,.55-(i%3)*.1,Math.cos(a)*.7,g)}for(let i=0;i<5;i++){const a=i*1.3+.4,q=mesh(ball(.42,9),i%2?w:d,Math.sin(a)*1.1,.02,Math.cos(a)*1.1,g);q.scale.y=.25}for(const s of[-1,1])mesh(lathe([.3,0],[.24,.8],[.16,1.3],[.05,1.5]),l,s*.62,0,-.42,g)}),3);LIVE_.push('wseat_');
{const g0=GROUND.chair;GROUND.chair=r=>{if(TH.k!='wax'){chCol.set('#2c2636');chK=.16;chShut='In the chair';FULL.chair='soot';return g0(r)}clearOut(r);
  const mine_=okSit(META.sit)?META.sit:null;sitter=mine_?{...mine_,lost:Math.min(META.sitLost||0,chOrder(mine_).length)}:{...chMake(['corbin','hazel','digby','agnes'][P.seed%4],null),lost:2};chG=null;chCol.set(stranger_);chK=mine_?.3:.78;chShut='Stuck fast';FULL.chair='wax';
  KS.chair.n=mine_?chHero(sitter).n+', last year':'Somebody, long ago';KS.chair.tag=mine_?'You remember this one':'Nobody in the village remembers the name';
  finArena(r)}}
// whoever stayed is weaker every time they are asked to
const sitLoss_=()=>{if(!P.dev&&TH.k=='wax'&&okSit(META.sit)){META.sitLost=(META.sitLost||0)+1;saveMeta()}};
const STAY={wick:'He counts the drips. He never gets to the end of them.',hazel:'She sits up very straight. Somebody has to.',barley:'He has always been good at standing still.',corbin:'Nothing to catch out here. He sits down anyway, and is quiet.',agnes:'She says a prayer for it every evening. It has not gone out yet.',tinder:'She was told never to play with fire. Nobody said anything about looking after it.',motley:'It is a good audience. It does not leave.',forty:'Forty-one, somebody says, a long way off. He stays where he is.',vane:'No wind here. For once he can look one way.',digby:'He digs a little trench for the wax to run in. It helps.',bramble:'Things do not grow here. She talks to it until something does.',pell:'He guards it. Nobody has told him to stop.',isak:'It is warm. He moves his chair back a little further every day.',marit:'The geese will not come this close. She waves to them.',wax:'One candle, looking after another. It is not the worst thing they made him for.'};
riseSet();
