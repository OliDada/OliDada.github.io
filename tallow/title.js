// Tallow: the first screen. It is the evening before. The village is dark but for the square, and the new candle stands in
// the middle of the stage with nobody beside it. The first press lights the two l's in the name. Pressing Set out brings the
// day back, the candle hops aside and somebody steps up (menu.js). The evening itself is the same light the black candle uses.
const EVE={k:0,wait:1,lit:[0,0],at:-1,raw:0,mid:0,mx:0,my:0,hid:0,chim:null};
const DUSK=new T.Vector3(.5,.45,.78),DEEP=new T.Vector3(.27,.25,.5);
// ---------- the flame beside what you have chosen ----------
// the same flame as in the name, six pictures of it in a row
{const w=10,h=16,n=6,c=document.createElement('canvas');c.width=w*n;c.height=h;const g=c.getContext('2d');for(let i=0;i<n;i++){const s=[0,1,1,0,-1,-1][i],H=[11,13,12,14,12,13][i],f=(q,a,b)=>{g.fillStyle=q;for(let j=0;j<a;j++){const k=j/a,W=Math.max(1,Math.round(b*Math.sin(Math.min(1,k*1.25+.3)*Math.PI*.86)*(1-k*.45)));g.fillRect(i*w+5-(W>>1)+Math.round(s*k*k*2),h-1-j,W,1)}};f('#120c14',H+1,9);f('#c8401e',H,7);f('#f9ad3a',H-2,5);f('#ffe27a',H-5,3)}
 document.documentElement.style.setProperty('--flame',`url(${c.toDataURL()})`)}
// ---------- the first press ----------
function wake_(){if(!EVE.wait||EVE.at>=0)return;EVE.at=0;wakeSnd();dispatchEvent(new Event('pointerup'));$('title').classList.remove('wait');$('title').classList.add('woke');const puff=i=>{EVE.lit[i]=.01;SND.fire?.();tone([392,523][i],[392,523][i],.9,.1,'triangle')};puff(0);setTimeout(()=>puff(1),330);setTimeout(()=>{EVE.wait=0;$('title').classList.remove('woke');const b=$('title').querySelector('.mnm .go');if(MN.st=='title')b?.focus({preventScroll:true});cheer(1.1,.35)},620)}
const held=e=>{if(!EVE.wait||MN.st!='title')return;if(e.type=='keydown'&&(e.metaKey||e.ctrlKey||e.altKey||/^(Meta|Control|Alt|F\d+)$/.test(e.key)))return;e.preventDefault();e.stopImmediatePropagation();if(e.type!='click'||!e.isTrusted)wake_()};
for(const k of['keydown','pointerdown','click'])addEventListener(k,held,true);
// ---------- what is on it ----------
{const t0=titleUI;titleUI=function(q){t0(q);if(MN.st!='title')return;ewes=[];geese=[];const o=$('title');o.classList.toggle('wait',!!EVE.wait);if(!EVE.wait)EVE.lit=[1,1];const v=(document.querySelector('script[src*="title.js"]')?.src.match(/v=(\d+)/)||[])[1];
  const c=document.createElement('div');c.className='mnf';c.innerHTML=`<p class="mnk">${mode=='mouse'?'<kbd>Arrows</kbd> Choose <kbd>Enter</kbd> Open':''}</p><p>${v?'Version '+v:''}</p>`;$('mnc').append(c);
  const p=document.createElement('p');p.className='mnpr';p.textContent=mode=='touch'?'Touch to begin':'Press any key';$('mnc').append(p);
  // pointing at a word chooses it, so there is only ever one chosen
  for(const b of o.querySelectorAll('.mnm .go')){b.addEventListener('pointerenter',e=>{if(e.pointerType=='mouse'&&document.activeElement!=b)b.focus({preventScroll:true})});b.addEventListener('focus',()=>{if(AC&&!EVE.wait)tone(520,560,.05,.05,'triangle')});b.addEventListener('click',()=>{wakeSnd();tone(392,523,.16,.1,'triangle');SND.fire?.()},true)}}}
addEventListener('keydown',e=>{if(MN.st!='title'||EVE.wait||e.metaKey||e.ctrlKey||e.altKey||!$('sett').hidden||$('tale'))return;const B=[...$('title').querySelectorAll('.mnm .go')].filter(b=>b.offsetParent);if(!B.length)return;const k=e.key.toLowerCase(),d={arrowleft:-1,a:-1,arrowup:-1,w:-1,arrowright:1,d:1,arrowdown:1,s:1}[k];if(!d)return;e.preventDefault();e.stopImmediatePropagation();const i=B.indexOf(document.activeElement);let j=i<0?0:i+d;
 // the big one is a row of its own
 if(/^(arrowup|w)$/.test(k))j=0;else if(/^(arrowdown|s)$/.test(k))j=i<=0?1:i;B[(j+B.length)%B.length]?.focus({preventScroll:true})},true);
// ---------- the evening ----------
// where the smoke comes out: the highest point of each house
const chims=()=>VHOUSE.filter((q,i)=>i%3!=2).map(([u,v,ry,k])=>{let b=[0,-9,0];for(const m of[PROP['vh'+k]].flat()){const p=m.geometry.attributes.position;for(let i=0;i<p.count;i++)if(p.getY(i)>b[1])b=[p.getX(i),p.getY(i),p.getZ(i)]}const[x,z]=vAt(u,v),s=1.22,c=Math.cos(ry),n=Math.sin(ry);return[x+(b[0]*c+b[2]*n)*s,b[1]*s,z+(-b[0]*n+b[2]*c)*s]});
{const d0=drawItems;drawItems=function(dt,t){const on=MN.st=='title'&&!DRM.on&&!FIN.on&&TH.k=='yard';
  const q=Math.min(dt,.05);EVE.k+=((on?1:0)-EVE.k)*(1-Math.exp(-q*(on?9:2.6)));if(EVE.k<.004)EVE.k=0;EVE.mid+=((on?1:0)-EVE.mid)*(1-Math.exp(-q*(on?20:6)));if(EVE.mid<.003)EVE.mid=0;VL.mid=EVE.mid;
  d0(dt,t);if(on){hg.visible=false;EVE.hid=1;for(const g of crew)if(g.hi==HERO)g.visible=true}else if(EVE.hid){EVE.hid=0;hg.visible=true}
  if(!EVE.k||TH.k!='yard'){post.uniforms.ng.value=0;return}const w=EVE.wait&&EVE.at<0?1:EVE.at>=0&&EVE.at<1.4?1-EVE.at/1.4:0,e=w*w*(3-2*w),n=post.uniforms.nt.value,fl=1+Math.sin(t*7)*.008+Math.sin(t*11.3)*.006;
  gX.copy(DUSK).lerp(DEEP,e);n.set(1,1,1).lerp(gX,EVE.k);post.uniforms.np.value.set(VC[0]+.5,VC[1]+.5,(14.5-5*e)*fl,1);post.uniforms.ng.value=1;
  }}
// the chimneys smoke
{const s0=drawSpec;drawSpec=function(t){s0(t);if(!EVE.k||TH.k!='yard')return;EVE.chim??=chims();EVE.chim.forEach(([x,y,z],i)=>{for(let j=0;j<6;j++){const a=((t*.16+j/6+i*.37)%1),s=(.1+a*.34)*Math.min(1,(1-a)*3)*EVE.k;im(orbM,x+a*a*1.5+Math.sin(t*.7+j*2+i)*.1*a,y+.1+a*2.5,z-a*a*.9,0,s,s*.85,s,a<.4?'#b8aca8':'#a098a0')}})}}
// ---------- the camera: it waits a little way off, comes in on the first press, and leans after the pointer ----------
{const m0=menuStep;menuStep=function(dt){if(MN.st!='title'){if(EVE.raw){EVE.raw=0}return m0(dt)}if(EVE.at>=0&&EVE.at<9)EVE.at+=dt;const a=EVE.at<0?(EVE.wait?0:1):Math.min(1,EVE.at/2.6),e=1-Math.pow(1-a,3);if(EVE.raw&&MN.z)zoomK=EVE.raw;const v0=MN.v0_;if(v0!=null&&EVE.raw)MN.v=v0;m0(dt);if(MN.st!='title')return;EVE.raw=zoomK;MN.v0_=MN.v;zoomK*=.9+.1*e;const q=1-Math.exp(-dt*3);EVE.mx+=((mode=='mouse'?MN.mx-.5:0)-EVE.mx)*q;MN.u+=EVE.mx*1.1;setPP();
  for(let i=0;i<2;i++)if(EVE.lit[i]>0&&EVE.lit[i]<1)EVE.lit[i]=Math.min(1,EVE.lit[i]+dt*3.2)}}
