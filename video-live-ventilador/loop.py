"""Gera loops sem emenda visível a partir de fontes-originais/*.mp4 (ffmpeg + numpy)."""
import subprocess as sp, numpy as np, sys
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
D=Path(__file__).parent; W,H,FPS,SR=720,1280,24,48000; X=5; DUR=60
INI={"1-sala":2,"2-quarto":2,"3-loja":20}   # frames iniciais descartados
def faz(nome):
    src=str(D/f"fontes-originais/{nome}.mp4")
    v=np.frombuffer(sp.run(["ffmpeg","-v","error","-threads","1","-i",src,"-f","rawvideo","-pix_fmt","rgb24","-"],capture_output=True,check=True).stdout,np.uint8).reshape(-1,H,W,3)
    a=np.frombuffer(sp.run(["ffmpeg","-v","error","-i",src,"-f","f32le","-ac","2","-ar",str(SR),"-"],capture_output=True,check=True).stdout,np.float32).reshape(-1,2)
    g=v[:,::4,::4].mean(-1); n=len(v)
    # quadros s..s+X-1 se fundem com e..e+X-1; escolhe o par mais parecido
    c=lambda s,e:float(np.mean([np.abs(g[s+k]-g[e+k]).mean() for k in range(X)]))
    custo,s,e=min((c(s,e),s,e) for s in range(INI[nome],n-X-60) for e in range(s+60,n-X+1))
    L=e-s; viz=np.mean([np.abs(g[i+1]-g[i]).mean() for i in range(s,e)])
    f=v[s:e].copy()
    for k in range(X):
        w=(k+1)/(X+1); f[k]=(v[e+k]*(1-w)+v[s+k]*w+.5).astype(np.uint8)
    # áudio: mesmo trecho, com fusão mais longa vinda de antes do ponto s
    spf=SR//FPS; q=min(s*spf,SR//4,s*spf); A=a[s*spf:e*spf].copy()
    if q>0:
        r=np.linspace(0,1,q)[:,None]; A[-q:]=A[-q:]*np.cos(r*np.pi/2)+a[s*spf-q:s*spf]*np.sin(r*np.pi/2)
    rep=round(DUR*FPS/L); wav=D/f"_{nome}.f32"; np.tile(A,(rep,1)).astype(np.float32).tofile(wav)
    out=D/f"exportados/live-{nome}.mp4"
    p=sp.Popen(["ffmpeg","-v","error","-y","-f","rawvideo","-pix_fmt","rgb24","-s",f"{W}x{H}","-r",str(FPS),"-i","-","-f","f32le","-ar",str(SR),"-ac","2","-i",str(wav),"-vf","scale=1080:1920:flags=lanczos,unsharp=5:5:0.4,format=yuv420p","-af","loudnorm=I=-24:TP=-3","-ar",str(SR),"-c:v","libx264","-preset","veryfast","-crf","20","-c:a","aac","-b:a","128k","-movflags","+faststart","-t",str(rep*L/FPS),str(out)],stdin=sp.PIPE)
    b=f.tobytes()
    for _ in range(rep): p.stdin.write(b)
    p.stdin.close(); assert p.wait()==0; wav.unlink()
    return f"{nome}: quadros {s}-{e} ({L/FPS:.2f}s x{rep}) emenda={custo:.2f} vs movimento normal={viz:.2f}"
with ThreadPoolExecutor(3) as ex:
    for r in ex.map(faz,INI): print(r)
