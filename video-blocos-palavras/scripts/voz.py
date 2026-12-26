"""Roteiro + vozes (edge-tts, grátis). Gera public/voz/NN.wav, public/voz.wav e public/tempo.json
Uso: pip install edge-tts numpy && python3 scripts/voz.py"""
import asyncio, json, os, ssl, subprocess, wave
import numpy as np, edge_tts, edge_tts.communicate as ec
ca = os.environ.get('SSL_CERT_FILE') or '/root/.ccr/ca-bundle.crt'
if os.path.exists(ca): ec._SSL_CTX = ssl.create_default_context(cafile=ca)
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public')); os.makedirs('voz', exist_ok=True)
SR = 44100
V = dict(P=('en-US-AnaNeural','+4%','+0Hz'), Q=('en-US-AnaNeural','-8%','+0Hz'), H=('en-US-GuyNeural','+18%','+10Hz'), W=('en-US-EricNeural','+0%','+0Hz'), M=('en-US-JennyNeural','-6%','+0Hz'), G=('en-US-JennyNeural','+10%','+8Hz'))
# (quem, texto, pausa depois). *palavra* = destaque na legenda. P e Q sao a mesma menina: cada palavra dela desce o contador
L = [
('P',"In this town, you're born with a *number.*",.12),
('P',"It's how many *words* you have left.",.15),
('H',"Buy one, get one *free!*",.2),
('P',"And when it hits *zero,* you *float* away.",.2),
('P',"So weddings here are really *short.*",.12),
('W',"Yep.",.08),
('G',"Yep.",.25),
('P',"But my *mom* never spoke at *all.*",.15),
('P',"Not on my *birthday.* Not when I *cried.*",.15),
('P',"And she hid her number under a big *hat.*",.15),
('Q',"I thought she didn't *love* me.",.35),
('P',"Then one night, her hat *fell* off.",.4),
('Q',"*Three.* She had *three* words left.",.35),
('P',"And under the hat, there was a *photo.* Me, as a *baby.*",.2),
('Q',"My number was *zero.*",.5),
('Q',"She gave me *hers.* *All* of them.",.3),
('Q',"She only kept *three.* And I knew *which* three.",.4),
('M',"I... *love...*",.12),
('P',"Mom, *stop!*",.3),
('P',"So I held her hands, and gave my words *back.*",.3),
('M',"Good morning, my beautiful *girl!*",.2),
('P',"Now she sings all *day.*",.25),
('Q',"See the number at the *top* of your screen? That one's *mine.*",.25),
('Q',"I kept just enough to tell you *this.*",.3),
('Q',"So if you love someone, *say* it. Don't wait until you run",1.5),
('M',"Ivy? *Ivy!*",.25),
('M',"Somebody, give her a *word!*",.9),
]
async def tts(voz, rate, pitch, txt, out):
    for k in range(8):
        try:
            b = bytearray(); w = []
            async for c in edge_tts.Communicate(txt, voz, rate=rate, pitch=pitch, boundary='WordBoundary', proxy=os.environ.get('HTTPS_PROXY')).stream():
                if c['type']=='audio': b += c['data']
                elif c['type']=='WordBoundary': w.append([c['text'], c['offset']/1e7, (c['offset']+c['duration'])/1e7])
            open(out,'wb').write(b); break
        except Exception as e: print('retry', repr(e)[:150]); await asyncio.sleep(2+k*2)
    else: raise SystemExit('falhou '+txt)
    raw = subprocess.run(['ffmpeg','-v','error','-i',out,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout
    return np.frombuffer(raw,np.float32).copy(), w
def eco(x, d=.09, g=.35, n=5):
    y = np.concatenate([x, np.zeros(int(SR*d*n)+1,np.float32)])
    for i in range(1,n+1): a=int(SR*d*i); y[a:a+len(x)] += x*g**i
    return y
def norm(x, r=.11): return np.clip(x*(r/np.sqrt(np.mean(x[np.abs(x)>.01]**2))),-.95,.95)
async def main():
    sem=asyncio.Semaphore(4)
    async def um(i,q,s):
        async with sem: return await tts(*V[q],s.replace('*',''),f'voz/{i:02d}.mp3')
    R=await asyncio.gather(*[um(i,q,s) for i,(q,s,_) in enumerate(L)])
    t=.05; linhas=[]; pista=np.zeros(SR*150,np.float32)
    for i,(q,s,gap) in enumerate(L):
        toks=s.split(); limpo=s.replace('*','')
        if False:
            nome=limpo.split('!')[0].capitalize(); bt=.42; dur=3*bt+.1; mix=np.zeros(int(SR*(dur+.8)),np.float32)
            for j,v in enumerate(['Guy','Aria','Eric','Ana','Jenny','Roger','Steffan','Michelle']):
                a,w=await tts(f'en-US-{v}Neural','+15%',['-8Hz','+0Hz','+12Hz'][j%3],nome+'!',f'voz/c{q}{j}.mp3')
                a=norm(a[int(w[0][1]*SR):int((w[0][2]+.12)*SR)])
                for b in range(3):
                    o=int(SR*(b*bt+.012*(j%5))); mix[o:o+len(a)]+=a[:len(mix)-o]*.45
            a=norm(eco(mix,.06,.3),.14)
            ws=[[b*bt,b*bt+.36] for b in range(3)]
        else:
            a,w=R[i]
            assert len(w)==len(toks),(limpo,w)
            z=max(0,w[0][1]-.03); dur=w[-1][2]+.1-z
            a=norm(a[int(z*SR):int(dur*SR+z*SR)]); a[-600:]*=np.linspace(1,0,600)
            ws=[[x[1]-z,x[2]-z] for x in w]
            if q in('M',): a=eco(a,.08,.4)
        o=int(t*SR); pista[o:o+len(a)]+=a
        linhas.append(dict(q=q,ini=round(t,3),fim=round(t+dur,3),pal=[dict(t=k.replace('*',''),d='*' in k,i=round(t+x[0],3),f=round(t+x[1],3)) for k,x in zip(toks,ws)]))
        print(f'{i:2d} {t:6.2f} {dur:5.2f} {limpo}'); t+=dur+gap
    json.dump(dict(dur=round(t+.2,2),linhas=linhas),open('tempo.json','w'),ensure_ascii=False,indent=0)
    p=np.clip(pista[:int((t+.2)*SR)],-1,1)
    with wave.open('voz.wav','wb') as f: f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes((p*32767).astype('<i2').tobytes())
asyncio.run(main())
