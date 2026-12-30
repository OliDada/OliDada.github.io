// Tallow: sparks, blasts, rings, stains and lightning.
// ---------- effects ----------
const mkParts=(n,m)=>{const I=new T.InstancedMesh(box,m,n),L=Array.from({length:n},()=>({l:0}));I.frustumCulled=false;for(let i=0;i<n;i++)I.setColorAt(i,col.set('#fff'));S.add(I);return{I,L,k:0}};
const bits=mkParts(420,new T.MeshLambertMaterial()),emb=mkParts(300,new T.MeshBasicMaterial());bits.I.castShadow=true;
function spray(x,y,z,c,n,v,s=.11,up=1,P=bits){n=Math.round(n);while(n-->0){const i=P.k++%P.L.length,a=rnd(TAU),u=rnd(v,v*.25);P.L[i]={x,y,z,vx:Math.cos(a)*u,vz:Math.sin(a)*u,vy:rnd(v,v*.4)*up,l:rnd(.9,.35),s:rnd(s,s*.45),r:rnd(6),g:P==emb?4:20};P.I.setColorAt(i,col.set(c))}P.I.instanceColor.needsUpdate=true}
const pufG=new T.IcosahedronGeometry(1,2),blasts=Array.from({length:8},()=>{const g=new T.Group();g.p=Array.from({length:12},()=>{const m=new T.ShaderMaterial({uniforms:{t:{value:0}},vertexShader:'varying vec3 n;void main(){n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`uniform float t;varying vec3 n;void main(){float l=dot(normalize(n),normalize(vec3(.35,.8,.5)));int i=int(floor(t*5.))+(l>.62?0:l>.05?1:2);vec3 c=i<=0?vec3(1.,.95,.75):i==1?vec3(.95,.7,.14):i==2?vec3(.8,.2,.02):i==3?vec3(.53,.035,.007):i==4?vec3(.11,.05,.06):vec3(.035,.03,.06);gl_FragColor=vec4(c,.5);}`});const q=new T.Mesh(pufG,m);q.layers.set(1);g.add(q);return q});g.visible=false;g.t=9;S.add(g);return g});let bk=0;
function blast(x,z,r){const g=blasts[bk++%8];g.visible=true;g.t=0;g.r=r;g.position.set(x,.4,z);g.p.forEach((q,i)=>{const a=i*2.4,k=i?rnd(1,.5):0;q.d=[Math.cos(a)*k,i?rnd(.7,0):.1,Math.sin(a)*k];q.z=i?rnd(.4,.22):.5;q.l=rnd(.12)});fl.position.set(x,2,z);fl.intensity=70;shake(.45);SND.boom()}
const rings=Array.from({length:14},()=>{const o=new T.Mesh(new T.RingGeometry(.86,1,40),FXM('#fff3d6',.24));o.rotation.x=-Math.PI/2;o.layers.set(1);o.visible=false;S.add(o);return o});let rk=0;
const ring=(x,z,r0,r1,d,c)=>{const o=rings[rk++%14];Object.assign(o,{t:0,d,r0,r1,visible:true});o.material.uniforms.c.value.set(c);o.position.set(x,.05,z);return o};
const bolts=Array.from({length:40},()=>{const o=new T.Mesh(box,FXM('#dfe8ff'));o.layers.set(1);o.visible=false;o.t=0;S.add(o);return o});let bok=0;
function zap(a,b){let p=[a.x,1,a.z];for(let i=1;i<=3;i++){const q=i<3?[a.x+(b.x-a.x)*i/3+rnd(.5,-.5),1+rnd(.4,-.3),a.z+(b.z-a.z)*i/3+rnd(.5,-.5)]:[b.x,.9,b.z],o=bolts[bok++%40];o.position.set((p[0]+q[0])/2,(p[1]+q[1])/2,(p[2]+q[2])/2);o.lookAt(...q);o.scale.set(.09,.09,Math.hypot(q[0]-p[0],q[1]-p[1],q[2]-p[2]));o.visible=true;o.t=.13;p=q}}
let word=(x,z,t)=>{const o=document.createElement('div');o.className='word t';o.textContent=t;$('labels').append(o);words.push({x,z,o,t:0})};const words=[];
const num=(x,y,z,v,c,big=0)=>{if(v==='')return;nums.push({x:x+rnd(.3,-.3),y,z,v:String(v),c,t:0,big});if(nums.length>40)nums.shift()};

// ---------- impact: shaking, kicks and slow motion ----------
let shk=0,kx=0,kz=0,slowT=0,noShake=matchMedia('(prefers-reduced-motion:reduce)').matches;
let shH=0,shT=0,RDT=.016,stT=-9;const heat_=v=>{const n=performance.now();shH*=Math.exp((shT-n)/420);shT=n;const k=1/(1+shH*2.4);shH=Math.min(3,shH+v);return k};
// many small knocks at once count for less and less, so a screen full of arrows does not rattle. Big ones always land
const shake=v=>{const k=heat_(v);shk=Math.max(shk,v>=.5?v*.85:v*k*.8)},hitStop=(v,big)=>{if(time-stT<(big?.1:.2))return;stT=time;stop=Math.max(stop,v)},kick=(dx,dz,v)=>{v*=heat_(v*.4);kx+=dx*v;kz+=dz*v;const l=Math.hypot(kx,kz);if(l>.5){kx*=.5/l;kz*=.5/l}};
// sparks thrown the way the blow went
function burst(x,y,z,dx,dz,c,n,v,s=.1,P=emb){const f=Math.atan2(dx,dz);n=Math.round(n);while(n-->0){const i=P.k++%P.L.length,a=f+rnd(.75,-.75),u=rnd(v,v*.35);P.L[i]={x,y,z,vx:Math.sin(a)*u,vz:Math.cos(a)*u,vy:rnd(v*.45,.4),l:rnd(.42,.16),s:rnd(s,s*.5),r:rnd(6),g:12};P.I.setColorAt(i,col.set(c))}P.I.instanceColor.needsUpdate=true}
