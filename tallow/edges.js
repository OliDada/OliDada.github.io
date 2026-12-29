// Tallow: the outline of the land. The ground is laid out in squares, and here the corners of the outermost squares are
// moved so that hedges, banks and roads run in curves. Houses, streets and shelves stay straight (built()).
// Nothing here may use Math.random: a saved region has to grow back exactly, so all unevenness comes from hs().
const WX=new Float32Array(N*N),WZ=new Float32Array(N*N),WY=new Float32Array(N*N),NX=new Float32Array(N*N),NZ=new Float32Array(N*N),BEND=new Uint8Array(N*N);
const built=()=>TH.floor=='slab';
const soft_=(x,z)=>{const a=Math.floor(x),b=Math.floor(z),f=x-a,g=z-b,u=f*f*(3-2*f),v=g*g*(3-2*g),h=(p,q)=>hs(p*1.3,q*1.7,3);return(h(a,b)*(1-u)+h(a+1,b)*u)*(1-v)+(h(a,b+1)*(1-u)+h(a+1,b+1)*u)*v};
// cls: 0 nothing, 1 ground you walk on, 2 growth round a clearing, 4 bridge. road, meld: which squares belong to the
// road between regions, and which of them lie on top of the next region
function bendEdges(cls,road,meld){WX.fill(0);WZ.fill(0);WY.fill(0);NX.fill(0);NZ.fill(0);BEND.fill(0);const L=[],sq=built();
 for(let z=1;z<N;z++)for(let x=1;x<N;x++){const k=z*N+x,q=[k-N-1,k-N,k-1,k],[a,b,c,d]=q.map(i=>cls[i]);if(q.some(i=>meld[i]))WY[k]=.02;if(a==b&&b==c&&c==d)continue;
  const v=[a,b,c,d].map(i=>i==4?0:i),t=v.includes(0)?0:1;let nx=0,nz=0;v.forEach((i,j)=>{if(i==t){nx+=j%2?1:-1;nz+=j>1?1:-1}});const l=Math.hypot(nx,nz)||1;NX[k]=nx/l;NZ[k]=nz/l;
  const rd=q.some(i=>road[i]),nb=[];if(a!=b)nb.push(k-N);if(c!=d)nb.push(k+N);if(a!=c)nb.push(k-1);if(b!=d)nb.push(k+1);if(nb.length!=2||[a,b,c,d].includes(4)||sq&&!rd)continue;
  BEND[k]=1;L.push({k,x,z,nb,rd,t:t?'in':v.includes(1)?'lane':'out'})}
 for(let n=0;n<4;n++){const M_=L.map(p=>{let X=0,Z=0;for(const i of p.nb){X+=i%N-p.x+WX[i];Z+=(i/N|0)-p.z+WZ[i]}return[WX[p.k]*.5+X*.25,WZ[p.k]*.5+Z*.25]});L.forEach((p,i)=>{WX[p.k]=M_[i][0];WZ[p.k]=M_[i][1]})}
 const nn=L.map(p=>{let X=NX[p.k]*2,Z=NZ[p.k]*2;for(const i of p.nb){X+=NX[i];Z+=NZ[i]}const l=Math.hypot(X,Z)||1;return[X/l,Z/l]});L.forEach((p,i)=>{NX[p.k]=nn[i][0];NZ[p.k]=nn[i][1]});
 for(const p of L){const k=p.k,m=p.t=='in'?.34:p.t=='lane'?.5:.9,l=Math.hypot(WX[k],WZ[k]),q=l>m?m/l:1,w=soft_(p.x*.42,p.z*.42),j=hs(p.x,p.z,5);let o=0;if(p.t=='lane')o=.34+(p.rd?0:w*.3);else if(p.t=='in')o=(w-.5)*.34;else o=(w-.42)*.95+(j-.5)*.2;WX[k]=WX[k]*q+NX[k]*o;WZ[k]=WZ[k]*q+NZ[k]*o}
 return L}
const pv=(x,z)=>{const k=z*N+x;return[x+WX[k],z+WZ[k]]},flat_=(k,j)=>!BEND[k]&&!BEND[j];
// how far the middle of a square has moved
const midX=(x,z)=>{const k=z*N+x;return(WX[k]+WX[k+1]+WX[k+N]+WX[k+N+1])/4},midZ=(x,z)=>{const k=z*N+x;return(WZ[k]+WZ[k+1]+WZ[k+N]+WZ[k+N+1])/4};
const nAt=(k,f)=>BEND[k]&&(NX[k]||NZ[k])?[NX[k],0,NZ[k]]:f;
// one upright face from one corner to the next, y up to H
function face_up(Q_,x1,z1,x2,z2,H,v,f){const a=pv(x1,z1),b=pv(x2,z2),k=z1*N+x1,j=z2*N+x2,u=(x1-z1)/8,w=(x2-z2)/8,p=nAt(k,f),q=nAt(j,f);Q_.add([a[0],0,a[1]],[b[0],0,b[1]],[b[0],H,b[1]],[a[0],H,a[1]],flat_(k,j)?f:[p,q,q,p],[[u,0],[w,0],[w,v],[u,v]])}
// a corner that was not moved is held still, so the banks on both sides of it meet and nothing shows between them
// the bank below: turf hangs a little over the earth, and further down it leans out and gets rougher
const ROWS_=[0,-.5,-1.3,-2.5],LEAN_=[0,-.13,.02,.24,.62],ROUGH_=[0,.12,.26,.34,.3];
function bank(Q_,x1,z1,x2,z2,f,road){const k=z1*N+x1,j=z2*N+x2,u=(x1-z1)/8,w=(x2-z2)/8,flat=flat_(k,j),R_=flat?[0,LAND]:[...ROWS_,LAND];
 const at=(x,z,i,r)=>{const p=pv(x,z),n=nAt(i,f),y=r?R_[r]:WY[i],o=(flat||!BEND[i]?0:LEAN_[r]+(road?0:(hs(x,z,r)-.5)*ROUGH_[r]))+(WY[i]?.02:0);return[p[0]+n[0]*o,y,p[1]+n[2]*o]},nr=(i,r)=>{const n=nAt(i,f);return flat?n:[n[0],[0,-.15,.1,.3,.35][r],n[2]]};
 for(let r=0;r<R_.length-1;r++){const a=at(x1,z1,k,r+1),b=at(x2,z2,j,r+1),c=at(x2,z2,j,r),d=at(x1,z1,k,r),V=p=>1+p[1]/8;Q_.add(a,b,c,d,[nr(k,r+1),nr(j,r+1),nr(j,r),nr(k,r)],[[u,V(a)],[w,V(b)],[w,V(c)],[u,V(d)]])}}
