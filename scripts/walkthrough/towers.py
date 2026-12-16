import bpy, math, sys
from mathutils import Vector
p=bpy.context.preferences.addons['cycles'].preferences
p.compute_device_type='METAL'; p.refresh_devices()
for d in p.devices: d.use=(d.type=='METAL')
s=bpy.data.scenes["OneWorld_Towers"]; s.cycles.device='GPU'
s.render.film_transparent=False
# plain landscape ground in place of the missing satellite texture
m=bpy.data.materials.new("PlainGround"); m.use_nodes=True
b=m.node_tree.nodes.get("Principled BSDF"); b.inputs["Base Color"].default_value=(0.20,0.27,0.14,1); b.inputs["Roughness"].default_value=0.95
for gn in ("Ground","ShadowCatcher"):
    g=bpy.data.objects[gn]; g.data.materials.clear(); g.data.materials.append(m)
    try: g.is_shadow_catcher=False
    except Exception: pass
w=bpy.data.worlds.new("OWSky"); s.world=w; w.use_nodes=True
bg=w.node_tree.nodes.get("Background"); bg.inputs[0].default_value=(0.72,0.82,0.95,1); bg.inputs[1].default_value=1.0
s.view_settings.exposure=0.25
pts=[o.matrix_world @ Vector(v) for o in s.objects if o.type=='MESH' and o.dimensions.z>20 for v in o.bound_box]
c=sum(pts,Vector())/len(pts); c.z=40
print("CENTRE",tuple(round(v) for v in c),flush=True)
cam=bpy.data.objects.new("OrbitCam",bpy.data.cameras.new("OrbitCam")); s.collection.objects.link(cam); cam.data.lens=30
s.camera=cam
N=120
def pose(f):
    t=(f-1)/(N-1); t=t*t*(3-2*t)*0.6+t*0.4   # gentle ease
    a=math.radians(190+70*t); r=440-50*t; h=360-60*t
    cam.location=Vector((c.x+r*math.cos(a),c.y+r*math.sin(a),h))
    cam.rotation_euler=(c-cam.location).to_track_quat('-Z','Y').to_euler()
s.render.fps=24
s.render.resolution_x,s.render.resolution_y,s.render.resolution_percentage=1600,900,100
s.cycles.samples=16; s.cycles.use_denoising=True; s.render.use_persistent_data=True
s.render.image_settings.file_format='JPEG'; s.render.image_settings.quality=95
import os
if "--preview" in sys.argv:
    s.render.resolution_percentage=50
    for f in (1,N):
        pose(f); s.render.filepath=f"/private/tmp/claude-501/s/214241478015/scratchpad/vid/aer_{f}.jpg"; bpy.ops.render.render(write_still=True, scene=s.name)
else:
    for f in range(1,N+1):
        out=f"/Users/tanishq/Desktop/Sobha_OneWorld_3D/Walkthrough_16x9/aerial/a_{f:04d}.jpg"
        if os.path.exists(out): continue
        pose(f); s.render.filepath=out; bpy.ops.render.render(write_still=True, scene=s.name)
print("AERIAL DONE",flush=True)
