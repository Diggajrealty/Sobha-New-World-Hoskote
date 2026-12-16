# Shared shot builder: a slow dolly forward + gentle pan from each room camera.
import bpy, math
from mathutils import Vector, Euler
SHOTS=[("SF_Cam_Foyer",0.35,-8),("WalkCam",0.9,6),("SF_Cam_TVWall",0.6,-8),
       ("SF_Cam_Kitchen",0.5,8),("SF_Cam_Bed2",0.6,-8),("SF_Cam_Bed3",0.6,8),("SF_Cam_Master",0.8,-10)]
FR=96  # 4 s at 24 fps per shot
def gpu():
    p=bpy.context.preferences.addons['cycles'].preferences
    p.compute_device_type='METAL'; p.refresh_devices()
    for d in p.devices: d.use=(d.type=='METAL')
def build(scene):
    cam=bpy.data.objects.new("TourCam", bpy.data.cameras.new("TourCam")); scene.collection.objects.link(cam)
    f=1
    for name,dist,yaw in SHOTS:
        src=bpy.data.objects[name]
        cam.data.lens=src.data.lens; cam.data.sensor_width=src.data.sensor_width
        mw=src.matrix_world; loc=mw.translation.copy()
        fwd=(mw.to_quaternion()@Vector((0,0,-1))); fwd.z=0; fwd.normalize()
        rot=src.matrix_world.to_euler()
        cam.location=loc; cam.rotation_euler=rot
        cam.keyframe_insert("location",frame=f); cam.keyframe_insert("rotation_euler",frame=f)
        cam.location=loc+fwd*dist; r2=rot.copy(); r2.z+=math.radians(yaw); cam.rotation_euler=r2
        cam.keyframe_insert("location",frame=f+FR-1); cam.keyframe_insert("rotation_euler",frame=f+FR-1)
        # hold-cut: constant interpolation between shots
        f+=FR
    for fc in cam.animation_data.action.fcurves if hasattr(cam.animation_data.action,'fcurves') else []:
        for k in fc.keyframe_points: k.interpolation='SINE'; k.easing='EASE_IN_OUT'
    scene.camera=cam; scene.frame_start=1; scene.frame_end=f-1
    return cam
