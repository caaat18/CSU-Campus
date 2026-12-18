"""Render the full geometry from the combined scene using the survey camera."""
import os,sys,bpy
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
sys.path[:0]=[str(ROOT/'src'),str(ROOT.parent/'Xiaoxiang-2026/src')]
import scene
args=sys.argv[sys.argv.index('--')+1:]
s=bpy.context.scene
assert s['索引']=='all'
if 'cpu' in args:s.cycles.device='CPU'
else:scene.gpu()
s.render.resolution_x=int(args[0]);s.render.resolution_y=round(int(args[0])*9/16)
s.cycles.samples=int(args[1]);s.cycles.use_adaptive_sampling=False;s.cycles.use_denoising=False
s.cycles.max_bounces=2;s.cycles.diffuse_bounces=1;s.cycles.glossy_bounces=1
s.render.filepath=str(ROOT/args[2]);s.render.image_settings.file_format='PNG'
s.frame_set(1);bpy.context.view_layer.update()
print('MAP',s.name,s.camera.name,s.cycles.device,s.render.resolution_x,flush=True)
bpy.ops.render.render(write_still=True,scene=s.name)
print('PROOF',s.render.filepath,flush=True)
