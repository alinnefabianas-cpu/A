"""Roteiro + vozes (edge-tts, grátis). Gera public/voz/NN.wav, public/voz.wav e public/tempo.json
Uso: pip install edge-tts numpy && python3 scripts/voz.py"""
import asyncio, json, os, ssl, subprocess, wave
import numpy as np, edge_tts, edge_tts.communicate as ec
ca = os.environ.get('SSL_CERT_FILE') or '/root/.ccr/ca-bundle.crt'
if os.path.exists(ca): ec._SSL_CTX = ssl.create_default_context(cafile=ca)
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public')); os.makedirs('voz', exist_ok=True)
SR = 44100
V = dict(P=('en-US-BrianMultilingualNeural','+12%','+28Hz'), Q=('en-US-BrianMultilingualNeural','+0%','+24Hz'), H=('en-US-GuyNeural','+8%','+10Hz'), D=('en-US-ChristopherNeural','-6%','+0Hz'), N=('en-US-BrianMultilingualNeural','-6%','+34Hz'))
# (quem, texto, pausa depois). *palavra* = destaque. 'A' no 4o campo: a ultima palavra dispara uma contagem real de 10 s;
# Three/Two/One caem exatamente em 7, 8 e 9 s, e a linha 'Z' cai em 10 s
L = [
('P',"In this town, *mirrors* are ten seconds *ahead.*",.12),
('P',"So you always see what's *coming.*",.1),
('H',"Wait, *what?*",.75),
('P',"So nobody here gets *wet.*",.3),
('P',"And goalkeepers never *lose.*",.45),
('P',"But there's one *rule.* If your mirror is ever *empty...* *run.*",.3),
('P',"This morning, I was brushing my teeth. And my mirror was *empty.*",.35,'A'),
('P',"Ten seconds. Nothing *above* me. Nothing *behind* me.",.1),
('P',"So I *ran!* Out the *door!*",.1),
('P',"*Three!*",.05), ('P',"*Two!*",.05), ('P',"*One!*",.05),
('Q',"And... *nothing* happened.",.35,'Z'),
('P',"Then I got it. The mirror was empty because I *ran.* And I ran because it was *empty.*",.25),
('P',"So I went back *upstairs.* Past the picture of my *dad.* He's been at *sea* for two years.",.3),
('Q',"And there I was, in the mirror. *Crying.*",.4),
('Q',"But I wasn't crying. Not *yet.*",.4),
('P',"Then, in the mirror, a *hand* grabbed my shoulder.",.1,'A'),
('P',"I turned around. *Nobody.*",.35),
('Q',"Then I heard the front *door.*",.55),
('Q',"*Footsteps.*",.4),
('Q',"*Three.*",.05), ('Q',"*Two.*",.05), ('Q',"*One.*",.05),
('D',"Hey, *buddy.*",.45,'Z'),
('N',"*Dad?*",.7),
('Q',"And *that's* when I cried.",.6),
('P',"Now listen. Your *phone* is a mirror too.",.2),
('P',"When this video ends, look at the *black* screen.",.2),
('P',"If you're *smiling,* something good is coming.",.3),
('Q',"But if it's *empty...*",.45),
('Q',"*run.*",1.9),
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
    R=await asyncio.gather(*[um(i,q,s) for i,(q,s,*_) in enumerate(L)])
    t=.05; anc=None; marcas=[]; linhas=[]; pista=np.zeros(SR*150,np.float32)
    for i,(q,s,gap,*fl) in enumerate(L):
        alvo={'Three':7,'Two':8,'One':9}.get(s.strip('*!.')) if 'Z' not in fl else 10
        if alvo:
            if t>anc+alvo: print('ATRASO',s,round(t-anc-alvo,2))
            t=max(t,anc+alvo)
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
            if q in('D',): a=eco(a,.08,.4)
        o=int(t*SR); pista[o:o+len(a)]+=a
        linhas.append(dict(q=q,ini=round(t,3),fim=round(t+dur,3),pal=[dict(t=k.replace('*',''),d='*' in k,i=round(t+x[0],3),f=round(t+x[1],3)) for k,x in zip(toks,ws)]))
        if 'A' in fl: anc=t+(ws[-1][0] if i<10 else ws[4][0]); marcas.append(round(anc,3))
        print(f'{i:2d} {t:6.2f} {dur:5.2f} {limpo}'); t+=dur+gap
    json.dump(dict(dur=round(t+.2,2),linhas=linhas,marcas=marcas),open('tempo.json','w'),ensure_ascii=False,indent=0)
    p=np.clip(pista[:int((t+.2)*SR)],-1,1)
    with wave.open('voz.wav','wb') as f: f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes((p*32767).astype('<i2').tobytes())
asyncio.run(main())
