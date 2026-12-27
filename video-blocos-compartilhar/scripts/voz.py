"""Roteiro + vozes (edge-tts, grátis). Gera public/voz/NN.wav, public/voz.wav e public/tempo.json
Uso: pip install edge-tts numpy && python3 scripts/voz.py"""
import asyncio, json, os, ssl, subprocess, wave
import numpy as np, edge_tts, edge_tts.communicate as ec
ca = os.environ.get('SSL_CERT_FILE') or '/root/.ccr/ca-bundle.crt'
if os.path.exists(ca): ec._SSL_CTX = ssl.create_default_context(cafile=ca)
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public')); os.makedirs('voz', exist_ok=True)
SR = 44100
V = dict(P=('en-US-BrianMultilingualNeural','+14%','+14Hz'), M=('en-US-AnaNeural','+6%','+0Hz'),
  D=('en-US-ChristopherNeural','+0%','-28Hz'), D2=('en-US-ChristopherNeural','+12%','+25Hz'), D3=('en-US-ChristopherNeural','+15%','+95Hz'),
  G=('en-US-BrianMultilingualNeural','-22%','-30Hz'), Q=('en-US-BrianMultilingualNeural','+2%','+4Hz'))
# (quem, texto, pausa depois). *palavra* = destaque na legenda
L = [
('P',"In this town, every time someone *shares* you, there's *another* you.",.12),
('P',"One does your *homework.* One does your *chores.* And one just *sleeps.*",.15),
('P',"This is *Max.* He's been shared a *million* times. He's the whole *class.* He's also the *teacher.*",.05),
('C',"*SHARE!* *SHARE!* *SHARE!*",.1),
('P',"And this is *me.* There's only *one.* Nobody ever shared *me.*",.12),
('P',"Not even *Gary.*",.5),
('P',"But this morning, Max wanted to be *everybody.*",.05),
('D',"*SHARE* me!",.15),
('P',"He filled the *bakery.* Then the *school.* Then my *bathtub.*",.12),
('P',"They ate all the *food.* They took all the *beds.* There was nowhere left to *stand.*",.2),
('D',"Share me. Or sleep *outside.*",.25),
('P',"But I knew one thing Max *forgot.* Every copy thinks he's the *real* one.",.15),
('P',"So I *asked.* Which one of you is the *real* Max?",.35),
('D',"*Me.*",.15),
('D2',"*Me!*",.1),
('D3',"*ME!*",.15),
('P',"A *million* Maxes started *arguing.* And every one who lost, went *pop.*",.3),
('P',"Until there was just *one.* And even he wasn't *sure.*",.3),
('D3',"*Me?*",.35),
('P',"The town was so happy, they shared *me.*",.12),
('P',"*One* of me. Then *ten.* Then *everywhere.*",.02),
('C',"*SHARE!* *SHARE!* *SHARE!*",.05),
('P',"I did my *homework,* and my *chores,* and slept, all at the same *time.* It was the best day of my *life.*",.12),
('M',"Okay! So which one is *really* you?",.35),
('Q',"I looked at *me.* And *me* looked at me.",.5),
('G',"*Me.*",.6),
('Q',"That was a *week* ago. There's nobody *else* here now.",.2),
('Q',"Gary's still looking for the *real* one. That's okay. So am *I.*",.25),
('Q',"So whatever you do, *don't* send this to *anyone.*",.8),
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
    t=.05; linhas=[]; pista=np.zeros(SR*150,np.float32)
    for i,(q,s,gap) in enumerate(L):
        toks=s.split(); limpo=s.replace('*','')
        if q[0]=='C':
            nome=limpo.split('!')[0].capitalize(); bt=.42; dur=3*bt+.1; mix=np.zeros(int(SR*(dur+.8)),np.float32)
            for j,v in enumerate(['Guy','Aria','Eric','Ana','Jenny','Roger','Steffan','Michelle']):
                a,w=await tts(f'en-US-{v}Neural','+15%',['-8Hz','+0Hz','+12Hz'][j%3],nome+'!',f'voz/c{q}{j}.mp3')
                a=norm(a[int(w[0][1]*SR):int((w[0][2]+.12)*SR)])
                for b in range(3):
                    o=int(SR*(b*bt+.012*(j%5))); mix[o:o+len(a)]+=a[:len(mix)-o]*.45
            a=norm(eco(mix,.06,.3),.14)
            ws=[[b*bt,b*bt+.36] for b in range(3)]
        else:
            a,w=await tts(*V[q],limpo,f'voz/{i:02d}.mp3')
            assert len(w)==len(toks),(limpo,w)
            z=max(0,w[0][1]-.03); dur=w[-1][2]+.1-z
            a=norm(a[int(z*SR):int(dur*SR+z*SR)]); a[-600:]*=np.linspace(1,0,600)
            ws=[[x[1]-z,x[2]-z] for x in w]
            if q in('D','G'): a=eco(a,.08,.4)
        o=int(t*SR); pista[o:o+len(a)]+=a
        linhas.append(dict(q=q,ini=round(t,3),fim=round(t+dur,3),pal=[dict(t=k.replace('*',''),d='*' in k,i=round(t+x[0],3),f=round(t+x[1],3)) for k,x in zip(toks,ws)]))
        print(f'{i:2d} {t:6.2f} {dur:5.2f} {limpo}'); t+=dur+gap
    json.dump(dict(dur=round(t+.2,2),linhas=linhas),open('tempo.json','w'),ensure_ascii=False,indent=0)
    p=np.clip(pista[:int((t+.2)*SR)],-1,1)
    with wave.open('voz.wav','wb') as f: f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes((p*32767).astype('<i2').tobytes())
asyncio.run(main())
