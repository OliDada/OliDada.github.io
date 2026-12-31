// Tallow: the country a region lies in. One height map round every clearing: behind it the ground climbs in ledges, in front it steps down,
// and further off it lies in low hills. It is never so high that it hides ground you can stand on. Only for regions with `rise` (RISE).
// A hidden clearing is a cave: it lies under the hill until somebody opens it, and then that part of the hill is built again without its lid.
// Nothing here may use Math.random except through the region's seed: a saved region has to grow back the same.
const RISE={hill:{rock:['#8c6a4c','#7a5840','#a07c58','#5e4334'],rim:'#c8a878',step:1.75,top:[3.0,3.6],water:['#4484a4','#84bccc','#c0cacc'],sand:'#dbb27c',haze:'#b8c094',hz:.29}};
const rising=()=>!!(TH.rise&&RISE[TH.rise]);TH_rise_:{for(const k in RISE)if(WORLD[k])Object.assign(WORLD[k],{rise:k,haze:RISE[k].haze,hz:RISE[k].hz})}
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
 return{fr,lid,D:D_,Dr,Db,Bk,Y0,Cp,fl,ps,R_}}
const bi_=(A,x,z)=>{x=clamp(x-.5,0,N-2);z=clamp(z-.5,0,N-2);const a=x|0,b=z|0,u=x-a,v=z-b,i=b*N+a;return(A[i]*(1-u)+A[i+1]*u)*(1-v)+(A[i+N]*(1-u)+A[i+N+1]*u)*v};
const ledge=(h,s)=>{const q=h/s,f=Math.floor(q),r=q-f;return(f+sstep(.62,.98,r)+r*.1*(1-sstep(.62,.98,r)))*s};
const ownAt=(K,x,z)=>{let m=1;for(const[F,s]of K.fr){const[u]=uoF(F,x,z),w=(vn_(x*.3,z*.3,31)-.5)*5+u;m=Math.min(m,s>0?1-sstep(WAYOUT-5,WAYOUT+3,w):sstep(WAYOUT+1,WAYOUT+10,w))}return m};
function riseAt(K,x,z){const m=ownAt(K,x,z);if(m<=0)return LAND-1;const h=riseAt_(K,x,z);return m<1?LAND-1+(h-LAND+1)*m:h}
function riseAt_(K,x,z){const{ps,R_}=K,xi=clamp(x|0,0,N-1),zi=clamp(z|0,0,N-1),i=ix(xi,zi),wob=(fbm_(x*.33,z*.33,ps+1)-.5)*1.5,D=bi_(K.D,x,z),far=D>40;
 // the low country
 const lh=sstep(.5,.85,fbm_(x*.055,z*.055,ps+5))*5.5,rv=Math.abs(riverAt(K,x,z)),land_=LAND+(lh>.05?ledge(lh+wob*.25,1.35):0)*sstep(4,9,rv)*sstep(3,8,D)*sstep(3,9,bi_(K.Dr,x,z));
 if(far)return land_-.03;const d=Math.max(0,D-.55+wob*sstep(.8,2.5,D)*.8),y0=bi_(K.Y0,x,z),bk=bi_(K.Bk,x,z),T_=R_.top[0]+R_.top[1]*sstep(.25,.75,vn_(x*.085,z*.085,ps+2));
 // behind: up. In front and at the sides: down in ledges
 const up_=y0+ledge(T_*(.5*sstep(0,.75,d)+.5*sstep(1.1,5.5,d))+wob*.5*sstep(1,3,d),R_.step),D1=7+4*vn_(x*.12,z*.12,ps+3),A=up_+(LAND-1.2-up_)*sstep(D1,D1+4.5,d);
 const w1=.5+2.4*sstep(.35,.8,vn_(x*.17,z*.17,ps+4)),q=.85+1.1*vn_(x*.2,z*.2,ps+6),dn_=y0-q-(y0-q-LAND+.6)*sstep(w1,w1+1.0,d)-.35*sstep(0,w1,d);
 const s=sstep(-.12,.42,bk);let h=dn_+(A-dn_)*s;const c=bi_(K.Cp,x,z);if(h>c)h=Math.max(Math.min(h,c),Math.min(h,y0-.7));
 h=h+(LAND-1-h)*(1-sstep(1.6,6,bi_(K.Dr,x,z)));const b=bi_(K.Db,x,z);if(b<3.4){const m=y0-2.3+Math.max(0,b-1.1)*1.5;if(h>m)h=m}
 if(D<.75)h=Math.min(h,y0-.55*(1-sstep(.3,.75,D)));if(K.lid&&K.lid[i])h=Math.max(h,y0+2);return Math.max(h,land_-(h<LAND?.03:0))}
// one river through the low country, passing under whatever is in its way
const riverAt=(K,x,z)=>{const u=(x-z)*.7071,v=(x+z)*.7071-N*.7071;return v-(22*Math.sin(u*.031+K.ps)+9*Math.sin(u*.083+K.ps*2)+10*(K.ps%3-1))};
// ---------- what it looks like ----------
function rockArt(g,w){const f=(c,x,y,a,b)=>{for(const o of[0,-w,w]){g.fillStyle=c;g.fillRect((x+o)|0,y|0,Math.ceil(a),Math.ceil(b))}},C=RISE[TH.rise].rock,wv=(x,r)=>Math.round((Math.sin(x/w*TAU*2+r*2)*2.4+Math.sin(x/w*TAU*5+r)*1.4));f(C[0],0,0,w,w);
 // it lies in beds, and each bed has a lit lip, a dark foot and a few cracks. Large quiet shapes: the fight is what should be busy
 const H=[62,40,74,50,84,58,66,78];for(let r=0,y=0;y<w;y+=H[r%8]*w/512,r++){const h=H[r%8]*w/512;for(let x=0;x<w;x+=2){const t=wv(x,r),n=Math.sin(x/w*TAU*2+r*4)+Math.sin(x/w*TAU*5+r);f(r%3==1?C[1]:C[0],x,y+t,2,h+5);if(n>.35)f(C[2],x,y+t,2,n>1.2?4:2);if(n<.2)f(C[3],x,y+t+h-3,2,n<-1?4:2)}
  for(let i=0;i<2;i++){let x=sr(w),q=y+wv(x,r)+4;const e=y+h*sr(.9,.5);while(q<e){f(C[3],x,q,2,3);x+=sr(3,-3);q+=3}}
  if(r%2)for(let i=0;i<2;i++){const x=sr(w),a=sr(30,14);f(C[2],x,y+h*.35,a,h*.22);f(C[1],x+a*.3,y+h*.57,a*.7,2)}}}
// one surface: grass where it is flat, rock where it is steep, decided pixel by pixel so that the line between them can be ragged
function riseMat(){const tx=f=>{const t=canvas(8*Q,8*Q,f);t.wrapS=t.wrapT=T.RepeatWrapping;return t},m=mat('#fff',{map:tx(floorArt),vertexColors:true}),rock=tx(rockArt),f=m.onBeforeCompile,k=m.customProgramCacheKey?.bind(m);
 m.onBeforeCompile=(s,r)=>{f?.call(m,s,r);s.uniforms.rockT={value:rock};s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float rk;varying float vRk;varying vec3 vWp;').replace('#include <begin_vertex>','#include <begin_vertex>\nvRk=rk;vWp=position;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D rockT;varying float vRk;varying vec3 vWp;').replace('#include <map_fragment>',`float u_=floor((vWp.x-vWp.z)*5.);float tuft=fract(sin(u_*12.9898)*43758.5)*.16+sin(vWp.x*2.1+vWp.z*1.3)*.05;float rc=step(.5+tuft,vRk);
  vec4 tg=texture2D(map,vec2(vWp.x,-vWp.z)/8.),tr=texture2D(rockT,vec2((vWp.x-vWp.z)/8.,vWp.y/8.));float lip=step(.5+tuft-.13,vRk)*(1.-rc);diffuseColor*=mix(tg*(1.-.3*lip),tr,rc);`)};m.customProgramCacheKey=()=>(k?.()||'')+'rise';m.addEventListener('dispose',()=>rock.dispose());return unlit_(m)}
const RSD_=2,RWD_=N*RSD_+1,CH_=30;
function riseChunk(F,K,cx,cz){const G_=F.riseG,Y=F.riseY,key=cx+','+cz,old=F.riseC.get(key);if(old){G_.remove(old);old.geometry.dispose();F.riseC.delete(key)}
 const w=CH_*RSD_+1,pos=[],nr=[],uv=[],rk=[],col=[],idx=[],at=(a,b)=>Y[clamp(b,0,RWD_-1)*RWD_+clamp(a,0,RWD_-1)];let any=0;
 for(let b=0;b<w;b++)for(let a=0;a<w;a++){const X=cx*RSD_+a,Z=cz*RSD_+b,y=at(X,Z),l=(at(X-1,Z)-at(X+1,Z))*RSD_/2,m=(at(X,Z-1)-at(X,Z+1))*RSD_/2,q=Math.hypot(l,1,m),x=X/RSD_,z=Z/RSD_;pos.push(x,y,z);nr.push(l/q,1/q,m/q);uv.push(0,0);
  const st=Math.max(Math.hypot(l,m),Math.hypot(at(X+1,Z+1)-at(X-1,Z-1),0)*.7);rk.push(clamp((st-.35)/1.3,0,1));const t=clamp((y-LAND)/-LAND,0,1.6),n=vn_(x*.16,z*.16,K.ps+9),v=sstep(.62,.7,n)*.1-sstep(.36,.3,n)*.1,k=(1+v)*(.84+.14*Math.min(1.2,t));const lo_=(1-sstep(.15,.7,t))*(1-rk[rk.length-1]);col.push(k*(1+.03*t)*(1-.24*lo_),k*(1-.07*lo_),k*(.96+.5*lo_))}
 for(let b=0;b<w-1;b++)for(let a=0;a<w-1;a++){const i=b*w+a,X=cx+a/RSD_|0,Z=cz+b/RSD_|0,j=ix(X,Z),y=[pos[i*3+1],pos[i*3+4],pos[(i+w)*3+1],pos[(i+w)*3+4]],hi=Math.max(...y);if(hi<LAND+.02)continue;if(K.fl[j]==1&&!K.D[j+1]&&!K.D[j-1]&&!K.D[j+N]&&!K.D[j-N]&&hi<K.Y0[j]-.1)continue;any=1;
  // split along the shorter diagonal, or the ledges come out as saw teeth
  if(Math.abs(y[0]-y[3])<Math.abs(y[1]-y[2]))idx.push(i,i+w,i+w+1,i,i+w+1,i+1);else idx.push(i,i+w,i+1,i+1,i+w,i+w+1)}
 if(!any)return;const g=new T.BufferGeometry(),A=(n,v,k)=>g.setAttribute(n,new T.Float32BufferAttribute(v,k));A('position',pos,3);A('normal',nr,3);A('uv',uv,2);A('rk',rk,1);A('color',col,3);g.setIndex(idx);const m=new T.Mesh(g,F.riseM);m.castShadow=m.receiveShadow=true;g.computeBoundingSphere();G_.add(m);F.riseC.set(key,m)}
function riseMesh(F,K){F.riseG=new T.Group();F.riseC=new Map();F.riseM=riseMat();const Y=F.riseY=new Float32Array(RWD_*RWD_);for(let b=0;b<RWD_;b++)for(let a=0;a<RWD_;a++)Y[b*RWD_+a]=riseAt(K,a/RSD_,b/RSD_);for(let z=0;z<N;z+=CH_)for(let x=0;x<N;x+=CH_)riseChunk(F,K,x,z);level.add(F.riseG)}
const riseY=(F,x,z)=>{const W_=N*2+1,a=clamp(x*2,0,W_-2),b=clamp(z*2,0,W_-2),i=a|0,j=b|0,u=a-i,v=b-j,Y=F.riseY,k=j*W_+i;return(Y[k]*(1-u)+Y[k+1]*u)*(1-v)+(Y[k+W_]*(1-u)+Y[k+W_+1]*u)*v};
const riseFlat=(F,x,z,r)=>{let a=99,b=-99;for(const[p,q]of[[0,0],[r,0],[-r,0],[0,r],[0,-r]]){const y=riseY(F,x+p,z+q);a=Math.min(a,y);b=Math.max(b,y)}return b-a<.5?a:null};
// a thing on the hill. What stands inside a region is lifted by the height of its floor when it is drawn, so that is taken off first
const fixAt_=(p,x,y,z,ry,s,c)=>{const h=hgt1(HV,x,z);let v=y-h;if(v<=-2.7)v=y<=-2.7?y:-2.69;fix(p,x,v,z,ry,s,0,0,c||norm1);fixed[fixed.length-1].rise=1};
function riseDress(F,K){const L=TH.leaf,lc=new T.Color(L[2]),lf=new T.Color(L[3]),lt=DRESS[TH.k].tree?new T.Color(DRESS[TH.k].tree):norm1,bc=new T.Color(DRESS[TH.k].bush),used=new Map(),far_=(x,z,r)=>{const a=x>>2,b=z>>2;for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(const q of used.get((a+i)*99+b+j)||[])if(Math.hypot(q[0]-x,q[1]-z)<r+q[2])return false;return true},take=(x,z,r)=>{const k=(x>>2)*99+(z>>2);used.has(k)||used.set(k,[]);used.get(k).push([x,z,r])};
 const D=(x,z)=>K.D[ix(x|0,z|0)],cap=(x,z)=>bi_(K.Cp,x,z),secN=(x,z)=>sec&&Math.hypot(x-sec.x,z-sec.z)<2.4;
 const nearC=[];for(let i=0;i<N*N;i++){const x=i%N,z=i/N|0;if(K.D[i]>=1&&K.D[i]<13&&K.Dr[i]>=4&&K.Db[i]>=2&&x>EDGE-8&&z>EDGE-8&&x<N-EDGE+8&&z<N-EDGE+8)nearC.push(i)}const NC=nearC.length,cel=()=>{const i=nearC[Math.random()*NC|0];return[i%N+Math.random(),(i/N|0)+Math.random()]};
 // on the ledges: trees in stands, bushes along the lips, a few big stones. The size of the thing counts too, so that nothing is hidden
 for(let g=0;g<NC*.62;g++){const[x,z]=cel(),d=D(x,z);if(d<1.3||K.Db[ix(x|0,z|0)]<3||secN(x,z))continue;const y=riseFlat(F,x,z,.55);if(y==null||y<LAND+.7)continue;const wd=vn_(x*.12,z*.12,K.ps+11),c=cap(x,z);
  if(wd>.44&&y+2.7<c&&far_(x,z,1.05)){const pop=vn_(x*.3,z*.3,3)>.66;fixAt_(SCEN[pop?'poplar':'trees'],x,y-.05,z,rnd(TAU),rnd(1.12,.78),lt);take(x,z,1.05)}
  else if(Math.random()<.34&&y+1<c&&far_(x,z,.6)){fixAt_(PROP.bush,x,y-.04,z,rnd(TAU),rnd(1.3,.8),bc);take(x,z,.6)}
  else if(Math.random()<.1&&y+1<c&&far_(x,z,.7)){fixAt_(PROP.mossrock,x,y-.1,z,rnd(TAU),rnd(1.3,.7));take(x,z,.7)}
  else if(Math.random()<.4)fixAt_(PROP.flower,x,y,z,rnd(TAU),rnd(.9,.6))}
 // where a ledge ends, something green hangs over it, here and there
 for(let g=0;g<NC*1.3;g++){const[x,z]=cel(),d=D(x,z);if(secN(x,z))continue;const y=riseY(F,x,z),f=riseY(F,x+.45,z+.45);if(y-f<.55||y-f>2.6||riseY(F,x-.35,z-.35)-y>.25||y<LAND+.8||vn_(x*.35,z*.35,K.ps+13)<.47||y+.5>cap(x,z)&&d>1.5)continue;fixAt_(PROP.leaf,x+.1,y-.08,z+.1,rnd(TAU),[rnd(.72,.5),rnd(.6,.4),rnd(.72,.5)],Math.random()<.35?lf:lc)}
 // the low country is in patches: woods, hayfields with a hedge round them, and here and there a hamlet
 const zone=(x,z)=>{const a=vn_(x*.052,z*.052,K.ps+21),b=vn_(x*.07,z*.07,K.ps+25);return a>.56?'wood':a<.33&&b<.5?'town':b>.6?'hay':''};
 for(let g=0,c=0;g<17000&&c<1150;g++){const x=rnd(N-3,3),z=rnd(N-3,3);if(D(x,z)<3||K.Dr[ix(x|0,z|0)]<4||Math.abs(riverAt(K,x,z))<3.6)continue;if(D(x,z)>60&&!F.near_(x,z))continue;const y=riseFlat(F,x,z,.7);if(y==null||y>LAND+4.6)continue;const zn=zone(x,z),u=Math.random();let k,r,s=rnd(1.2,.82);
  if(zn=='wood'){k=u<.84?'trees':'poplar';r=.98}else if(zn=='town'){k=u<.2?pick(['cottage','cottage2','cottage']):u<.21?'mill':u<.3?'poplar':0;r=k=='poplar'?.8:2.3}else if(zn=='hay'){k=u<.1?'bale':0;r=1.7;s=1}else{k=u<.045?'trees':u<.06?'poplar':0;r=1.6}
  if(!k||!far_(x,z,r*s))continue;const top=(SCH[k]||2.6)*s;if(y+top>cap(x,z))continue;take(x,z,r*s);c++;fixAt_(SCEN[k],x,y-.04,z,r>2?pick([0,0,1.57]):rnd(TAU),s,k=='trees'||k=='poplar'?lt:norm1)}
 // hedges between the fields
 for(let a=8;a<N-8;a+=1)for(let b=8;b<N-8;b+=1){if(a%13&&b%13||D(a,b)<3||zone(a,b)!='hay')continue;const x=a+.5,z=b+.5,y=riseFlat(F,x,z,.4);if(y==null||y>LAND+2||Math.abs(riverAt(K,x,z))<3||!far_(x,z,.6)||hs(a,b,4)<.16)continue;fixAt_(PROP.leaf,x,y+.12,z,hs(a,b)*6,[.78,.62,.78],lc)}
 // rocks and roots at the foot and the lip of the banks in front
 for(let z=EDGE-4;z<N-EDGE+4;z++)for(let x=EDGE-4;x<N-EDGE+4;x++){const i=ix(x,z);if(K.D[i]<1||K.D[i]>1.5||K.Bk[i]>-.25||K.Dr[i]<4||K.Db[i]<3||hs(x,z,6)>.17)continue;const X=x+.5+K.Bk[i]*-.35,Z=z+.5+K.Bk[i]*-.35,y=riseY(F,X,Z);fixAt_(hs(x,z,7)<.6?PROP.mossrock:PROP.bush,X,y-.15,Z,hs(x,z)*6,.8+.6*hs(z,x),hs(x,z,7)<.6?null:bc)}}
// ---------- the river ----------
function riseWater(F,K){const c=K.R_.water,U=[],W0=3.1;for(const[w,y,col]of[[W0+1.0,.012,K.R_.sand],[W0,.02,c[0]],[W0-1.5,.028,c[1]]]){const q=quads();for(let u=-170;u<170;u+=1.5){const e=(u_,s)=>{const wob=(vn_(u_*.4,s*9,w)-.5)*(col==c[1]?2.6:1.1),v0=N*.7071+22*Math.sin(u_*.031+K.ps)+9*Math.sin(u_*.083+K.ps*2)+10*(K.ps%3-1)+s*(w+wob)*(col==c[1]?.62:.72);const m=Math.sqrt(ownAt(K,(v0+u_)*.7071,(v0-u_)*.7071)),v1=v0-s*(w+wob)*(col==c[1]?.62:.72)*(1-m);return[(v1+u_)*.7071,LAND+y,(v1-u_)*.7071]},a=e(u,-1),b=e(u,1),d=e(u+1.5,1),g=e(u+1.5,-1);q.add(a,g,d,b,[0,1,0],[[0,0],[1,0],[1,1],[0,1]])}const m=new T.MeshBasicMaterial({color:col,side:T.DoubleSide}),o=q.mesh(m);o.castShadow=o.receiveShadow=false;o.layers.set(1);level.add(o)}}
// ---------- the cave ----------
const rockG=(r,sq,s)=>{const g=new T.IcosahedronGeometry(r,0),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=.8+.4*hs(Math.round(x*50/r),Math.round(y*50/r),Math.round(z*50/r)+s);p.setXYZ(i,x*k,y*k*sq,z*k)}g.computeVertexNormals();return g};
{const c=RISE.hill.rock,a=mat(c[0]),b=mat(c[2]),d=mat(c[1]);
 for(const m of[a,b,d])m.flatShading=true;
 PROP.cavein=bake(grp(g=>{for(const[r,q,x,y,z,m]of[[1.0,.95,-.62,.45,-.3,a],[1.05,.9,.6,.5,-.34,d],[.6,.8,-.05,.3,.25,b],[.95,.9,-.1,1.35,-.5,a],[.7,.8,.75,1.45,-.5,b],[.6,.8,-.85,1.6,-.55,d],[.3,.8,1.0,.15,.35,a]])mesh(rockG(r,q,x*9|0),m,x,y,z,g)}),4);
 PROP.cavemouth=bake(grp(g=>{for(const[r,q,x,y,z,m]of[[.72,1.15,-1.5,.5,0,a],[.66,1.2,-1.45,1.6,-.05,d],[.74,1.1,1.5,.5,0,d],[.66,1.2,1.48,1.65,-.05,a],[.72,.72,-.95,2.55,-.05,a],[.8,.62,0,2.86,0,b],[.7,.74,.98,2.55,-.05,d],[.34,.8,-1.9,.2,.6,b],[.4,.8,1.95,.2,.55,a]])mesh(rockG(r,q,x*7|0),m,x,y,z,g)}),4);LIVE_.push('cavein');DECOR.push('cavemouth')}
const caveAt=()=>{const l=sec.l,k=.55;return[sec.x-l.dx*k,sec.z-l.dz*k,l.dx?Math.PI/2:0]};
{const d0=drawCover;drawCover=function(t){if(!sec||!rising()||!rooms.fld)return d0(t);const dt=sec.lt?Math.min(.05,t-sec.lt):0;sec.lt=t;if(sec.open)sec.t+=dt;if(sec.open&&sec.t>.9||Math.abs(sec.x-me.x)>32||Math.abs(sec.z-me.z)>32)return;sec.sh=Math.max(0,(sec.sh||0)-dt);const k=sec.open?1-clamp(sec.t/.5,0,1):1,w=sec.sh*.22*Math.sin(t*60),[x,z,r]=caveAt();if(k>0)put(PROP.cavein,x+w,-1.6*(1-k),z,r,[1.12,1.12*(.4+.6*k),1.12],0,0,norm1);
  // it gives itself away to somebody who stands still: there is a draught, and grit comes down
  if(!sec.open&&!panel&&Math.random()<dt*2.4&&Math.hypot(sec.x-me.x,sec.z-me.z)<12)spray(x+rnd(.8,-.8),2.4,z+rnd(.8,-.8),pick(Math.random()<.4?TH.leaf:RISE[TH.rise].rock),2,1,.13,.5)};
 const o0=openSecret;openSecret=function(quiet){const was=sec.open;o0(quiet);const F=rooms.fld;if(was||!F?.riseK)return;if(!quiet)for(let i=0;i<5;i++)spray(sec.x+rnd(1,-1),rnd(2.4,.3),sec.z+rnd(1,-1),pick(RISE[TH.rise].rock),10,5,.2,1);riseOpen(F)}}
function riseOpen(F){const K=F.riseK=riseField(F,1),r=sec.b,x0=clamp(r.x-16,0,N-1),z0=clamp(r.z-16,0,N-1),x1=clamp(r.x+r.w+16,0,N-1),z1=clamp(r.z+r.d+16,0,N-1),Y=F.riseY,O=Y.slice();for(let b=z0*RSD_;b<=z1*RSD_;b++)for(let a=x0*RSD_;a<=x1*RSD_;a++)Y[b*RWD_+a]=riseAt(K,a/RSD_,b/RSD_);
 for(let z=0;z<N;z+=CH_)for(let x=0;x<N;x+=CH_)if(x<=x1&&x+CH_>=x0&&z<=z1&&z+CH_>=z0)riseChunk(F,K,x,z);const N_=F.riseY;for(let i=fixed.length-1;i>=0;i--){const f=fixed[i];if(!f.rise||f[1]<x0||f[1]>x1||f[3]<z0||f[3]>z1)continue;F.riseY=O;const a=riseY(F,f[1],f[3]);F.riseY=N_;if(Math.abs(a-riseY(F,f[1],f[3]))>.12)fixed.splice(i,1)}
 // no turf grows in there: bare earth, and what likes the dark
 for(let i=fixed.length-1;i>=0;i--){const f=fixed[i];if(SMALL.has(f[0])&&inRoom(r,f[1],f[3],.6))fixed.splice(i,1)}
 {const w=r.w+4,h=r.d+4,t=canvas(w*Q,h*Q,(g,W,H)=>{const C=RISE[TH.rise].rock;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const X=x/Q-2+r.x,Z=y/Q-2+r.z,i=ix(clamp(X|0,0,N-1),clamp(Z|0,0,N-1));let d=99;for(let a=-2;a<3;a++)for(let b=-2;b<3;b++){const j=i+a+b*N,q=j%N,p=j/N|0,own=M[j]&&q>=r.x&&p>=r.z&&q<r.x+r.w&&p<r.z+r.d;if(!own)d=Math.min(d,Math.hypot(Math.max(q-X,0,X-q-1),Math.max(p-Z,0,Z-p-1)))}const n=vn_(X*1.3,Z*1.3,2)*.5+hs(x>>1,y>>1)*.12;if(d<.12+n)continue;const v=hs(x>>1,y>>1,4),u=vn_(X*.8,Z*.8,6);g.fillStyle=v>.975?C[2]:v<.03?C[3]:u>.62||d<.3+n?C[1]:C[0];g.fillRect(x,y,1,1)}}),
  m=nigh_(mat('#fff',{map:t,alphaTest:.5}),.05),o=new T.Mesh(new T.PlaneGeometry(w,h),m);o.rotation.x=-Math.PI/2;o.position.set(r.x-2+w/2,hgt1(HV,r.cx,r.cz)+.012,r.z-2+h/2);o.receiveShadow=true;level.add(o)}
 seeded(P.seed+9,()=>{for(let i=0;i<14;i++){const a=rnd(TAU),x=r.cx+Math.cos(a)*(r.w/2-1),z=r.cz+Math.sin(a)*(r.d/2-1);if(inRoom(r,x,z,-.7))fix(i%3?PROP.shroom:PROP.bones,x,0,z,rnd(TAU),rnd(1,.6))}});
 const[x,z,ry]=caveAt();fixAt_(PROP.cavemouth,x,hgt1(HV,sec.x,sec.z)-.1,z,ry,1);fixAt=-9}
// ---------- all of it ----------
function riseBuild(F){const f0=seeded;seeded(P.seed*3+P.floor*41,()=>{const K=F.riseK=riseField(F,sec&&sec.open);F.near_=(x,z)=>x>EDGE-14&&z>EDGE-14&&x<N-EDGE+14&&z<N-EDGE+14;riseMesh(F,K);riseWater(F,K);riseDress(F,K)})}
{const b0=buildFloor;buildFloor=function(f,key,dir){b0(f,key,dir);const F=rooms.fld;if(!F||!rising())return;const hv=HVo;HVo=null;riseBuild(F);HVo=hv;fixAt=-9}}
