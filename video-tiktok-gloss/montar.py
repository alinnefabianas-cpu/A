"""Monta o vídeo final: clipe + legendas palavra a palavra + antes/depois do anúncio + seta do carrinho.
Uso: python3 montar.py  (precisa de ffmpeg, Pillow e numpy)"""
import subprocess, math
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
D=Path(__file__).parent; W,H,FPS,N=1080,1920,24,360
F="/usr/share/fonts/opentype/inter/Inter-Black.otf"
font=lambda s: ImageFont.truetype(F,s)
AMARELO=(255,221,51); BRANCO=(255,255,255); PRETO=(15,15,15); ROSA=(233,58,112)
# (início, fim, [(palavra, início)], destaques)
LEG=[(0,1.18,[("PONTA",0),("SECA E",.26),("ARREPIADA?",.74)]),
(1.18,2.6,[("PARA TUDO",1.18),("E OLHA",1.76),("ISSO!",2.08)]),
(2.6,4.02,[("GLOSS DA",3.12),("SEMÉLLE",3.58)]),
(4.02,5.16,[("REPARADOR",4.02),("DE PONTAS",4.56)]),
(5.16,6.3,[("COM AÇÃO",5.16),("ANTI-FRIZZ",5.66)]),
(6.3,9.0,[("É SÓ BORRIFAR",6.3),("NAS PONTAS",7.76)]),
(10.68,12.08,[("BRILHO",10.68),("ESPELHADO",11.42)]),
(12.08,12.55,[("AMIGA!",12.08)]),
(12.58,14.38,[("TÁ NO",12.58),("CARRINHO",13.46),("AQUI EMBAIXO",13.82)]),
(14.38,15,[("CORRE!",14.38)])]
AB=(9.62,12.08)
ad=Image.open(D/"fontes-originais/antes-depois.jpg").convert("RGB")
antes=ad.crop((160,395,630,813)); depois=ad.crop((705,517,1130,895))
ease=lambda x:1-(1-max(0,min(1,x)))**3
def zoom(im,w,h,z):
    a,b=im.size; cw,ch=a/z,b/z; x,y=(a-cw)/2,(b-ch)/2
    return im.resize((w,h),Image.LANCZOS,box=(x,y,x+cw,y+ch))
def texto(d,xy,t,s,cor,borda=12):
    d.text(xy,t,font=font(s),fill=cor,anchor="mm",stroke_width=borda,stroke_fill=PRETO)
def selo(d,cx,cy,t,s,fundo,cor):
    w=font(s).getlength(t); d.rounded_rectangle((cx-w/2-34,cy-s*.75,cx+w/2+34,cy+s*.75),26,fill=fundo); d.text((cx,cy),t,font=font(s),fill=cor,anchor="mm")
def quadro(n):
    t=n/FPS; o=Image.new("RGBA",(W,H)); d=ImageDraw.Draw(o)
    if AB[0]<=t<AB[1]:
        p=t-AB[0]; z=1+.05*p
        o.paste(zoom(antes,W,H//2,z),(0,0))
        off=int((1-ease((t-10.18)/.22))*H/2)
        if t>=10.18: o.paste(zoom(depois,W,H//2,z),(0,H//2+off))
        else: d.rectangle((0,H//2,W,H),fill=PRETO)
        d.rectangle((0,H//2-5,W,H//2+5),fill=BRANCO)
        selo(d,250,250,"ANTES",64,PRETO,BRANCO)
        if t>=10.36: selo(d,270,1085,"DEPOIS",64,AMARELO,PRETO)
    if t<2.6: selo(d,W//2,190,"SUA PONTA TÁ ASSIM?",58,ROSA,BRANCO)
    for a,b,ps in LEG:
        if not a<=t<b: continue
        vis=[x for x in ps if t>=x[1]-.02]
        for i,(w,ti) in enumerate(vis):
            ult=i==len(vis)-1; e=ease((t-ti+.04)/.14)
            s=int(96*(.7+.3*e)); y=1290+(i-(len(ps)-1)/2)*112
            texto(d,(W//2-20,y),w,s,AMARELO if ult else BRANCO)
    if t>=13.4:
        y=1500+18*math.sin((t-13.4)*2*math.pi*2); x=170
        for g,c in ((12,PRETO),(0,AMARELO)):
            d.rectangle((x-28-g,y-110-g,x+28+g,y),fill=c)
            d.polygon([(x-85-g*1.6,y-g),(x+85+g*1.6,y-g),(x,y+90+g*1.5)],fill=c)
    return o
sfx=[("whoosh",2.6),("whoosh",9.55),("pop",10.36),("pop",13.4)]
cmd=["ffmpeg","-v","error","-y","-i",str(D/"fontes-originais/clipe.mp4"),"-f","rawvideo","-pix_fmt","rgba","-s",f"{W}x{H}","-r",str(FPS),"-i","-"]
for s,_ in sfx: cmd+=["-i",str(D/f"audio/{s}.wav")]
fc=f"[0:v]scale={W}:{H}:flags=lanczos,unsharp=5:5:0.5[v];[v][1:v]overlay=format=auto,format=yuv420p[out];"
for i,(s,t) in enumerate(sfx): fc+=f"[{i+2}:a]volume=0.35,adelay={int(t*1000)}:all=1[s{i}];"
fc+="[0:a]"+"".join(f"[s{i}]" for i in range(len(sfx)))+f"amix={len(sfx)+1}:duration=first:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]"
cmd+=["-filter_complex",fc,"-map","[out]","-map","[a]","-c:v","libx264","-preset","medium","-crf","18","-c:a","aac","-b:a","192k","-movflags","+faststart","-t","15",str(D/"exportados/tiktok-gloss-semelle.mp4")]
p=subprocess.Popen(cmd,stdin=subprocess.PIPE)
for n in range(N): p.stdin.write(quadro(n).tobytes())
p.stdin.close(); assert p.wait()==0
