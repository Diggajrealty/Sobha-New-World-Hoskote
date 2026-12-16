# Build the walkthrough: intro card, aerial (5 s), 7 rooms (4 s each), outro card,
# 0.5 s crossfades, silent AAC, web-optimised MP4 + poster. Prints chapter start times.
import subprocess, sys
V="/private/tmp/claude-501/s/214241478015/scratchpad/vid"
D="/Users/tanishq/Desktop/Sobha_OneWorld_3D/Walkthrough_16x9"
OUT=f"{D}/SOBHA_OneWorld_3BHK_Luxe_3D_Walkthrough_16x9.mp4"
X=0.5
segs=[("card",f"{V}/ov/intro.png",3,None)]
if "--no-aerial" not in sys.argv: segs.append(("seq",f"{D}/aerial/a_%04d.jpg",5,(1,f"{V}/ov/lt0.png")))
n=int(sys.argv[1]) if len(sys.argv)>1 and sys.argv[1].isdigit() else 7
for i in range(1,n+1): segs.append(("seq",f"{D}/frames/f_%04d.jpg",4,((i-1)*96+1,f"{V}/ov/lt{i}.png")))
segs.append(("card",f"{V}/ov/outro.png",3,None))
args=["ffmpeg","-v","error","-y"]; fc=[]; idx=0; labels=[]
for k,(kind,src,dur,extra) in enumerate(segs):
    if kind=="card":
        args+=["-loop","1","-t",str(dur),"-framerate","24","-i",src]
        fc.append(f"[{idx}]format=yuv420p,setsar=1,fps=24[s{k}]"); idx+=1
    else:
        start,lt=extra
        args+=["-framerate","24","-start_number",str(start),"-i",src,"-loop","1","-t",str(dur),"-framerate","24","-i",lt]
        fc.append(f"[{idx}]trim=end_frame={dur*24},setpts=PTS-STARTPTS,scale=1920:1080:flags=lanczos,format=yuva420p[bg{k}]")
        fc.append(f"[{idx+1}]format=rgba,fade=t=in:st=0.5:d=0.5:alpha=1,fade=t=out:st={dur-0.8}:d=0.4:alpha=1[l{k}]")
        fc.append(f"[bg{k}][l{k}]overlay=shortest=1,format=yuv420p,setsar=1,fps=24[s{k}]"); idx+=2
args+=["-f","lavfi","-t","60","-i","anullsrc=r=48000:cl=stereo"]
prev="s0"; t=segs[0][2]; starts=[0]
for k in range(1,len(segs)):
    off=t-X; starts.append(off)
    fc.append(f"[{prev}][s{k}]xfade=transition=fade:duration={X}:offset={off}[x{k}]"); prev=f"x{k}"
    t=off+segs[k][2]
args+=["-filter_complex",";".join(fc),"-map",f"[{prev}]","-map",f"{idx}:a","-shortest",
       "-c:v","libx264","-preset","slow","-crf","21","-pix_fmt","yuv420p","-profile:v","high","-movflags","+faststart",
       "-c:a","aac","-b:a","64k",OUT]
subprocess.run(args,check=True)
print("STARTS",starts,"TOTAL",t)
