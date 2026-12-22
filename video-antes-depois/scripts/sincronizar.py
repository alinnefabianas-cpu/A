"""Descobre, pelo áudio, em que instante do bruto está cada frame do editado
e gera public/bruto-sync.mp4 (mesma linha do tempo do editado) + whoosh/toque."""
import subprocess, wave
import numpy as np
SR, W, H, FPS = 8000, 720, 1280, 30
def ler(f):
    p = subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'], capture_output=True, check=True)
    return np.frombuffer(p.stdout, np.float32)
r, e = ler('public/bruto.mp4'), ler('public/editado.mp4')
N = 1 << int(np.ceil(np.log2(len(r) + SR)))
R = np.fft.rfft(r, N); c = np.concatenate([[0], np.cumsum(r.astype(float)**2)])
J = int(.8*SR); ts, rs = [], []
for t in np.arange(0, len(e)/SR - .8, .1):
    w = e[int(t*SR):int(t*SR)+J]
    x = np.fft.irfft(R*np.conj(np.fft.rfft(w, N)), N)[:len(r)-J]
    x = x/np.sqrt((c[J:J+len(x)]-c[:len(x)])*(w**2).sum()+1e-6)
    ts.append(t+.4); rs.append(x.argmax()/SR+.4)
ts, off = np.array(ts), np.array(rs)-np.array(ts)
pad = np.pad(off, 4, mode='edge')
off = np.maximum.accumulate(np.array([np.median(pad[i:i+9]) for i in range(len(off))]))
n = int(len(e)/SR*FPS); t = np.arange(n)/FPS
o = np.interp(t, ts, off)
o = np.convolve(np.pad(o, 4, mode='edge'), np.ones(9)/9, 'valid')   # suaviza os saltos
idx = np.round((t+o)*FPS).astype(int)
print('desvio (s) a cada 10 s:', np.round(o[::300], 2))
i = subprocess.Popen(['ffmpeg','-v','error','-i','public/bruto.mp4','-f','rawvideo','-pix_fmt','yuv420p','-'], stdout=subprocess.PIPE)
s = subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','yuv420p','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-crf','14','-preset','veryfast','-g','15','public/bruto-sync.mp4'], stdin=subprocess.PIPE)
B = W*H*3//2; k, q = -1, None
for alvo in idx:
    while k < alvo:
        b = i.stdout.read(B)
        if len(b) < B: break
        q, k = b, k+1
    s.stdin.write(q)
s.stdin.close(); s.wait(); i.kill()
# efeitos sintetizados
def salvar(nome, x):
    with wave.open(nome,'wb') as a:
        a.setnchannels(1); a.setsampwidth(2); a.setframerate(48000)
        a.writeframes((np.clip(x,-1,1)*32767).astype(np.int16).tobytes())
g = np.random.default_rng(3); m = int(.5*48000); tt = np.arange(m)/48000
z = g.standard_normal(m); f = np.zeros(m); y = 0.
al = .02+.16*np.exp(-((tt-.2)/.1)**2)
for j in range(m): y += al[j]*(z[j]-y); f[j] = y
salvar('public/whoosh.wav', .5*f/np.abs(f).max()*np.sin(np.pi*tt/.5)**2)
tt = np.arange(int(2.6*48000))/48000
salvar('public/toque.wav', sum(.13*np.sin(2*np.pi*h*np.maximum(tt-d,0))*np.exp(-np.maximum(tt-d,0)*2.2)*np.clip((tt-d)*80,0,1) for h,d in [(392,0),(493.9,.1),(587.3,.2),(784,.3)]))
