# pictures of sculpts: vp.py out.png json-dir name...
import sys;sys.path.insert(0,'/home/claude')
from T import *
import json,base64
async def main():
  out,d,L=sys.argv[1],sys.argv[2],sys.argv[3:]
  D={k:list(json.load(open(f'{d}/{k}.json')).values())[0] for k in L}
  async with PW() as p:
    b=await launch(p);pg=await page(b,900,500)
    u=await pg.evaluate("""([D,L])=>{const s=new T.Scene();s.background=new T.Color('#7f9c3c');s.add(new T.HemisphereLight('#fff','#6a5060',1.7));const l=new T.DirectionalLight('#fff',1.9);l.position.set(4,6,3);s.add(l);L.forEach((k,i)=>{GIANT['_'+k]=D[k];const g=gMesh('_'+k),o=new T.Mesh(g,VPL);const c=i%6,r=i/6|0;o.position.set(c*1.15+r*4.3,0,-c*1.15+r*4.3);o.rotation.y=.785-.15;s.add(o)});
     const R_=Math.ceil(L.length/6),W=1380,H=Math.round(W*(3.1*R_-.0)/(6*1.626)),w=6*1.626/2,cm=new T.OrthographicCamera(-w,w,1,-1,.01,99);const hh=w*H/W;cm.top=hh;cm.bottom=-hh;cm.updateProjectionMatrix();const X=2.5*1.15+(R_-1)*2.15,Z=-2.5*1.15+(R_-1)*2.15;cm.position.set(X+10,9.2,Z+10);cm.lookAt(X,1.1,Z);const rt=new T.WebGLRenderTarget(W,H),bf=new Uint8Array(W*H*4);rt.texture.colorSpace=T.SRGBColorSpace;R.setRenderTarget(rt);R.clear();R.render(s,cm);R.readRenderTargetPixels(rt,0,0,W,H,bf);R.setRenderTarget(null);const cv_=document.createElement('canvas');cv_.width=W;cv_.height=H;const x=cv_.getContext('2d'),I=x.createImageData(W,H);for(let j=0;j<H;j++)I.data.set(bf.subarray((H-1-j)*W*4,(H-j)*W*4),j*W*4);for(let i=3;i<I.data.length;i+=4)I.data[i]=255;x.putImageData(I,0,0);return cv_.toDataURL()}""",[D,L]);open(out,'wb').write(base64.b64decode(u.split(',')[1]));await b.close()
asyncio.run(main())
