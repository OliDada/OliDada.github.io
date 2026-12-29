// Tallow: a drawing for every level-up choice. Small models, drawn once in the same style as the gear.
const TAC=(c,r)=>{const m=mat(c);return(g,geo,x,y,z,rx=0,ry=0,rz=0)=>{const o=mesh(geo,m,x,y,z,g);o.rotation.set(rx,ry,rz);return o}};
const DRAW={
 // a boxing glove
 might(g){const r=TAC('#c8323c'),d=TAC('#8c2030');r(g,ball(.42,16),.04,.2,0).scale.set(1.08,.92,.85);r(g,ball(.36,14),-.02,-.06,0).scale.set(1,.8,.85);const t=r(g,new T.CapsuleGeometry(.13,.26,4,10),-.33,.1,.2,.2,0,.55);d(g,box,-.2,.16,.35,0,0,.5).scale.set(.04,.36,.05);TAC('#f0e2c4')(g,cyl(.3,.33,.2),0,-.42,0);TAC('#f9c84a')(g,cyl(.335,.335,.06),0,-.38,0);TAC('#ff9a8a')(g,ball(.07,7),.2,.42,.28)},
 // a spinning top
 haste(g){const q=new T.Group();q.rotation.z=-.3;g.add(q);TAC('#c8323c')(q,lathe([0,-.5],[.08,-.42],[.46,.0],[.5,.12],[.2,.3],[0,.32]),0,0,0);TAC('#f9c84a')(q,cyl(.505,.47,.1,20),0,.07,0);TAC('#7d4e3a')(q,cyl(.05,.06,.36),0,.46,0);for(const[r,y]of[[.62,-.1],[.5,-.3]]){const o=TAC('#c8d8f0')(g,new T.TorusGeometry(r,.03,5,22,3.6),0,y-.12,0,1.45,0,.6)}},
 // an eye that has found something
 crit(g){const e=TAC('#f0e8d8')(g,ball(.46,18),0,0,0);e.scale.set(1.15,.78,.7);TAC('#3aa090')(g,ball(.24,14),0,0,.22);TAC('#0b0a14')(g,ball(.12,10),0,0,.42);TAC('#fff')(g,ball(.05,6),.09,.1,.5);TAC('#c8902e')(g,new T.TorusGeometry(.6,.05,6,28),0,0,0);for(let i=0;i<4;i++){const a=i*Math.PI/2;TAC('#c8902e')(g,box,Math.sin(a)*.6,Math.cos(a)*.6,.02,0,0,-a).scale.set(.07,.24,.07)}},
 // a horseshoe
 fin(g){TAC('#8a94a4')(g,new T.TorusGeometry(.42,.13,7,24,4.4),0,.02,0,0,0,-.63);for(let i=0;i<7;i++){const a=-.45+i*.68;TAC('#2a2230')(g,ball(.045,6),Math.cos(a)*.42,.02+Math.sin(a)*.42,.12)}for(const s of[-1,1])TAC('#8a94a4')(g,box,s*.27,-.42,0,0,0,s*.2).scale.set(.24,.14,.22)},
 // an arm that goes on too long
 reach(g){const s=TAC('#5a78d8'),h=TAC('#c08a6c');[[-.46,-.42,.9],[-.18,-.16,.35],[.05,.12,1.2]].forEach(([x,y,r],i)=>s(g,new T.CapsuleGeometry(.13-.01*i,.26,4,10),x,y,0,0,0,-r));TAC('#f0e2c4')(g,cyl(.15,.15,.08),.2,.2,0,0,0,-.95);h(g,ball(.13),.33,.3,0);for(let i=0;i<4;i++)h(g,new T.CapsuleGeometry(.04,.2,3,6),.42+i*.03,.48-i*.09,.02,0,0,-.35-i*.32)},
 // a heart, sewn shut
 vigor(g){const r=TAC('#c8323c');for(const s of[-1,1]){r(g,ball(.31,14),s*.2,.16,0).scale.z=.75}r(g,cone(.47,.66,4),0,-.24,0,Math.PI,.785).scale.z=.62;const t=TAC('#f0e2c4');for(let i=0;i<4;i++)t(g,box,.02-i*.02,.24-i*.17,.29-i*.02,0,0,.5).scale.set(.24,.045,.05);t(g,box,-.01,-.02,.27,.05).scale.set(.04,.62,.03)},
 // a wing
 swift(g){const w=TAC('#f0e8d8'),b=TAC('#9cd8e8');for(let i=0;i<5;i++){const a=.15+i*.3,l=.86-i*.11;w(g,new T.CapsuleGeometry(.08,l,3,8),-.26+Math.cos(a)*l*.5,-.24+Math.sin(a)*l*.55,-i*.03,0,0,a-1.57)}for(let i=0;i<4;i++){const a=.25+i*.32;b(g,new T.CapsuleGeometry(.075,.26,3,8),-.2+Math.cos(a)*.2,-.2+Math.sin(a)*.2,.1,0,0,a-1.57)}TAC('#f9c84a')(g,ball(.13),-.3,-.3,.08)},
 // a rocket going off
 power(g){const c=['#ffe27a','#f07838','#e070a8','#58b8e8'];for(let i=0;i<8;i++){const a=i/8*TAU,l=i%2?.4:.6;TAC(c[i%4])(g,cone(.085,l*.75,5),Math.sin(a)*l*.62,Math.cos(a)*l*.62,0,0,0,-a);TAC(c[(i+1)%4])(g,ball(.065,7),Math.sin(a+.39)*.62,Math.cos(a+.39)*.62,.02)}TAC('#fff3d6')(g,ball(.17),0,0,.08)},
 // round it goes
 quick(g){for(const[s,c]of[[0,'#7cc8ac'],[Math.PI,'#f9c84a']]){const q=new T.Group();q.rotation.z=s;g.add(q);TAC(c)(q,new T.TorusGeometry(.42,.095,7,20,2.35),0,0,0,0,0,.2);TAC(c)(q,cone(.23,.34,4),Math.cos(2.72)*.42,Math.sin(2.72)*.42,0,0,0,2.72+.15)}},
 // a purse that is too full
 greed(g){TAC('#8f5e3a')(g,lathe([0,-.5],[.36,-.46],[.5,-.2],[.42,.08],[.18,.24],[.16,.3],[.3,.46],[.26,.47]),0,0,0);TAC('#c8323c')(g,new T.TorusGeometry(.18,.045,6,16),0,.27,0,1.57);const c=TAC('#ffd060');for(const[x,y,z,r]of[[0,.46,.05,.3],[-.14,.5,-.05,.9],[.14,.53,0,-.6],[.42,-.44,.34,1.3],[-.4,-.46,.36,1.4]])c(g,cyl(.13,.13,.05,14),x,y,z,1.1,0,r);TAC('#e0a040')(g,cyl(.15,.15,.05,16),0,-.14,.48,1.4)},
 // a fish nobody can hold
 dodge(g){const q=new T.Group();q.rotation.z=.5;g.add(q);const b=TAC('#58a8c8')(q,ball(.36,14),0,0,0);b.scale.set(1.35,.72,.5);TAC('#c8e8f0')(q,ball(.3,12),.02,-.1,.05).scale.set(1.3,.55,.5);const f=TAC('#3a78a8');f(q,cone(.27,.36,4),-.6,0,0,0,0,-1.57).scale.z=.3;f(q,cone(.16,.3,4),.0,.3,0,0,0,.4).scale.z=.3;TAC('#fff')(q,ball(.075,8),.28,.07,.15);TAC('#0b0a14')(q,ball(.04,6),.3,.07,.21);for(const[x,y]of[[.45,-.45],[-.3,.5],[.6,.0]])TAC('#9cd8e8')(g,ball(.06,7),x,y,.1)},
 // a much larger bottle
 flask(g){TAC('#e0e8ec')(g,lathe([0,-.52],[.38,-.5],[.5,-.24],[.44,.04],[.14,.24],[.13,.44],[.19,.47],[.19,.52],[0,.52]),0,0,0);TAC('#c8323c')(g,lathe([0,-.53],[.39,-.51],[.515,-.24],[.47,-.04],[0,-.02]),0,0,0);TAC('#ff9a8a')(g,ball(.07,7),-.24,-.2,.42);TAC('#ff9a8a')(g,ball(.05,7),.1,-.32,.47);TAC('#8f5e3a')(g,cyl(.12,.1,.18),0,.58,0)},
 // a shield with a dent in it
 ward(g){const s=new T.Shape();s.moveTo(-.46,.46);s.lineTo(.46,.46);s.lineTo(.46,-.02);s.quadraticCurveTo(.4,-.4,0,-.6);s.quadraticCurveTo(-.4,-.4,-.46,-.02);const e=(k,d)=>{const q=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false});q.scale(k,k,1);return q};TAC('#c8902e')(g,e(1.08,.12),0,.02,-.06);TAC('#4a5a96')(g,e(.9,.18),0,.02,-.06);TAC('#e0e8dc')(g,box,0,.0,.13).scale.set(.13,.86,.05);TAC('#e0e8dc')(g,box,0,.14,.13).scale.set(.72,.13,.05);TAC('#1c1a2b')(g,box,.22,-.14,.16,0,0,.7).scale.set(.26,.035,.03)},
 // teeth, and what is on them
 leech(g){const m=TAC('#7a1c28'),w=TAC('#f0e8d8');m(g,new T.TorusGeometry(.38,.13,8,24),0,.02,0).scale.y=.74;TAC('#1c0a14')(g,cyl(.34,.34,.05,20),0,.02,-.06,1.57).scale.z=.74;for(let i=-2;i<3;i++){const f=Math.abs(i)==1;w(g,cone(f?.09:.07,f?.36:.18,5),i*.13,.2-(f?.06:0)-Math.abs(i)*.03,.08,Math.PI);w(g,cone(.065,f?.2:.14,5),i*.13,-.17+Math.abs(i)*.03,.08)}TAC('#ff4a50')(g,ball(.09,8),.13,-.32,.16);TAC('#ff4a50')(g,cone(.075,.16,7),.13,-.22,.16)},
 // four leaves
 luck(g){const a=TAC('#6fa03a'),b=TAC('#a8cc5a');for(let i=0;i<4;i++){const t=i*Math.PI/2+.785,q=new T.Group();q.rotation.z=-t;g.add(q);for(const s of[-1,1])a(q,ball(.2,12),s*.12,.36,0).scale.z=.4;a(q,cone(.24,.36,4),0,.17,0,Math.PI,.785).scale.z=.32;b(q,box,0,.26,.09).scale.set(.035,.3,.03)}TAC('#4c7830')(g,new T.CapsuleGeometry(.035,.4,3,6),.1,-.62,-.05,0,0,.35)},
 // the same face three times
 kin(g){[[-.34,-.06,-.1,.8],[.34,-.06,-.1,.8],[0,.02,.2,1]].forEach(([x,y,z,k],i)=>{const q=new T.Group();q.position.set(x,y,z);q.scale.setScalar(k);g.add(q);TAC(i==2?'#7a3a50':'#4a3a58')(q,lathe([.36,-.56],[.32,-.2],[.27,.12],[.2,.36],[0,.5]),0,0,0);TAC('#1a1220')(q,ball(.19,12),0,.12,.14);for(const s of[-.07,.07])TAC('#ffe27a')(q,ball(.035,6),s,.14,.32)})}};
const boonPics={};
const boonPic=k=>{if(!boonPics[k]){const w=new T.Group(),g=new T.Group();w.add(g);DRAW[k](g);g.rotation.set(.12,-.28,0);w.updateMatrixWorld(true);const B=new T.Box3().setFromObject(w),z=B.getSize(new T.Vector3()),m=B.getCenter(new T.Vector3()),s=1.3/Math.max(z.x,z.y);w.scale.setScalar(s);w.position.set(-m.x*s,1.06-m.y*s,-m.z*s);boonPics[k]=shoot(w,34,34,1.42).toDataURL()}return`<img src="${boonPics[k]}" alt="">`};
