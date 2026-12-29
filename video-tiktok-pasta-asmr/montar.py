"""ASMR pasta: cortes rápidos, sons numerados, emenda invisível no loop. Uso: python3 montar.py"""
import subprocess
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
D=Path(__file__).parent; W,H=1080,1920; T=D/"_tmp"; T.mkdir(exist_ok=True)
f=lambda s:ImageFont.truetype("/usr/share/fonts/opentype/inter/Inter-Black.otf",s)
ESC=(52,22,110)
# (início, fim, número do som) em quadros de 24 fps; o fim do último casa com o quadro 0
SEG=[(0,33,1),(59,66,2),(67,95,3),(102,128,4),(131,174,5),(181,212,6),(220,238,7),(259,288,8),(291,316,9),(323,349,0),(349,358,1)]
LENTO={1:16} # segmento 1 (tubo saindo da caixa): esticado para 16 quadros
durs=[LENTO.get(i,b-a) for i,(a,b,_) in enumerate(SEG)]; ini=[sum(durs[:i]) for i in range(len(SEG)+1)]; tot=ini[-1]
def quadro(n):
    im=Image.new("RGBA",(W,H)); d=ImageDraw.Draw(im)
    i=max(k for k in range(len(SEG)) if ini[k]<=n); num=SEG[i][2]; p=n-ini[i]
    if num:
        r=66 if i in(0,10) else int(66*(1+.22*max(0,1-p/4)))
        d.ellipse((130-r,330-r,130+r,330+r),fill="white"); d.text((130,330),str(num),font=f(int(r*1.2)),fill=ESC,anchor="mm")
    if n<ini[2] or i==10:
        for y,t,s in ((1440,"QUAL SOM É O MELHOR?",66),(1520,"escuta do 1 ao 9",48)):
            d.text((W/2-20,y),t,font=f(s),fill="white",anchor="mm",stroke_width=9,stroke_fill=ESC)
    if i in(8,9):
        import math; o=int(12*math.sin(n/2))
        for y,t in ((1230,"TÁ NO"),(1286,"CARRINHO")): d.text((200,y+o),t,font=f(48),fill="white",anchor="mm",stroke_width=8,stroke_fill=ESC)
        for g,c in ((9,ESC),(0,"white")):
            d.rectangle((180-g,1335-g+o,220+g,1410+o),fill=c); d.polygon([(138-g*1.6,1405-g+o),(262+g*1.6,1405-g+o),(200,1475+g*1.5+o)],fill=c)
    return im.tobytes()
fc=""
for i,(a,b,_) in enumerate(SEG):
    dur=durs[i]/24; ab=b/24 if i in LENTO else a/24+dur; aa=ab-dur
    v=f"trim=start_frame={a}:end_frame={b},settb=1/24,setpts=N"
    if i in LENTO: v+=f",setpts=PTS*{durs[i]/(b-a)},minterpolate=fps=24:mi_mode=mci,tpad=stop_mode=clone:stop=8,trim=end_frame={durs[i]},settb=1/24,setpts=N"
    fc+=f"[0:v]{v}[v{i}];[0:a]atrim={aa}:{ab},asetpts=PTS-STARTPTS,afade=t=in:d=0.012,afade=t=out:st={dur-.02}:d=0.02[a{i}];"
n=len(SEG)
fc+="".join(f"[v{i}][a{i}]" for i in range(n))+f"concat=n={n}:v=1:a=1[v][a];[v]scale={W}:{H}:flags=lanczos,unsharp=5:5:0.4[s];[s][1]overlay,format=yuv420p[out];"
fc+=f"[a]highpass=f=70,acompressor=threshold=-36dB:ratio=3:attack=2:release=90:makeup=6,volume=12dB[c];anoisesrc=c=brown:a=0.012:d={tot/24}:r=48000[r];[c][r]amix=2:duration=first:normalize=0,alimiter=limit=0.8:level=0,aresample=48000[ao]"
p=subprocess.Popen(["ffmpeg","-v","error","-y","-i",D/"fontes-originais/clipe.mp4","-f","rawvideo","-pix_fmt","rgba","-s",f"{W}x{H}","-r","24","-i","-","-filter_complex",fc,"-map","[out]","-map","[ao]","-frames:v",str(tot),"-r","24","-c:v","libx264","-crf","18","-preset","fast","-c:a","aac","-b:a","256k","-t",str(tot/24),"-movflags","+faststart",D/"exportados/tiktok-pasta-asmr.mp4"],stdin=subprocess.PIPE)
for k in range(tot): p.stdin.write(quadro(k))
p.stdin.close(); T.rmdir(); assert p.wait()==0
