// Tallow: the country a region lies in. One height map round every clearing: behind it the ground climbs in ledges, in front it steps down,
// and further off it lies in low hills. It is never so high that it hides ground you can stand on. Only for the regions in RISE.
// A hidden clearing is a cave: it lies under the hill until somebody opens it, and then that part of the hill is built again without its lid.
// Nothing here may use Math.random except through the region's seed: a saved region has to grow back the same.
// art: how the rock is drawn. hilly: how much of the back edge has a hill behind it (the rest is open, with a view). top: how high.
// low: how much the low country rolls. wood, town, hay: what stands in its patches. hang: something green hangs over the ledges
const RISE={
 hill:{rock:['#8c6a4c','#7a5840','#a07c58','#5e4334'],art:'beds',hilly:.42,step:1.6,top:[2.6,3.6],low:1,wood:['trees','trees','trees','trees','poplar'],town:['cottage','cottage2','cottage','poplar'],mill:'mill',hay:'bale',hang:1,water:['#4484a4','#84bccc'],sand:'#dbb27c',haze:'#b8c094',hz:.29,tint:[.76,.93,1.5]},
 amber:{dim:.86,rock:['#7a503c','#5e3831','#a06c48','#3e2428'],art:'roots',great:'gr_amber',hilly:.28,step:1.5,top:[2.4,3.2],low:.8,wood:['amber'],town:['stone'],hang:1,water:['#5e4334','#7a5840'],sand:'#8a6844'},
 burnt:{dim:.78,rock:['#433432','#342628','#5a4640','#1c1618'],art:'cracks',glow:'#c8502c',great:'gr_burnt',hilly:.24,step:1.9,top:[2.4,3.6],low:.9,wood:['charred'],town:['stone'],stone:'burntrock'},
 meadow:{rock:['#6c6258','#564e4a','#8a8070','#3e3a3e'],art:'beds',hilly:.26,step:1.5,top:[2.2,2.6],low:.7,wood:['trees'],town:['sunk','reeds','reeds'],hay:'reeds',hang:1},
 marsh:{dim:.8,rock:['#4a4a3a','#3a3c32','#626250','#26302c'],art:'roots',great:'gr_marsh',hilly:.14,step:1.4,top:[2.2,2.2],low:.5,wood:['deadtree'],town:['sunk','reeds'],hay:'reeds',mill:'steeple',hang:1},
 frozen:{rock:['#94b4cc','#7898b8','#c4dcec','#5a7898'],art:'ice',hilly:.42,step:2.1,top:[2.6,3.8],low:.9,wood:['snowtree'],town:['sunk','floe'],hay:'floe',stone:'snowrock'},
 flats:{rock:['#c8a08c','#b48a78','#e4c4ac','#94705f'],art:'thin',hilly:.24,step:1.0,top:[2.0,2.2],low:.8,wood:['saltst'],town:['boatw','seabones'],stone:'snowrock'},
 garden:{dim:.84,rock:['#8a4c5c','#703a4a','#ac6c76','#4e2636'],art:'folds',hilly:.38,step:2.0,top:[2.4,3.4],low:.9,wood:['stalk'],town:['fang'],hay:'fang',stone:'polyp'},
 orchard:{rock:['#7c5a3e','#664a34','#9c7850','#4a3426'],art:'beds',hilly:.32,step:1.3,top:[2.2,2.8],low:1,wood:['fruit'],town:['cottage','fruit'],hay:'fruit',hang:1,water:['#4484a4','#84bccc'],sand:'#c0a048'},
 fair:{rock:['#8f6a44','#785638','#b08656','#5a3e28'],art:'beds',hilly:.26,step:1.5,top:[2.2,2.8],low:.9,fairy:.4,wood:['trees','trees','trees','marquee'],town:['marquee','marquee','marquee','maypole','bale'],hay:'marquee',hang:1,water:['#4484a4','#84bccc'],sand:'#e4d084'},
 hollow:{dim:.6,rock:['#4a4a68','#34364e','#6c7090','#191b2c'],stC:'#7078a0',art:'roots',great:'gr_hollow',hilly:.3,step:1.8,top:[2.8,3.8],low:.8,wood:['hollowt'],town:['glowcap'],hay:'glowcap',hang:1,water:['#24607c','#4aa0a4'],sand:'#22364a'},
 home:{dim:.74,rock:['#40343a','#30262e','#5a464a','#1a141c'],art:'cracks',glow:'#8c2a2c',great:'gr_home',hilly:.32,step:1.6,top:[2.6,3.6],low:1,wood:['blacktree'],town:['ruincot'],hay:'stalk'},
 last:{rock:['#e0d6c0','#c8bca4','#f4eede','#a09684'],art:'pages',hilly:.36,step:1.6,top:[2.4,3.6],low:.9,wood:['inktree'],town:['pages'],stone:'papers'},
 wax:{rock:['#c8a870','#ac8c58','#ecd8a4','#8a6a44'],art:'drips',hilly:.4,step:1.7,top:[2.4,3.4],low:.9,wood:['waxcol'],town:['waxcol'],stone:'waxlump'},
 glass:{rock:['#8c7864','#74624f','#b0a088','#544638'],art:'beds',hilly:.24,step:1.2,top:[2.0,2.4],low:.8,wood:['bigpot'],town:['glassh','glassh','bigpot'],hang:1}};
const h1_=(x,z)=>HV?hgt1(HV,x,z):0,riseF=()=>rooms.fld||(rooms.lone||(rooms.lone={H:new Float32Array(N*N)}));
const rising=()=>!!(TH.rise&&RISE[TH.rise]);
// called when every region is known. The village is not one of them: it lies on flat ground
const riseSet=()=>{for(const k in RISE)if(WORLD[k]){WORLD[k].rise=k;if(RISE[k].haze)Object.assign(WORLD[k],{haze:RISE[k].haze,hz:RISE[k].hz})}};
const secAt=()=>[(sec.l.dx?sec.a.x-1:sec.l.m)+.5,(sec.l.dx?sec.l.m:sec.a.z-1)+.5];
// whether the back edge has a hill behind it here, 0 to 1. Always where a cave has to hide
const hilly_=(x,z)=>{const q=RISE[TH.rise].hilly,n=vn_(x*.062,z*.062,(P.seed%97)*.37+41)*.8+vn_(x*.16,z*.16,7)*.2,h=sstep(.74-q*.62,.8-q*.62,n);return sec?Math.max(h,1-sstep(7.5,12,Math.hypot(x-(sec.b.x+sec.b.w/2)*.7-secAt()[0]*.3,z-(sec.b.z+sec.b.d/2)*.7-secAt()[1]*.3))):h};
const sstep=(a,b,v)=>{const t=clamp((v-a)/(b-a),0,1);return t*t*(3-2*t)};
const VT_=new Float32Array(4096).map((_,i)=>hs(i&63,i>>6,8));
const vn_=(x,z,s=0)=>{x+=s*17.3+640;z+=640-s*9.1;const a=Math.floor(x),b=Math.floor(z),f=x-a,g=z-b,u=f*f*(3-2*f),v=g*g*(3-2*g),A=a&63,B=(b&63)<<6,C=(a+1)&63,E=((b+1)&63)<<6;return(VT_[A+B]*(1-u)+VT_[C+B]*u)*(1-v)+(VT_[A+E]*(1-u)+VT_[C+E]*u)*v},fbm_=(x,z,s=0)=>vn_(x,z,s)*.6+vn_(x*2.1,z*2.1,s+3)*.28+vn_(x*4.3,z*4.3,s+7)*.12;
// ---------- how high the ground is ----------
// D: how far to ground you walk on, B: whether that ground is towards you (1) or away (-1), C: the most it may be without hiding anything
function riseField(F,open_){const n=N*N,fl=new Uint8Array(n),H0=F.H,ps=(P.seed%97)*.37,R_=RISE[TH.rise];
 const inB_=(r,x,z)=>r&&x>=r.x-1&&z>=r.z-1&&x<=r.x+r.w&&z<=r.z+r.d;const sc=sec&&!open_?new Set(sec.cells.map(([x,z])=>ix(x,z))):null,brg=[],lid=sc?new Uint8Array(n):null;
 for(let i=0;i<n;i++)if(G[i]||M[i])fl[i]=1;if(sc)for(let i=0;i<n;i++)if(fl[i]&&(sc.has(i)||inB_(sec.b,i%N,i/N|0))){fl[i]=0;lid[i]=1}
 for(const l of links)if(l.k=='bridge'){const c=l.c;for(let z=c.z;z<c.z+c.d;z++)for(let x=c.x;x<c.x+c.w;x++){const i=ix(x,z);if(!M[i]){fl[i]=2;brg.push(i)}}}
 const lk=new Uint8Array(n);for(const l of sec?[...links,sec.l]:links){const c=l.c;for(let z=c.z;z<c.z+c.d;z++)for(let x=c.x;x<c.x+c.w;x++)lk[ix(x,z)]=1}for(let i=0;i<n;i++)if(fl[i]==1&&!M[i]&&!lk[i])fl[i]=3;
 const near=(ok,max)=>{const d=new Float32Array(n).fill(99),s=new Int32Array(n).fill(-1);let q=[];for(let i=0;i<n;i++)if(ok(fl[i])){d[i]=0;s[i]=i;q.push(i)}const O=[1,-1,N,-N,N+1,N-1,-N+1,-N-1];while(q.length){const m=[];for(const i of q){const X=s[i]%N,Z=s[i]/N|0;for(const o of O){const j=i+o,x=j%N,z=j/N|0;if(j<0||j>=n||Math.abs(x-i%N)>1)continue;const v=Math.hypot(x-X,z-Z);if(v<d[j]-.01&&v<max){d[j]=v;s[j]=s[i];m.push(j)}}}q=m}return[d,s]};
 const[D_,S_]=near(v=>v==1,17),[Dr]=near(v=>v==3,8),[Db]=near(v=>v==2,5),Bk=new Float32Array(n),Y0=new Float32Array(n),Cp=new Float32Array(n).fill(40);
 for(let z=1;z<N-1;z++)for(let x=1;x<N-1;x++){const i=ix(x,z);if(S_[i]<0)continue;const X=S_[i]%N,Z=S_[i]/N|0,d=D_[i]||1;Bk[i]=(X-x+Z-z)/(1.414*d);Y0[i]=H0[S_[i]];if(!D_[i])continue;
  for(let k=1;k<16;k++){let hit=0;for(const q of[0,1,-1,N,-N]){const j=i-k*(N+1)-q;if(j>=0&&fl[j]){hit=1;Cp[i]=H0[j]+k*.8-.55;break}}if(hit)break}}
 const blur=(A,t)=>{for(let r=0;r<t;r++){const B=A.slice();for(let i=N+1;i<n-N-1;i++)if(D_[i]>0&&D_[i]<90)B[i]=(A[i]*2+A[i+1]+A[i-1]+A[i+N]+A[i-N])/6;A.set(B)}};blur(Bk,3);blur(Y0,3);
 for(let i=0;i<n;i++)if(!D_[i]){Bk[i]=0;Y0[i]=H0[i]}
 // where a road leaves or arrives, the land beyond belongs to the region next door
 const fr=(bossR.exits||[]).filter(q=>q.F&&q.key!='end').map(q=>[q.F,1]);if(start.in)fr.push([frameIn(start,start.in),-1]);
 return{H0,fr,lid,D:D_,Dr,Db,Bk,Y0,Cp,fl,ps,R_}}
const bi_=(A,x,z)=>{x=clamp(x-.5,0,N-2);z=clamp(z-.5,0,N-2);const a=x|0,b=z|0,u=x-a,v=z-b,i=b*N+a;return(A[i]*(1-u)+A[i+1]*u)*(1-v)+(A[i+N]*(1-u)+A[i+N+1]*u)*v};
const ledge=(h,s)=>{const q=h/s,f=Math.floor(q),r=q-f;return(f+sstep(.62,.98,r)+r*.1*(1-sstep(.62,.98,r)))*s};
const ownAt=(K,x,z)=>{let m=1;for(const[F,s]of K.fr){const[u]=uoF(F,x,z),w=(vn_(x*.3,z*.3,31)-.5)*5+u;m=Math.min(m,s>0?1-sstep(WAYOUT-5,WAYOUT+3,w):sstep(WAYOUT+1,WAYOUT+10,w))}return m};
function riseAt(K,x,z){const m=ownAt(K,x,z),h=m>0?riseAt_(K,x,z):0,v=m<=0?LAND-1:m<1?LAND-1+(h-LAND+1)*m:h,i=ix(clamp(x|0,0,N-1),clamp(z|0,0,N-1));return K.lid&&K.lid[i]?Math.max(v,bi_(K.Y0,x,z)+2,K.H0[i]+2):v}
function riseAt_(K,x,z){const{ps,R_}=K,xi=clamp(x|0,0,N-1),zi=clamp(z|0,0,N-1),i=ix(xi,zi),wob=(fbm_(x*.33,z*.33,ps+1)-.5)*1.5,D=bi_(K.D,x,z),far=D>40;
 // the low country
 const lh=sstep(.5,.85,fbm_(x*.055,z*.055,ps+5))*5.5*R_.low,rv=R_.water?Math.abs(riverAt(K,x,z)):99,land_=LAND-.3+(lh>.05?ledge(lh+wob*.25,1.35):0)*sstep(4,9,rv)*sstep(3,8,D)*sstep(3,9,bi_(K.Dr,x,z));
 if(far)return land_;const d=Math.max(0,D-.55+wob*sstep(.8,2.5,D)*.8),y0=bi_(K.Y0,x,z),bk=bi_(K.Bk,x,z),T_=R_.top[0]+R_.top[1]*sstep(.25,.75,vn_(x*.085,z*.085,ps+2));
 // behind: up. In front and at the sides: down in ledges
 const up_=y0+ledge(T_*(.5*sstep(0,.75,d)+.5*sstep(1.1,5.5,d))+wob*.5*sstep(1,3,d),R_.step),D1=7+4*vn_(x*.12,z*.12,ps+3),A=up_+(LAND-1.2-up_)*sstep(D1,D1+4.5,d);
 const w1=.5+2.4*sstep(.35,.8,vn_(x*.17,z*.17,ps+4)),q=.85+1.1*vn_(x*.2,z*.2,ps+6),dn_=y0-q-(y0-q-LAND+.6)*sstep(w1,w1+1.0,d)-.35*sstep(0,w1,d);
 const s=sstep(-.12,.42,bk)*hilly_(x,z);let h=dn_+(A-dn_)*s;const c=bi_(K.Cp,x,z);if(h>c)h=Math.max(Math.min(h,c),Math.min(h,y0-.7));
 h=h+(LAND-1-h)*(1-sstep(1.6,6,bi_(K.Dr,x,z)));const b=bi_(K.Db,x,z);if(b<3.4){const m=y0-2.3+Math.max(0,b-1.1)*1.5;if(h>m)h=m}
 if(D<.75)h=Math.min(h,y0-.55*(1-sstep(.3,.75,D)));return Math.max(h,land_)}
// one river through the low country, passing under whatever is in its way
const riverAt=(K,x,z)=>{const u=(x-z)*.7071,v=(x+z)*.7071-N*.7071;return v-(22*Math.sin(u*.031+K.ps)+9*Math.sin(u*.083+K.ps*2)+10*(K.ps%3-1))};
// ---------- what it looks like ----------
function rockArt(g,w){const f=(c,x,y,a,b)=>{for(const o of[0,-w,w]){g.fillStyle=c;g.fillRect((x+o)|0,y|0,Math.ceil(a),Math.ceil(b))}},R_=RISE[TH.rise],C=R_.rock,wv=(x,r)=>Math.round((Math.sin(x/w*TAU*2+r*2)*2.4+Math.sin(x/w*TAU*5+r)*1.4));f(C[0],0,0,w,w);if(ROCKS[R_.art])return ROCKS[R_.art](f,C,w,R_);beds_(f,C,w,wv)}
const beds_=(f,C,w,wv)=>{
 // it lies in beds, and each bed has a lit lip, a dark foot and a few cracks. Large quiet shapes: the fight is what should be busy
 const H=[62,40,74,50,84,58,66,78];for(let r=0,y=0;y<w;y+=H[r%8]*w/512,r++){const h=H[r%8]*w/512;for(let x=0;x<w;x+=2){const t=wv(x,r),n=Math.sin(x/w*TAU*2+r*4)+Math.sin(x/w*TAU*5+r);f(r%3==1?C[1]:C[0],x,y+t,2,h+5);if(n>.35)f(C[2],x,y+t,2,n>1.2?4:2);if(n<.2)f(C[3],x,y+t+h-3,2,n<-1?4:2)}
  for(let i=0;i<2;i++){let x=sr(w),q=y+wv(x,r)+4;const e=y+h*sr(.9,.5);while(q<e){f(C[3],x,q,2,3);x+=sr(3,-3);q+=3}}
  if(r%2)for(let i=0;i<2;i++){const x=sr(w),a=sr(30,14);f(C[2],x,y+h*.35,a,h*.22);f(C[1],x+a*.3,y+h*.57,a*.7,2)}}};
// the other kinds of rock. f fills a rectangle and wraps round the sides; everything has to meet itself at the edges
const ROCKS={
 // beds of rock, like a hillside, and here and there a root has come through: it leaves the stone thick, wanders down over it,
 // forks once and ends in a point. Never side by side and never from top to bottom, or it looks like a curtain
 roots(f,C,w){const k_=w/512;beds_(f,C,w,(x,r)=>Math.round((Math.sin(x/w*TAU*2+r*2)*3.4+Math.sin(x/w*TAU*5+r)*2)*Math.max(1,k_)));
  const run=(x,y,L,b,lean,ph)=>{for(let q=0;q<L;q+=2){const u=q/L,X=x+Math.sin(u*5+ph)*9*k_*(.4+u)+lean*q,W=Math.max(2,b*(1-u*.86)),Y=((y+q)%w+w)%w;f(C[3],X-2,Y,W+5,2);f(C[1],X,Y,W,2);f(C[0],X+W*.14,Y,W*.5,2);if(W>5)f(C[2],X+W*.18,Y,Math.max(2,W*.16),2)}f(C[3],x-3,((y-2)%w+w)%w,b+6,3)};
  for(let i=0;i<5;i++){const x=(i+.2+sr(.5))*w/5,y=sr(w),L=sr(210,120)*k_,b=sr(20,13)*k_,l=sr(.25,-.25),ph=sr(6);run(x,y,L,b,l,ph);run(x+b*.5,y+L*.3,L*.5,b*.5,l+(i%2?.55:-.55),ph+2)}},
 drips(f,C,w){for(let i=0;i<12;i++){const x=sr(w),y=sr(w);f(C[1],x,y,sr(60,24),sr(20,8))}for(let i=0;i<24;i++){const x=i*w/24+sr(8),b=[8,5,11,6][i%4],L=sr(w*.8,w*.3),y0=sr(w);f(C[3],x+b,y0,2,L);f(C[0],x,y0,b,L);f(C[2],x+1,y0,Math.max(2,b*.35),L-6);f(C[2],x-1,y0+L-8,b+2,7);f(C[3],x-1,y0+L-1,b+3,2)}},
 ice(f,C,w){for(let i=0;i<9;i++){const x0=i*w/9,b=w/9;for(let y=0;y<w;y+=2){const k=((y/w*3+hs(i,3))%1+1)%1,j=(k-.5)*22;f(i%3==1?C[1]:C[0],x0+j,y,b+6,2);if(k<.6)f(C[2],x0+j+3,y,k<.2?9:4,2);f(C[3],x0+j,y,2,2);if(k>.95)f(C[2],x0+j,y,b,2)}}},
 cracks(f,C,w,R_){let x=0,i=0;while(x<w){const b=Math.min(w-x,sr(34,14));let y=sr(60);const y1=y+w;while(y<y1){const h=Math.min(y1-y,sr(150,40)),c=C[[0,1,0,0,2][sr(5)|0]];f(c,x,y,b,h);f(C[2],x+2,y,b-6,2);f(C[1],x+b*.62,y+3,b*.38,h-3);f(C[3],x,y+h-2,b,3);y+=h}f(C[3],x+b-2,0,2,w);x+=b;i++}
  for(let i=0;i<4;i++){let x=sr(w),y=sr(w);for(let j=0;j<16;j++){f(j%7==3?C[3]:R_.glow,x,y%w,2,3);x+=sr(3,-3);y+=2.4}}},
 folds(f,C,w){for(let r=0;r<8;r++){const y=r*w/8,h=w/8;for(let x=0;x<w;x+=2){const t=Math.sin(x/w*TAU*2+r*1.7)*7+Math.sin(x/w*TAU*3+r)*4;f(r%3?C[0]:C[1],x,y+t,2,h+8);f(C[2],x,y+t+2,2,5);f(C[3],x,y+t+h-3,2,4);if((x+r*38)%74<2&&r%2)f(C[2],x,y+t+8,3,h-14)}}
  for(let i=0;i<5;i++){const x=sr(w),y=sr(w-20);f(C[3],x,y+2,14,7);f(C[3],x+3,y,8,11);f('#e8d8c0',x+3,y+3,8,5);f('#241c30',x+6,y+3,3,5)}},
 pages(f,C,w){for(let y=0,i=0;y<w;y+=4,i++){for(let x=0;x<w;x+=4){const n=hs(i,x>>5);f(n>.8?C[2]:n<.12?C[1]:C[0],x,y,4,4)}f(C[1],0,y+3,w,1)}for(let r=0;r<5;r++){const y=r*w/5+sr(12);f(C[3],0,y,w,2);f(C[2],0,y+2,w,3)}for(let i=0;i<9;i++){const x=sr(w),y=sr(w-20),a=sr(44,18);f(C[2],x,y,a,5);f(C[3],x,y+5,a,2);f('#241c30',x+4,y+2,a*.5,1)}},
 thin(f,C,w){for(let y=0,i=0;y<w;i++){const h=[10,5,16,4,8][i%5];for(let x=0;x<w;x+=2){const t=Math.sin(x/w*TAU*2+i*.4)*3;f([C[0],C[2],C[0],C[1],C[0]][i%5],x,y+t,2,h+2);if(Math.sin(x/w*TAU*3+i)>.1)f(C[i%3?1:3],x,y+t+h-1,2,1)}y+=h}}};
// one surface: grass where it is flat, rock where it is steep, decided pixel by pixel so that the line between them can be ragged
function riseMat(){const tx=f=>{const t=canvas(8*Q,8*Q,f);t.wrapS=t.wrapT=T.RepeatWrapping;return t},m=mat('#fff',{map:tx(floorArt),vertexColors:true}),rock=tx(rockArt),f=m.onBeforeCompile,k=m.customProgramCacheKey?.bind(m);
 m.onBeforeCompile=(s,r)=>{f?.call(m,s,r);s.uniforms.rockT={value:rock};s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float rk;varying float vRk;varying vec3 vWp;').replace('#include <begin_vertex>','#include <begin_vertex>\nvRk=rk;vWp=position;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D rockT;varying float vRk;varying vec3 vWp;').replace('#include <map_fragment>',`float u_=floor((vWp.x-vWp.z)*5.);float tuft=fract(sin(u_*12.9898)*43758.5)*${/last|frozen|flats/.test(TH.k)?'.05':'.16'}+sin(vWp.x*2.1+vWp.z*1.3)*.05;float rc=step(.5+tuft,vRk);
  vec4 tg=texture2D(map,vec2(vWp.x,-vWp.z)/8.),tr=texture2D(rockT,vec2((vWp.x-vWp.z)/8.,vWp.y/8.));float lip=step(.5+tuft-.13,vRk)*(1.-rc);diffuseColor*=mix(tg*(1.-.3*lip),tr,rc);`)};m.customProgramCacheKey=()=>(k?.()||'')+'rise'+(TH.k=='last'||TH.k=='frozen'||TH.k=='flats'?'s':'');m.addEventListener('dispose',()=>rock.dispose());return unlit_(m)}
const RSD_=2,RWD_=N*RSD_+1,CH_=30;
function riseChunk(F,K,cx,cz){const G_=F.riseG,Y=F.riseY,key=cx+','+cz,old=F.riseC.get(key);if(old){G_.remove(old);old.geometry.dispose();F.riseC.delete(key)}
 const dim=K.R_.dim||1,tn=K.R_.tint||[1,1,1],w=CH_*RSD_+1,pos=[],nr=[],uv=[],rk=[],col=[],idx=[],at=(a,b)=>Y[clamp(b,0,RWD_-1)*RWD_+clamp(a,0,RWD_-1)];let any=0;
 for(let b=0;b<w;b++)for(let a=0;a<w;a++){const X=cx*RSD_+a,Z=cz*RSD_+b,y=at(X,Z),l=(at(X-1,Z)-at(X+1,Z))*RSD_/2,m=(at(X,Z-1)-at(X,Z+1))*RSD_/2,q=Math.hypot(l,1,m),x=X/RSD_,z=Z/RSD_;pos.push(x,y,z);nr.push(l/q,1/q,m/q);uv.push(0,0);
  const st=Math.max(Math.hypot(l,m),Math.hypot(at(X+1,Z+1)-at(X-1,Z-1),0)*.7);rk.push(clamp((st-.35)/1.3,0,1));const t=clamp((y-LAND)/-LAND,0,1.6),n=vn_(x*.16,z*.16,K.ps+9),v=sstep(.62,.7,n)*.1-sstep(.36,.3,n)*.1,k=(1+v)*(.84+.14*Math.min(1.2,t));const lo_=(1-sstep(.15,.7,t))*(1-rk[rk.length-1]);col.push(k*(1+.03*t)*(1+(tn[0]-1)*lo_),k*(1+(tn[1]-1)*lo_),k*(.96+(tn[2]-1)*lo_));if(dim<1){const e=1-(1-dim)*(1-rk[rk.length-1]);for(let q=1;q<4;q++)col[col.length-q]*=e}}
 for(let b=0;b<w-1;b++)for(let a=0;a<w-1;a++){const i=b*w+a,X=cx+a/RSD_|0,Z=cz+b/RSD_|0,j=ix(X,Z),y=[pos[i*3+1],pos[i*3+4],pos[(i+w)*3+1],pos[(i+w)*3+4]],hi=Math.max(...y);if(hi<LAND+.02)continue;if(K.fl[j]==1&&!K.D[j+1]&&!K.D[j-1]&&!K.D[j+N]&&!K.D[j-N]&&hi<K.Y0[j]-.1)continue;any=1;
  // split along the shorter diagonal, or the ledges come out as saw teeth
  if(Math.abs(y[0]-y[3])<Math.abs(y[1]-y[2]))idx.push(i,i+w,i+w+1,i,i+w+1,i+1);else idx.push(i,i+w,i+1,i+1,i+w,i+w+1)}
 if(!any)return;const g=new T.BufferGeometry(),A=(n,v,k)=>g.setAttribute(n,new T.Float32BufferAttribute(v,k));A('position',pos,3);A('normal',nr,3);A('uv',uv,2);A('rk',rk,1);A('color',col,3);g.setIndex(idx);const m=new T.Mesh(g,F.riseM);m.castShadow=m.receiveShadow=true;g.computeBoundingSphere();G_.add(m);F.riseC.set(key,m)}
function riseMesh(F,K){F.riseG=new T.Group();F.riseC=new Map();F.riseM=riseMat();const Y=F.riseY=new Float32Array(RWD_*RWD_);for(let b=0;b<RWD_;b++)for(let a=0;a<RWD_;a++)Y[b*RWD_+a]=riseAt(K,a/RSD_,b/RSD_);for(let z=0;z<N;z+=CH_)for(let x=0;x<N;x+=CH_)riseChunk(F,K,x,z);level.add(F.riseG)}
const riseY=(F,x,z)=>{const W_=N*2+1,a=clamp(x*2,0,W_-2),b=clamp(z*2,0,W_-2),i=a|0,j=b|0,u=a-i,v=b-j,Y=F.riseY,k=j*W_+i;return(Y[k]*(1-u)+Y[k+1]*u)*(1-v)+(Y[k+W_]*(1-u)+Y[k+W_+1]*u)*v};
const riseFlat=(F,x,z,r)=>{let a=99,b=-99;for(const[p,q]of[[0,0],[r,0],[-r,0],[0,r],[0,-r]]){const y=riseY(F,x+p,z+q);a=Math.min(a,y);b=Math.max(b,y)}return b-a<.5?a:null};
// a thing on the hill. What stands inside a region is lifted by the height of its floor when it is drawn, so that is taken off first
const fixAt_=(p,x,y,z,ry,s,c)=>{const h=h1_(x,z);let v=y-h;if(v<=-2.7)v=y<=-2.7?y:-2.69;fix(p,x,v,z,ry,s,0,0,c||norm1);fixed[fixed.length-1].rise=1};
// woods have great trees round the back where open country has hills: four times as tall as the others, with roots you could sleep between
const greatB=(crown,bark,dark,o={})=>grp(g=>{const b=mat(bark),d=mat(dark),H=o.h||3.7,w=o.w||1;mesh(lathe([1.15*w,-.6],[.86*w,.1],[.62*w,.6],[.5*w,1.5],[.45*w,H*.7],[.56*w,H]),b,0,0,0,g);
 for(let i=0;i<8;i++){const a=i/8*TAU+hs(i,2)*.4,L=1.5+hs(i,3)*.8,q=mesh(cone(.27*w,L,6),i%2?b:d,Math.sin(a)*(.55*w+L*.28),.16,Math.cos(a)*(.55*w+L*.28),g);q.rotation.order='YXZ';q.rotation.set(1.28,a,0);q.scale.z=1.5}
 for(let i=0;i<7;i++){const a=i*2.4,y=.5+i*.45,q=mesh(cyl(.035,.06,1.5+hs(i,5),4),d,Math.sin(a)*.5*w,y+.5,Math.cos(a)*.5*w,g);q.rotation.z=Math.sin(a)*.12}
 const L=o.L||[[0,.0,0,1.55],[1.15,-.35,.35,1.2],[-1.1,-.2,.5,1.25],[.35,-.45,-1.1,1.2],[-.55,-.3,-.95,1.15],[.2,-.75,1.15,1.1]];
 for(const[x,y,z,k]of L){const len=Math.hypot(x,z);if(len>.2){const q=mesh(cyl(.14*w,.26*w,len*1.5,7),b,x*.5,H-.45+y*.3,z*.5,g);q.rotation.order='YXZ';q.rotation.set(1.05,Math.atan2(x,z),0)}const c=crown();if(o.bare){c.position.set(x*.62,H-.15+y*.5,z*.62);c.rotation.order='YXZ';c.rotation.set(len>.2?.55:0,Math.atan2(x,z),0);c.scale.setScalar(k*.95)}else{c.position.set(x,H-.7+y,z);c.scale.setScalar(k);c.rotation.y=x*5+z*3}g.add(c)}});
{const few=(k,g,c=1)=>{SCEN[k]=bake(g,26);SCH[k]=6.3;if(typeof SCENS!='undefined')SCENS.add(SCEN[k])};
 few('gr_amber',greatB(()=>oakB(['#8a3a18','#b8601e','#e09a30'],'#4c382c'),'#6a4636','#46302a'));few('gr_burnt',greatB(()=>bareB('#1c1618'),'#2a2022','#171214',{h:3.3,bare:1}));
 few('gr_marsh',greatB(()=>bareB('#4a443c'),'#4e463a','#383229',{h:2.9,w:1.15,bare:1}));few('gr_home',greatB(()=>oakB(['#17131c','#241d28','#3a2c36'],'#3a2c30'),'#3a2c30','#241c20'));
 few('gr_hollow',greatB(()=>oakB(['#1c2c3c','#24384a','#2e4a58'],'#2e2a3c'),'#3a3450','#282438',{w:1.1}))}
function riseDress(F,K){const L=TH.leaf,lc=new T.Color(L[2]),lf=new T.Color(L[3]),lt=DRESS[TH.k].tree?new T.Color(DRESS[TH.k].tree):norm1,bc=new T.Color(DRESS[TH.k].bush),used=new Map(),far_=(x,z,r)=>{const a=x>>2,b=z>>2;for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(const q of used.get((a+i)*99+b+j)||[])if(Math.hypot(q[0]-x,q[1]-z)<r+q[2])return false;return true},take=(x,z,r)=>{const k=(x>>2)*99+(z>>2);used.has(k)||used.set(k,[]);used.get(k).push([x,z,r])};
 const R_=K.R_,stC=R_.stC?new T.Color(R_.stC):null,rv_=(x,z)=>R_.water?Math.abs(riverAt(K,x,z)):99,big=k=>/cott|mill|sunk|steep|ruin|glassh|marq|boatw|town/.test(k),stoneP=PROP[R_.stone||'mossrock'],sm=TH.decor.map(k=>PROP[k]).filter(p=>SMALL.has(p)),mt=k=>k==TH.tree||k=='trees'||k=='poplar'?lt:norm1,D=(x,z)=>K.D[ix(x|0,z|0)],cap=(x,z)=>bi_(K.Cp,x,z),secN=(x,z)=>sec&&Math.hypot(x-secAt()[0],z-secAt()[1])<2.4;
 const nearC=[];for(let i=0;i<N*N;i++){const x=i%N,z=i/N|0;if(K.D[i]>=1&&K.D[i]<13&&K.Dr[i]>=4&&K.Db[i]>=2&&x>EDGE-8&&z>EDGE-8&&x<N-EDGE+8&&z<N-EDGE+8)nearC.push(i)}const NC=nearC.length,cel=()=>{const i=nearC[Math.random()*NC|0];return[i%N+Math.random(),(i/N|0)+Math.random()]};
 if(R_.great){const H=SCH[R_.great];for(let g=0,c=0;g<5200&&c<30;g++){const[x,z]=cel(),d=D(x,z),i=ix(x|0,z|0);if(d<1.7||d>9||K.Bk[i]<.12||K.Dr[i]<5||K.Db[i]<4||secN(x,z)||rv_(x,z)<4.5||ownAt(K,x,z)<.98)continue;const s=rnd(1.18,.82),y=riseFlat(F,x,z,.8);if(y==null||y+H*s*.93>cap(x,z)||!far_(x,z,2.15*s))continue;take(x,z,2.15*s);c++;fixAt_(SCEN[R_.great],x,y-.12,z,rnd(TAU),s,norm1)}}
 // on the ledges: trees in stands, bushes along the lips, a few big stones. The size of the thing counts too, so that nothing is hidden
 for(let g=0;g<NC*.62;g++){const[x,z]=cel(),d=D(x,z);if(d<1.3||K.Db[ix(x|0,z|0)]<3||secN(x,z))continue;const y=riseFlat(F,x,z,.55);if(y==null||y<LAND+.7)continue;const wd=vn_(x*.12,z*.12,K.ps+11),c=cap(x,z);
  if(wd>.44&&y+2.7<c&&far_(x,z,1.05)){const k=TH.k=='hill'&&vn_(x*.3,z*.3,3)>.66?'poplar':R_.wood[0];fixAt_(SCEN[k],x,y-.05,z,rnd(TAU),rnd(1.12,.78),mt(k));take(x,z,1.05)}
  else if(Math.random()<.34&&y+1<c&&far_(x,z,.6)){fixAt_(PROP.bush,x,y-.04,z,rnd(TAU),rnd(1.3,.8),bc);take(x,z,.6)}
  else if(Math.random()<.1&&y+1<c&&far_(x,z,.7)){fixAt_(stoneP,x,y-.1,z,rnd(TAU),rnd(1.3,.7),stC);take(x,z,.7)}
  else if(Math.random()<.4&&sm.length)fixAt_(pick(sm),x,y,z,rnd(TAU),rnd(.9,.6))}
 // where a ledge ends, something green hangs over it, here and there
 if(R_.hang)for(let g=0;g<NC*1.3;g++){const[x,z]=cel(),d=D(x,z);if(secN(x,z))continue;const y=riseY(F,x,z),f=riseY(F,x+.45,z+.45);if(y-f<.55||y-f>2.6||riseY(F,x-.35,z-.35)-y>.25||y<LAND+.8||vn_(x*.35,z*.35,K.ps+13)<.47||y+.5>cap(x,z)&&d>1.5)continue;fixAt_(PROP.leaf,x+.1,y-.08,z+.1,rnd(TAU),[rnd(.72,.5),rnd(.6,.4),rnd(.72,.5)],Math.random()<.35?lf:lc)}
 // the low country is in patches: woods, hayfields with a hedge round them, and here and there a hamlet
 const zone=(x,z)=>{const a=vn_(x*.052,z*.052,K.ps+21),b=vn_(x*.07,z*.07,K.ps+25);return a>.56?'wood':a<.33&&b<.5?'town':b>.6?'hay':''};
 for(let g=0,c=0;g<17000&&c<1150;g++){const x=rnd(N-3,3),z=rnd(N-3,3);if(D(x,z)<3||K.Dr[ix(x|0,z|0)]<4||rv_(x,z)<3.6)continue;if(D(x,z)>60&&!F.near_(x,z))continue;const y=riseFlat(F,x,z,.7);if(y==null||y>LAND+4.6)continue;const zn=zone(x,z),u=Math.random();let k,r,s=rnd(1.2,.82);
  if(zn=='wood'){k=pick(R_.wood);r=big(k)?2.3:.98}else if(zn=='town'){k=u<(R_.fairy||.24)?pick(R_.town):u<.25?R_.mill:0;r=k&&big(k)?2.3:1.15}else if(zn=='hay'){k=u<.1?R_.hay:0;r=1.7;s=k=='bale'?1:s}else{k=u<.05?R_.wood[0]:u<.06?pick(R_.town):0;r=1.6}
  if(!k||!far_(x,z,r*s))continue;const top=(SCH[k]||2.6)*s;if(y+top>cap(x,z))continue;take(x,z,r*s);c++;fixAt_(SCEN[k],x,y-.04,z,r>2?pick([0,0,1.57]):rnd(TAU),s,mt(k))}
 // hedges between the fields
 if(R_.hang&&R_.hay=='bale')for(let a=8;a<N-8;a+=1)for(let b=8;b<N-8;b+=1){if(a%13&&b%13||D(a,b)<3||zone(a,b)!='hay')continue;const x=a+.5,z=b+.5,y=riseFlat(F,x,z,.4);if(y==null||y>LAND+2||rv_(x,z)<3||!far_(x,z,.6)||hs(a,b,4)<.16)continue;fixAt_(PROP.leaf,x,y+.12,z,hs(a,b)*6,[.78,.62,.78],lc)}
 // rocks and roots at the foot and the lip of the banks in front
 for(let z=EDGE-4;z<N-EDGE+4;z++)for(let x=EDGE-4;x<N-EDGE+4;x++){const i=ix(x,z);if(K.D[i]<1||K.D[i]>1.5||K.Bk[i]>-.25||K.Dr[i]<4||K.Db[i]<3||hs(x,z,6)>.17)continue;const X=x+.5+K.Bk[i]*-.35,Z=z+.5+K.Bk[i]*-.35,y=riseY(F,X,Z);fixAt_(hs(x,z,7)<.6?stoneP:PROP.bush,X,y-.15,Z,hs(x,z)*6,.8+.6*hs(z,x),hs(x,z,7)<.6?stC:bc)}}
// ---------- the river ----------
function riseWater(F,K){const c=K.R_.water,U=[],W0=3.1;for(const[w,y,col]of[[W0+1.0,.012,K.R_.sand],[W0,.02,c[0]],[W0-1.5,.028,c[1]]]){const q=quads();for(let u=-170;u<170;u+=1.5){const e=(u_,s)=>{const wob=(vn_(u_*.4,s*9,w)-.5)*(col==c[1]?2.6:1.1),v0=N*.7071+22*Math.sin(u_*.031+K.ps)+9*Math.sin(u_*.083+K.ps*2)+10*(K.ps%3-1)+s*(w+wob)*(col==c[1]?.62:.72);const m=Math.sqrt(ownAt(K,(v0+u_)*.7071,(v0-u_)*.7071)),v1=v0-s*(w+wob)*(col==c[1]?.62:.72)*(1-m);return[(v1+u_)*.7071,LAND+y,(v1-u_)*.7071]},a=e(u,-1),b=e(u,1),d=e(u+1.5,1),g=e(u+1.5,-1);q.add(a,g,d,b,[0,1,0],[[0,0],[1,0],[1,1],[0,1]])}const m=new T.MeshBasicMaterial({color:col,side:T.DoubleSide}),o=q.mesh(m);o.castShadow=o.receiveShadow=false;o.layers.set(1);level.add(o)}}
// ---------- the cave ----------
const rockG=(r,sq,s)=>{const g=new T.IcosahedronGeometry(r,0),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=.8+.4*hs(Math.round(x*50/r),Math.round(y*50/r),Math.round(z*50/r)+s);p.setXYZ(i,x*k,y*k*sq,z*k)}g.computeVertexNormals();return g};
{const c=RISE.hill.rock,a=mat('#fff'),b=mat('#e8e8e8'),d=mat('#cfcfcf');
 for(const m of[a,b,d])m.flatShading=true;
 PROP.cavein=bake(grp(g=>{for(const[r,q,x,y,z,m]of[[1.0,.95,-.62,.45,-.3,a],[1.05,.9,.6,.5,-.34,d],[.6,.8,-.05,.3,.25,b],[.95,.9,-.1,1.35,-.5,a],[.7,.8,.75,1.45,-.5,b],[.6,.8,-.85,1.6,-.55,d],[.3,.8,1.0,.15,.35,a]])mesh(rockG(r,q,x*9|0),m,x,y,z,g)}),4);
 PROP.cavemouth=bake(grp(g=>{for(const[r,q,x,y,z,m]of[[.72,1.15,-1.5,.5,0,a],[.66,1.2,-1.45,1.6,-.05,d],[.74,1.1,1.5,.5,0,d],[.66,1.2,1.48,1.65,-.05,a],[.72,.72,-.95,2.55,-.05,a],[.8,.62,0,2.86,0,b],[.7,.74,.98,2.55,-.05,d],[.34,.8,-1.9,.2,.6,b],[.4,.8,1.95,.2,.55,a]])mesh(rockG(r,q,x*7|0),m,x,y,z,g)}),4);LIVE_.push('cavein');DECOR.push('cavemouth')}
const rockC=()=>rockC.k==TH.rise?rockC.c:(rockC.k=TH.rise,rockC.c=new T.Color(RISE[TH.rise].rock[0]).lerp(new T.Color(RISE[TH.rise].rock[2]),TH.k=='frozen'?0:.2));
const caveAt=()=>{const l=sec.l,k=.55;return[sec.x-l.dx*k,sec.z-l.dz*k,l.dx?Math.PI/2:0]};
{const d0=drawCover;drawCover=function(t){if(!sec||!rising()&&!sec.front)return d0(t);const dt=sec.lt?Math.min(.05,t-sec.lt):0;sec.lt=t;if(sec.open)sec.t+=dt;if(sec.open&&sec.t>.9||Math.abs(sec.x-me.x)>32||Math.abs(sec.z-me.z)>32)return;sec.sh=Math.max(0,(sec.sh||0)-dt);if(sec.front)return frontStep(dt);const k=sec.open?1-clamp(sec.t/.5,0,1):1,w=sec.sh*.22*Math.sin(t*60),[x,z,r]=caveAt();if(k>0)put(PROP.cavein,x+w,-1.6*(1-k),z,r,[1.12,1.12*(.4+.6*k),1.12],0,0,rockC());
  // it gives itself away to somebody who stands still: there is a draught, and grit comes down
  if(!sec.open&&!panel&&Math.random()<dt*2.4&&Math.hypot(sec.x-me.x,sec.z-me.z)<12)spray(x+rnd(.8,-.8),2.4,z+rnd(.8,-.8),pick(Math.random()<.4?TH.leaf:RISE[TH.rise].rock),2,1,.13,.5)};
 const o0=openSecret;openSecret=function(quiet){const was=sec.open;o0(quiet);if(!was&&sec.front)return frontOpen(quiet);const F=riseF();if(was||!F?.riseK)return;if(!quiet)for(let i=0;i<5;i++)spray(sec.x+rnd(1,-1),rnd(2.4,.3),sec.z+rnd(1,-1),pick(RISE[TH.rise].rock),10,5,.2,1);riseOpen(F)}}
function riseOpen(F){const K=F.riseK=riseField(F,1),r=sec.b,x0=clamp(r.x-16,0,N-1),z0=clamp(r.z-16,0,N-1),x1=clamp(r.x+r.w+16,0,N-1),z1=clamp(r.z+r.d+16,0,N-1),Y=F.riseY,O=Y.slice();for(let b=z0*RSD_;b<=z1*RSD_;b++)for(let a=x0*RSD_;a<=x1*RSD_;a++)Y[b*RWD_+a]=riseAt(K,a/RSD_,b/RSD_);
 for(let z=0;z<N;z+=CH_)for(let x=0;x<N;x+=CH_)if(x<=x1&&x+CH_>=x0&&z<=z1&&z+CH_>=z0)riseChunk(F,K,x,z);const N_=F.riseY;for(let i=fixed.length-1;i>=0;i--){const f=fixed[i];if(!f.rise||f[1]<x0||f[1]>x1||f[3]<z0||f[3]>z1)continue;F.riseY=O;const a=riseY(F,f[1],f[3]);F.riseY=N_;if(Math.abs(a-riseY(F,f[1],f[3]))>.12)fixed.splice(i,1)}
 // no turf grows in there: bare earth, and what likes the dark
 for(let i=fixed.length-1;i>=0;i--){const f=fixed[i];if(SMALL.has(f[0])&&inRoom(r,f[1],f[3],.6))fixed.splice(i,1)}
 {const w=r.w+4,h=r.d+4,t=canvas(w*Q,h*Q,(g,W,H)=>{const C=RISE[TH.rise].rock;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const X=x/Q-2+r.x,Z=y/Q-2+r.z,i=ix(clamp(X|0,0,N-1),clamp(Z|0,0,N-1));let d=99;for(let a=-2;a<3;a++)for(let b=-2;b<3;b++){const j=i+a+b*N,q=j%N,p=j/N|0,own=M[j]&&q>=r.x&&p>=r.z&&q<r.x+r.w&&p<r.z+r.d;if(!own)d=Math.min(d,Math.hypot(Math.max(q-X,0,X-q-1),Math.max(p-Z,0,Z-p-1)))}const n=vn_(X*1.3,Z*1.3,2)*.5+hs(x>>1,y>>1)*.12;if(d<.12+n)continue;const v=hs(x>>1,y>>1,4),u=vn_(X*.8,Z*.8,6);g.fillStyle=v>.975?C[2]:v<.03?C[3]:u>.62||d<.3+n?C[1]:C[0];g.fillRect(x,y,1,1)}}),
  m=nigh_(mat('#fff',{map:t,alphaTest:.5}),.05),o=new T.Mesh(new T.PlaneGeometry(w,h),m);o.rotation.x=-Math.PI/2;o.position.set(r.x-2+w/2,h1_(r.cx,r.cz)+.012,r.z-2+h/2);o.receiveShadow=true;level.add(o)}
 seeded(P.seed+9,()=>{for(let i=0;i<14;i++){const a=rnd(TAU),x=r.cx+Math.cos(a)*(r.w/2-1),z=r.cz+Math.sin(a)*(r.d/2-1);if(inRoom(r,x,z,-.7))fix(i%3?PROP.shroom:PROP.bones,x,0,z,rnd(TAU),rnd(1,.6))}});
 const[x,z,ry]=caveAt();fixAt_(PROP.cavemouth,x,h1_(sec.x,sec.z)-.1,z,ry,1,rockC());fixAt=-9}
// ---------- all of it ----------
function riseBuild(F){const f0=seeded;seeded(P.seed*3+P.floor*41,()=>{const K=F.riseK=riseField(F,sec&&sec.open);F.near_=(x,z)=>x>EDGE-14&&z>EDGE-14&&x<N-EDGE+14&&z<N-EDGE+14;riseMesh(F,K);if(K.R_.water)riseWater(F,K);riseDress(F,K)})}
{const b0=buildFloor;buildFloor=function(f,key,dir){b0(f,key,dir);if(sec)sec.front=0;const hv=HVo;HVo=null;if(rising())riseBuild(riseF());else if(built()&&sec)frontBuild();HVo=hv;fixAt=-9}}
// ---------- in town ----------
// Where everything is built there are no hills. The hidden place is a house like the others, with a door that somebody has boarded up
{const d=mat('#6a4a34'),e=mat('#4a3226'),l=mat('#c8a878'),n=mat('#2a2030');PROP.boarded=bake(grp(g=>{bx(n,0,1.02,0,1.36,2.04,.1,g);bx(e,-.72,1.05,.05,.16,2.1,.2,g);bx(e,.72,1.05,.05,.16,2.1,.2,g);bx(e,0,2.12,.05,1.64,.18,.22,g);for(let i=0;i<4;i++)bx(d,-.48+i*.32,1,.08,.29,1.98,.07,g);for(const[y,r]of[[.62,.16],[1.12,-.2],[1.6,.1]]){const o=bx(l,0,y,.17,1.62,.2,.07,g);if(o)o.rotation.z=r}}),4);LIVE_.push('boarded')}
function frontBuild(){const b=sec.b,l=sec.l,g=new T.Group(),y0=h1_(b.cx,b.cz),x0=b.x-1.05,z0=b.z-1.05,x1=b.x+b.w+1.05,z1=b.z+b.d+1.05,W=quads(),C=quads(),[sx,sz]=secAt(),yd=h1_(sx-l.dx*1.2,sz-l.dz*1.2),H=WH;
 const wall=(ax,az,bx_,bz,y,n)=>{const u=(ax-az)/8,w=(bx_-bz)/8;W.add([ax,y-.4,az],[bx_,y-.4,bz],[bx_,y+H,bz],[ax,y+H,az],n,[[u,0],[w,0],[w,1],[u,1]])},flat=(a,c,p,q,y)=>C.add([a,y,c],[a,y,q],[p,y,q],[p,y,c],[0,1,0],[[a/2,c/2],[a/2,q/2],[p/2,q/2],[p/2,c/2]]);
 wall(x1,z1,x1,z0,y0,[1,0,0]);wall(x0,z1,x1,z1,y0,[0,0,1]);flat(x0,z0,x1,z1,y0+H);
 // the piece of wall the door is in
 const fx=sec.a.x-.02,fz=sec.a.z-.02;if(l.dx){wall(fx,sz+1.5,fx,sz-1.5,yd,[1,0,0]);flat(fx-1.1,sz-1.5,fx,sz+1.5,yd+H)}else{wall(sx-1.5,fz,sx+1.5,fz,yd,[0,0,1]);flat(sx-1.5,fz-1.1,sx+1.5,fz,yd+H)}
 const tx=(f,h)=>{const t=canvas(8*Q,h,f);t.wrapS=t.wrapT=T.RepeatWrapping;return t},ct=canvas(2*Q,2*Q,capArt);ct.wrapS=ct.wrapT=T.RepeatWrapping;g.add(W.mesh(unlit_(mat('#fff',{map:tx(wallArt,WH*Q)}))),C.mesh(unlit_(mat('#fff',{map:ct}))));
 // roofs, or whatever else stands on the walls here
 const P_=[],tint=new T.Color(TH.cap),house=TH.top=='roof';if(!house)for(let z=0;z<b.d+2;z++)for(let x=0;x<b.w+2;x++)if((x+z)%2==0&&hs(x,z,b.x)<.3)P_.push([b.x-.5+x,y0+H,b.z-.5+z]);
 // three long roofs side by side, like the houses down in the town
 if(house){const R=quads(),n=3,e=.28,dz=(z1-z0)/n,Y=y0+H-.05;for(let i=0;i<n;i++){const a=z0+i*dz-(i?0:e),c=z0+(i+1)*dz+(i==n-1?e:0),m=(a+c)/2,h=1.75+.3*hs(i,b.x),X0=x0-e+hs(i,b.z)*.8,X1=x1+e,L=Math.hypot(m-a,h),ny=(m-a)/L,nz=h/L;R.add([X0,Y,c],[X1,Y,c],[X1,Y+h,m],[X0,Y+h,m],[0,ny,nz],[[X0/4,0],[X1/4,0],[X1/4,L/4],[X0/4,L/4]]);R.add([X1,Y,a],[X0,Y,a],[X0,Y+h,m],[X1,Y+h,m],[0,ny,-nz],[[X1/4,0],[X0/4,0],[X0/4,L/4],[X1/4,L/4]]);const g1=quads();g1.add([X1-.3,Y,c],[X1-.3,Y,a],[X1-.3,Y+h,m],[X1-.3,Y+h,m],[1,0,0],[[0,0],[1,0],[.5,1],[.5,1]]);g.add(g1.mesh(mat(TH.k=='day'?'#d8c8a4':'#6a6078')));for(let j=0;j<2;j++){const q=mesh(box,mat(TH.stone[1]),X0+2+j*5+hs(i,j)*2.4,Y+h+.1,m+(j?.5:-.5),g);q.scale.set(.55,1.5,.55);mesh(box,mat(TH.stone[2]),q.position.x,Y+h+.88,q.position.z,g).scale.set(.7,.14,.7)}}
  const t=canvas(4*Q,4*Q,(k,w)=>{k.fillStyle=TH.cap;k.fillRect(0,0,w,w);const dk=new T.Color(TH.cap).multiplyScalar(.62).getStyle(),lt=new T.Color(TH.cap).multiplyScalar(1.3).getStyle();for(let y=0,i=0;y<w;y+=8,i++){k.fillStyle=dk;k.fillRect(0,y,w,2);for(let x=i%2*5;x<w;x+=10){k.fillRect(x,y,1,8);if(hs(x,y)>.8){k.fillStyle=lt;k.fillRect(x+2,y+3,7,4);k.fillStyle=dk}}}});t.wrapS=t.wrapT=T.RepeatWrapping;const o=R.mesh(mat('#fff',{map:t}));g.add(o)}
 for(const o of[-1,1])P_.push(l.dx?[fx-.5,yd+H,sz+o]:[sx+o,yd+H,fz-.5]);const top=PROP[TH.top],D_=new T.Object3D();
 for(const m of top){if(!m.isInstancedMesh)continue;const q=new T.InstancedMesh(m.geometry.clone(),m.material.clone(),P_.length);P_.forEach((p,i)=>{D_.position.set(...p);D_.rotation.set(0,TH.top=='roof'?0:hs(p[0],p[2])*TAU,0);D_.scale.setScalar(.94+.16*hs(p[2],p[0]));D_.updateMatrix();q.setMatrixAt(i,D_.matrix);q.setColorAt(i,tint)});q.castShadow=q.receiveShadow=true;q.frustumCulled=false;g.add(q)}
 g.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true});level.add(g);sec.front={g,x:l.dx?fx+.06:sx,z:l.dx?sz:fz+.06,ry:l.dx?Math.PI/2:0}}
function frontOpen(quiet){const f=sec.front;if(quiet){f.g.parent?.remove(f.g);f.gone=1;return}for(let i=0;i<14;i++)spray(sec.x-sec.l.dx+rnd(1.6,-1.6),rnd(2.4,.2),sec.z-sec.l.dz+rnd(1.6,-1.6),pick(TH.stone),9,5,.22,1)}
function frontStep(dt){const f=sec.front;if(f.gone)return;if(sec.open){f.g.position.y=-Math.pow(sec.t/.62,2)*5;if(Math.random()<dt*50)spray(rnd(sec.b.x+sec.b.w,sec.b.x),.4,rnd(sec.b.z+sec.b.d,sec.b.z),pick(TH.stone),5,4,.24,1.1);if(sec.t>.62){f.g.parent?.remove(f.g);f.g.traverse(o=>o.geometry?.dispose());f.gone=1}return}
 const w=sec.sh*.12*Math.sin(time*60);put(PROP.boarded,f.x+(sec.l.dx?0:w),0,f.z+(sec.l.dx?w:0),f.ry,1,0,0,norm1);if(!panel&&Math.random()<dt*1.6&&Math.hypot(sec.x-me.x,sec.z-me.z)<12)spray(f.x,rnd(1.8,.3),f.z,'#c8b8a0',1,1,.1,.7)}
