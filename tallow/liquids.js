// Tallow: everything wet on the floor. One layer covers the ground, and each spot holds exactly one liquid. Two spills
// of the same thing run together, two different things meet at an edge.
const WET={blood:1,wax:2,slime:3,sap:4,soot:5,bile:6,fire:7,crack:8,water:9,ice:10,dry:11},LQ=14,LS=640; // texels per metre, texels across
// what each creature is full of. Missing ones leave nothing behind
const FULL={sheep:'blood',wsheep:'blood',hood:'blood',brute:'blood',guard:'blood',eye:'blood',maw:'blood',ram:'blood',herd:'blood',owl:'blood',crab:'blood',bloom:'sap',spit:'sap',shroom:'sap',slime:'slime',candle:'wax',king:'wax',bomb:'soot',stove:'soot'};
const lqD=new Uint8Array(LS*LS),lqT=new T.DataTexture(lqD,LS,LS,T.RedFormat);lqT.magFilter=lqT.minFilter=T.NearestFilter;
let spills=[],lqX=0,lqZ=0,lqDirty=true,lqAt=0;
const spill=(x,z,k,r)=>{spills.push({x,z,k,r:Math.min(r,2.2),s:rnd(9),t:0,d:k=='crack'?null:Array.from({length:3+r*3|0},()=>{const a=rnd(TAU),l=r*rnd(1.75,1.05);return[Math.sin(a)*l,Math.cos(a)*l,rnd(.2,.07)*Math.min(1.4,r+.3)]})});if(spills.length>110)spills.shift();lqDirty=true};
function cracks(x,z,r){for(let i=0;i<7;i++)spills.push({x,z,k:'crack',a:i/7*TAU+rnd(.6),l:r*rnd(1.1,.6),s:rnd(9),t:9});while(spills.length>110)spills.shift();lqDirty=true}
const clearSpills=()=>{spills=[];lqDirty=true};
const wetAt=(X,Z,v,soft)=>{const a=X-lqX,b=Z-lqZ;if(a<0||b<0||a>=LS||b>=LS)return;if(G[(Z/LQ|0)*N+(X/LQ|0)]!=1&&!oldOpen(X/LQ|0,Z/LQ|0))return;const i=b*LS+a;if(soft&&lqD[i])return;lqD[i]=v};
function blob(x,z,r,v,s){if(r<.03)return;const R=Math.ceil(r*1.3*LQ),cx=Math.round(x*LQ),cz=Math.round(z*LQ);if(cx+R<lqX||cz+R<lqZ||cx-R>lqX+LS||cz-R>lqZ+LS)return;for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++){const d=Math.hypot(i,j)/LQ;if(d>r*1.3)continue;if(d>r*.6){const a=Math.atan2(i,j);if(d>r*(.95+.16*Math.sin(a*3+s)+.1*Math.sin(a*5+s*2.3)+.05*Math.sin(a*9+s*4)))continue}wetAt(cx+i,cz+j,v)}}
const lqU={lq:{value:lqT},lo:{value:new T.Vector2()},lt:{value:0}};
const lqM=new T.MeshToonMaterial({color:'#fff',gradientMap:ramp});lqM.onBeforeCompile=s=>{Object.assign(s.uniforms,lqU);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 lw;').replace('#include <begin_vertex>','#include <begin_vertex>\nlw=(modelMatrix*vec4(position,1.)).xyz;');
 s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
 varying vec3 lw;uniform sampler2D lq;uniform vec2 lo;uniform float lt;float Lh(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}
 float Ln(vec2 q){vec2 i=floor(q),g=fract(q);g=g*g*(3.-2.*g);return mix(mix(Lh(i),Lh(i+vec2(1,0)),g.x),mix(Lh(i+vec2(0,1)),Lh(i+vec2(1,1)),g.x),g.y);}
 float Lq(vec2 c){return floor(texture2D(lq,(c-lo+.5)/${LS}.).r*255.+.5);}`).replace('#include <color_fragment>',`vec3 lglow=vec3(0.);{vec2 c=floor(lw.xz*${LQ}.);float k=Lq(c);if(k<.5)discard;
  float far=float(Lq(c-vec2(1.))!=k||Lq(c-vec2(2.))!=k),nearE=float(Lq(c+vec2(1.))!=k),side=float(Lq(c+vec2(1.,-1.))!=k||Lq(c+vec2(-1.,1.))!=k),deep=float(Lq(c-vec2(5.))==k&&Lq(c+vec2(5.))==k&&Lq(c+vec2(5.,-5.))==k&&Lq(c+vec2(-5.,5.))==k);
  vec3 b=k<1.5?vec3(.155,.012,.022):k<2.5?vec3(.70,.55,.31):k<3.5?vec3(.045,.27,.235):k<4.5?vec3(.20,.045,.17):k<5.5?vec3(.018,.015,.028):k<6.5?vec3(.36,.50,.03):k<7.5?vec3(.09,.018,.008):vec3(.022,.016,.018);
  float n=Ln(c*.11+vec2(lt*.12,-lt*.09)),g=Ln(c*.23+vec2(40.));vec3 o=b;
  if(k<7.5){o*=mix(1.18,.82,deep);if(n>.62)o*=1.22;if(k>5.5&&far+nearE+side>.5)o=vec3(.10,.17,.012);else if(far>.5)o*=.5;else if(nearE>.5)o=o*1.7+.025;else if(side>.5)o*=.72;
   // light lying on the surface, stretched the way the light falls
   vec2 q=vec2(c.x-c.y,c.x+c.y);float sh=Ln(vec2(q.x*.09,q.y*.2)+vec2(lt*.05,0.));if(deep>.5&&sh>.79)o=mix(o,vec3(1.,.96,.88),k<1.5?.3:.45);}
  if(k>5.5&&k<6.5){vec2 v=floor(c/7.),r=fract(c/7.)-.5;float h=Lh(v),a=fract(lt*.55+h*7.);if(h>.55){float R=.06+.3*a,d=length(r);if(d<R&&d>R-.15&&a<.92)o=vec3(.62,.78,.2);else if(d<R-.1&&a<.92)o*=.75;}}
  if(k>6.5&&k<7.5){float f=Ln(c*.16+vec2(lt*.7,lt*.45))*.6+Ln(c*.38-vec2(lt*.9,0.))*.4;if(far+nearE+side>.5)lglow=vec3(1.,.42,.05);else if(f>.6)lglow=vec3(1.,.72,.2);else if(f>.47)lglow=vec3(.8,.2,.015);else if(f>.39)lglow=vec3(.3,.035,.006);}
  if(k>8.5&&k<9.5){float w=Ln(vec2(c.x-c.y,c.x+c.y)*vec2(.05,.13)+vec2(lt*.35,lt*.12)),d=Ln(c*.05+vec2(lt*.06));o=mix(vec3(.022,.090,.165),vec3(.010,.045,.105),deep);if(d>.6)o*=1.3;if(w>.79)o=mix(o,vec3(.12,.36,.50),.6);if(far+nearE+side>.5)o=far>.5?vec3(.006,.022,.045):nearE>.5?vec3(.24,.46,.54):vec3(.022,.090,.165);}
  if(k>9.5&&k<10.5){float s=Ln(vec2(c.x+c.y*.4,c.y-c.x*.35)*vec2(.05,.3)),d=Ln(c*.07+31.);o=mix(vec3(.52,.72,.84),vec3(.36,.58,.76),deep);if(d>.6)o*=1.14;if(s>.8)o=vec3(.86,.94,.97);if(Ln(c*vec2(.4,.06)+9.)>.9)o*=.72;if(far+side>.5)o=vec3(.80,.90,.94);else if(nearE>.5)o=vec3(.22,.40,.56);}
  if(k>10.5){float s=Lh(floor(c*vec2(1.,.34))),d=Ln(c*.13+5.);if(s>.93-deep*.2&&far+nearE+side>.5)discard;o=s>.72?vec3(.62,.45,.16):s>.4?vec3(.47,.32,.10):vec3(.30,.19,.06);o*=d>.55?1.15:.9;}
  diffuseColor.rgb=o;}`).replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=lglow;')};
unlit_(lqM);nigh_(lqM,.09);const lqP=new T.Mesh(new T.PlaneGeometry(44,44,44,44).rotateX(-Math.PI/2),lqM);let lqUp=false;lqP.receiveShadow=true;lqP.layers.set(1);lqP.frustumCulled=false;S.add(lqP);
function drawWet(dt,t){lqU.lt.value=t;const mx=Math.round(cv.x)*LQ-LS/2,mz=Math.round(cv.z)*LQ-LS/2,live=pools.length||zones.length||ponds.some(p=>p.fire>0);for(const s of spills)if(s.t<.25){s.t+=dt;lqDirty=true}
 if(Math.hypot(mx-lqX,mz-lqZ)>5*LQ)lqDirty=true;if(live||lqLive){if((lqAt-=dt)<0){lqAt=.07;lqDirty=true}}lqLive=live;if(!lqDirty)return;lqDirty=false;lqX=mx;lqZ=mz;lqD.fill(0);for(const p of ponds)blob(p.x,p.z,p.r,p.fire>0?7:p.ash>0?5:WET[p.k],p.s);blitLake();
 spills.forEach((s,i)=>{const old=spills.length>95?Math.min(1,(i+1)/15):1;if(s.k=='crack'){let x=s.x*LQ,z=s.z*LQ;const n=s.l*LQ*old;for(let q=0;q<n;q++){const a=s.a+Math.sin(q*.35+s.s)*.7;x+=Math.sin(a);z+=Math.cos(a);const w=q<n*.45?1:0;for(let j=0;j<=w;j++)wetAt(Math.round(x)+j,Math.round(z),8,1)}return}const g=old*(1-Math.pow(1-Math.min(1,s.t/.25),3)),v=WET[s.k];blob(s.x,s.z,s.r*g,v,s.s);for(const[a,b,r]of s.d)blob(s.x+a*g,s.z+b*g,r*g,v,s.s+a)});
 for(const z of zones)if(z.k=='bile')blob(z.x,z.z,z.r*Math.min(1,z.t*2),6,z.x*9);for(const z of zones)if(z.k=='fire')blob(z.x,z.z,z.r*Math.min(1,z.t*2)*.95,7,z.x*9);for(const p of pools)blob(p.x,p.z,p.r*Math.min(1,p.t*2),7,p.x*7);
 lqU.lo.value.set(lqX,lqZ);lqP.position.set((lqX+LS/2)/LQ,.02,(lqZ+LS/2)/LQ);lqT.needsUpdate=true;if(HV||HVo||lqUp){const p=lqP.geometry.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,hgt(p.getX(i)+lqP.position.x,p.getZ(i)+lqP.position.z));p.needsUpdate=true;lqUp=!!(HV||HVo)}}
let lqLive=0;
