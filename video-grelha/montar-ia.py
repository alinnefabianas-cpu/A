"""Monta a versão com IA: clipe do Higgsfield (ia/grelha-ia-bruto.mp4) + textos + tela final.

Uso: python3 montar-ia.py -> exportados/grelha-mercado-livre-IA.mp4
"""
import os, subprocess
from PIL import Image, ImageDraw, ImageFont

AQUI = os.path.dirname(os.path.abspath(__file__))
W, H = 1080, 1920
FONTE = "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf"
TMP = os.path.join(AQUI, "ia/_tmp")
os.makedirs(TMP, exist_ok=True)


def cartela(titulo, sub, cor, cor_txt, nome):
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    # degradê escuro no topo para leitura
    for y in range(520):
        d.line((0, y, W, y), fill=(0, 0, 0, int(170 * (1 - y / 520))))
    tam = 104
    while d.textlength(titulo, font=ImageFont.truetype(FONTE, tam)) > W - 200:
        tam -= 2
    ft, fs = ImageFont.truetype(FONTE, tam), ImageFont.truetype(FONTE, 54)
    tw = d.textlength(titulo, font=ft)
    y = 170
    d.rounded_rectangle(((W - tw) / 2 - 34, y - 18, (W + tw) / 2 + 34, y + 122), 26, fill=cor)
    d.text((W / 2, y + 52), titulo, font=ft, anchor="mm", fill=cor_txt)
    d.text((W / 2, y + 205), sub, font=fs, anchor="mm", fill="white", stroke_width=4, stroke_fill="black")
    caminho = os.path.join(TMP, nome)
    img.save(caminho)
    return caminho


LARANJA, AMARELO = (255, 140, 30, 255), (255, 230, 0, 255)
c1 = cartela("GRELHA ELEVADA", "apoia direto sobre a chapa", LARANJA, "white", "c1.png")
c2 = cartela("MANTÉM AQUECIDO", "e libera espaço para grelhar", LARANJA, "white", "c2.png")
c3 = cartela("PEÇA A SUA!", "toque em Comprar agora", AMARELO, (30, 30, 30), "c3.png")

bruto = os.path.join(AQUI, "ia/grelha-ia-bruto.mp4")
saida = os.path.join(AQUI, "exportados/grelha-mercado-livre-IA.mp4")
FIM = 2.6  # segundos de tela final (último quadro congelado)
dur = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                                     "-of", "csv=p=0", bruto]).decode())
total = dur + FIM
filtro = (
    f"[0:v]scale={W}:{H}:flags=lanczos,tpad=stop_mode=clone:stop_duration={FIM},fps=30[v0];"
    f"[1:v]format=rgba,fade=t=in:st=0.3:d=0.4:alpha=1,fade=t=out:st=3.4:d=0.3:alpha=1[t1];"
    f"[2:v]format=rgba,fade=t=in:st=3.7:d=0.4:alpha=1,fade=t=out:st={dur - 0.4:.2f}:d=0.3:alpha=1[t2];"
    f"[3:v]format=rgba,fade=t=in:st={dur:.2f}:d=0.4:alpha=1[t3];"
    f"[v0][t1]overlay=enable='between(t,0,3.8)'[a];"
    f"[a][t2]overlay=enable='between(t,3.6,{dur:.2f})'[b];"
    f"[b][t3]overlay=enable='gte(t,{dur - 0.1:.2f})',fade=t=out:st={total - 0.5:.2f}:d=0.5[v];"
    f"[0:a]apad=pad_dur={FIM},afade=t=out:st={total - 1:.2f}:d=1[au]"
)
loop = ["-loop", "1", "-t", f"{total:.2f}"]
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", bruto, *loop, "-i", c1, *loop, "-i", c2,
                *loop, "-i", c3, "-filter_complex", filtro, "-map", "[v]", "-map", "[au]",
                "-t", f"{total:.2f}", "-c:v", "libx264", "-crf", "18", "-preset", "medium",
                "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart", saida],
               check=True)
for f in os.listdir(TMP):
    os.remove(os.path.join(TMP, f))
os.rmdir(TMP)
print("ok:", saida)
