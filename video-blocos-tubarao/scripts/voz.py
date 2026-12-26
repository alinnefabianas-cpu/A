"""Roteiro + vozes (edge-tts, grátis). Gera public/voz/NN.wav, public/voz.wav e public/tempo.json
Uso: pip install edge-tts numpy && python3 scripts/voz.py"""
import asyncio, json, os, ssl, subprocess, wave
import numpy as np, edge_tts, edge_tts.communicate as ec
ca = os.environ.get('SSL_CERT_FILE') or '/root/.ccr/ca-bundle.crt'
if os.path.exists(ca): ec._SSL_CTX = ssl.create_default_context(cafile=ca)
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public')); os.makedirs('voz', exist_ok=True)
SR = 44100
V = dict(P=('en-US-EmmaMultilingualNeural','+12%','+24Hz'), Q=('en-US-EmmaMultilingualNeural','-3%','+20Hz'), G=('en-US-RogerNeural','-8%','-12Hz'))
# (quem, texto, pausa depois). *palavra* = destaque
L = [
('P',"In this town, everyone lives inside a giant *shark.*",.15),
('P',"His name is *Kevin.*",.3),
('P',"When Kevin opens his mouth, it's *morning.*",.2),
('P',"When he eats, we all get *sushi.*",.25),
('P',"And when he gets the *hiccups,*",.95),
('P',"we hold on to *Grandma.*",.6),
('P',"But there's one question you can never *ask.*",.35),
('Q',"*Why?*",.9),
('G',"Because he *ate* us, kid. A hundred years ago.",.35),
('P',"But if he ate us, why did he never *swallow?*",.35),
('P',"So that night, I climbed up to his *teeth.*",.25),
('Q',"And I saw the *scars.* They were all on the *outside.*",.35),
('Q',"Something had been biting *Kevin.*",.45),
('P',"Then he opened his mouth, just a *little.* And I looked *out.*",.4),
('Q',"It was dark. Except for one tiny *light.*",.5),
('Q',"Then the light *blinked.*",1.1),
('Q',"Kevin didn't *eat* us. He's *hiding* us.",.45),
('P',"And he's not swimming. He's *running.* For a hundred *years.*",.4),
('Q',"So I hugged his biggest *tooth.* *Thank* you, Kevin.",.9),
('P',"So if you ever see a shark, racing *toward* you, with his mouth *shut,*",.25),
('Q',"don't be scared of the *shark.*",.6),
('Q',"Look *behind* him.",2.4),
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
            if q=='W': a=eco(a,.13,.55,6)*.85
        o=int(t*SR); pista[o:o+len(a)]+=a
        linhas.append(dict(q=q,ini=round(t,3),fim=round(t+dur,3),pal=[dict(t=k.replace('*',''),d='*' in k,i=round(t+x[0],3),f=round(t+x[1],3)) for k,x in zip(toks,ws)]))
        if 'A' in fl: anc=t+(ws[-1][0] if i<10 else ws[4][0]); marcas.append(round(anc,3))
        print(f'{i:2d} {t:6.2f} {dur:5.2f} {limpo}'); t+=dur+gap
    json.dump(dict(dur=round(t+.2,2),linhas=linhas,marcas=marcas),open('tempo.json','w'),ensure_ascii=False,indent=0)
    p=np.clip(pista[:int((t+.2)*SR)],-1,1)
    with wave.open('voz.wav','wb') as f: f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes((p*32767).astype('<i2').tobytes())
asyncio.run(main())
