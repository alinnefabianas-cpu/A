"""Corte rápido + som ASMR realçado + textos mínimos. Uso: python3 montar.py"""
import subprocess
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
D=Path(__file__).parent; W,H=1080,1920
f=lambda s:ImageFont.truetype("/usr/share/fonts/opentype/inter/Inter-Black.otf",s)
SEG=[(10,35),(36,70),(71,96),(108,137),(147,181),(186,218),(221,254),(262,291),(292,324),(329,360)] # quadros a 24 fps
tot=sum(b-a for a,b in SEG)/24; fim=tot-(SEG[-1][1]-SEG[-1][0])/24+.25
a=Image.new("RGBA",(W,H)); d=ImageDraw.Draw(a)
t="ASMR · AUMENTA O SOM"; w=f(50).getlength(t); d.rounded_rectangle((W/2-w/2-36,1450,W/2+w/2+36,1546),30,fill=(255,250,244,235)); d.text((W/2,1498),t,font=f(50),fill=(60,40,30),anchor="mm"); a.save(D/"_a.png")
b=Image.new("RGBA",(W,H)); d=ImageDraw.Draw(b)
for y,t in ((1290,"TÁ NO"),(1344,"CARRINHO")): d.text((180,y),t,font=f(46),fill="white",anchor="mm",stroke_width=7,stroke_fill=(60,40,30))
for g,c in ((9,(60,40,30)),(0,"white")):
    d.rectangle((160-g,1390-g,200+g,1465),fill=c); d.polygon([(118-g*1.6,1460-g),(242+g*1.6,1460-g),(180,1530+g*1.5)],fill=c)
b.save(D/"_b.png")
fc=""
for i,(x,y) in enumerate(SEG):
    dur=(y-x)/24
    fc+=f"[0:v]trim=start_frame={x}:end_frame={y},setpts=PTS-STARTPTS[v{i}];[0:a]atrim={x/24}:{y/24},asetpts=PTS-STARTPTS,afade=t=in:d=0.015,afade=t=out:st={dur-.03}:d=0.03[a{i}];"
fc+="".join(f"[v{i}][a{i}]" for i in range(len(SEG)))+f"concat=n={len(SEG)}:v=1:a=1[v][a];"
fc+=f"[v]scale={W}:{H}:flags=lanczos,unsharp=5:5:0.4[s];[s][1]overlay=enable='lt(t,1.7)'[o];[o][2]overlay=x=0:y='12*sin(t*12)':enable='gte(t,{fim})',format=yuv420p[out];"
fc+=f"[a]highpass=f=70,acompressor=threshold=-38dB:ratio=3:attack=2:release=90:makeup=6,volume=11dB[c];anoisesrc=c=brown:a=0.012:d={tot}:r=48000[n];[c][n]amix=2:duration=first:normalize=0,alimiter=limit=0.8:level=0,aresample=48000[ao]"
subprocess.run(["ffmpeg","-v","error","-y","-i",D/"fontes-originais/clipe.mp4","-loop","1","-t",str(tot),"-r","24","-i",D/"_a.png","-loop","1","-t",str(tot),"-r","24","-i",D/"_b.png","-filter_complex",fc,"-map","[out]","-map","[ao]","-t",str(tot),"-r","24","-c:v","libx264","-crf","18","-preset","medium","-c:a","aac","-b:a","256k","-movflags","+faststart",D/"exportados/tiktok-gloss-asmr.mp4"],check=True)
for x in "ab": (D/f"_{x}.png").unlink()
