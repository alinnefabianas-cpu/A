"""Monta o vídeo final: clipe + legendas palavra a palavra + seta do carrinho.
Uso: python3 montar.py  (precisa de ffmpeg, Pillow e numpy)"""
import subprocess, math
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
D=Path(__file__).parent; W,H,FPS,N=1080,1920,24,528
F="/usr/share/fonts/opentype/inter/Inter-Black.otf"
font=lambda s: ImageFont.truetype(F,s)
AMARELO=(255,221,51); BRANCO=(255,255,255); PRETO=(15,15,15); VINHO=(122,28,62)
# (início, fim, [(palavra, início)], destaques)
LEG=[(0,1.18,[("SUA BOLSA",0),("NÃO CABE",.94)]),
(1.2,2.29,[("NEM METADE",1.2),("DA SUA VIDA?",1.64)]),
(2.29,3.68,[("OLHA ESSA",2.56),("PUFFER",3.12)]),
(3.68,4.71,[("DA GOCASE!",3.68)]),
(4.71,6.5,[("NOTEBOOK",4.92),("NO LUGAR DELE",5.46)]),
(6.5,8.71,[("CADERNO",6.52),("ESTOJO",7.26),("LIVRO",8.02)]),
(8.71,10.58,[("E A GARRAFA",8.78),("DO LADO!",9.68)]),
(10.58,12.29,[("FECHA",10.64),("COM ZÍPER",11.16)]),
(12.29,14.58,[("FOFINHA",12.82),("E ACOLCHOADA",13.6)]),
(14.58,16.4,[("LINDA",14.96),("NO OMBRO!",15.32)]),
(16.4,18.26,[("TRABALHO",16.42),("FACULDADE",17.0),("VIAGEM",17.68)]),
(18.26,19.29,[("UMA BOLSA SÓ!",18.28)]),
(19.29,20.8,[("TÁ NO",19.4),("CARRINHO",19.72)]),
(20.8,22,[("GARANTE",20.82),("A SUA!",21.1)])]
CORTES=[2.29,4.71,6.58,7.96,8.71,10.58,12.29,14.58,16.42,19.29]
# trechos mantidos (tempo do clipe original); o resto são pausas entre falas
MANTER=[(round(a*24)/24-.001,round(b*24)/24-.001) for a,b in [(0,4.66),(4.71,10.33),(10.58,12.08),(12.29,14.5),(14.58,16.08),(16.38,19.17),(19.29,21.75)]]
ease=lambda x:1-(1-max(0,min(1,x)))**3
def texto(d,xy,t,s,cor,borda=12):
    d.text(xy,t,font=font(s),fill=cor,anchor="mm",stroke_width=borda,stroke_fill=PRETO)
def selo(d,cx,cy,t,s,fundo,cor):
    w=font(s).getlength(t); d.rounded_rectangle((cx-w/2-34,cy-s*.75,cx+w/2+34,cy+s*.75),26,fill=fundo); d.text((cx,cy),t,font=font(s),fill=cor,anchor="mm")
def quadro(n):
    t=n/FPS; o=Image.new("RGBA",(W,H)); d=ImageDraw.Draw(o)
    if t<2.29: selo(d,W//2,230,"QUEM SE IDENTIFICA?",58,VINHO,BRANCO)
    for a,b,ps in LEG:
        if not a<=t<b: continue
        vis=[x for x in ps if t>=x[1]-.02]
        for i,(w,ti) in enumerate(vis):
            ult=i==len(vis)-1; e=ease((t-ti+.04)/.14)
            s=int(96*(.7+.3*e)); y=1290+(i-(len(ps)-1)/2)*112
            texto(d,(W//2-20,y),w,s,AMARELO if ult else BRANCO)
    if t>=19.75:
        y=1500+18*math.sin((t-19.75)*2*math.pi*2); x=170
        for g,c in ((12,PRETO),(0,AMARELO)):
            d.rectangle((x-28-g,y-110-g,x+28+g,y),fill=c)
            d.polygon([(x-85-g*1.6,y-g),(x+85+g*1.6,y-g),(x,y+90+g*1.5)],fill=c)
    return o
SEL='+'.join(f'gte(t,{a})*lt(t,{b})' for a,b in MANTER)
sfx=[("whoosh",c-.04) for c in CORTES]+[("pop",19.75)]
cmd=["ffmpeg","-v","error","-y","-i",str(D/"fontes-originais/clipe.mp4"),"-f","rawvideo","-pix_fmt","rgba","-s",f"{W}x{H}","-r",str(FPS),"-i","-"]
for s,_ in sfx: cmd+=["-i",str(D/f"audio/{s}.wav")]
fc=f"[0:v]scale={W}:{H}:flags=lanczos,unsharp=5:5:0.5[v];[v][1:v]overlay=format=auto,format=yuv420p,select='{SEL}',setpts=N/24/TB[out];"
for i,(s,t) in enumerate(sfx): fc+=f"[{i+2}:a]volume=0.22,adelay={int(t*1000)}:all=1[s{i}];"
fc+="[0:a]"+"".join(f"[s{i}]" for i in range(len(sfx)))+f"amix={len(sfx)+1}:duration=first:normalize=0,aresample=48000,asetnsamples=240,aselect='{SEL}',asetpts=N/SR/TB,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]"
cmd+=["-filter_complex",fc,"-map","[out]","-map","[a]","-c:v","libx264","-preset","medium","-crf","18","-c:a","aac","-b:a","192k","-movflags","+faststart",str(D/"exportados/tiktok-bolsa-gocase.mp4")]
p=subprocess.Popen(cmd,stdin=subprocess.PIPE)
for n in range(N): p.stdin.write(quadro(n).tobytes())
p.stdin.close(); assert p.wait()==0
