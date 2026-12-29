# decimate in Blender and write one compact file
import bpy,numpy as np,json,sys,importlib,base64,time
def dec(v,f,o,ao,target):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    me=bpy.data.meshes.new('m');me.from_pydata(v.tolist(),[],f.tolist());ob=bpy.data.objects.new('m',me);bpy.context.scene.collection.objects.link(ob);bpy.context.view_layer.objects.active=ob;ob.select_set(True)
    a=me.attributes.new('ao','FLOAT','POINT');a.data.foreach_set('value',ao.astype(np.float32))
    # keep the borders between colours: faces get their own material, and borders are marked as seams
    fo=np.array([np.bincount(o[t]).argmax() for t in f])
    for i in range(o.max()+1):me.materials.append(bpy.data.materials.new(str(i)))
    me.polygons.foreach_set('material_index',fo.astype(np.int32))
    m=ob.modifiers.new('d','DECIMATE');m.ratio=min(1,target/len(f));m.use_collapse_triangulate=True
    # details matter more than cloth
    ev=ob.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh()
    V=np.zeros(len(ev.vertices)*3,np.float32);ev.vertices.foreach_get('co',V);V=V.reshape(-1,3)
    T=np.zeros(len(ev.polygons)*3,np.int32);ev.polygons.foreach_get('vertices',T);T=T.reshape(-1,3)
    M=np.zeros(len(ev.polygons),np.int32);ev.polygons.foreach_get('material_index',M)
    A=np.zeros(len(ev.vertices),np.float32);ev.attributes['ao'].data.foreach_get('value',A)
    return V,T,M,A
def go(mod,parts,targets,out):
    m=importlib.import_module(mod);R={}
    for p,t in zip(parts,targets):
        t0=time.time();v,f,o,ao,names=getattr(m,p)().mesh(m.COL);V,T,M,A=dec(v,f,o,ao,t);print(p,len(f),'->',len(T),round(time.time()-t0,1),'s')
        R[p]=dict(v=[round(float(x),4) for x in V.ravel()],t=T.ravel().tolist(),m=M.tolist(),a=[round(float(x),2) for x in A],c=[m.COL[n] for n in names],n=names)
    json.dump(R,open(out,'w'));print(sum(len(R[p]['t'])//3 for p in R))
if __name__=='__main__':go(sys.argv[1],['body','head','hood'],[5200,2600,900],sys.argv[1]+'.json')
