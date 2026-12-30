// Tallow: sculpted people. Each one is a handful of whole pieces (trunk, leg, arm, cloak, head, hair) from sculpts.js, and
// this file bends them: knees, elbows, skirts and cloaks follow the same few groups everything else in the game moves.
// The bending is done here and not by the graphics card, so shadows, outlines and copies all just work.
const FLESH=new T.MeshToonMaterial({vertexColors:true,gradientMap:ramp,side:T.DoubleSide});
// marked with a little less than full alpha, so the last pass knows what to draw in bigger dabs
const mark_=(m,a)=>{m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <dithering_fragment>','#include <dithering_fragment>\ngl_FragColor.a='+a+';')};m.customProgramCacheKey=()=>'flesh'+a;return m};
// faces get dabs of half the size, or nobody would have eyes
const FACE=mark_(FLESH.clone(),'.85');mark_(FLESH,'.9');
// everything worn and carried is drawn in the same dabs as whoever wears it
const WORN=new Map(),worn_=g=>{if(!CHUNK||g.mk)return;g.mk=1;g.traverse(o=>{const m=o.material;if(!o.isMesh||!m?.isMeshToonMaterial||m==FLESH||m==FACE||m.map||m.transparent)return;let c=WORN.get(m.uuid);if(!c){c=grain(m.clone());const f=c.onBeforeCompile;c.onBeforeCompile=s=>{f(s);s.fragmentShader=s.fragmentShader.replace('#include <dithering_fragment>','#include <dithering_fragment>\ngl_FragColor.a=.9;')};c.customProgramCacheKey=()=>'worn';WORN.set(m.uuid,c);if(WORN.size>400)WORN.clear()}o.material=c})};
const sst=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
// unpack once: points, normals that run smoothly over colour borders, and which colour each point has
function rest_(d,mir){const key=mir?'gm':'g';if(d[key])return d[key];const s=atob(d.d),b=new Uint8Array(s.length);for(let i=0;i<b.length;i++)b[i]=s.charCodeAt(i);let at_=0;const rd=()=>{let x=0,k=0,c;do{c=b[at_++];x|=(c&127)<<k;k+=7}while(c>127);return x&1?-(x+1)/2:x/2},n=d.n,q=new Int32Array(n*3),ao=new Float32Array(n),tr=new Uint16Array(d.t*3),sl=new Uint8Array(d.t),f=mir?-1:1,V=new Float32Array(n*3),N=new Float32Array(n*3);
 for(let i=0;i<n*3;i++)q[i]=rd()+(i>2?q[i-3]:0);for(let i=0;i<n;i++)ao[i]=b[at_++]/31;let top=0;for(let i=0;i<d.t*3;i++){const k=rd();tr[i]=k<0?top++:top-1-k}for(let i=0;i<d.t;){const c=rd(),l=rd();sl.fill(c,i,i+l);i+=l}
 for(let i=0;i<n;i++){V[i*3]=(d.o[0]+q[i*3]*d.s)*f;V[i*3+1]=d.o[1]+q[i*3+1]*d.s;V[i*3+2]=d.o[2]+q[i*3+2]*d.s}
 for(let i=0;i<d.t;i++){const a=tr[i*3]*3,b=tr[i*3+1]*3,c=tr[i*3+2]*3,x=V[b]-V[a],y=V[b+1]-V[a+1],z=V[b+2]-V[a+2],u=V[c]-V[a],v=V[c+1]-V[a+1],w=V[c+2]-V[a+2],p=[(y*w-z*v)*f,(z*u-x*w)*f,(x*v-y*u)*f];for(const k of[a,b,c]){N[k]+=p[0];N[k+1]+=p[1];N[k+2]+=p[2]}}
 const at=new Map(),P=[],Q=[],A=[],K=[],I=new Uint16Array(d.t*3);for(let i=0;i<d.t;i++)for(let j=0;j<3;j++){const v=tr[i*3+(mir?2-j:j)],k=v*64+sl[i];let o=at.get(k);if(o==null){o=K.length;at.set(k,o);P.push(V[v*3],V[v*3+1],V[v*3+2]);const l=Math.hypot(N[v*3],N[v*3+1],N[v*3+2])||1;Q.push(N[v*3]/l,N[v*3+1]/l,N[v*3+2]/l);A.push(.4+.6*Math.round(Math.pow(ao[v],1.25)*3)/3);K.push(sl[i])}I[i*3+j]=o}
 return d[key]={P:new Float32Array(P),N:new Float32Array(Q),A,K,I,n:K.length}}
const paint_=m=>{const g=m.rest,C=m.geometry.attributes.color,c=m.cs;for(let i=0;i<g.n;i++){const q=c[g.K[i]],a=g.A[i];C.array[i*3]=q.r*a;C.array[i*3+1]=q.g*a;C.array[i*3+2]=q.b*a}C.needsUpdate=true};
function piece(d,mir,to){const r=rest_(d,mir),B=new T.BufferGeometry();B.setAttribute('position',new T.BufferAttribute(r.P.slice(),3));B.setAttribute('normal',new T.BufferAttribute(r.N.slice(),3));B.setAttribute('color',new T.BufferAttribute(new Float32Array(r.n*3),3));B.setIndex(new T.BufferAttribute(r.I,1));const m=new T.Mesh(B,FLESH);m.rest=r;m.nm=d.c.map(q=>q[0]);m.cs=d.c.map(q=>new T.Color(q[1]));m.castShadow=m.receiveShadow=true;m.frustumCulled=false;paint_(m);to?.add(m);return m}
// new colour for some of the materials of a piece (all of them without names)
const tint=(m,c,...names)=>{c=new T.Color(c);let hit=0;m.nm.forEach((n,i)=>{if(!names.length||names.includes(n)){m.cs[i]=names.length?c.clone().lerp(m.cs[i],n=='boot'?.45:.2):c;hit=1}});if(hit)paint_(m)};
const fleshy=g=>g.sc?[g.tunic,...g.legs.map(l=>l.fm),...g.arms,g.cloth,...g.fists].filter(Boolean):[];
// a copy that keeps the pose it was made in
const STILL=[],still_=g=>{for(let i=STILL.length;i--;)if(!STILL[i].parent){STILL[i].traverse(o=>o.own_&&o.geometry.dispose());STILL.splice(i,1)}g.traverse(o=>{if(o.isMesh&&o.material==FLESH){o.geometry=o.geometry.clone();o.own_=1}});STILL.push(g);return g};
const shed=g=>{if(g?.sc)for(const m of fleshy(g).concat(g.skull,g.hairM||[]))m.geometry.dispose()};
function sculpted(k){const s=SCULPT[k],g=new T.Group();g.sc=s;g.hide=[];g.t0=0;
 g.legs=[-.115,.115].map((x,i)=>{const l=new T.Group();l.position.set(x,.86,0);g.add(l);l.fm=piece(s.leg,!i,l);l.th=0;l.kn=.1;return l});
 g.tunic=piece(s.trunk,0,g);const h=g.head=new T.Group();h.position.y=1.66;g.add(h);const put=m=>{m.position.y=.05;m.scale.setScalar(s.hs||1.12);return m};g.skull=put(piece(s.head,0,h));g.skull.material=FACE;if(s.hair){g.hairM=put(piece(s.hair,0,h));g.hide.push(g.hairM)}
 const p=g.cape=new T.Group();p.position.set(0,1.5,0);g.add(p);if(s.cloak)g.cloth=piece(s.cloak,0,p);
 g.arms=[1,0].map(q=>piece(s.arm,q,g));g.fists=[1,0].map(q=>piece(SCULPT.fist.fist,q,g));g.fs=1;const X=SC_[k]||{};g.handM=X.hand||'#c08a6a';for(const f of g.fists)tint(f,g.handM);g.hatY=X.hat??.16;g.fs=X.fs||1;if(X.keep)g.hide=[];
 const col=(m,...n)=>{for(const q of n){const i=m.nm.indexOf(q);if(i>=0)return'#'+m.cs[i].getHexString()}return'#6e6250'};g.coatM=mat(col(g.tunic,'tunic'),{side:T.DoubleSide});g.sleeveM=mat(col(g.arms[0],'sleeve'),{side:T.DoubleSide});
 const a=g.arm=new T.Group();a.rotation.order='YXZ';a.position.y=1.06;g.add(a);g.sl=[-1,1].map(s=>{const m=new T.Group();m.side=s;g.add(m);return m});
 const sl=g.slash=new T.Mesh(new T.RingGeometry(.01,.02,3),FXM('#fff'));sl.visible=false;a.add(sl);X.glow?.(g,h);return g}
// what is not in the sculpture: the colour of the hands, how big they are (fs), where a hat sits, whether the hair stays on
// under it (keep), and what glows
const SC_={wick:{},hazel:{hand:'#b98468'},barley:{hand:'#a8845a'},corbin:{hand:'#c08c6a'},agnes:{hand:'#c8a08a'},tinder:{hand:'#2e262a'},motley:{hand:'#ded6c6'},forty:{hand:'#d8ccb4',glow(g,h){for(const s of[-1,1])glo(h,ball(.017,7),'#ffd968',s*.094,.1,.142)}},vane:{hand:'#d8a040',hat:.2},digby:{hand:'#c8bc9c',fs:1.45},bramble:{hand:'#6a4c36',hat:.32,keep:1},pell:{hand:'#f0dcb4',hat:.58,keep:1}};
// ---------- bending ----------
const _u=new T.Vector3(0,1,0),_a=new T.Vector3(),_b=new T.Vector3(),fv=()=>new T.Vector3(),fS=fv(),fH=fv(),fE=fv(),fW=fv(),fD=fv(),fP=fv(),fX=fv(),fY=fv(),fZ=fv(),fM=new T.Matrix4();
function bendLeg(l){const m=l.fm,r=m.rest,P=m.geometry.attributes.position,N=m.geometry.attributes.normal,p=P.array,n=N.array,A=r.P,B=r.N;const k=l.kn,f=l.ft||0;if(l.lk!=null&&Math.abs(l.lk-k)+Math.abs(l.lf-f)<.002)return;l.lk=k;l.lf=f;const Y=-.43,Z=-.79;
 for(let i=0;i<r.n*3;i+=3){let y=A[i+1],z=A[i+2],b=B[i+1],c=B[i+2],a=f*sst(-.7,-.8,y),e=k*sst(-.33,-.53,y),s,q,t;if(a){s=Math.sin(a);q=Math.cos(a);y-=Z;t=y*q-z*s;z=y*s+z*q;y=t+Z;t=b*q-c*s;c=b*s+c*q;b=t}if(e){s=Math.sin(e);q=Math.cos(e);y-=Y;t=y*q-z*s;z=y*s+z*q;y=t+Y;t=b*q-c*s;c=b*s+c*q;b=t}p[i]=A[i];p[i+1]=y;p[i+2]=z;n[i]=B[i];n[i+1]=b;n[i+2]=c}P.needsUpdate=N.needsUpdate=true}
function bendTrunk(m,a0,a1,br){const r=m.rest,P=m.geometry.attributes.position,N=m.geometry.attributes.normal,p=P.array,n=N.array,A=r.P,B=r.N,Y=.92;for(let i=0;i<r.n*3;i+=3){const x=A[i];let y=A[i+1],z=A[i+2],b=B[i+1],c=B[i+2];const u=sst(1,.6,y);if(u){const w=sst(-.13,.13,x),a=u*.8*(a0*(1-w)+a1*w),s=Math.sin(a),q=Math.cos(a);y-=Y;let t=y*q-z*s;z=y*s+z*q;y=t+Y;t=b*q-c*s;c=b*s+c*q;b=t}else z+=z*br*sst(1.05,1.28,y)*sst(1.6,1.4,y);p[i]=x;p[i+1]=y;p[i+2]=z;n[i]=B[i];n[i+1]=b;n[i+2]=c}P.needsUpdate=N.needsUpdate=true}
function bendCloth(m,lift,side,t){const r=m.rest,P=m.geometry.attributes.position,N=m.geometry.attributes.normal,p=P.array,n=N.array,A=r.P,B=r.N;for(let i=0;i<r.n*3;i+=3){const x=A[i],y=A[i+1],z=A[i+2],u=clamp(-y/1.2,0,1.2),v=u*u,w=Math.sin(t*5.2-u*4.5+x*5)*(.012+.05*Math.min(1,Math.abs(lift)))*v,a=lift*.55*v,s=Math.sin(a),q=Math.cos(a);p[i]=x+side*v*.3+Math.sin(t*3.1-u*3+z*4)*.012*v;p[i+1]=y*q-z*s*.4;p[i+2]=z+y*s-w;n[i]=B[i];n[i+1]=B[i+1]*q-B[i+2]*s;n[i+2]=B[i+1]*s+B[i+2]*q}P.needsUpdate=N.needsUpdate=true}
// one arm: two straight halves with a soft elbow. X, Y, Z of each half come from where shoulder, elbow and wrist are
function bendArm(m,S_,E_,W_,th){const r=m.rest,P=m.geometry.attributes.position,N=m.geometry.attributes.normal,p=P.array,n=N.array,A=r.P,B=r.N,k=.3,j=.32;fY.subVectors(S_,E_);const l1=fY.length()/k;fY.normalize();fZ.subVectors(E_,W_);const l2=fZ.length()/j;fZ.normalize();fX.crossVectors(fY,fZ);if(fX.lengthSq()<1e-5)fX.set(1,0,0).addScaledVector(fY,-fY.x);fX.normalize();if(m.lx&&m.lx.dot(fX)<0)fX.negate();(m.lx=m.lx||fv()).copy(fX);
 const ax=fX.x,ay=fX.y,az=fX.z,bx_=fY.x,by=fY.y,bz=fY.z,cx=ay*bz-az*by,cy=az*bx_-ax*bz,cz=ax*by-ay*bx_,dx=fZ.x,dy=fZ.y,dz=fZ.z,ex=ay*dz-az*dy,ey=az*dx-ax*dz,ez=ax*dy-ay*dx;
 for(let i=0;i<r.n*3;i+=3){const x=A[i]*th,y=A[i+1],z=A[i+2]*th,w=sst(-k+.075,-k-.075,y),v=1-w,y1=y*l1,y2=(y+k)*l2,a=B[i],b=B[i+1],c=B[i+2];
  p[i]=v*(S_.x+ax*x+bx_*y1+cx*z)+w*(E_.x+ax*x+dx*y2+ex*z);p[i+1]=v*(S_.y+ay*x+by*y1+cy*z)+w*(E_.y+ay*x+dy*y2+ey*z);p[i+2]=v*(S_.z+az*x+bz*y1+cz*z)+w*(E_.z+az*x+dz*y2+ez*z);
  n[i]=ax*a+(v*bx_+w*dx)*b+(v*cx+w*ex)*c;n[i+1]=ay*a+(v*by+w*dy)*b+(v*cy+w*ey)*c;n[i+2]=az*a+(v*bz+w*dz)*b+(v*cz+w*ez)*c}P.needsUpdate=N.needsUpdate=true}
const elbow=(S_,W_,s,out)=>{fD.subVectors(W_,S_);const d=Math.max(.12,fD.length()),k=Math.max(1,d/.616),a=.3*k,b=.32*k,x=(a*a-b*b+d*d)/(2*d),h=Math.sqrt(Math.max(0,a*a-x*x));fD.normalize();fP.set(s*.62,-1,-.45);fP.addScaledVector(fD,-fP.dot(fD));if(fP.lengthSq()<1e-4)fP.set(s,0,0);fP.normalize();return out.copy(S_).addScaledVector(fD,x).addScaledVector(fP,h)};
// everything about one person, after the game has said where legs, arms, head and cape should be
function flesh(g,dt=0,up=g.upA){if(!g.sc)return;worn_(g);const t=performance.now()/1000,L=g.legs;
 L.forEach((l,i)=>{const a=l.rotation.x,v=dt?clamp((a-l.th)/dt,-14,14):0;l.th=a;const want=l.kw!=null?l.kw:.1+clamp(-v*.11,0,1.15)+Math.max(0,-a-.55)*1.75;l.kn=dt?l.kn+(want-l.kn)*Math.min(1,dt*(l.kw!=null?45:22)):.1+Math.max(0,-a-.55)*1.75;l.ft=-clamp((a+l.kn)*.55,-.5,.6);if(l.fm.visible)bendLeg(l)});
 if(g.tunic.visible)bendTrunk(g.tunic,L[0].rotation.x,L[1].rotation.x,Math.sin(t*2.1)*.025);if(g.cloth&&g.cape.parent)bendCloth(g.cloth,g.cape.rotation.x,g.cape.rotation.z,t);
 g.arm.updateMatrix();const M=g.arm.matrix.elements,w=g.tw||1,u=g.up||0;g.sl.forEach((f,i)=>{const s=f.side,fi=g.fists[i];fS.set(s*.205*w,1.41+u,-.005);if(up){fH.set(s*.19*w,2.1+u,.12);fZ.set(0,0,1)}else{fH.set(.3,0,s>0?.28:.62).applyMatrix4(g.arm.matrix);fZ.set(M[8],M[9],M[10])}
  const zx=fZ.x,zy=fZ.y,zz=fZ.z,fs=g.fs*Math.sqrt(f.scale.x);fW.copy(fS).sub(fH).normalize().multiplyScalar(.1*fs).add(fH);elbow(fS,fW,s,fE);fD.subVectors(fE,fH);fD.addScaledVector(fZ,-fD.dot(fZ)*.75);if(fD.lengthSq()<1e-5)fD.set(0,1,0);fD.normalize();fW.copy(fH).addScaledVector(fD,.1*fs);elbow(fS,fW,s,fE);
  // the hand closes round whatever it holds, with the wrist towards the elbow
  fY.subVectors(fE,fH);fZ.set(zx,zy,zz);fY.addScaledVector(fZ,-fY.dot(fZ)).normalize();fX.crossVectors(fY,fZ);fM.makeBasis(fX,fY,fZ);fi.position.copy(fH);fi.quaternion.setFromRotationMatrix(fM);fi.scale.setScalar(fs);
  f.position.copy(fE).add(fW).multiplyScalar(.5);fD.subVectors(fW,fE).normalize();f.quaternion.setFromUnitVectors(_u,fD);f.scale.y=.72;bendArm(g.arms[i],fS,fE,fW,(f.scale.x+f.scale.z)/2)})}
