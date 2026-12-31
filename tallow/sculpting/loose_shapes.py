# every creature and person as the loose shapes they are made of, before they are baked together
from T import *
import json
async def main():
  async with PW() as p:
    b=await launch(p); c=await b.new_context(viewport={'width':600,'height':400}); pg=await c.new_page(); pg.on('pageerror',lambda e:print('ERR',str(e)[:200]))
    src=open('/mnt/user-data/outputs/tallow/render.js').read(); a="function bake(g,cap){g.updateMatrixWorld(true);"; assert a in src
    src=src.replace(a,"window._src=[];function bake(g,cap){const r=bake_(g,cap);const L=[];g.traverse(o=>{if(!o.isMesh||o==g.slash)return;const q=o.geometry.clone();q.applyMatrix4(o.matrixWorld);L.push({t:o.geometry.type,b:o.material.isMeshBasicMaterial||o.material.isShaderMaterial||!o.material.color?1:0,c:'#'+(o.material.color?o.material.color.getHexString():'ffffff'),v:[...q.attributes.position.array].map(x=>+x.toFixed(4)),i:q.index?[...q.index.array]:null})});r.src=L;return r}\nfunction bake_(g,cap){g.updateMatrixWorld(true);")
    async def h(r): await r.fulfill(body=src,content_type='text/javascript')
    await pg.route('**/render.js*',h); await pg.goto('http://127.0.0.1:8123/tallow/'); await pg.wait_for_timeout(3500)
    d=await pg.evaluate("()=>{const o={};for(const k in K_)o[k]=K_[k].map(p=>({r:p.r,p:[...p.p.elements].slice(12,15),L:p.m.src}));for(const k of ['smith'])o['p_'+k]=[{r:'b',p:[0,0,0],L:PROP[k].src}];return o}")
    json.dump(d,open('/home/claude/sc/loose.json','w')); print(len(d),{k:(len(v),sum(len(q['L']) for q in v),sum((len(l['i']) if l['i'] else len(l['v'])//3)//3 for q in v for l in q['L'])) for k,v in d.items()}); await b.close()
asyncio.run(main())
