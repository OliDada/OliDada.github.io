// Tallow: open regions. Big places to wander in, joined to small clearings whose gates shut, by bridges and paths.
// A camp is a "room" too (r.open, r.in: the place it lies in). Camps come early in the list of rooms, so whoever
// looks for the room you stand in finds the camp before the place round it.
// Which regions are open: OPEN (the Counting House is a house, and stays one). Journeys from before version 10 keep
// the old ground plan. The places themselves are in places.js.
const OPEN=new Set(['hill','meadow','amber','burnt','marsh','frozen','tallow','day','garden','orchard','home','last']),isOpen=()=>P.v>=10&&OPEN.has(TH.k),
// what counts as in here for things that fly, bounce or have lost their footing
arena=()=>rooms.fld&&!(cur&&cur.lock&&!cur.clear)?rooms.fld:cur;
{const cl=mat('#8a6a48',{side:T.DoubleSide}),c2=mat('#6e4a34',{side:T.DoubleSide}),st=mat('#5e4632'),rg=mat('#8c3a2c',{side:T.DoubleSide});
 PROP.tent=bake(grp(g=>{const q=(m,p)=>{const B=new T.BufferGeometry();B.setAttribute('position',new T.Float32BufferAttribute(p.flat(),3));B.computeVertexNormals();const o=new T.Mesh(B,m);g.add(o)},a=[-.95,0,-1.1],b=[-.95,0,1.0],c=[0,1.65,.8],d=[0,1.5,-1.0],e=[.95,0,-1.1],f=[.95,0,1.0];
  q(cl,[a,b,c,a,c,d]);q(c2,[e,d,c,e,c,f]);q(c2,[a,d,e]);bx(rg,-.52,.62,.1,.36,.3,.03,g).rotation.set(0,-1.57,1.04);for(const z of[.86,-1.04]){mesh(cyl(.035,.045,1.95,5),st,-.18,.92,z,g).rotation.z=-.2;mesh(cyl(.035,.045,1.95,5),st,.18,.92,z,g).rotation.z=.2}for(const s of[-1,1])mesh(cyl(.03,.03,.2,4),st,s*1.05,.08,.95,g)}),16);
 PROP.flag=bake(grp(g=>{mesh(cyl(.045,.06,3.1,6),st,0,1.55,0,g);const s=mesh(ball(.17,10),bone,0,3.15,0,g);s.scale.y=.9;for(const x of[-.06,.06])mesh(ball(.04,6),ink,x,3.15,.14,g);for(let i=0;i<4;i++){const b=bx(i%2?rg:c2,.24+i*.2,2.7-i*.05,Math.sin(i)*.05,.22,.62-i*.09,.03,g);b.rotation.y=.2*(i%2?1:-1)}}),6);LIVE_.push('tent','flag');
 MAPI.tent=['...........|.....#.....|....###....|....###....|...##+##...|...##+##...|..##+++##..|..##+++##..|.##+++++##.|.#########.|...........','#dbb27c','#3a2c24','#2a1a14']}
// ---------- the ground plan ----------
// A mix of two kinds of place. Three or four big open ones, drawn from the region's own pool (PLACES in places.js), where
// you wander, find camps and landmarks and nothing shuts behind you. And small clearings, where the gates close until it
// is settled. They lie at different heights (r.lv, in steps of UP_H) with a gap between them, joined by bridges and
// climbing paths, and always with at least one way round. A place with a `cut` is itself in two heights: a bank you can
// leap but not walk up, and a ramp wherever a way crosses it. rooms.fld is not a room, only the box round everything
// (and the heights).
const UP_H=1.4,wildAt=(x,z)=>rooms.find(r=>r.wild&&inRoom(r,x,z)),
cutAt=(r,x)=>built()?r.z+r.cut+.5:r.z+r.cut+1.4*Math.sin((x-r.x)*.24+r.ph[0])+.7*Math.sin((x-r.x)*.55+r.ph[1]),
lvAt=(r,x,z)=>r.lv+(r.cut&&z<cutAt(r,x)?1:0),
// where the ways through a place meet. Below the foot of the ramp, so no path ever runs along the side of one
mid_=r=>{r.cx=r.x+(r.w>>1);r.cz=r.cut?r.z+r.cut+11:r.z+(r.d>>1)};
function heights(L,out){const H=new Float32Array(N*N),S_=new Uint8Array(N*N),B=L.find(r=>r.type=='boss'),set=(x,z,h)=>{if(x>=0&&z>=0&&x<N&&z<N){H[z*N+x]=h;S_[z*N+x]=1}};
 for(const r of L)for(let z=r.z-2;z<=r.z+r.d+2;z++)for(let x=r.x-2;x<=r.x+r.w+2;x++)set(x,z,lvAt(r,x,z)*UP_H);
 // a ramp, five wide, wherever a way crosses a bank. lip: the last of the high ground along its width
 for(const r of L)if(r.cut){let D=[];for(const l of links)if(l.a==r||l.b==r){if(l.dz&&(l.a==r?l.dz<0:l.dz>0))D.push(l.m);else if(l.dx&&l.m<cutAt(r,r.cx)+2)D.push(r.cx)}D=[...new Set(D)];if(!D.length)D.push(r.cx+(r.w*.2|0)*(r.ph[0]>3?1:-1));if(D.length==1&&r.w>33)D.push(D[0]>r.cx?r.x+8:r.x+r.w-9);if(D.some((a,i)=>D.some((b,j)=>j<i&&Math.abs(a-b)<8)))return null;r.ramps=D.map(m=>{const at=m-2;let lip=0;for(let o=0;o<=5;o++)lip=Math.max(lip,Math.ceil(cutAt(r,at+o))-1);for(let o=0;o<=5;o++)for(let q=lip-4;q<=lip+5;q++)set(at+o,q,(r.lv+1-clamp((q-lip)/5,0,1))*UP_H);return{at,lip}})}
 for(const l of sec?[...links,sec.l]:links){const c=l.c,X=l.dx,n=X?c.w:c.d,a=X?c.x:c.z,b=X?c.z:c.x,w=X?c.d:c.w,P0=X?[a,b+(w>>1)]:[b+(w>>1),a],P1=X?[a+n,b+(w>>1)]:[b+(w>>1),a+n],h=([x,z])=>H[z*N+x],h0=h(P0),h1=h(P1);if(Math.abs(h1-h0)/n>.45)return null;
  for(let o=-1;o<=w+1;o++)for(const e of [a,a+n]){const q=X?H[(b+o)*N+e]:H[e*N+b+o];if(Math.abs(q-(e==a?h0:h1))>.02)return null}
  l.rise=(h1-h0)/n;for(let u=0;u<=n;u++)for(let o=-1;o<=w+1;o++)X?set(a+u,b+o,h0+(h1-h0)*u/n):set(b+o,a+u,h0+(h1-h0)*u/n)}
 // the road that leads down from him again
 const top=B.lv*UP_H,down=u=>top*(1-sst(.3,8,u));for(const d of out)for(let u=1;u<10;u++)for(let o=-17;o<18;o++)d=='E'?set(B.x+B.w+u,B.cz+o,down(u)):set(B.cx+o,B.z-u,down(u));
 // whatever hangs over an edge goes with the nearest ground
 let q=[];for(let i=0;i<N*N;i++)if(S_[i])q.push(i);for(let k=0;k<6;k++){const n=[];for(const i of q)for(const o of[1,-1,N,-N])if(S_[i+o]===0){S_[i+o]=1;H[i+o]=H[i];n.push(i+o)}q=n}return H}
function wildPlace(s){const r={type:'place',wild:s.k,spec:s,k:'place',size:'place',w:32+Math.random()*9|0,d:28+Math.random()*8|0,ln:[],ph:[rnd(TAU),rnd(TAU),rnd(TAU)]};
 if(s.cut||s.cut==null&&Math.random()<.4){r.cut=10+Math.random()*3|0;r.d=Math.max(r.d,r.cut+20+Math.random()*4|0)}
 const hw=r.w/2,hd=r.d/2,p=r.ph,m=r.mask=new Uint8Array(r.w*r.d);for(let z=0;z<r.d;z++)for(let x=0;x<r.w;x++){const u=(x+.5-hw)/hw,v=(z+.5-hd)/hd,a=Math.atan2(v,u),q=(Math.abs(u)**3+Math.abs(v)**3)**(1/3);if(q<.9+.06*Math.sin(a*3+p[0])+.045*Math.sin(a*5+p[1])+.03*Math.sin(a*8+p[2]))m[z*r.w+x]=1}return r}
function mixPlan(f,io){const E_=io.out.includes('E'),N_=io.out.includes('N'),x0=io.in=='E'?SX+2:EDGE+4,z1=io.in=='N'?N-SX-2:N-EDGE,okB=b=>b.x>=x0&&b.z>=(N_?WAYOUT+MELD+3:EDGE)&&b.x+b.w<=(E_?N-WAYOUT-MELD-3:N-EDGE)&&b.z+b.d<=z1,
 corr=(a,b,dx,m,h)=>dx?{x:Math.min(a.x+a.w,b.x+b.w),z:m-h,w:Math.max(a.x,b.x)-Math.min(a.x+a.w,b.x+b.w),d:2*h+1}:{x:m-h,z:Math.min(a.z+a.d,b.z+b.d),w:2*h+1,d:Math.max(a.z,b.z)-Math.min(a.z+a.d,b.z+b.d)};
 for(let t=0;t<1400;t++){links=[];sec=null;const L=[],st=mk('start');if(io.in=='E'){st.x=SX;st.z=(N>>1)-6}else{st.x=(N>>1)-6;st.z=N-SX-st.d}st.lv=f==1?1:0;st.dep=0;mid_(st);L.push(st);const FW={E:[1,0],N:[0,-1]},sd_={E:[[0,1],[0,-1]],N:[[1,0],[-1,0]]},RT=[FW[io.in],FW[io.in],...sd_[io.in],...io.out.map(d=>FW[d])],ALL=[[1,0],[0,1],[0,-1],[-1,0]];
  // which height a clearing meets a way at. Not on or beside a bank
  const meets=(r,dx,m,face)=>{if(!r.cut)return r.lv;if(dx){const c=cutAt(r,face?r.x+r.w:r.x);if(m>c-6&&m<c+9)return null;return r.lv+(m<c?1:0)}return r.lv+(face?0:1)},
  join=(a,b,dx,dz,m,h,gap,k,lv)=>{const la=meets(a,dx,m,dx?dx>0:dz>0);if(la==null)return false;if(lv){b.lv=0;const lb=meets(b,dx,m,dx?dx<0:dz<0);if(lb==null)return false;const s=mix(k=='mouth'?[0]:b.type=='boss'?[1,1,0]:dz<0?[1,1,0]:dz>0?[-1,-1,0]:[1,-1,0]).map(d=>la+d-lb).filter(v=>v>=0&&v+(b.cut?1:0)<=(b.type=='boss'?2:3));if(!s.length)return false;b.lv=s[0]}else{const lb=meets(b,dx,m,dx?dx<0:dz<0);if(lb==null||Math.abs(la-lb)*UP_H/gap>.4)return false}return true};
  const attach=(b,from,dirs)=>{for(let g=0;g<90;g++){const a=pick(from),[dx,dz]=pick(dirs),big=a.wild||b.wild,u=Math.random(),W=big?u<.62?['bridge',[7,11],1]:['path',[5,8],pick([1,2])]:u<.3?['mouth',[2,3],2]:u<.65?['path',[4,7],pick([1,2])]:['bridge',[6,9],1],gap=W[1][0]+Math.random()*(W[1][1]-W[1][0]+1)|0,h=W[2],sa=dx?a.d:a.w,sb=dx?b.d:b.w,in_=r=>r.wild?r.cut&&dx?5:8:2,ia=in_(a),ib=in_(b);
    const m=(dx?a.z:a.x)+ia+h+(Math.random()*(sa-2*ia-2*h)|0),o=ib+h+(Math.random()*(sb-2*ib-2*h)|0);if(dx){b.x=dx>0?a.x+a.w+gap:a.x-gap-b.w;b.z=m-o}else{b.z=dz>0?a.z+a.d+gap:a.z-gap-b.d;b.x=m-o}mid_(b);
    if(!okB(b)||L.some(r=>r!=a&&lap(r,b.x,b.z,b.w,b.d,r.wild||b.wild?6:4))||links.some(q=>lap(q.c,b.x,b.z,b.w,b.d,3)))continue;
    if(b.type=='boss'&&(E_&&L.some(r=>r.x+r.w>b.x+b.w-3)||N_&&L.some(r=>r.z<b.z+3)))continue;
    const c=corr(a,b,dx,m,h);if(L.some(r=>r!=a&&lap(r,c.x,c.z,c.w,c.d,3))||links.some(q=>lap(q.c,c.x,c.z,c.w,c.d,3)))continue;if(!join(a,b,dx,dz,m,h,gap,W[0],1))continue;
    links.push({a,b,dx,dz,m,h,gap,k:W[0],c});a.ln.push(b);b.ln.push(a);b.dep=a.dep+1;L.push(b);return true}return false};
  const W_=mix(PLACES[TH.k].slice()).slice(0,f==1?4:3+(Math.random()<.3?1:0)).map(wildPlace),[a,b,c,d]=W_,g1=mk('fight',pick(['room','ell','field'])),g2=mk('fight',pick(['cross','bend','field'])),el=mk('elite',pick(['cross','field','bend'])),of=(...q)=>q.filter(Boolean),out=io.out.map(d=>FW[d]);
  if(!(attach(a,[st],RT)&&attach(b,[a],RT)&&attach(g1,[a,b],ALL)&&attach(c,[b,g1],RT)&&(!d||attach(d,[a,b,g1],ALL))&&attach(el,of(c,b,d),ALL)&&attach(g2,of(c,d,a),ALL)&&attach(mk('treasure'),[el,g1,g2],ALL)&&attach(mk('smith'),[b,c],ALL)&&attach(mk('shrine'),of(a,c,d,g2),ALL)&&(f<2||attach(mk('shrine'),of(b,c,d,g1),ALL))&&attach(mk('boss'),of(c,d,el,g2),[...out,...out,[1,0],[0,-1],...(N_?[]:[[0,1]])])))continue;
  // ways round
  let n=0;for(let i=0;i<L.length;i++)for(let j=0;j<L.length&&n<3;j++){const a=L[i],b=L[j];if(a==b||a.ln.includes(b)||[a,b].some(r=>['boss','start','treasure','smith'].includes(r.type))||!a.wild&&!b.wild)continue;for(const dx of[1,0]){const g=dx?b.x-a.x-a.w:b.z-a.z-a.d;if(g<5||g>16)continue;const lo=Math.max(dx?a.z:a.x,dx?b.z:b.x)+4,hi=Math.min(dx?a.z+a.d:a.x+a.w,dx?b.z+b.d:b.x+b.w)-5;if(hi<lo)continue;const m=lo+Math.random()*(hi-lo+1)|0,c=corr(a,b,dx,m,1);if(L.some(r=>r!=a&&r!=b&&lap(r,c.x,c.z,c.w,c.d,3))||links.some(q=>lap(q.c,c.x,c.z,c.w,c.d,3))||!join(a,b,dx,dx?0:1,m,1,g,'bridge'))continue;links.push({a,b,dx,dz:dx?0:1,m,h:1,gap:g,k:g>6?'bridge':'path',c});a.ln.push(b);b.ln.push(a);n++;break}}
  if(!n&&t<900)continue;planSecret(L,corr,b=>okB(b)&&(!N_||b.z>=L.find(r=>r.type=='boss').z+3));for(const r of L){mid_(r);if(r.type=='secret')r.lv=sec.a.lv}
  const H=heights(L,io.out);if(!H)continue;
  // camps: on flat ground, clear of the ways that lead through
  const C=[],put=(r,b)=>{const lane=new Set();for(const l of links)if(l.a==r||l.b==r){const s=l.a==r?1:-1,D=l.dx?[l.dx*s>0?r.x+r.w:r.x,l.m]:[l.m,l.dz*s>0?r.z+r.d:r.z];for(let q=Math.min(D[0],l.dx?r.cx:l.m);q<=Math.max(D[0],l.dx?r.cx:l.m);q++)for(let w=Math.min(D[1],l.dx?l.m:r.cz);w<=Math.max(D[1],l.dx?l.m:r.cz);w++)lane.add(w*N+q);for(let q=Math.min(l.m,l.dx?r.cz:r.cx);q<=Math.max(l.m,l.dx?r.cz:r.cx);q++)lane.add(l.dx?q*N+r.cx:r.cz*N+q)}
    for(let i=0;i<300;i++){b.x=r.x+2+Math.random()*(r.w-4-b.w)|0;b.z=r.z+2+Math.random()*(r.d-4-b.d)|0;b.cx=b.x+(b.w>>1);b.cz=b.z+(b.d>>1);if(C.some(q=>lap(q,b.x,b.z,b.w,b.d,2)))continue;let ok=1,h=null;for(let z=b.z-1;z<=b.z+b.d+1&&ok;z++)for(let x=b.x-1;x<=b.x+b.w+1;x++){if(!r.mask[(z-r.z)*r.w+x-r.x]&&(x<b.x+b.w&&z<b.z+b.d&&x>=b.x&&z>=b.z)){ok=0;break}const q=H[z*N+x];if(h==null)h=q;else if(Math.abs(q-h)>.01){ok=0;break}if(x>b.x+1&&x<b.x+b.w-2&&z>b.z+1&&z<b.z+b.d-2&&lane.has(z*N+x)){ok=0;break}}if(!ok)continue;b.ln=[r];b.in=r;b.open=1;b.dep=r.dep;C.push(b);return true}return false},
   camp=(type,w)=>({...mk('treasure'),type,w,d:w-1,k:'round',size:'camp',ln:[]});
  let ok=true;for(const r of W_){const q=r.spec.mark,b=q&&{type:'mark',w:q,d:q};r.mark=b&&put(r,b)?[b.cx,b.cz]:null;ok=ok&&(!q||r.mark)&&put(r,camp(r==c?'treasure':'fight',r==c?11:10))}if(!ok)continue;if(f==1)for(const r of mix(W_.filter(r=>!r.spec.full)).slice(0,2))put(r,camp('fight',10));
  for(let i=C.length;i--;)if(C[i].type=='mark')C.splice(i,1);const X0=Math.min(...L.map(r=>r.x)),Z0=Math.min(...L.map(r=>r.z)),X1=Math.max(...L.map(r=>r.x+r.w)),Z1=Math.max(...L.map(r=>r.z+r.d));for(const r of C)r.lv=0;L.splice(1,0,...C);L.fld={type:'field',x:X0,z:Z0,w:X1-X0,d:Z1-Z0,cx:st.cx,cz:st.cz,H,W:W_};return L}
 return null}
{const p0=plan;plan=function(f,io){return isOpen()&&mixPlan(f,io)||p0(f,io)};
 const s0=shapeOf;shapeOf=function(r){if(r.mask){r.m=r.mask.slice();return}s0(r)};
 const c0=pieces;let wild_=null;pieces=function(r){const F=rooms.fld;if(F&&wild_!=F){wild_=F;wild(F)}if(!r.open)c0(r)};
 const b0=buildFloor;buildFloor=function(f,key,dir){const hv=HVo;HV=HVo=null;b0(f,key,dir);const F=rooms.fld;if(F){HV=F.H;lift_(F);for(const[k,x,z,s,ry,c]of F.trees)fix(SCEN[k]||PROP[k],x,0,z,ry??hs(x,z)*TAU,s,0,0,c||(k==TH.tree&&DRESS[TH.k].tree?new T.Color(DRESS[TH.k].tree):norm1));fixAt=-9}level.traverse(o=>unlit_(o.material));HVo=hv}}
// a square's corners, turned so that it folds beside a corner that stands alone, not through it
const split_=(x,z,H)=>{const C=[[x,z],[x,z+1],[x+1,z+1],[x+1,z]];if(H){const[a,b,c,d]=C.map(([p,q])=>H[q*N+p]);if(Math.abs(b-d)<Math.abs(a-c))C.push(C.shift())}return C};
const steep=(H,x,z)=>{const i=z*N+x,a=H[i],b=H[i+1],c=H[i+N],d=H[i+N+1];return Math.max(a,b,c,d)-Math.min(a,b,c,d)>.55};
// in a town the higher ground stands on a wall of cut stone, straight, darker than the paving, with a kerb along the top
const copeC=new T.Color();PROP.cope=bake(grp(g=>{const m=mat('#fff');bx(m,-.25,.06,0,.49,.16,.36,g);bx(mat('#e8e4dc'),.25,.055,0,.49,.15,.36,g)}),260);
function wallCut(g,w){const c=(k,j)=>'#'+new T.Color(TH.stone[j%4]).multiplyScalar(k).getHexString(),h=Q*.5|0,l=Q*.9|0;copeC.set(TH.stone[2]).multiplyScalar(.84);g.fillStyle=c(.38,1);g.fillRect(0,0,w,w);const n=Math.round(w/l),m=Math.round(w/h);for(let r=0;r<m;r++)for(let i=-1;i<n+1;i++){const x=Math.round((i+(r%2?.5:0))*w/n),y=Math.round(r*w/m),X=Math.round((i+1+(r%2?.5:0))*w/n),Y=Math.round((r+1)*w/m),j=((i+n)%n*7+r*5)%11;g.fillStyle=c([.6,.66,.56][j%3],j);g.fillRect(x+1,y+1,X-x-1,Y-y-1);g.fillStyle=c(.76,j);g.fillRect(x+1,y+1,X-x-1,1);if(j<2){g.fillStyle=c(.46,j);g.fillRect(x+4,y+4,3,1);g.fillRect(x+6,y+5,2,1)}}}
// the ground was built flat. Raise it, give every place its own colour, and face the steep squares with earth
function lift_(F){const H=F.H;for(const o of level.children){const p=o.geometry?.attributes.position;if(!p)continue;const n=o.geometry.attributes.normal,c=o.geometry.attributes.color;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),h=hgt(x,z);if(c&&n.getY(i)>.9&&Math.abs(y)<.003){const w=wildAt(x,z);if(w){const t=w.spec.c;c.setXYZ(i,c.getX(i)*t[0],c.getY(i)*t[1],c.getZ(i)*t[2])}}if(h)p.setY(i,y+h*(y>=0?1:clamp((y-LAND)/-LAND,0,1)))}p.needsUpdate=true}
 const Q_=quads(),bt=built(),t=canvas(8*Q,8*Q,bt?wallCut:cliffArt),bc=new T.Color(DRESS[TH.k].bush);t.wrapS=t.wrapT=T.RepeatWrapping;
 // which way the ground falls at a corner. Shared by the squares around it, so they meet without a gap
 const fall=(a,b)=>{const i=b*N+a,x=H[i-1]-H[i+1],z=H[i-N]-H[i+N],l=Math.hypot(x,z)||1;return[x/l,.12,z/l]};
 for(const[x,z]of F.banks){const C=split_(x,z,H),h=C.map(([a,b])=>H[b*N+a]),n=C.map(([a,b])=>fall(a,b)),i=z*N+x,gx=(H[i+1]+H[i+N+1]-H[i]-H[i+N])/2,gz=(H[i+N]+H[i+N+1]-H[i]-H[i+1])/2,l=Math.hypot(gx,gz)||1,nx=-gx/l,nz=-gz/l,top=Math.max(...h),V=C.map(([a,b],j)=>[a+n[j][0]*.05,h[j]+.03,b+n[j][2]*.05]),U=C.map(([a,b],j)=>[(Math.abs(nz)>Math.abs(nx)?a:-b)/8,bt?h[j]/8:1+(h[j]-top)/8]);G[i]=5;if(bt){if(Math.min(Math.abs(gx),Math.abs(gz))<.02&&Math.max(Math.abs(gx),Math.abs(gz))>.6)fix(PROP.cope,x+.5-nx*.6,.1,z+.5-nz*.6,Math.abs(nx)>.5?Math.PI/2:0,1,0,0,copeC)}
   for(const T_ of[[0,1,2],[0,2,3]]){const q=T_.map(j=>h[j]);if(Math.max(...q)-Math.min(...q)<.3)continue;const k=[...T_,T_[2]];Q_.add(...k.map(j=>V[j]),k.map(j=>n[j]),k.map(j=>U[j]))}
   const q=bt?.5:hs(x,z,21);if(q<.16)fix(PROP.mossrock,x+.5+nx*.75,0,z+.5+nz*.75,q*40,.45+q*2);else if(q>.8)fix(PROP.bush,x+.5-nx*.6,0,z+.5-nz*.6,q*40,.55+(q-.8)*1.4,0,0,bc)}
 const m=Q_.glow([]).mesh(mat('#fff',{map:t,vertexColors:true}));m.castShadow=false;level.add(m)}
// ---------- what stands in the camps ----------
// a pond stops short of a path
const dryPath=()=>{const C=rooms.path;if(!C)return;for(const p of ponds){const n=Math.ceil(p.r)+1,X=Math.floor(p.x),Z=Math.floor(p.z);for(let z=Z-n;z<=Z+n;z++)for(let x=X-n;x<=X+n;x++)if(C[ix(x,z)])p.r=Math.min(p.r,Math.hypot(clamp(p.x,x,x+1)-p.x,clamp(p.z,z,z+1)-p.z)/1.26-.08)}ponds=ponds.filter(p=>p.r>.75)};
{const f0=furnish;furnish=function(){f0();const F=rooms.fld;if(!F)return;let box=mix([0,18+P.floor*6,18+P.floor*6,-1,-1]);for(const r of rooms){if(!r.open)continue;r.clear=false;const X=r.cx+.5,Z=r.cz+.5,a=rnd(TAU),at=(q,d)=>[X+Math.sin(a+q)*d,Z+Math.cos(a+q)*d],R=r.type=='elite'?5.6:4.2;
   if(r.type!='treasure'){const[x,z]=at(0,1.9);stuff.push({t:'camp',x,z,r:.75,fire:1})}
   for(const q of r.type=='elite'?[1.5,2.6,4.2]:r.type=='treasure'?[2.4]:[1.7,3.4]){const[x,z]=at(q,R);stuff.push({t:'tent',x,z,r:.95,ry:Math.atan2(X-x,Z-z)})}
   if(r.type=='elite'){const[x,z]=at(5.4,R);stuff.push({t:'flag',x,z,r:.2,ry:.785})}
   const p=r.type=='fight'?box.pop():-1;if(p>=0){const[x,z]=at(Math.PI,2);stuff.push({t:'chest',x,z,r:.6,ry:0,use:'chest',price:p,far:1})}
   for(let i=0;i<3+rnd(3);i++){const[x,z]=at(rnd(TAU),R+rnd(.6,-.4));if(!stuff.some(s=>Math.hypot(s.x-x,s.z-z)<(s.r||.4)+.6))stuff.push({t:'barrel',x,z,r:.42,ry:rnd(6)})}}
  for(let i=0,g=0;i<16&&g<400;g++){const w=pick(F.W),x=w.x+rnd(w.w-4,4),z=w.z+rnd(w.d-4,4);if(roomy(x,z,.8)&&KEEP[ix(x|0,z|0)]<2&&!rooms.some(r=>r.open&&inRoom(r,x,z))){i++;stuff.push({t:'barrel',x,z,r:.42,ry:rnd(6)});if(Math.random()<.5&&roomy(x+1,z+.3,.5))stuff.push({t:'barrel',x:x+1,z:z+.3,r:.42,ry:rnd(6)})}}};
 const m0=makePonds;makePonds=function(){m0();dryPath();const F=rooms.fld;if(!F)return;const kd=RULE()=='ice'?'ice':'water',pool=(x,z,n,s,R)=>{for(let i=0;i<n;i++){const a=i*2.4+rnd(.5),d=i?R*Math.sqrt(i/n)*rnd(1.1,.8):0;ponds.push({x:x+Math.sin(a)*d*1.25,z:z+Math.cos(a)*d,r:rnd(s,s*.75),k:kd,s:rnd(9),fire:0,ash:0})}};
  for(const r of F.W)if(r.pond||r.wet){if(r.pond){const[x,z]=r.pond;pool(x+.5,z+.5,9,3.1,5.2)}for(let g=0,n=0;g<200&&n<(r.wet||2);g++){const x=r.x+rnd(r.w-5,5),z=r.z+rnd(r.d-5,5);if(!roomy(x,z,1.4)||KEEP[ix(x|0,z|0)]||[[3,0],[-3,0],[0,3],[0,-3]].some(([a,b])=>Math.abs(hgt(x+a,z+b)-hgt(x,z))>.02)||ponds.some(p=>Math.hypot(p.x-x,p.z-z)<p.r+4))continue;n++;pool(x,z,3,2,1.6)}
   dryPath();if(kd=='water'&&ponds.length)for(let g=0,n=0;g<500&&n<26;g++){const p=pick(ponds),a=rnd(TAU),x=p.x+Math.sin(a)*(p.r+.1),z=p.z+Math.cos(a)*(p.r+.1);if(ponds.some(q=>q!=p&&Math.hypot(q.x-x,q.z-z)<q.r-.2)||!roomy(x,z,.4)||KEEP[ix(x|0,z|0)]==1)continue;if(!inRoom(r,x,z))continue;n++;fix(SCEN.reeds,x,0,z,rnd(TAU),rnd(1,.7))}}
  // nothing grows in the middle of a pond
  for(let i=fixed.length;i--;){const f=fixed[i];if(f[2]==0&&SMALL.has(f[0])&&pondAt(f[1],f[3],'water'))fixed.splice(i,1)}fixAt=-9}}
// ---------- living there ----------
// idle: has not seen you. camp: which one it belongs to. prowl: came looking for you, and gives up if you get away
const awake=e=>e.hp>0&&!e.idle&&e.k!='dummy',campOf=r=>E.filter(e=>e.camp==r&&e.hp>0);
const rouse=r=>{let n=0;for(const e of campOf(r))if(e.idle){e.idle=0;n++;e.cd=rnd(1.1,.35);e.lv=4}if(n){SND.gate();speak('fight',.3,14);word(r.cx+.5,r.cz+.5,pick(['There','Hey','Look']))}};
{const c0=beCalm;beCalm=function(e,dt,dx,dz){if(!e.idle)return c0(e,dt,dx,dz);const d=Math.hypot(dx,dz);if(e.hp<e.mx||e.hit>0||d<(e.champ?9:7.5)&&!me.dead&&los(e.x,e.z,me.x,me.z)){rouse(e.camp);return false}
  e.wt=(e.wt??rnd(3))-dt;if(e.wt<0){e.wt=rnd(4,1.5);const a=rnd(TAU);e.go=Math.random()<.55?[e.hx_+Math.sin(a)*1.6,e.hz_+Math.cos(a)*1.6]:0}let run=0;if(e.go&&!e.b.root){const x=e.go[0]-e.x,z=e.go[1]-e.z,q=Math.hypot(x,z);if(q>.3){e.f=turn(e.f,Math.atan2(x,z),dt*5);move(e,x/q*1.1*dt,z/q*1.1*dt,e.r);run=.4}else e.go=0}else e.f=turn(e.f,Math.atan2(e.camp.cx+.5-e.x,e.camp.cz+.5-e.z),dt*2);e.run=run;e.cd=Math.max(e.cd,.4);e.arm=0;return true}}
function pitch(r,L,champs=0,idle=1){L.forEach((k,i)=>{let p=null;for(let g=0;g<40&&!p;g++){const a=i*2.4+rnd(.8),d=idle?rnd(r.type=='elite'?5:3.8,1.8):rnd(15,11),x=(idle?r.cx+.5:me.x)+Math.sin(a+g)*d,z=(idle?r.cz+.5:me.z)+Math.cos(a+g)*d;if(roomy(x,z,.6))p=[x,z]}if(!p)return;const e=spawn(k,p[0],p[1],i<champs?1:0);e.camp=r;e.idle=idle;[e.hx_,e.hz_]=p;if(!idle)spray(p[0],.3,p[1],TH.soil[1],12,4,.16)})}
const over_=r=>{const k=cur;cur=r;clearRoom();cur=k};
let fightM=0,lookK=0;
// the longer you stay the later it gets, and the more of them are about
const late=()=>P.late?.f==P.floor?P.late.t:0;
function prowl(dt){if(!P.late||P.late.f!=P.floor)P.late={f:P.floor,t:0,n:0,sp:0};const Q=P.late,a=Q.t;Q.t+=dt;const lv=Q.t/60;
 for(const[t,n,d]of[[150,'It is getting late','More of them are out looking for you'],[300,'It is dark now','They know where you are']])if(a<t&&Q.t>=t){say(n,d);SND.stairs()}
 for(const e of E)if(e.hp>0&&!e.b.boss){const d=Math.hypot(e.x-me.x,e.z-me.z);if(e.prowl&&d>33)e.lost_=1;else if(e.camp&&!e.idle&&!e.camp.siege&&d>30){e.idle=1;e.x=e.hx_;e.z=e.hz_;e.hp=e.mx;e.wind=0}}if(E.some(e=>e.lost_))E=E.filter(e=>!e.lost_);
 if(cur?.type=='smith'||cur?.lock&&!cur.clear||me.dead||cere)return;Q.n=(Q.n??14)-dt;if(!Q.sp&&Q.n<1&&a<12)Q.n=12-a+1;if(Q.n>0)return;Q.n=Math.max(5,13-lv*1.4)*rnd(1.2,.85);const out=E.filter(e=>e.prowl&&e.hp>0).length,cap=Math.min(24,5+lv*3.2);if(out>=cap||!flow)return;
 let b=Math.min(11,2+lv*1.4);const v=Math.hypot(me.vx,me.vz)>2?Math.atan2(me.vx,me.vz):rnd(TAU);for(let g=0;g<50;g++){const f=v+rnd(1.3,-1.3)*(1+g*.08),d=rnd(21,17),x=me.x+Math.sin(f)*d,z=me.z+Math.cos(f)*d;if(!roomy(x,z,.8)||!(flow[ix(Math.floor(x),Math.floor(z))]>0)||rooms.some(r=>(!r.clear||r.type=='smith')&&inRoom(r,x,z,-2)))continue;
  let first=1;for(let q=0;q<12&&b>0;q++){const k=pick(TH.foes);if(KS[k].root||KS[k].$>b+.6&&!first)continue;b-=KS[k].$;first=0;const[X,Z]=near1(x+rnd(1.8,-1.8),z+rnd(1.8,-1.8)),e=spawn(k,X,Z,lv>3.5&&Math.random()<.1?1:0);e.prowl=1;e.sp*=1.12;Q.sp+=KS[k].$;if(Q.sp>70&&Math.random()<Math.min(.85,(Q.sp-70)/80))e.poor=1}break}}
// the light goes with the hour, and comes back when the boss is down
const DUSK=new T.Color('#ff8a50'),NIGHT=new T.Color('#6a6ac8');
function dusk(dt){const F=rooms.fld;if(seam)return;const w=F&&!bossR.clear?clamp((late()-90)/220,0,1):0;if(!w&&!lookK)return;const k0=lookK;lookK+=(w-lookK)*Math.min(1,dt*(w?1.5:.7));if(lookK<.004&&!w)lookK=0;const k=lookK;mixC(sun.color,TH.sun[0],TH.sun[0],0);sun.color.lerp(DUSK,Math.min(1,k*1.3)*.75);sun.intensity=TH.sun[1]*1.15*(1-.5*k);mixC(hemi.color,TH.hemi[0],TH.hemi[0],0);hemi.color.lerp(NIGHT,k*.7);hemi.intensity=TH.hemi[2]*1.12*(1-.32*k);TH.ground.forEach((c,i)=>landM.uniforms.c.value[i].set(c).multiply(LK.b.setRGB(1-.52*k,1-.55*k,1-.36*k)))}
{const l0=lock;lock=function(r){l0(r);if(rooms.fld&&r!=bossR){for(const e of E)if(e.camp&&!e.idle){e.idle=1;e.x=e.hx_;e.z=e.hz_;e.hp=e.mx;e.wind=0}for(const e of E)if(e.prowl&&!inRoom(r,e.x,e.z))e.lost_=1;E=E.filter(e=>!e.lost_)}if(r==bossR&&rooms.fld){for(const e of E)if(!e.b.boss)spray(e.x,.6,e.z,'#9c948c',8,3,.14);E=E.filter(e=>e.b.boss)}};
 const r0=roomStep;roomStep=function(dt){dusk(dt);const F=rooms.fld;if(!F||seam&&!start.seen||cur==bossR&&cur.lock&&!cur.clear||cur==null)return r0(dt);const r=rooms.find(q=>inRoom(q,me.x,me.z));
  // gates are shut round you, or you are in one of the small clearings: as anywhere else
  if(cur.lock&&!cur.clear&&!cur.open){fightM=0;F.mus=false;return r0(dt)}if(aloft())return;
  if(r&&!r.open){if(r.wild&&!r.seen)say(r.spec.n);r0(dt);if(cur?.lock&&!cur.clear||r==bossR)return}
  else if(r&&r!=cur){cur=r;if(!r.seen){r.seen=true;later.push({t:.1,fn:saveRun});if(!r.in.seen){r.in.seen=true;say(r.in.spec.n)}}tip('');drawMap()}
  for(const q of rooms){if(!q.open)continue;const d=Math.hypot(q.cx-me.x,q.cz-me.z);if(!q.spot&&d<20&&q.in.seen){q.spot=1;drawMap()}if(q.clear)continue;
   if(!q.up){if(d<30){q.up=1;const n=BUD.fight(P.floor)*(omen('company')?1.33:1);pitch(q,q.type=='elite'?wave(q,n*1.55):wave(q,n*(q.type=='treasure'?.7:rnd(1.05,.75))),q.type=='elite'?1:0)}}
   else if(!campOf(q).length){over_(q);if(q.type=='treasure')say('Nobody is guarding it now')}
   else if(d<26&&!panel&&Math.random()<dt*5&&q.type!='treasure'){const s=stuff.find(s=>s.fire&&inRoom(q,s.x,s.z));if(s)spray(s.x+rnd(.2,-.2),1+rnd(1.5),s.z,pick(['#8a889a','#a9a8b2','#6e6b80']),1,.5,.34,6,emb)}}
  if(!bossR.clear)prowl(dt);{const n=E.some(e=>awake(e)&&Math.hypot(e.x-me.x,e.z-me.z)<12);fightM=n?2.5:fightM-dt;const on=fightM>0;if(on!=F.mus){F.mus=on;tallowMusic_('fight',on)}}};
 const e0=enter;enter=function(walk){lookK=0;e0(walk);if(rooms.fld){drawMap();later.push({t:6.5,fn:()=>{if(!META.roam){META.roam=1;saveMeta();say('Go where you like','It gets late, and they come looking')}}})}}}
