// Tallow: swaps the loose shapes every creature was built from for one whole skin per moving part (creatures.js).
// Parts, pivots and movements stay exactly as they were, and so does everything that glows.
let makeWhole;const done_=new Set();
{// faces are drawn finer than bodies. These carry theirs on the body
 const own=new Set(['candle','king','slime','apple','stump','blot','eye','brood','tree','arch']);const swap=(L,d,face)=>{const i=L.findIndex(q=>q.material!=vg&&q.material!=FLAME);if(!d||i<0)return;const o=L[i],r=rest_(d,0),B=new T.BufferGeometry(),C=new Float32Array(r.n*3),c=d.c.map(q=>new T.Color(q[1])),cap=o.instanceMatrix.count;for(let j=0;j<r.n;j++){const q=c[r.K[j]],a=r.A[j];C[j*3]=q.r*a;C[j*3+1]=q.g*a;C[j*3+2]=q.b*a}
  B.setAttribute('position',new T.BufferAttribute(r.P,3));B.setAttribute('normal',new T.BufferAttribute(r.N,3));B.setAttribute('color',new T.BufferAttribute(C,3));B.setIndex(new T.BufferAttribute(r.I,1));
  const m=new T.InstancedMesh(B,face?FACE:FLESH,cap);m.count=0;m.frustumCulled=false;m.castShadow=o.castShadow;m.receiveShadow=o.receiveShadow;m.layers.mask=o.layers.mask;for(let j=0;j<cap;j++)m.setColorAt(j,WHITE_);S.remove(o);o.geometry.dispose();o.dispose();S.add(m);L[i]=m};
 // (again at the end of strangers.js, for whoever is made after this file)
 makeWhole=()=>{for(const k in WHOLE)if(!done_.has(k)){if(k.startsWith('p_')){done_.add(k);swap(PROP[k.slice(2)],WHOLE[k][0],1)}else if(K_[k]){done_.add(k);K_[k].forEach((p,i)=>swap(p.m,WHOLE[k][i],/^h\d?$/.test(p.r)||own.has(k)))}}};makeWhole()}
