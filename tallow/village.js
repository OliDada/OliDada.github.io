// Tallow: the village. Once a year they choose somebody, on a stage in the middle of the square, with everybody looking
// on. This is where you pick who goes, and then where the journey starts: the same square, the same person, a new candle
// on their back, and the road out under the gate leads to the first region with no cut (road.js does that part).
// It is region 0. P.yard is set while you are choosing (nothing you do is kept), and P.vil on every journey that began here.
WORLD.yard={...WORLD.hill,k:'yard',i:0,n:'The Village',tag:'',boss:['ram'],foes:['sheep'],rule:'',bare:1,top:'leaf',decor:['flower','flower','bush'],
 mist:'#e8f0d0',hemi:['#f0f4e4','#8a9a5a',1.95],sun:['#fff2d0',2.35],scen:[['trees',3],['poplar',1],['bale',.8],['mill',.05]],lights:0,song:7};
DRESS.yard={...DRESS.hill};
const VW=43,VD=37,VC=[118,118],VR=4.3,VH=.62,VG=VC[1]-(VD>>1), // the room, its middle, the stage (how wide, how high), and where the gate is
 inVil=()=>TH.k=='yard',VL={e:1,ch:0,ox:0,oz:0,on:0,H:null,t0:0};
// ---------- what it is built of ----------
{const TR='#6e4630',W_=['#fff3d6','#f0d9a8','#f4e4c8','#e0e8dc'],RF=[['#d0582c','#c04a20','#e0703c'],['#4484a4','#3c7494','#5494b0'],['#dbb27c','#c89c64','#e8c48c'],['#3aa090','#328c80','#48b09c']];
 for(let i=0;i<8;i++)SCEN['vh'+i]=PROP['vh'+i]=bake(cottB({w:i%3==1?2.5:2.1,d:1.6,h:i%2?1.75:1.35,rh:1.05+.1*(i%3),wall:W_[i%4],trim:TR,roof:RF[(i*3+(i>>2))%4],stone:'#b8a890',shut:['#3aa090','#c8323c','#4484a4','#7f9c3c'][(i+1)%4],door:['#c8323c','#4484a4','#7d4e3a','#3aa090'][i%4],over:i%2,wing:i%4==2}),4);
 const wd=mat('#bf8d5c'),w2=mat('#9e6b48'),w3=mat('#7d4e3a'),b1=mat('#9e6b48'),b2=mat('#8c5d3e'),gd=mat('#ffd968'),FC=['#c8323c','#ffd968','#fff3d6','#4484a4','#3aa090'];
 // little flags on a line, from one place to another
 const line=(g,a,b,n,k=0,sag=.45)=>{const L=Math.hypot(b[0]-a[0],b[2]-a[2]),ry=-Math.atan2(b[2]-a[2],b[0]-a[0]),at=q=>[a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q-Math.sin(q*Math.PI)*sag,a[2]+(b[2]-a[2])*q];for(let i=0;i<n;i++){const p=at((i+.5)/n),f=mesh(new T.CylinderGeometry(.19,0,.4,3,1),mat(FC[(i+k)%5]),p[0],p[1]-.2,p[2],g);f.scale.z=.2;f.rotation.y=ry;const u=at(i/n),v=at((i+1)/n),c=mesh(cyl(.02,.02,Math.hypot(v[0]-u[0],v[1]-u[1],v[2]-u[2]),4),w3,(u[0]+v[0])/2,(u[1]+v[1])/2,(u[2]+v[2])/2,g);c.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(v[0]-u[0],v[1]-u[1],v[2]-u[2]).normalize())}};
 // the stage. The ground under it is raised, so whoever is on it stands on the boards. Everything here is measured from the boards
 PROP.vstage=bake(grp(g=>{const R=VR;mesh(cyl(R+.02,R+.1,VH,30),w3,0,-VH/2-.06,0,g);for(let i=-9;i<=9;i++){const x=i*.47;if(Math.abs(x)>R)continue;const L=Math.sqrt(R*R-x*x)*2+.1;bx([b1,b2][(i+9)%2],x,-.04,0,.455,.1,L,g)}
  for(let i=0;i<30;i++){const a=(i+.5)/30*TAU;if(Math.cos(a)<-.88)continue;const b=bx(i%2?w2:wd,Math.sin(a)*(R+.09),-VH/2-.05,Math.cos(a)*(R+.09),.86,VH+.02,.07,g);b.rotation.y=a}
  for(let i=0;i<16;i++){const a=i/16*TAU;if(Math.cos(a)<-.85)continue;const s=mesh(new T.TorusGeometry(.42,.1,5,8,Math.PI),mat(i%2?'#c8323c':'#fff3d6'),Math.sin(a)*(R+.16),-.1,Math.cos(a)*(R+.16),g);s.rotation.set(0,a,Math.PI);s.scale.set(1,.62,.6)}
  for(let i=0;i<3;i++)bx(i%2?w2:wd,0,-.14-i*.19,-R-.22-i*.42,2.5,.17,.46,g);
  const P=[-1.0,-.4,.4,1.15,1.9,2.6].map(a=>[Math.sin(a+Math.PI)*(R-.15),3.0,Math.cos(a+Math.PI)*(R-.15)]);for(const p of P){mesh(cyl(.07,.1,3.1,7),w3,p[0],1.5,p[2],g);mesh(ball(.15,8),gd,p[0],3.12,p[2],g)}for(let i=0;i<5;i++)if(i!=1)line(g,P[i],P[i+1],i?5:4,i)}),1);
 // the gate, with a picture of what it is all about over it
 PROP.vgate=bake(grp(g=>{const st=mat('#b8a890'),s2=mat('#a08c80');for(const x of[-2.1,2.1]){for(let k=0;k<4;k++)bx(k%2?st:s2,x,.28+k*.5,0,1.15-k*.05,.5,1.15-k*.05,g);bx(w2,x,2.9,0,.4,2.2,.4,g);mesh(lathe([0,0],[.2,0],[.18,.55],[0,.58]),mat('#fff3d6'),x,2.0,.42,g);mesh(ball(.09,6),new T.MeshBasicMaterial({color:'#f9ad3a'}),x,2.68,.42,g).scale.y=1.7}
  const P=[...Array(11)].map((_,i)=>{const q=i/10*Math.PI;return[-Math.cos(q)*2.2,3.9+Math.sin(q)*.9]});for(let i=0;i<10;i++){const[a,b]=[P[i],P[i+1]],m=bx(i%2?w2:w3,(a[0]+b[0])/2,(a[1]+b[1])/2,0,Math.hypot(b[0]-a[0],b[1]-a[1])+.08,.32,.5,g);m.rotation.z=Math.atan2(b[1]-a[1],b[0]-a[0])}
  bx(w3,0,4.05,.1,3.2,1.9,.12,g);bx(mat('#4484a4'),0,4.05,.17,2.95,1.65,.04,g);mesh(lathe([0,0],[.34,0],[.36,.06],[.27,.1],[.26,.82],[0,.84]),mat('#fff3d6'),0,3.35,.2,g).scale.z=.3;const f=mesh(ball(.17,8),new T.MeshBasicMaterial({color:'#f9ad3a'}),0,4.42,.22,g);f.scale.set(.8,1.5,.3);for(const[x,y]of[[-1.1,4.5],[-.8,3.7],[.85,4.55],[1.15,3.75],[-1.2,4.05],[.75,4.05]])bx(gd,x,y,.2,.12,.12,.03,g)}),1);
 PROP.vstall=bake(grp(g=>{for(const x of[-1.05,1.05])for(const z of[-.6,.6])mesh(cyl(.05,.06,2,6),w3,x,1,z,g);bx(w2,0,.45,0,2.3,.85,1.25,g);bx(wd,0,.9,0,2.45,.1,1.4,g);for(let i=0;i<7;i++){const m=bx(mat(i%2?'#fff3d6':'#fff'),-1.08+i*.36,2.05,.1,.36,.07,1.75,g);m.rotation.x=.32;bx(mat(i%2?'#fff3d6':'#fff'),-1.08+i*.36,1.68,.93,.34,.26,.05,g)}}),6);
 PROP.vware=bake(grp(g=>{const c=['#c8323c','#f9ad3a','#7f9c3c','#e87a24'];for(let k=0;k<4;k++){bx(w3,-.82+k*.55,1.02,.2,.46,.14,.8,g);for(let i=0;i<7;i++)mesh(ball(.105,7),mat(c[k]),-.95+k*.55+(i%3)*.13,1.13+(i>5?.12:0),-.02+(i/3|0)*.2,g)}}),6);
 PROP.vloaf=bake(grp(g=>{for(let i=0;i<9;i++){const m=mesh(ball(.17,8),mat(i%2?'#bf8d5c':'#dbb27c'),-.85+(i%5)*.42,1.05,-.1+(i/5|0)*.42,g);m.scale.set(1.35,.8,.9)}}),6);
 PROP.vbunt=bake(grp(g=>line(g,[-4,0,0],[4,0,0],15,0,1)),12);PROP.vpole=bake(grp(g=>{mesh(cyl(.07,.1,4.4,7),w3,0,2.2,0,g);mesh(ball(.16,8),gd,0,4.45,0,g)}),12);
 PROP.vbench=bake(grp(g=>{bx(wd,0,.44,0,2,.1,.55,g);bx(wd,0,.86,-.27,2,.32,.08,g);for(const x of[-.85,.85]){bx(w3,x,.2,0,.12,.44,.5,g);bx(w3,x,.66,-.28,.12,.6,.1,g)}}),6);
 PROP.vtub=bake(grp(g=>{mesh(cyl(.5,.42,.42,12),w2,0,.21,0,g);mesh(cyl(.52,.52,.08,12),w3,0,.38,0,g);for(let i=0;i<15;i++){const a=i*2.4,r=.42*Math.sqrt(i/15);mesh(ball(.13,6),mat(['#c8323c','#ffd968','#fff3d6','#a83c70'][i%4]),Math.sin(a)*r,.55+.14*(1-i/15)+.04*(i%2),Math.cos(a)*r,g)}for(let i=0;i<8;i++)mesh(ball(.12,6),mat('#55752a'),Math.sin(i*.8)*.4,.45,Math.cos(i*.8)*.4,g)}),16);
 PROP.vcock=bake(grp(g=>{const m=mat('#575369'),s=new T.Shape([[-.7,.1],[-.95,.75],[-.55,.62],[-.42,.95],[-.12,.45],[.2,.42],[.3,.9],[.42,1.12],[.5,1.0],[.6,1.1],[.66,.95],[.9,.84],[.64,.74],[.55,.3],[.2,-.02],[.08,-.05],[-.3,-.02]].map(p=>new T.Vector2(...p)));mesh(cyl(.05,.05,1.3,6),m,0,-.4,0,g);bx(m,0,-.3,0,1.5,.06,.06,g);mesh(cone(.13,.26,4),m,.85,-.3,0,g).rotation.z=-1.57;mesh(new T.ExtrudeGeometry(s,{depth:.09,bevelEnabled:false}),m,0,0,-.045,g)}),1);
 PROP.vwick=bake(grp(g=>{mesh(lathe([0,0],[.42,0],[.36,.08],[.28,.14],[.26,1.0],[.2,1.12],[0,1.08]),mat('#fff3d6'),0,0,0,g);mesh(cyl(.02,.03,.18,5),ink,0,1.18,0,g)}),1);
 LIVE_.push('vstage','vgate','vstall','vware','vloaf','vbunt','vpole','vbench','vtub','vcock','vwick')}
// the new candle: as long as your back, with two straps round it
const freshCandle=()=>grp(g=>{mesh(lathe([0,-.62],[.17,-.62],[.18,-.56],[.165,.5],[.13,.56],[0,.54]),mat('#fff3d6'),0,0,0,g);mesh(cyl(.016,.02,.16,5),mat('#7d4e3a'),0,.62,0,g);for(const y of[-.3,.25])mesh(cyl(.186,.186,.07,14),mat('#9e6b48'),0,y,0,g)});
{const d0=dress;dress=function(){d0();if(!P||P.yard||!P.vil&&!P.dev)return;const c=freshCandle();c.position.set(.02,1.18+(hg.up||0),-.4);c.rotation.z=.42;c.traverse(o=>{if(o.isMesh)o.castShadow=true});hg.add(c)}}
// ---------- the people who live there ----------
// one body from hem to crown, so nothing on them comes apart, with a face, and two sleeves that go up when they cheer
const VK=16;{const n2=(a,b)=>hs(a*7.3,b*3.1,5);const pickC=(i,k,L)=>L[Math.floor(n2(i,k)*L.length)%L.length];
 for(let i=0;i<VK;i++){const f=i%2,c1=['#c8323c','#4484a4','#7f9c3c','#f9ad3a','#7c80cc','#3aa090','#e87a24','#a83c70'][(i*3+(i>>3))%8],c2=pickC(i,2,['#fff3d6','#f0d9a8','#fff3d6','#ffd968']),leg=pickC(i,8,['#7d4e3a','#575369','#5e3831']),sk=pickC(i,3,['#e8b898','#d8a080','#f0c8a8','#a87458']),hair=pickC(i,4,['#5e3831','#9e6b48','#dbb27c','#c9c8c8','#2b1a22']),hat=i%5,
   pr=f?[[.5,0,c1],[.47,.12,c1],[.4,.62,c1],[.29,1.06,c1],[.3,1.08,c2],[.3,1.16,c2],[.3,1.18,c1],[.35,1.42,c1],[.31,1.6,c1],[.14,1.7,c2]]:[[.27,0,leg],[.29,.45,leg],[.3,.55,leg],[.39,.57,c1],[.36,.98,c1],[.37,1.0,'#7d4e3a'],[.37,1.08,'#7d4e3a'],[.36,1.1,c1],[.39,1.42,c1],[.33,1.6,c1],[.14,1.7,c1]],
   hd=[[.12,1.72,sk],[.21,1.76,sk],[.275,1.92,sk],[.275,2.08,sk]],cr=hat==0?[[.29,2.1,c2],[.46,2.12,c2],[.45,2.16,c2],[.25,2.2,c2],[.22,2.4,c2],[0,2.44,c2]]:hat==1?[[.3,2.1,c1],[.33,2.16,c1],[.29,2.28,c1],[0,2.34,c1]]:hat==2&&f?[[.31,2.08,c2],[.31,2.2,c2],[.2,2.34,c2],[0,2.38,c2]]:[[.295,2.08,hair],[.29,2.2,hair],[.18,2.34,hair],[0,2.37,hair]];
  const body=grp(g=>{const all=[...pr,...hd,...cr],back=hat==2&&f?c2:hair,N_=18,P_=[],C=[],I=[],c=new T.Color(),pts=[];for(let k=0;k<all.length-1;k++)for(const t of[0,.5]){const a=all[k],b=all[k+1];pts.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,t?b[2]:a[2]])}pts.push(all[all.length-1]);
   pts.forEach(([r,y,q],j)=>{for(let a=0;a<=N_;a++){const u=a/N_*TAU,hd_=y>1.74&&y<2.1,front=Math.cos(u)>(y>2?.45:.2);c.set(hd_&&!front?back:f&&y>.14&&y<1.05&&Math.cos(u)>.72?c2:q);const bulge=hd_&&!front?1.09:1;P_.push(Math.sin(u)*r*1.04*bulge,y,Math.cos(u)*r*(y<1.7?.8:1)*bulge);C.push(c.r,c.g,c.b);if(j<pts.length-1&&a<N_){const p=j*(N_+1)+a;I.push(p,p+1,p+N_+1,p+1,p+N_+2,p+N_+1)}}});
   const G_=new T.BufferGeometry();G_.setAttribute('position',new T.Float32BufferAttribute(P_,3));G_.setAttribute('color',new T.Float32BufferAttribute(C,3));G_.setIndex(I);G_.computeVertexNormals();mesh(G_,mat('#fff'),0,0,0,g);
   for(const s of[-1,1]){mesh(ball(.037,6),ink,s*.1,1.97,.262,g);const b=bx(mat(hair),s*.1,2.04,.265,.1,.025,.03,g);b.rotation.z=-s*.12}const no=mesh(ball(.05,7),mat(sk),0,1.915,.285,g);no.scale.set(.8,1,1.2);if(!f&&i%3==0){const m=mesh(ball(.17,9),mat(hair),0,1.79,.16,g);m.scale.set(1.15,.85,.85)}else bx(mat('#8c545e'),0,1.835,.262,.1,.025,.03,g);if(!f)for(const s of[-1,1])mesh(ball(.13,7),mat('#5e3831'),s*.13,.05,.09,g).scale.set(.85,.6,1.4)});
  const arms=up=>grp(g=>{for(const s of[-1,1]){const a=new T.Group();a.position.set(s*.33,1.5,.02);a.rotation.set(up?-2.7:-.32,0,up?-s*.42:s*.2);g.add(a);mesh(new T.CapsuleGeometry(.1,.42,4,8),mat(c1),0,-.24,0,a);mesh(ball(.09,8),mat(sk),0,-.56,0,a)}});
  PROP['vf'+i]=bake(body,9);PROP['va'+i]=bake(arms(0),9);PROP['vb'+i]=bake(arms(1),9);LIVE_.push('vf'+i,'va'+i,'vb'+i)}}
let folk_=[],vlZoom;
// ---------- the ground plan ----------
const vAt=(u,v)=>[VC[0]+.5+(u-v)*.7071,VC[1]+.5+(-u-v)*.7071], // u to the right on the screen, v away from you
 VHOUSE=[[-6.2,11.6,.95,0],[-1.2,13.2,.8,1],[-10.6,8.2,1.15,2],[-13.6,3.6,1.3,3],[-14.2,-1.6,1.5,4],[15.6,2.8,.2,5],[15.2,-2.4,.05,6],[-15.8,8.6,1.25,1],[-10.8,13.2,1.0,5],[-5.2,16.2,.85,6],[-18.6,1.8,1.5,2],[18.8,-.6,.1,0],[17.4,6.6,.35,3],[-13.6,-6.8,1.7,7],[13.2,-7.6,-.1,4]],
 VSTALL=[[8.8,-6.6,.35,'#c8323c',0],[11.0,-4.0,.2,'#3aa090',1],[-10.2,-5.8,1.25,'#4484a4',1]],VBENCH=[[-9.4,4.4,1.15],[11.4,1.6,.3]];
{const r0=roadShape;roadShape=function(f,dir){if(!P.yard&&f)return r0(f,dir);const s=P.seed;P.seed=YSEED;try{const q=r0(0,dir);for(let u=1;u<8;u++){q.up[u]=Math.max(q.up[u],10);q.dn[u]=Math.max(q.dn[u],8)}return q}finally{P.seed=s}};
 exitsOf=(x0=>f=>P.yard?{N:'hill'}:x0(f))(exitsOf);
 const p0=plan;plan=function(f,io){if(!P.yard)return p0(f,io);links=[];sec=null;const a=mk('start');Object.assign(a,{w:VW,d:VD,k:'round',x:VC[0]-(VW>>1),z:VC[1]-(VD>>1),dep:0,cx:VC[0],cz:VC[1]});return[a]};
 const b0=buildFloor;buildFloor=function(f,key,dir){b0(f,key,dir);if(TH.k!='yard')return;
  if(!VL.H){VL.H=new Float32Array(N*N);for(let z=-9;z<10;z++)for(let x=-9;x<10;x++){const d=Math.hypot(x-.5,z-.5),h=d<=VR?VH:Math.abs(x-.5)<1.6&&z<0?VH*clamp((VR+1.5-d)/1.5,0,1):0;VL.H[(VC[1]+z)*N+VC[0]+x]=h}}HV=VL.H;
  // stone round the stage, laid in rings, and running out ragged into the grass
  const pv_=canvas(512,512,(g,w)=>{const C=['#b8a890','#c4b498','#a89880','#ccbca0','#b0a088'],m=w/2,k=w/25;g.clearRect(0,0,w,w);const put=(x,y,c)=>{g.fillStyle=c;g.fillRect(x,y,1,1)};for(let y=0;y<w;y++)for(let x=0;x<w;x++){const X=x+.5-m,Y=y+.5-m,d=Math.hypot(X,Y)/k,a=Math.atan2(Y,X)+Math.PI,r=Math.floor(d/.62),n=Math.max(4,Math.round((r+.5)*.62*TAU/.95)),q=(a/TAU*n+(r%2)*.5),i=Math.floor(q),h=hs(i%n,r,3);if(d>9.6+hs(i%n,r,7)*2.4)continue;const fr=d/.62-r,fq=q-i,e=.075*n/(d*TAU)*1.0+.02;put(x,y,fr<.09||fq<e?'#7e7058':fr<.2?'#d8c8a8':C[Math.floor(h*5)])}});
  const o=mesh(new T.PlaneGeometry(25,25).rotateX(-Math.PI/2),nigh_(mat('#fff',{map:pv_,alphaTest:.5}),.02),VC[0]+.5,.012,VC[1]+.5,level);o.castShadow=false;o.renderOrder=3;unlit_(o.material);
  // houses, and nobody walks through them
  const solid=(x,z,r)=>{for(let a=Math.floor(x-r);a<=x+r;a++)for(let b=Math.floor(z-r);b<=z+r;b++)if(Math.hypot(a+.5-x,b+.5-z)<r)G[ix(a,b)]=4};
  for(const[u,v,ry,k]of VHOUSE){const[x,z]=vAt(u,v),s=1.75;fix(PROP['vh'+k],x,0,z,ry,s);for(const q of[-1,0,1])solid(x+Math.cos(ry)*q*1.3,z-Math.sin(ry)*q*1.3,1.75)}
  for(const[u,v,ry]of VSTALL){const[x,z]=vAt(u,v);solid(x,z,1.35)}
  for(let i=fixed.length;i--;){const f=fixed[i];if(f[0]!=PROP.leaf&&!f[0].hs_&&f[2]>-1){const k=Math.hypot(f[1]-VC[0]-.5,f[3]-VC[1]-.5);if(f[0]!=PROP['vh0']&&!Object.keys(SCEN).some(q=>q.startsWith('vh')&&SCEN[q]==f[0])&&k<11.5)fixed.splice(i,1)}}fixAt=-9};
 const f0=furnish;furnish=function(){if(!P.yard)return f0();for(const s of stuff)s.g&&S.remove(s.g);stuff.length=0;ponds=[]}}
// where they all stand: rings round the stage, thinner to the sides, and two rows along the way to the gate
const muster=()=>{folk_=[];let k=0;const cx=VC[0]+.5,cz=VC[1]+.5,cnt=Array(VK).fill(0),add=(x,z,f)=>{let i=Math.floor(hs(k,1)*VK);for(let g=0;g<VK&&cnt[i]>8;g++)i=(i+1)%VK;if(cnt[i]>8)return;cnt[i]++;folk_.push({i,x,z,f,ph:hs(k,2)*9,s:hs(k,5)>.84?.68:.9+hs(k,3)*.14,k:k++})};
 for(let r=0;r<4;r++){const R=6.9+r*1.25,n=Math.floor(R*4.2);for(let j=0;j<n;j++){const a=(j+.5*(r%2)+.4*hs(j,r))/n*TAU,x=Math.sin(a)*R,z=Math.cos(a)*R,u=(x-z)*.7071,v=(-x-z)*.7071;if(Math.abs(x)<2.6&&z<0||v>2.5&&r<2||v>1&&r>1||hs(j,r,9)>(r<2?.9:.62)||v<-5&&Math.abs(u)<2.2)continue;if(G[ix(Math.floor(cx+x),Math.floor(cz+z))]!=1)continue;add(cx+x,cz+z,Math.atan2(-x,-z)+(hs(j,r,4)-.5)*.5)}}
 for(let j=0;j<6;j++)for(const s of[-1,1])if(hs(j,s+3)<.93)add(cx+s*(2.5+hs(j,s+2)*.5),cz-7.6-j*1.62,s*-1.57+.5*s)};
const cheer=(t=1.6,loud=1)=>{VL.ch=Math.max(VL.ch,t);if(!loud)return;noise(.9*loud,1800,.16*loud,900,'bandpass');for(let i=0;i<5;i++)tone(rnd(420,230),rnd(520,300),.22,.035*loud,'sawtooth',i*.05)};
// ---------- those you have met, standing round the stage. And those who are still only things ----------
const VTHING={isak:[-7.4,9.3],vane:[-6.2,11.6],wax:[-9.4,3.0],forty:[8.6,3.6]};
const slotOf=i=>{const O=ORDER().filter(open_h),j=O.indexOf(i),n=O.length,A_=[];for(let a=-1.72;a<2.2;a+=.232)if(a<.42||a>1.16)A_.push(a);const m=Math.min(n,A_.length),a=A_[Math.floor((j+.5)/m*A_.length)%A_.length]??0;return vAt(Math.sin(a)*5.75,Math.cos(a)*5.75)};
gather=function(){noCrew();const L=ORDER().filter(open_h),keep=HERO,sv=P.gear;for(const i of L){HERO=i;P.gear={weapon:[],helm:[],body:[],hands:[],boots:[],charm:[]};const g=hero(),k=HEROES[i].gear.find(k=>IT[k].t=='weapon')||HEROES[i].gear[0],q=REST_[k]||0;g.arm.rotation.order='YXZ';g.arm.rotation.set(...[[.72,-.5,0],[-1.42,.45,0],[.8,-.35,0],[.25,-.6,0],[-.25,0,0]][q]);const w=new T.Group();w.position.set(.3,0,0);w.scale.setScalar(.8);IT[k].m(w);g.arm.add(w);reach(g);flesh(g);
  const[x,z]=slotOf(i);g.position.set(x,0,z);g.rotation.y=.785+(hs(i,4)-.5)*.5;g.ph=i*1.7;g.hi=i;g.s0=g.scale.x*1.02;S.add(g);crew.push(g)}HERO=keep;P.gear=sv};
{const d0=drawItems;drawItems=function(dt,t){d0(dt,t);const here=inVil(),old=!here&&seam&&seam.old.TH.k=='yard';if(!here&&!old){if(folk_.length&&VL.on){folk_=[];VL.on=0;noCrew()}return}VL.on=1;const ox=old?seam.dx:0,oz=old?seam.dz:0;if(cere)return;
 VL.ch=Math.max(0,VL.ch-dt);const loud=Math.min(1,VL.ch*1.4),cx=VC[0]+.5+ox,cz=VC[1]+.5+oz,A_=(k,u,v,y,ry,s=1,rx=0,rz=0,c=null)=>{const[x,z]=vAt(u,v);put(PROP[k],x+ox,y,z+oz,ry,s,rx,rz,c)};
 put(PROP.vstage,cx,.02,cz);put(PROP.vgate,cx,0,VG-.9+oz,0,1.12);
 for(const[u,v,ry,c,k]of VSTALL){A_('vstall',u,v,0,ry,1.15,0,0,cA.set(c).lerp(WHITE_,.15));A_(k?'vloaf':'vware',u,v,0,ry,1.15)}for(const[u,v,ry]of VBENCH)A_('vbench',u,v,0,ry);
 for(const[a,b]of[[[-12,6.4],[-6,10]],[[-13.4,.2],[-11.6,6.2]],[[13.4,-1],[14.4,4.8]]]){const[p,q]=[vAt(...a),vAt(...b)];put(PROP.vbunt,(p[0]+q[0])/2+ox,4.3,(p[1]+q[1])/2+oz,-Math.atan2(q[1]-p[1],q[0]-p[0]),[Math.hypot(q[0]-p[0],q[1]-p[1])/8,1,1]);for(const e of[p,q])put(PROP.vpole,e[0]+ox,0,e[1]+oz)}
 for(const s of[-1,1])for(let i=0;i<3;i++)put(PROP.vtub,cx+s*3.7,0,cz-8.4-i*3.6,i);for(const[u,v]of[[-4.2,10.0],[-8.4,9.5],[-11.4,5.2],[13.4,3.6],[13,-.4],[-12,-3.4]])A_('vtub',u,v,0,u);
 // the ones who have not woken up yet. A snowman is only a snowman
 const shut_=id=>{const i=HEROES.findIndex(h=>h.id==id);return i>=0&&!open_h(i)};if(shut_('isak')){const[x,z]=vAt(...VTHING.isak);pose('snowman',x+ox,0,z+oz,.6,1.2,1.2,1.2,0,0,norm,{})}if(shut_('vane'))A_('vcock',-6.2,11.6,6.1,.785+Math.sin(t*.5)*.4,1.1);if(shut_('wax'))A_('vwick',-9.9,4.2,.49,.5,.8);
 for(const[u,v,f]of[[8.6,3.8,.4],[9.8,4.4,1.6],...(shut_('forty')?[[8.9,5.2,.9]]:[])]){const[x,z]=vAt(u,v);pose('sheep',x+ox,0,z+oz,f,.95,.95,.95,0,0,norm,{h:[Math.max(0,Math.sin(t*.7+u))*.6]})}
 for(const p of folk_){const x=p.x+ox,z=p.z+oz;if(Math.abs(x-cv.x)>24||Math.abs(z-cv.z)>24)continue;const on=loud>0&&Math.sin(t*1.7+p.ph)>-1+(1-loud)*2,j=on?Math.abs(Math.sin(t*(8+p.ph*.25)+p.ph))*.34*loud:0,near=Math.hypot(me.x-x,me.z-z),f=playing&&near<9?Math.atan2(me.x-x,me.z-z):p.f;p.r=p.r==null?p.f:turn(p.r,f,dt*5);
  const s=p.s,q=Math.sin(t*1.6+p.ph)*.014;put(PROP['vf'+p.i],x,j,z,p.r,[s*(1-q),s*(1+q),s*(1-q)]);put(PROP[(on&&(p.k%4||loud>.6)?'vb':'va')+p.i],x,j,z,p.r+(on?Math.sin(t*9+p.ph)*.12:0),s)}
 // everyone you could have sent
 for(const g of crew){const up=MN.st=='title'||MN.st=='pick'||playing,me_=g.hi==HERO&&!MN.lock;g.visible=up&&!me_;const[x,z]=[g.position.x,g.position.z];if(g.ox!=ox||g.oz!=oz){g.position.x+=ox-(g.ox||0);g.position.z+=oz-(g.oz||0);g.ox=ox;g.oz=oz}const q=Math.sin(t*1.9+g.ph)*.012,j=loud*Math.abs(Math.sin(t*7+g.ph))*.22;g.position.y=j;g.scale.set(g.s0*(1-q),g.s0*(1+q),g.s0*(1-q));g.head.rotation.y=Math.sin(t*.4+g.ph*3)*.28;g.head.rotation.x=.04+Math.sin(t*.7+g.ph)*.06}}}
// ---------- setting out ----------
// picked: from the stage straight into the journey. Nothing is built again and nothing is hidden
setOut=function(on){if(MN.st=='go'||MN.lock&&!on)return;wakeSnd();MN.st='go';for(const b of $('title').querySelectorAll('button'))b.disabled=true;$('title').classList.add('gone');
 const gone=()=>{$('title').className='over';shut();panel=false;document.body.classList.add('mnhud');setTimeout(()=>document.body.classList.remove('mnhud'),700)};
 if(on){fade_(()=>{const d=savedRun();yClear();noCrew();E=[];MN.st='';MN.u=MN.v=0;if(d)loadRun(d);else begin();dkSet(0);zoomT=1;zoomK=1;setPP();cam0();gone();playing=true;say(TH.n,'You left off here')},WORLD.hill.mist);return}
 STO('tallow-run',null);const r0=me.f;for(const e of E){spray(e.x,.8,e.z,'#dbb27c',16,5,.16,1.3)}yClear();E=[];const np=fresh(),first=np.route[0];coin=nextCoin(first);STO('tallow-coin',coin);
 P=np;P.vil=1;P.floor=0;P.route=[];P.ins=[];for(const q of bossR.exits)q.key=first;ewes=[];me.sk_=0;me.skT=0;me.fall=0;me.comb=-1;stats();Object.assign(me,{hp:A.hpm,mp:100,dead:0,big:0,heal:0,shown:0,slow:0,dr:0,focus:0,y:0,f:r0});pals=[];dress();herd();markRegion();later=[];cur=start;
 for(const q of bossR.exits)for(let o=-1;o<2;o++)G[ix(...cellF(q.F,0,o))]=1;bossR.shut=false;
 META.runs++;saveMeta();MN.st='';Object.assign(VL,{e:0,z0:zoomK,v0:MN.v,u0:MN.u,k0:MN.k});zoomT=1;gone();playing=true;build();drawMap();tip('');talkT=3;
 cheer(3.4);SND.found?.(1);for(const[a,d]of[[392,0],[523,.12],[659,.24],[784,.38]])tone(a,a,.5,.12,'triangle',d);ring(me.x,me.z,.4,3.6,.45,'#fff3d6');spray(me.x,1.4,me.z,'#fff3d6',14,4,.12,1.8,emb);me.sq=.4;
 for(let i=0;i<4;i++)later.push({t:.5+i*.9,fn:()=>{const p=folk_.filter(p=>Math.hypot(p.x-me.x,p.z-me.z)<9)[Math.random()*20|0];p&&inVil()&&word(p.x,p.z,['Good luck','Mind the wax','Off you go','Do not look back','Straight on','Hold it upright','Wrap up warm','It is not far'][(Math.random()*8)|0])}});
 setTimeout(()=>{if(inVil()&&P.vil&&!P.floor)ahead()},420)};
{vlZoom=function(dt){VL.e=Math.min(1,VL.e+dt/.95);const k=VL.e*VL.e*(3-2*VL.e);zoomK=Math.exp(Math.log(VL.z0)*(1-k)+Math.log(zoomT)*k);if(VL.e>=1)zoomK=zoomT;MN.v=VL.v0*(1-k);MN.u=VL.u0*(1-k);dkSet(VL.k0*(1-k));setPP()};
 // on the way out you walk a little faster, you only get off the stage by the steps or by jumping, and they cheer you along
 const s0=step;step=function(dt){const v=inVil()&&!P.yard,w=v||seam&&seam.old.TH.k=='yard';if(!w)return s0(dt);const sp=A.sp,x=me.x,z=me.z;A.sp=sp*1.45;s0(dt);if(A.sp==sp*1.45)A.sp=sp;if(!inVil())return;if(VL.ch<.5&&me.z<VC[1]-3&&Math.hypot(me.vx,me.vz)>1)VL.ch=1.1;
  if(!me.leap&&!(me.gone>0)){const X=me.x-VC[0]-.5,Z=me.z-VC[1]-.5,d=Math.hypot(X,Z),was=Math.hypot(x-VC[0]-.5,z-VC[1]-.5),st=Math.abs(X)<1.15&&Z<0,e=VR-.2;if(!st&&d>e&&was<=e+.02){me.x=VC[0]+.5+X/d*e;me.z=VC[1]+.5+Z/d*e}else if(!st&&d<VR+.35&&was>=VR+.3){me.x=VC[0]+.5+X/d*(VR+.35);me.z=VC[1]+.5+Z/d*(VR+.35)}}
  for(const p of folk_){const X=me.x-p.x,Z=me.z-p.z,d=Math.hypot(X,Z)||1;if(d<.75&&!me.leap){const k=(.75-d)*.6;p.x-=X/d*k;p.z-=Z/d*k}}}}
