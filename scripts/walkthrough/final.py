import bpy, sys
sys.path.insert(0,"/private/tmp/claude-501/s/214241478015/scratchpad/vid")
import shots
shots.gpu()
s=bpy.data.scenes["Scene"]; s.cycles.device='GPU'
shots.build(s)
s.render.resolution_x,s.render.resolution_y,s.render.resolution_percentage=1600,900,100
s.cycles.samples=16; s.cycles.use_denoising=True; s.render.use_persistent_data=True
s.render.fps=24
s.render.image_settings.file_format='JPEG'; s.render.image_settings.quality=95
s.render.use_overwrite=False; s.render.use_placeholder=True
s.render.filepath="/Users/tanishq/Desktop/Sobha_OneWorld_3D/Walkthrough_16x9/frames/f_"
bpy.ops.render.render(animation=True, scene="Scene")
print("RENDER DONE",flush=True)
