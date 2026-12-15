"""Builds the real-clip short: overlays (Playwright), per-segment ffmpeg renders, concat, captions, music, loudness."""
import json, os, subprocess, sys, urllib.parse
sys.path.insert(0, os.path.dirname(__file__)); from plan import SEGS
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..')); B = f'{ROOT}/build'; STUDIO = os.path.abspath(f'{ROOT}/../..')
W, H, FPS = 1080, 1920, 30
os.makedirs(f'{B}/seg', exist_ok=True); os.makedirs(f'{B}/ov', exist_ok=True)
run = lambda *a: subprocess.run(list(a), check=True)
probe = lambda p, e: subprocess.run(['ffprobe', '-v', 'error', '-show_entries', e, '-of', 'csv=p=0', p], capture_output=True, text=True).stdout.strip()
dur = lambda p: float(probe(p, 'format=duration'))
has_audio = lambda p: 'audio' in subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'stream=codec_type', '-of', 'csv=p=0', p], capture_output=True, text=True).stdout

# 1) durations
VO = 0.25  # narration offset inside each segment
for i, s in enumerate(SEGS):
    s['vo'] = f'{B}/voz/{i:02d}.mp3'; s['vdur'] = dur(s['vo'])
    if s.get('kind') == 'cover': s['len'] = round(max(3.0, s['vdur'] + 0.35), 3); s['vo_at'] = 0.1
    elif s.get('kind') == 'end': s['len'] = round(max(3.5, s['vdur'] + 1.3), 3); s['vo_at'] = 0.3
    else: s['len'] = round(max(s['dur'] / s['speed'], s['vdur'] + VO + 0.45), 3); s['vo_at'] = VO

# 2) overlays via Playwright
cover = SEGS[0]
if cover.get('kind') == 'cover': run('ffmpeg', '-y', '-v', 'error', '-ss', str(cover['freeze']), '-i', f"{B}/clips/{cover['clip']}", '-frames:v', '1', f'{B}/ov/freeze.jpg')
jobs = []
for i, s in enumerate(SEGS):
    if s.get('kind') == 'cover': q = dict(kind='cover', img='../build/ov/freeze.jpg', kicker=s['kicker'], lines=s['lines'], hl=s['hl'])
    elif s.get('kind') == 'end': q = dict(kind='end', q=s['q'])
    else: q = dict(kind='pill', n=s['n'], t=s['title'], credit=s['credit'])
    jobs.append((f'{B}/ov/{i:02d}.png', q))
js = "const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium'});const p=await b.newPage({viewport:{width:1080,height:1920}});for(const [o,q] of %s){await p.goto('file://%s/tools_local/cards.html?r='+Math.random()+'#'+encodeURIComponent(JSON.stringify(q)));await p.waitForTimeout(350);await p.screenshot({path:o,omitBackground:true});}await b.close();})();" % (json.dumps(jobs), ROOT)
open(f'{B}/ov/run.cjs', 'w').write(js); run('node', f'{B}/ov/run.cjs')

# 3) segments
for i, s in enumerate(SEGS):
    out, L, ov = f'{B}/seg/{i:02d}.mp4', s['len'], f'{B}/ov/{i:02d}.png'
    vo_delay = int(s['vo_at'] * 1000)
    if s.get('kind') in ('cover', 'end'):
        fc = f"[0]scale={W}:{H},fps={FPS},format=yuv420p[v];[1]adelay={vo_delay}|{vo_delay},apad,atrim=0:{L}[a]"
        run('ffmpeg', '-y', '-v', 'error', '-loop', '1', '-t', str(L), '-i', ov, '-i', s['vo'], '-filter_complex', fc, '-map', '[v]', '-map', '[a]', '-t', str(L), '-r', str(FPS), '-c:v', 'libx264', '-crf', '16', '-preset', 'fast', '-c:a', 'aac', '-ar', '48000', '-ac', '2', '-b:a', '192k', out)
        continue
    src = f"{B}/clips/{s['clip']}"; sp = s['speed']; cl = s['dur'] / sp; pad = max(0, L - cl)
    v = (f"[0]trim=start={s['ss']}:duration={s['dur']},setpts=(PTS-STARTPTS)/{sp},fps={FPS},tpad=stop_mode=clone:stop_duration={pad:.3f},split[a][b];"
         f"[a]scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},boxblur=30:3,eq=brightness=-0.18:saturation=0.8[bg];"
         f"[b]scale={W}:{H}:force_original_aspect_ratio=decrease[fg];[bg][fg]overlay=(W-w)/2:(H-h)/2-40[c];[c][2]overlay=0:0,format=yuv420p[v]")
    if has_audio(src):
        at = f"atempo={sp}," if sp != 1 else ''
        a = f"[0:a]atrim=start={s['ss']}:duration={s['dur']},asetpts=PTS-STARTPTS,{at}aresample=48000,aformat=channel_layouts=stereo,volume={s.get('cvol', -9)}dB,apad[ca];"
    else:
        a = f"anullsrc=r=48000:cl=stereo[ca];"
    a += f"[1]aresample=48000,aformat=channel_layouts=stereo,adelay={vo_delay}|{vo_delay},apad[vo];[ca][vo]amix=inputs=2:normalize=0:duration=longest,atrim=0:{L}[a]"
    run('ffmpeg', '-y', '-v', 'error', '-i', src, '-i', s['vo'], '-loop', '1', '-i', ov, '-filter_complex', v + ';' + a, '-map', '[v]', '-map', '[a]', '-t', str(L), '-r', str(FPS), '-c:v', 'libx264', '-crf', '16', '-preset', 'fast', '-c:a', 'aac', '-ar', '48000', '-ac', '2', '-b:a', '192k', out)
    print('seg', i, L, flush=True)

# 4) concat
open(f'{B}/seg/list.txt', 'w').write(''.join(f"file '{B}/seg/{i:02d}.mp4'\n" for i in range(len(SEGS))))
run('ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', f'{B}/seg/list.txt', '-c', 'copy', f'{B}/joined.mp4')
total = dur(f'{B}/joined.mp4')

# 5) captions (ASS, 3-word chunks, active word in yellow)
def ts(t): h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60; return f'{h}:{m:02d}:{s:05.2f}'
ass = ['[Script Info]', 'ScriptType: v4.00+', f'PlayResX: {W}', f'PlayResY: {H}', '', '[V4+ Styles]',
       'Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding',
       'Style: C,Inter Black,84,&H00FFFFFF,&H00FFFFFF,&H00240D2A,&H80000000,1,0,0,0,100,100,0,0,1,9,4,2,60,60,330,1', '',
       '[Events]', 'Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text']
t0 = 0.0
for i, s in enumerate(SEGS):
    if s.get('kind') not in ('cover', 'end'):
        ws = json.load(open(f'{B}/voz/{i:02d}.json'))
        for c in range(0, len(ws), 3):
            ch = ws[c:c + 3]
            for j, w in enumerate(ch):
                st = t0 + s['vo_at'] + w['start']; en = t0 + s['vo_at'] + (ch[j + 1]['start'] if j + 1 < len(ch) else min(w['end'] + 0.25, (ws[c + 3]['start'] if c + 3 < len(ws) else w['end'] + 0.4)))
                txt = ' '.join(('{\\c&H3BD4FF&}' + x['word'].upper() + '{\\c&HFFFFFF&}') if k == j else x['word'].upper() for k, x in enumerate(ch))
                ass.append(f'Dialogue: 0,{ts(st)},{ts(en)},C,,0,0,0,,{txt}')
    t0 += s['len']
open(f'{B}/captions.ass', 'w').write('\n'.join(ass) + '\n')

# 6) music + final mix
run('python3', f'{STUDIO}/audio/music.py', '--mood', 'playful', '--intensity', '0.55', '--dur', f'{total:.2f}', '--out', f'{B}/music.wav', '--seed', '7')
final = f'{ROOT}/out/final.mp4'; os.makedirs(f'{ROOT}/out', exist_ok=True)
fc = (f"[0:v]ass={B}/captions.ass[v];[1]volume=-5dB,atrim=0:{total}[m];[0:a][m]amix=inputs=2:normalize=0:duration=first,"
      f"afade=t=out:st={total - 0.8:.2f}:d=0.8,loudnorm=I=-14:TP=-1.5:LRA=11[a]")
run('ffmpeg', '-y', '-v', 'error', '-i', f'{B}/joined.mp4', '-i', f'{B}/music.wav', '-filter_complex', fc, '-map', '[v]', '-map', '[a]', '-c:v', 'libx264', '-crf', '16', '-preset', 'medium', '-c:a', 'aac', '-ar', '48000', '-b:a', '192k', '-movflags', '+faststart', final)
print('FINAL', final, round(total, 2))
