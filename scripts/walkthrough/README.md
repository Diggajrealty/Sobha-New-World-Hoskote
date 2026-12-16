# 3D walkthrough video

Rendered from `~/Desktop/Sobha_OneWorld_3D/J8_3BedLuxe.blend` (Blender 5.3, Cycles on Metal).
Output: `~/Desktop/Sobha_OneWorld_3D/Walkthrough_16x9/`, copied to
`public/video/sobha-one-world-hoskote-3d-walkthrough.mp4` for the site.

1. `shots.py` – the seven interior dolly shots (4 s each, 24 fps), built from the room cameras.
2. `final.py` – renders the interior (672 frames, 1600×900, 16 samples) to `frames/`.
3. `towers.py` – renders the 5 s aerial orbit of the tower model to `aerial/`
   (plain ground instead of the missing satellite texture; no map imagery).
   `--preview` renders only the first and last frames.
4. `overlays/*.html` – title cards and room labels, screenshotted to PNG with headless Chrome
   at 1920×1080 with a transparent background.
5. `assemble.py` – cards + shots + labels, 0.5 s crossfades, H.264 MP4 with faststart.
   It prints each segment's start time: keep `lib/walkthrough.ts` chapters in step.

The scripts hold absolute paths from the machine they were written on; adjust before reuse.
Run with: `Blender -b J8_3BedLuxe.blend --python final.py` (the .blend is never saved).
