// Tallow: drawing. Everything renders small, then every pixel is matched to one palette and outlined.
// The scripts are plain (not modules) and share one scope; index.html loads them in order.
// FORCE: lets rivals.js ask an old boss for one particular move (see act there)
let FORCE=null;const T=THREE,$=i=>document.getElementById(i),rnd=(a=1,b=0)=>b+Math.random()*(a-b),pick=a=>{if(FORCE&&a.length>2&&a.includes(FORCE.a)){if(FORCE.n++)throw FORCE;return FORCE.a}return a[Math.random()*a.length|0]},TAU=Math.PI*2,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const turn=(a,b,k)=>a+(((b-a+Math.PI*9)%TAU)-Math.PI)*Math.min(1,k);
let seed=7;const sr=(a=1,b=0)=>{seed=(seed*16807)%2147483647;return b+seed/2147483647*(a-b)},sp=a=>a[sr()*a.length|0];
// ---------- renderer: draw small, then colour every pixel from one palette ----------
const R=new T.WebGLRenderer({antialias:false,powerPreference:'high-performance'});R.setPixelRatio(1);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;$('view').append(R.domElement);
const S=new T.Scene();S.background=new T.Color('#0b0a14');
const cam=new T.OrthographicCamera(-1,1,1,-1,1,260),EYE=new T.Vector3(1,.8165,1).normalize().multiplyScalar(60);
cam.position.copy(EYE);cam.lookAt(0,0,0);cam.updateMatrixWorld();
const RT_=new T.Vector3(),UP_=new T.Vector3(),BK_=new T.Vector3();cam.matrixWorld.extractBasis(RT_,UP_,BK_);
const opt={minFilter:T.NearestFilter,magFilter:T.NearestFilter,type:T.HalfFloatType};
const colRT=new T.WebGLRenderTarget(4,4,opt),norRT=new T.WebGLRenderTarget(4,4,opt);norRT.depthTexture=new T.DepthTexture(4,4,T.UnsignedIntType);
// the second drawing holds which way each surface faces
// how many pixels wide one dab of colour is on people, what they carry, and creatures. 0: the same pixels as the rest of the world. 26 was tried and was too blocky. Outlines stay sharp
const CHUNK=0,dabs=(pp,w,h)=>{let n=!CHUNK||pp<22?1:clamp(Math.round(pp/CHUNK),2,8);if(n==5||n==7)n--;post.uniforms.nb.value=normM.uniforms.nb.value=n;normM.uniforms.s.value.set(w,h)};
const normM=new T.ShaderMaterial({uniforms:{nb:{value:1},s:{value:new T.Vector2(1,1)}},vertexShader:`varying vec3 v;varying float an;uniform float nb;uniform vec2 s;void main(){vec4 p=vec4(position,1.),c=vec4(0.,0.,0.,1.);vec3 n=normal;
#ifdef USE_INSTANCING
 mat3 m=mat3(instanceMatrix);n/=vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]))+1e-6;n=m*n;p=instanceMatrix*p;c=instanceMatrix*c;
#endif
 v=normalMatrix*n;gl_Position=projectionMatrix*modelViewMatrix*p;c=projectionMatrix*modelViewMatrix*c;vec2 q=mod(floor((c.xy*.5+.5)*s+.5),nb);an=(q.x+nb*q.y)/64.;}`,fragmentShader:'varying vec3 v;varying float an;void main(){gl_FragColor=vec4(normalize(v)*.5+.5,an);}'});
const PAL=('0b0a14 14121f 1c1a2b 131a2b 1a2338 23304a 2e4059 3a4059 50566f 7b8398 9ca6b4 c0cacc e0e8dc '+ // night and cool stone
 '262334 343044 444056 575369 6e6b80 8a889a a9a8b2 c9c8c8 '+ // stone
 '4f434c 685860 84706c a08c80 b8a890 '+ // stone by torchlight
 '2b1a22 42262a 5e3831 7d4e3a 9e6b48 bf8d5c dbb27c f0d9a8 fff3d6 '+ // wood, wax, warm stone
 '3a2030 522c3e 6e3e4e 8c545e ac7472 cc9c92 '+ // flesh
 '3a1020 5e1628 8c2030 c8323c e85a4a f58e6a '+ // reds
 '7a2c14 c04a20 e87a24 f9ad3a ffd968 fff2a8 '+ // fire
 '1a2a24 284030 3c5a34 55752a 7f9c3c b2c45c '+ // moss
 '123c44 1f5a5e 1f7a78 3aa090 7cc8ac 30503e 456e50 628e62 8fb382 183652 27577a 4484a4 84bccc 2e2a5c 4a4c9c 7c80cc 4e1c44 7a2856 a83c70 6b4a12 a8741a').split(' ');
const palV=PAL.map(h=>new T.Vector3(...[0,2,4].map(i=>parseInt(h.substr(i,2),16)/255)));
// dk: how dark it has got. Laid over the finished picture, so that nothing jumps from one colour of the palette to another as the light goes
const post=new T.ShaderMaterial({depthTest:false,uniforms:{dk:{value:new T.Vector3(1,1,1)},c:{value:colRT.texture},n:{value:norRT.texture},d:{value:norRT.depthTexture},s:{value:new T.Vector2()},pp:{value:20},mt:{value:0},ms:{value:1},mb:{value:new T.Vector4()},lo:{value:new T.Vector2()},mo:{value:new T.Vector2()},mc:{value:new T.Color('#fff')},al:{value:0},nb:{value:1},cp:{value:cam.position},cr:{value:RT_},cu:{value:UP_},cb:{value:BK_},ly:{value:-4},sf:{value:new T.Vector4(0,0,1,0)},la:{value:new T.Vector3(1,1,1)},lb:{value:new T.Vector3(1,1,1)},ha:{value:new T.Vector4()},hb:{value:new T.Vector4()},s2:{value:new T.Vector4(0,0,1,0)},l2:{value:new T.Vector3(1,1,1)},h2:{value:new T.Vector4()},o1:{value:new T.Vector2()},o2:{value:new T.Vector3()},pal:{value:palV}},
 vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`uniform sampler2D c,n,d;uniform vec3 dk;uniform vec2 s,mo;uniform vec4 mb;uniform vec2 lo;uniform float pp,mt,ms,al,ly,nb;uniform vec3 cp,cr,cu,cb,la,lb;uniform vec4 sf,ha,hb,s2,h2;uniform vec3 l2,o2;uniform vec2 o1;uniform vec3 mc;float mh(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}float mn(vec2 q){vec2 i=floor(q),g=fract(q);g=g*g*(3.-2.*g);return mix(mix(mh(i),mh(i+vec2(1,0)),g.x),mix(mh(i+vec2(0,1)),mh(i+vec2(1,1)),g.x),g.y);}uniform vec3 pal[${PAL.length}];
 float D(vec2 o){return texture2D(d,(gl_FragCoord.xy+o)/s).r*259.;}vec3 N(vec2 o){return texture2D(n,(gl_FragCoord.xy+o)/s).xyz*2.-1.;}
 float B(vec2 p){p=mod(floor(p),4.);float a=mod(p.x,2.),b=mod(p.y,2.),e=floor(p.x/2.),f=floor(p.y/2.);return (4.*mod(3.*a+2.*b-4.*a*b+4.,4.)+mod(3.*e+2.*f-4.*e*f+4.,4.))/16.-.47;}
 void main(){vec4 t=texture2D(c,gl_FragCoord.xy/s);bool fl=t.a>.8&&t.a<.95;if(fl&&nb>1.5){float a=floor(texture2D(n,gl_FragCoord.xy/s).a*64.+.5),m=t.a>.88?nb:nb<3.5?1.:nb*.5;vec2 o=vec2(mod(a,nb),floor(a/nb)),e=floor((floor(gl_FragCoord.xy)-o)/m)*m+o+floor(m*.5)+.5;vec4 b=texture2D(c,e/s);if(b.a>.8&&b.a<.95&&abs(texture2D(d,e/s).r-texture2D(d,gl_FragCoord.xy/s).r)*259.<.5)t=b;}vec3 k=t.rgb*1.12;float z=D(vec2(0)),hz=0.;
  if(al<.5){ // where in the world this pixel is. Light and haze belong to the place, so ground keeps its colour while you walk from one region to the next
   vec2 q=(gl_FragCoord.xy/s-.5)*s/pp;vec3 w=cp+cr*q.x+cu*q.y;float zz=z>255.?(w.y-ly)/cb.y:z+1.;w-=cb*zz;
   vec2 v1=w.xz+o1;float nn=mn(v1*.33)*.7+mn(v1*1.4+7.)*.3,g=clamp((dot(w.xz-sf.xy,sf.zw)-16.)/9.+.5+(nn-.5)*1.1,0.,1.);
   vec3 lv=mix(la,lb,g);vec4 H=mix(ha,hb,g);if(o2.z>.5){vec2 v2=w.xz+o2.xy;float n2=mn(v2*.33)*.7+mn(v2*1.4+7.)*.3,g2=clamp((dot(w.xz-s2.xy,s2.zw)-16.)/9.+.5+(n2-.5)*1.1,0.,1.);lv=mix(lv,l2,g2);H=mix(H,h2,g2);}
   if(t.a>.8)k*=lv;hz=smoothstep(-1.1,ly,w.y)*H.a;k=mix(k,H.rgb*(.55+.45*dot(k,vec3(.4))/max(.05,dot(H.rgb,vec3(.4)))),hz);}
  if(t.a>.8){float o=0.,h=0.;vec3 m=N(vec2(0));vec2 e[4];e[0]=vec2(1,0);e[1]=vec2(-1,0);e[2]=vec2(0,1);e[3]=vec2(0,-1);
   for(int i=0;i<4;i++){float q=D(e[i])-z;if(q>.22+2.6/pp)o=1.;else if(q>-.05&&dot(N(e[i]),m)<.45)h=1.;}
   if(o>0.)k*=mix(.24,.72,hz);else if(h>0.&&(!fl||nb<1.5))k=k*1.22+.006;}
  // a bank of mist that stands at the end of the road (mb: hero x, hero y in pixels, where it begins along the road, which way)
  if(mb.w!=0.){vec2 o=gl_FragCoord.xy-mb.xy,q=(gl_FragCoord.xy+mo);float a=mn(q*vec2(.016,.03)+vec2(mt*.1,0.))*.65+mn(q*vec2(.04,.075)-vec2(mt*.16,mt*.02))*.35,x=(o.x/.7071-ms*o.y/.35355)/(2.*pp),r=length(o*vec2(1.,1.35))/pp;
   float f=(x-mb.z)*mb.w*.24+a*1.5-.55;f=min(f,(r-2.3)*.55+a*.9-.2);k=mix(k,mc*(a>.56?1.1:a>.42?1.:.92),f>.62?1.:f>.4?.72:f>.2?.36:0.);}
  // close to death (lo: how close, heartbeat): colour drains out of the world and the dark closes in with every beat
  if(lo.x>0.){vec2 q=(gl_FragCoord.xy/s-.5)*2.;float g=dot(k,vec3(.3,.59,.11));k=mix(k,vec3(g)*vec3(1.06,.96,.98),lo.x*.72);float e=max(abs(q.x),abs(q.y))*.55+length(q)*.45+B(gl_FragCoord.xy)*.16+lo.y*.1*lo.x;float w=1.12-.34*lo.x;if(e>w+.2)k=vec3(.006,.002,.006);else if(e>w+.1)k=mix(k,vec3(.05,.004,.01),.78);else if(e>w)k=mix(k,vec3(.13,.008,.018),.5);}
  k=pow(clamp(k,0.,1.),vec3(1./2.2));
  float b=9.;vec3 r=k;for(int i=0;i<${PAL.length};i++){vec3 q=(k-pal[i])*vec3(1.,1.25,.85);float w=dot(q,q);if(w<b){b=w;r=pal[i];}}
  gl_FragColor=vec4(al>.5?r:r*dk,al>.5?step(.05,t.a):1.);}`});
const postS=new T.Scene(),postC=new T.Camera();{const m=new T.Mesh(new T.PlaneGeometry(2,2),post);m.frustumCulled=false;postS.add(m)}
let ppu=22,lift=0;
// ---------- helpers ----------
const ramp=new T.DataTexture(new Uint8Array([70,130,195,255]),4,1,T.RedFormat);ramp.minFilter=ramp.magFilter=T.NearestFilter;ramp.needsUpdate=true;
// every plain surface gets a coarse pixel texture, fixed to the object so it never swims
const grain=(m,k=12)=>{m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vOP;').replace('#include <begin_vertex>','#include <begin_vertex>\nvOP=position;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vOP;float gH(vec3 q){return fract(sin(dot(q,vec3(12.9898,78.233,37.719)))*43758.5453);}').replace('#include <color_fragment>',`#include <color_fragment>\nfloat g1=gH(floor(vOP*${k.toFixed(1)}+.01)),g2=gH(floor(vOP*${(k*.36).toFixed(2)}+7.3));diffuseColor.rgb*=(g2>.66?1.13:g2<.3?.84:1.)*(g1>.9?1.24:g1<.13?.74:1.);`)};m.customProgramCacheKey=()=>'grain'+k;return m};
// shuffle. Never sort by a random number: browsers do not always do that the same way twice, and a saved region has to grow back exactly.
// Journeys from before version 8 were grown with the old way, and keep it
const mix=a=>{if(typeof P!='undefined'&&P&&P.v<8)return a.sort(()=>Math.random()-.5);for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const mat=(c,o={})=>{const m=new T.MeshToonMaterial({color:c,gradientMap:ramp,...o});return o.map?m:grain(m)},glow=c=>new T.MeshBasicMaterial({color:c});
// things lying flat on the ground are drawn a little nearer than they are, each kind by its own amount, so that no two of them fight over the same place.
// drawings on the floor .03, liquid, cracks and fire .09, shadows of what is coming .2, rings .24
const nigh_=(m,d)=>{const f=m.onBeforeCompile,k=m.customProgramCacheKey?.bind(m);m.onBeforeCompile=(s,r)=>{f?.call(m,s,r);s.vertexShader=s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\ngl_Position.z-='+(d*2/259).toFixed(7)+';')};const q=k?.();m.customProgramCacheKey=()=>q+'near'+d;return m};
// a drawing on the floor does not answer to the flash of a blow: its colours would jump from one to the next
const calm_=m=>{const f=m.onBeforeCompile;m.onBeforeCompile=(s,r)=>{f?.call(m,s,r);s.fragmentShader=s.fragmentShader.replace('#include <lights_fragment_begin>',T.ShaderChunk.lights_fragment_begin.replace(/NUM_POINT_LIGHTS/g,'0'))};m.customProgramCacheKey=()=>'calm';return m};
const mesh=(g,m,x=0,y=0,z=0,p=S)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
const box=new T.BoxGeometry(1,1,1),D=new T.Object3D(),col=new T.Color();
const bx=(m,x,y,z,w,h,d,p)=>{const o=mesh(box,m,x,y,z,p);o.scale.set(w,h,d);return o};
const cyl=(a,b,h,n=16)=>new T.CylinderGeometry(a,b,h,n),ball=(r,n=14)=>new T.SphereGeometry(r,n,n*.7|0),lathe=(...p)=>new T.LatheGeometry(p.map(q=>new T.Vector2(q[0],q[1])),18);
const canvas=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.magFilter=T.NearestFilter;t.minFilter=T.LinearMipmapLinearFilter;t.anisotropy=8;return t};
const Q=22; // texture pixels per metre, close to the screen's
// ---------- stone, drawn pixel by pixel ----------
const STONE=['#626075','#626075','#686679','#686679','#5c5a6e','#6f6d80'];
function brick(g,x,y,w,h,c,mossy=0){const f=(k,a,b,p,q)=>{g.fillStyle=k;g.fillRect(a,b,p,q)};
 f(c,x,y,w-1,h-1);f('#ffffff2e',x,y,w-2,1);f('#ffffff1c',x,y,1,h-2);f('#0000003a',x,y+h-2,w-1,1);f('#00000028',x+w-2,y+1,1,h-2);
 for(let i=0;i<w*h/110;i++)f(sr()<.5?'#0000001c':'#ffffff16',x+1+(sr()*(w-3)|0),y+1+(sr()*(h-3)|0),1+sr(2)|0,1);
 if(sr()<.05){let a=x+sr(w-3,2),b=y;while(b<y+h-1){f('#1c1a2bb0',a|0,b,1,1);a+=sr(1.5,-1.5);b++;if(sr()<.1)break}}
 if(sr()<mossy)for(let i=0;i<w*.7;i++){const a=sr(w-2),b=h-2-Math.abs(sr(h*.7)*sr());f(sp(['#3c5a34','#284030','#55752a']),x+a|0,y+b|0,sr(3,1)|0,1)}}
const wallTex=(L,Ht,extra)=>canvas(L*Q,Ht*Q,(g,w,h)=>{g.fillStyle='#262334';g.fillRect(0,0,w,h);const rh=11;for(let y=h-rh,r=0;y>-rh;y-=rh,r++){let x=r%2?-11:0;while(x<w){const b=22;brick(g,x|0,y,b,rh,sp(STONE),r<1?.4:.02);x+=b}}extra&&extra(g,w,h)});
// ---------- lights: one sun that never moves. Torchlight is painted into the ground and walls when a region is built ----------
const hemi=new T.HemisphereLight('#a39bb4','#2c2638',1);S.add(hemi);
const sun=new T.DirectionalLight('#d6d0e0',.8);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-21,right:21,top:21,bottom:-21,near:1,far:62});sun.shadow.bias=-.002;sun.shadow.normalBias=.03;S.add(sun,sun.target);
// the shadow map follows the view in whole shadow pixels, so shadows stay put while you walk
const SUN=new T.Vector3(8,22,14),sR=new T.Vector3(0,1,0).cross(SUN).normalize(),sU=SUN.clone().normalize().cross(sR),sC=new T.Vector3();
function aimSun(x,z){const t=42/2048*4;sC.set(x,0,z);const a=sC.dot(sR),b=sC.dot(sU);sC.addScaledVector(sR,Math.round(a/t)*t-a).addScaledVector(sU,Math.round(b/t)*t-b);sun.target.position.copy(sC);sun.position.copy(sC).add(SUN)}
const fl=new T.PointLight('#ff9a4a',0,12,1.2);S.add(fl);
// ---------- small builders ----------
const wood=mat('#7d4e3a'),woodD=mat('#5e3831'),iron=mat('#444056'),gold=mat('#c8902e'),wax=mat('#ead8ac'),bone=mat('#d8ccae'),moss=mat('#4a682e');
// ---------- fire ----------
// Every flame in the game is this one. It is a drawing that always faces you, made anew about eight times a second, in three colours: tongues that
// climb, narrow and break off, pale at the heart and red where it goes out. It gives its own colour and answers to no light.
// kind 0: a candle, calm. 1: a torch, or anything that burns by itself. 2: wide, for wood and coals and ground. 3: a ball of it, thrown or breathed
// col 0: fire, 1: violet, 2: green, 3: cold
const flT={value:0},FLAME=new T.ShaderMaterial({uniforms:{t:flT},side:T.DoubleSide,vertexShader:`attribute vec4 fq;attribute vec3 fk;varying vec2 p;varying vec3 k;varying float asp;varying float old;void main(){old=0.;vec4 c=vec4(position,1.);float a=length(modelMatrix[0].xyz),b=length(modelMatrix[1].xyz),id=fk.z;
#ifdef USE_INSTANCING
 a*=length(instanceMatrix[0].xyz);b*=length(instanceMatrix[1].xyz);c=instanceMatrix*c;id+=float(gl_InstanceID)*.371;
#endif
#ifdef USE_INSTANCING_COLOR
 old=1.-instanceColor.r;
#endif
 vec4 v=modelViewMatrix*c;p=vec2(fq.x,fq.y);k=vec3(fk.xy,fract(id)*17.);asp=fq.z*a/max(.001,fq.w*b);v.xy+=vec2(fq.x*fq.z*a,(fq.y-(fk.x>2.5?.5:.0))*fq.w*b*.94);v.z+=fk.x>2.5?.1:.32*min(1.,fq.z*a*2.);gl_Position=projectionMatrix*v;}`,
 fragmentShader:`varying vec2 p;varying vec3 k;varying float asp;varying float old;uniform float t;float h(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}float n(vec2 q){vec2 i=floor(q),g=fract(q);g=g*g*(3.-2.*g);return mix(mix(h(i),h(i+vec2(1,0)),g.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),g.x),g.y);}
 // a wide fire: three tongues that rise by turns and lean, out of one low bed. Drawn three times, one inside the other
 bool wd(float x,float y,float T,float s){if(y<.0||y>1.)return false;if(y<.26*sqrt(max(0.,1.-x*x)))return true;for(int i=0;i<3;i++){float I=float(i)-1.,A=n(vec2(T*1.9+I*7.,s+I*3.)),H=(i==1?.66:.4)+.34*A,Y=y/H;if(Y>=1.)continue;float L=(n(vec2(T*1.3+I*4.,s*2.))-.5)*1.1+I*-.12,X=x-I*.5-L*Y*Y*.6,w=.5*pow(1.-Y,.72)*(1.-.35*smoothstep(.35,.8,Y));if(abs(X)<w)return true;}return false;}
 void main(){float T=floor(t*8.5)/8.5,s=k.z,x=p.x,y=p.y,f=0.,q=0.;
  if(k.x<.5){float H=.86+.12*n(vec2(T*4.,s));y/=H;x-=(n(vec2(T*2.2,s+3.))-.5)*.85*y*y;if(y>1.)discard;float w=1.3*sqrt(y+.01)*pow(1.-y,.95);f=1.-abs(x)/max(w,.01);if(f<0.)discard;q=f*.8+.55-y*.8;}
  else if(k.x<1.5){float a=n(vec2(x*1.5+s,y*1.9-T*2.6));x+=(n(vec2(y*1.4-T*1.8,s))-.5)*1.1*y;float w=.88*pow(y+.015,.3)*pow(max(0.,1.-y),.62);f=1.-abs(x)/max(w,.02)+(a-.5)*1.1*y-y*.12;if(f<.1)discard;q=f*.95+.28-y*.75;}
  else if(k.x<2.5){if(!wd(x,y,T,s))discard;q=wd(x/.68,y/.52,T,s)?1.:wd(x/.9,y/.86,T,s)?.5:0.;}
  else{vec2 c=vec2(x,y*2.-1.);float r=length(c),a=n(vec2(c.x*1.7+s,c.y*1.3+s*2.-T*2.6));f=1.-r+(a-.5)*(.7+.7*old)-old*.15;if(f<.2||r>1.)discard;q=.98-old*1.25+(f-.5)*.5;}
  int i=q>.72?1:q>.2?2:3;vec3 c;
  if(k.y<.5)c=i==1?vec3(1.,.686,.138):i==2?vec3(.947,.418,.042):vec3(.527,.069,.014);
  else if(k.y<1.5)c=i==0?vec3(.86,.72,1.):i==1?vec3(.62,.36,.93):i==2?vec3(.202,.216,.604):i==3?vec3(.2,.07,.47):vec3(.076,.012,.058);
  else if(k.y<2.5)c=i==0?vec3(.93,1.,.55):i==1?vec3(.445,.552,.107):i==2?vec3(.212,.333,.045):i==3?vec3(.0908,.178,.0232):vec3(.045,.102,.034);
  else c=i==0?vec3(.89,1.,.9):i==1?vec3(.527,.604,.604):i==2?vec3(.202,.578,.413):i==3?vec3(.0423,.352,.279):vec3(.0137,.195,.191);
  gl_FragColor=vec4(c/1.12,.5);}`});
const flameM=(kind,hw,h,col=0,seed=Math.random())=>{const g=new T.BufferGeometry(),P=[],q=[],k=[];for(const[x,y]of[[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]]){P.push(0,0,0);q.push(x,y,hw,h);k.push(kind,col,seed)}g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(P,3));g.setAttribute('fq',new T.Float32BufferAttribute(q,4));g.setAttribute('fk',new T.Float32BufferAttribute(k,3));g.boundingBox=new T.Box3(new T.Vector3(-hw*.7,kind==3?-h/2:0,-hw*.7),new T.Vector3(hw*.7,kind==3?h/2:h*.85,hw*.7));const m=new T.Mesh(g,FLAME);m.layers.set(1);m.frustumCulled=false;return m};
// s: how big. Small ones are candles
const fire=(x,y,z,s,p,col=0)=>{const f=new T.Group();f.position.set(x,y-.02,z);f.add(s<.45?flameM(0,.4*s,1.15*s,col):flameM(1,.5*s,1.35*s,col));p.add(f);return f},
 blaze=(x,y,z,hw,h,p,col=0)=>{const m=flameM(2,hw,h,col);m.position.set(x,y,z);p.add(m);return m};
const vm=grain(new T.MeshToonMaterial({vertexColors:true,gradientMap:ramp,side:T.DoubleSide})),vg=new T.MeshBasicMaterial({vertexColors:true});
function bake(g,cap){g.updateMatrixWorld(true);const out=[[],[]],fl_=[];g.traverse(o=>{if(!o.isMesh||o==g.slash)return;if(o.material==FLAME){fl_.push(o);return}const q=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();q.applyMatrix4(o.matrixWorld);out[o.material.isMeshBasicMaterial?1:0].push([q,o.material.color,q.attributes.color])});
 return out.map((L,k)=>{if(!L.length)return null;const P=[],N=[],C=[];for(const[q,c,k_]of L){const p=q.attributes.position,n=q.attributes.normal;for(let i=0;i<p.count;i++){P.push(p.getX(i),p.getY(i),p.getZ(i));N.push(n.getX(i),n.getY(i),n.getZ(i));k_?C.push(c.r*k_.getX(i),c.g*k_.getY(i),c.b*k_.getZ(i)):C.push(c.r,c.g,c.b)}}
  const B=new T.BufferGeometry();for(const[n,a]of[['position',P],['normal',N],['color',C]])B.setAttribute(n,new T.Float32BufferAttribute(a,3));const m=new T.InstancedMesh(B,k?vg:vm,cap);m.count=0;m.frustumCulled=false;m.castShadow=!k;m.receiveShadow=!k;m.setColorAt(0,new T.Color(1,1,1));for(let i=0;i<cap;i++)m.setColorAt(i,col.set('#fff'));S.add(m);return m}).filter(Boolean).concat(fl_.length?[bakeFl(fl_,cap)]:[])}
// the flames of a baked thing are kept apart from the rest of it, so that they can move
function bakeFl(L,cap){const B=new T.BufferGeometry(),A={position:[],fq:[],fk:[]},v=new T.Vector3();for(const o of L){const e=o.matrixWorld.elements,a=Math.hypot(e[0],e[1],e[2]),b=Math.hypot(e[4],e[5],e[6]),g=o.geometry.attributes;for(let i=0;i<g.position.count;i++){v.set(0,0,0).applyMatrix4(o.matrixWorld);A.position.push(v.x,v.y,v.z);A.fq.push(g.fq.getX(i),g.fq.getY(i),g.fq.getZ(i)*a,g.fq.getW(i)*b);A.fk.push(g.fk.getX(i),g.fk.getY(i),g.fk.getZ(i))}}for(const[n,k]of[['position',3],['fq',4],['fk',3]])B.setAttribute(n,new T.Float32BufferAttribute(A[n],k));B.setAttribute('normal',new T.Float32BufferAttribute(A.position,3));const m=new T.InstancedMesh(B,FLAME,cap);m.count=0;m.frustumCulled=false;m.castShadow=m.receiveShadow=false;m.layers.set(1);m.setColorAt(0,new T.Color(1,1,1));m.instanceColor.array.fill(1);S.add(m);return m}
const grp=f=>{const g=new T.Group();f(g);return g};
const FXM=(c,d=0)=>new T.ShaderMaterial({uniforms:{c:{value:new T.Color(c)}},vertexShader:'void main(){vec4 p=vec4(position,1.);\n#ifdef USE_INSTANCING\np=instanceMatrix*p;\n#endif\ngl_Position=projectionMatrix*modelViewMatrix*p;gl_Position.z-='+(d*2/259).toFixed(7)+';}',fragmentShader:'uniform vec3 c;void main(){gl_FragColor=vec4(c,.5);}',side:T.DoubleSide});
// how high the ground is: one number for each corner of a square, or nothing where the land is flat (open.js fills it in).
// Everything that moves counts its height from the ground, and is lifted here, at the moment it is drawn
let HV=null,HVo=null,HX=0,HZ=0; // heights of the ground, and those of the region you are leaving, which lies HX,HZ away
const hgt1=(H,x,z)=>{const a=Math.floor(x),b=Math.floor(z);if(a<0||b<0||a>238||b>238)return 0;const i=b*240+a,u=x-a,v=z-b;return(H[i]*(1-u)+H[i+1]*u)*(1-v)+(H[i+240]*(1-u)+H[i+241]*u)*v},hgt=(x,z)=>(HV?hgt1(HV,x,z):0)||(HVo?hgt1(HVo,x-HX,z-HZ):0),up=(x,z,y)=>(HV||HVo)&&y>-2.7?hgt(x,z):0;
const WHITE_=new T.Color(1,1,1),put=(m,x,y,z,ry=0,s=1,rx=0,rz=0,c=null)=>{D.position.set(x,y+up(x,z,y),z);D.rotation.set(rx,ry,rz,'YXZ');typeof s=='number'?D.scale.setScalar(s):D.scale.set(...s);D.updateMatrix();for(const q of m){const i=q.count;if(i>=q.instanceMatrix.count)return;q.setMatrixAt(i,D.matrix);if(c)q.setColorAt(i,q.material==vg&&!m.tg?WHITE_:c);q.count=i+1}};
const flush=m=>{for(const q of m){q.instanceMatrix.needsUpdate=true;if(q.instanceColor)q.instanceColor.needsUpdate=true}};
const quads=()=>{const P=[],n=[],U=[];return{P,glow(L){const c=[],w=TH.torch;for(let i=0;i<P.length;i+=3){let k=0;for(const q of L){const dx=P[i]-q[0],dy=P[i+1]-1.7,dz=P[i+2]-q[2],d=dx*dx+dy*dy*.6+dz*dz;if(d<30){const f=1-d/30,b=n[i]*dx+n[i+1]*dy+n[i+2]*dz;k+=f*f*(b<.6?.62:.12)}}k=Math.min(k,.95);c.push(1+k*w[0],1+k*.62*w[1],1+k*.26*w[2])}this.C=c;return this},add(a,b,c,d,nn,u){for(const[i,v]of[a,b,c,a,c,d].entries()){P.push(...v);n.push(...(nn[0].length?nn[[0,1,2,0,2,3][i]]:nn));U.push(...u[[0,1,2,0,2,3][i]])}},mesh(m){const B=new T.BufferGeometry();B.setAttribute('position',new T.Float32BufferAttribute(P,3));B.setAttribute('normal',new T.Float32BufferAttribute(n,3));B.setAttribute('uv',new T.Float32BufferAttribute(U,2));if(this.C)B.setAttribute('color',new T.Float32BufferAttribute(this.C,3));const o=new T.Mesh(B,m);o.castShadow=o.receiveShadow=true;o.frustumCulled=false;return o}}};
