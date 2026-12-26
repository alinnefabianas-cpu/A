"""Roteiro + vozes (edge-tts, grátis). Gera public/voz/NN.wav, public/voz.wav e public/tempo.json
Uso: pip install edge-tts numpy && python3 scripts/voz.py"""
import asyncio, json, os, ssl, subprocess, wave
import numpy as np, edge_tts, edge_tts.communicate as ec
ca = os.environ.get('SSL_CERT_FILE') or '/root/.ccr/ca-bundle.crt'
if os.path.exists(ca): ec._SSL_CTX = ssl.create_default_context(cafile=ca)
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public')); os.makedirs('voz', exist_ok=True)
SR = 44100
V = dict(P=('en-US-AnaNeural','+8%','-14Hz'), Q=('en-US-AnaNeural','-4%','-16Hz'), M=('en-US-AvaMultilingualNeural','-6%','+4Hz'), H=('en-US-GuyNeural','+8%','+0Hz'), K=('en-US-AnaNeural','+10%','+30Hz'))
# (quem, texto, pausa depois). *palavra* = destaque
L = [
('P',"In this town, every *lie* makes you taller.",.15),
('H',"I *love* your haircut!",.55),
('P',"The mayor doesn't *fit* in his house anymore.",.25),
('P',"So here, you never trust *tall* people.",.3),
('P',"And the tallest person in town?",.35),
('Q',"Is my *mom.*",.7),
('K',"Your mom's the biggest *liar* in the world!",.3),
('P',"I was so *ashamed,* I made her walk far behind me.",.35),
('P',"One night, I finally asked her. Mom, what did you *lie* about?",.3),
('M',"*Nothing,* sweetheart.",.9),
('P',"So when she fell asleep, I found her *measuring* wall.",.25),
('Q',"Every line was a *lie.* And she wrote them all down.",.4),
('M',"I'm not *hungry.* You have it.",.35),
('M',"I'm not *tired.*",.35),
('M',"I'm not *cold.* Take my coat.",.4),
('Q',"Every single lie was for *me.*",.6),
('P',"But one line, at the very top, was *crossed* out.",.3),
('M',"We're going to be *okay.*",.45),
('Q',"She crossed it out, because it came *true.*",.6),
('P',"The next day, they asked me *again.*",.2),
('K',"Hey! Whose mom is *that?*",.45),
('Q',"*Mine.* She's the best mom in the world.",.7),
('Q',"And I didn't grow an *inch.*",.7),
('P',"So tonight, ask your mom if she's *tired.*",.3),
('Q',"If she says no,",.5),
('Q',"look *up.*",1.7),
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
