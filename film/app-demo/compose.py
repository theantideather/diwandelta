import json, subprocess, sys
lang = sys.argv[1]
c = json.load(open(f'cfg-{lang}.json'))
T = c['total']; A = c['introEnd'] - 0.35; B = c['secStart'] - 0.6; S = c['screenStart']
inputs = ['-framerate', '24', '-i', f'frames-{lang}/%05d.jpg', '-i', f'screen-{lang}.webm', '-loop', '1', '-framerate', '24', '-i', 'phone.png', '-loop', '1', '-framerate', '24', '-i', 'mask.png', '-i', f'music-{lang}-ext.mp3']
f = []
shift = f"trim=start={S:.3f},setpts=PTS-STARTPTS" if S >= 0 else f"setpts=PTS-STARTPTS+{-S:.3f}/TB"
f.append(f"[1:v]{shift},fps=24,crop=393:852:0:0,scale=406:880:flags=lanczos,format=rgba[scr]")
f.append("[3:v]format=gray,scale=406:880[mk]")
f.append("[scr][mk]alphamerge[scra]")
f.append(f"color=c=black@0:s=594x1068:r=24:d={T},format=rgba[cv]")
f.append("[cv][scra]overlay=94:94:eof_action=repeat[cs]")
f.append("[cs][2:v]overlay=0:0:shortest=1[phone]")
cx = 600 if lang == 'ar' else 1320
y = f"6+1094*pow(1-clip((t-{A:.3f})/0.9\\,0\\,1)\\,3)+1094*pow(clip((t-{B:.3f})/0.7\\,0\\,1)\\,3)"
f.append(f"[0:v][phone]overlay=x={cx-297}:y='{y}':eval=frame:eof_action=pass[vp]")
LE = c['lineEnd']
f.append(f"[CLIPIDX:v]format=rgba,fade=t=in:st=0:d=0.45:alpha=1,fade=t=out:st=4.55:d=0.49:alpha=1,setpts=PTS-STARTPTS+{LE:.3f}/TB[clip]")
f.append("[vp][clip]overlay=0:0:eof_action=pass,format=yuv420p[v]")
# audio
vo_labels = []
for i, s in enumerate(c['steps']):
    idx = 5 + i
    inputs += ['-i', f"vo/{lang}-{s['name']}.mp3"]
    ms = int(s['vo'] * 1000)
    f.append(f"[{idx}:a]aformat=sample_rates=44100:channel_layouts=stereo,adelay={ms}|{ms}[vo{i}]")
    vo_labels.append(f"[vo{i}]")
inputs += ['-i', f'vo/{lang}-security-f.mp3', '-i', f'vo/{lang}-devices.mp3', '-i', f'dev/clip-{lang}.mp4']
dIdx = 5 + len(c['steps']) + 1
msd = int(c['voDev'] * 1000)
f.append(f"[{dIdx}:a]aformat=sample_rates=44100:channel_layouts=stereo,adelay={msd}|{msd}[vodev]")
vo_labels.append('[vodev]')
f = [x.replace('CLIPIDX', str(dIdx + 1)) for x in f]
ms = int(c['secVo'] * 1000)
f.append(f"[{5+len(c['steps'])}:a]aformat=sample_rates=44100:channel_layouts=stereo,adelay={ms}|{ms}[vosec]")
vo_labels.append('[vosec]')
last = c['outroStart'] - 0.3
f.append(f"[4:a]aformat=sample_rates=44100:channel_layouts=stereo,atrim=0:{T},volume=eval=frame:volume='0.42-0.24*clip((t-3.0)/0.6\\,0\\,1)+0.2*clip((t-{last:.2f})/1.2\\,0\\,1)',afade=t=in:st=0:d=0.8,afade=t=out:st={T-2.6:.2f}:d=2.6[mus]")
f.append(f"{''.join(vo_labels)}amix=inputs={len(vo_labels)}:normalize=0[vos]")
f.append(f"[vos][mus]amix=inputs=2:normalize=0,atrim=0:{T},loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000[a]")
open(f'filter-{lang}.txt', 'w').write(';\n'.join(f))
out = f'/home/user/diwan-film/out/diwan-app-walkthrough-{lang}.mp4'
cmd = ['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', *inputs, '-filter_complex_script', f'filter-{lang}.txt', '-map', '[v]', '-map', '[a]', '-t', str(T), '-r', '24', '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', out]
subprocess.run(cmd, check=True)
print(out)
