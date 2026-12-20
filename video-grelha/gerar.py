"""Gera o vídeo vertical (9:16) da grelha para o Mercado Livre a partir da foto do produto.

Uso: python3 gerar.py  -> exportados/grelha-mercado-livre.mp4
"""
import math, os, random, subprocess
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageEnhance

AQUI = os.path.dirname(os.path.abspath(__file__))
W, H, FPS = 1080, 1920, 30
FOTO = Image.open(os.path.join(AQUI, "fontes/grelha.jpg")).convert("RGB")
FW, FH = FOTO.size
FONTE = "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf"
LARANJA = (255, 140, 30)
AMARELO_ML = (255, 230, 0)

# Fundo: foto ampliada, desfocada e escurecida
fundo = FOTO.resize((int(FW * H / FH), H), Image.LANCZOS)
fundo = fundo.crop(((fundo.width - W) // 2, 0, (fundo.width - W) // 2 + W, H))
fundo = ImageEnhance.Brightness(fundo.filter(ImageFilter.GaussianBlur(40))).enhance(0.45)

# Painel da foto (quadrado) no centro
PAINEL = 1080
PY = (H - PAINEL) // 2

# Cenas: (duração s, janela inicial, janela final [cx, cy, lado], título, subtítulo)
CENAS = [
    (3.2, (353, 347, 694), (353, 380, 560), "GRELHA ELEVADA", "apoia direto sobre a chapa"),
    (3.6, (230, 390, 330), (470, 360, 330), "MANTÉM AQUECIDO", "o hambúrguer pronto espera em cima"),
    (3.4, (120, 520, 300), (140, 470, 360), "ENCAIXA NA CHAPA", "é só apoiar e usar"),
    (3.4, (400, 420, 300), (400, 380, 420), "LIBERA ESPAÇO", "continue grelhando embaixo"),
    (3.4, (353, 380, 520), (353, 347, 694), "PEÇA A SUA!", "toque em Comprar agora"),
]
TRANS = 0.35  # crossfade entre cenas


def suave(t):
    return t * t * (3 - 2 * t)


def quadro_foto(cena, p):
    (_, a, b, *_) = cena
    k = suave(p)
    cx, cy, lado = (a[i] + (b[i] - a[i]) * k for i in range(3))
    lado = min(lado, FW, FH)
    x0 = max(0, min(FW - lado, cx - lado / 2))
    y0 = max(0, min(FH - lado, cy - lado / 2))
    return FOTO.resize((PAINEL, PAINEL), Image.LANCZOS, box=(x0, y0, x0 + lado, y0 + lado))


def texto(img, cena, p, i):
    d = ImageDraw.Draw(img)
    titulo, sub = cena[3], cena[4]
    entra = min(1, p * cena[0] / 0.45)  # anima nos primeiros 0,45 s
    e = suave(entra)
    tam = 104
    while d.textlength(titulo, font=ImageFont.truetype(FONTE, tam)) > W - 200:
        tam -= 2
    ft = ImageFont.truetype(FONTE, tam)
    fs = ImageFont.truetype(FONTE, 52)
    # título com tarja
    tw = d.textlength(titulo, font=ft)
    y = 150 + (1 - e) * 60
    cor_tarja = AMARELO_ML if i == len(CENAS) - 1 else LARANJA
    pad = 34
    camada = Image.new("RGBA", img.size, (0, 0, 0, 0))
    dc = ImageDraw.Draw(camada)
    alfa = int(255 * e)
    dc.rounded_rectangle(((W - tw) / 2 - pad, y - 18, (W + tw) / 2 + pad, y + 122), 26,
                         fill=cor_tarja + (alfa,))
    cor_txt = (30, 30, 30) if i == len(CENAS) - 1 else (255, 255, 255)
    dc.text((W / 2, y + 52), titulo, font=ft, anchor="mm", fill=cor_txt + (alfa,))
    sw = dc.textlength(sub, font=fs)
    dc.text((W / 2, y + 200), sub, font=fs, anchor="mm", fill=(255, 255, 255, alfa),
            stroke_width=4, stroke_fill=(0, 0, 0, alfa))
    # rodapé fixo
    fr = ImageFont.truetype(FONTE, 46)
    dc.text((W / 2, H - 190), "Grelha elevada para chapa", font=fr, anchor="mm",
            fill=(255, 255, 255, 230), stroke_width=3, stroke_fill=(0, 0, 0, 200))
    img.alpha_composite(camada)


def render_cena(i, t_local):
    cena = CENAS[i]
    p = min(1, max(0, t_local / cena[0]))
    img = fundo.copy().convert("RGBA")
    f = quadro_foto(cena, p).convert("RGBA")
    # sombra + painel
    sombra = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(sombra).rectangle((0, PY - 10, W, PY + PAINEL + 10), fill=(0, 0, 0, 140))
    img.alpha_composite(sombra.filter(ImageFilter.GaussianBlur(20)))
    img.alpha_composite(f, (0, PY))
    texto(img, cena, p, i)
    return img


def main():
    os.makedirs(os.path.join(AQUI, "exportados"), exist_ok=True)
    total = sum(c[0] for c in CENAS)
    n = int(total * FPS)
    inicios, acc = [], 0
    for c in CENAS:
        inicios.append(acc)
        acc += c[0]
    silencioso = os.path.join(AQUI, "exportados/_video.mp4")
    proc = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24",
                             "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-", "-c:v", "libx264",
                             "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p", silencioso],
                            stdin=subprocess.PIPE)
    for k in range(n):
        t = k / FPS
        i = max(j for j in range(len(CENAS)) if inicios[j] <= t)
        quadro = render_cena(i, t - inicios[i])
        # crossfade com a cena seguinte no fim
        fim = inicios[i] + CENAS[i][0]
        if i + 1 < len(CENAS) and t > fim - TRANS:
            a = (t - (fim - TRANS)) / TRANS
            prox = render_cena(i + 1, 0)
            quadro = Image.blend(quadro, prox, suave(a))
        # fade de entrada/saída
        luz = min(1, t / 0.4, (total - t) / 0.5)
        if luz < 1:
            quadro = Image.blend(Image.new("RGBA", (W, H), (0, 0, 0, 255)), quadro, max(0, luz))
        proc.stdin.write(quadro.convert("RGB").tobytes())
    proc.stdin.close()
    proc.wait()

    # Áudio: chiado de chapa (ruído filtrado com estalos) + whoosh nas trocas de cena
    whoosh = os.path.join(AQUI, "../video-short-comida/public/audio/whoosh.wav")
    trocas = [int((s - TRANS) * 1000) for s in inicios[1:]]
    entradas = ["-i", silencioso, "-f", "lavfi", "-t", str(total),
                "-i", "anoisesrc=color=pink:amplitude=0.5:seed=7"]
    filtros = ["[1:a]highpass=f=1800,lowpass=f=9000,tremolo=f=11:d=0.5,"
               "volume=0.22,afade=t=in:d=0.6,afade=t=out:st=%.2f:d=0.6[chi]" % (total - 0.6)]
    mix = ["[chi]"]
    for j, ms in enumerate(trocas):
        entradas += ["-i", whoosh]
        filtros.append(f"[{j + 2}:a]volume=0.5,adelay={ms}|{ms}[w{j}]")
        mix.append(f"[w{j}]")
    filtros.append("".join(mix) + f"amix=inputs={len(mix)}:normalize=0,alimiter=limit=0.9[a]")
    saida = os.path.join(AQUI, "exportados/grelha-mercado-livre.mp4")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", *entradas, "-filter_complex", ";".join(filtros),
                    "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "160k",
                    "-shortest", "-movflags", "+faststart", saida], check=True)
    os.remove(silencioso)
    print("ok:", saida)


if __name__ == "__main__":
    main()
