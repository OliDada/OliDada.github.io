// Tallow: finding gear. Every real find is three pieces side by side, and you may keep one. The other two go back on the road.
// Less to pick up, and each time a decision. trio(x, z, options) sets them out; the options are the same as addPed's
const TRI_=[-2.15,0,2.15];
function trio(x,z,o={}){const n=famCount(worn()),best=Object.keys(n).sort((a,b)=>n[b]-n[a])[0],full=t=>P.gear[t].length>1,got=[],id=Math.round(x*64)*4096+Math.round(z*64);
 // one that suits what you are becoming, one for a place that still has room, one of anything. Never three for the same place
 const ways=[k=>IT[k].f==best&&!full(IT[k].t),k=>!P.gear[IT[k].t].length||!full(IT[k].t)&&mate(k),()=>1];
 for(const w of ways){const ok=k=>!got.some(g=>IT[g].t==IT[k].t),q=P.pool.some(k=>IT[k].q>=(o.min||0)&&w(k)&&ok(k));const k=pull(o.luck||0,o.min||0,k=>(q?w(k):1)&&ok(k));if(k)got.push(k)}
 if(!got.length){for(let i=0;i<8;i++)drop('gold',x,z);return[]}
 return mix(got).map((k,i)=>{const d=TRI_[got.length==1?1:i],[a,b]=near1(x+d*.7071,z-d*.7071),s=addPed(a,b,0,{ids:[k]});s.tri=id;s.x=a;s.z=b;return s})}
// one is taken: the others are gone, and may turn up again later
function triTaken(s){const id=s.tri;if(!id)return;s.tri=0;for(const o of stuff)if(o.tri==id&&o!=s&&o.use){puff(o.x,o.z,'#e8dcc0');for(const k of o.ids||[])if(!P.pool.includes(k))P.pool.push(k);if(o.g)S.remove(o.g);o.g=null;o.use=null;o.ids=null;o.tri=0;o.gone=1}shownNear=0}
// how strong each weapon is next to the others. Measured: ten seconds of holding the button, at one enemy and at five
for(const[k,f]of Object.entries({staff:1.35,cage:1.35,sling:1.5,lance:1.35,hymn:1.2,blunder:1.12,knives:1.12,rod2:1.25,lid:1.3,bow:1.2,umb:1.12,bell:1.05,pan:1.05,scythe:.92,maul:.95}))IT[k].k*=f;
