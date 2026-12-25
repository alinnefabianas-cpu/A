"""Roteiro + vozes (edge-tts, grátis). Gera public/voz/NN.wav, public/voz.wav e public/tempo.json
Uso: pip install edge-tts numpy && python3 scripts/voz.py"""
import asyncio, json, os, ssl, subprocess, wave
import numpy as np, edge_tts, edge_tts.communicate as ec
ca = os.environ.get('SSL_CERT_FILE') or '/root/.ccr/ca-bundle.crt'
if os.path.exists(ca): ec._SSL_CTX = ssl.create_default_context(cafile=ca)
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public')); os.makedirs('voz', exist_ok=True)
SR = 44100
V = dict(P=('en-US-AvaMultilingualNeural','+13%','+16Hz'), N=('en-US-AvaMultilingualNeural','+8%','+26Hz'), T=('en-US-AnaNeural','+0%','+0Hz'), K=('en-US-AnaNeural','-4%','+22Hz'),
  V=('en-US-RogerNeural','-2%','-22Hz'), V2=('en-US-RogerNeural','+12%','+4Hz'), V3=('en-US-RogerNeural','-22%','-10Hz'), G=('en-US-AvaMultilingualNeural','-14%','-14Hz'), Q=('en-US-AvaMultilingualNeural','+5%','+12Hz'))
# (quem, texto, pausa depois). *palavra* = destaque na legenda
L = [
('P',"In this town, you don't pay with money. You pay with your *color.*",.1),
('P',"Ice cream costs your *shoes.* A house costs your *hair.*",.12),
('P',"But if you spend your *last* color, you turn to *stone.*",.2),
('P',"This is Baron *Vex.* He owns more color than the whole town *combined.*",.15),
('P',"And this is my little brother, *Teo.* He has one color left. His *red* hat.",.12),
('P',"I *sold* all of mine to feed us. All except my *blue* scarf.",.15),
('P',"This morning, Teo got *sick.* And medicine costs one *color.*",.1),
('T',"It's okay. Take my *hat.*",.1),
('N',"*No!*",.15),
('P',"I ran straight to the Baron. I want to make a *bet.*",.1),
('V',"With what? You're *empty.*",.12),
('N',"My last color. Against *all* of yours.",.15),
('P',"The rules were *simple.* Every round, we both give a color *away.* First one to run out, *loses.*",.1),
('V',"Little girl, I have *thousands.*",.2),
('P',"So I gave my scarf to an old man. And I went completely *grey.*",.15),
('P',"The *stone* started climbing my legs. The Baron *smiled.*",.2),
('P',"But he didn't know what Teo taught me. When you *sell* a color, it's gone. When you *give* one, it comes back *double.*",.15),
('P',"*Blue.* Then *gold.* Then *pink.*",.15),
('P',"The Baron threw his colors at everyone. But he kept his hand *open.*",.05),
('V2',"You *owe* me! You all *owe* me!",.12),
('N',"That's not *giving.* That's *selling.*",.2),
('P',"His coat went grey. Then his *hat.* Then his *hands.*",.05),
('V3',"*Wait.*",.45),
('P',"I gave everyone their colors *back.* Teo got a whole *rainbow.*",.12),
('P',"Every day, more people came. I gave, and I *glowed.*",.15),
('P',"Then one morning, a little boy asked me for *green.*",.1),
('K',"Please? Just a *little?*",.25),
('Q',"And I was so *tired* of giving. So I said,",.2),
('G',"What will you give *me* for it?",.6),
('Q',"That's when I felt it. My feet were turning to *stone.*",.2),
('Q',"So please, *hurry.* Give me your favorite color in the *comments.* Before it reaches my *face.*",.45),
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
            if q in('V','V2','V3','G'): a=eco(a,.08,.4)
        o=int(t*SR); pista[o:o+len(a)]+=a
        linhas.append(dict(q=q,ini=round(t,3),fim=round(t+dur,3),pal=[dict(t=k.replace('*',''),d='*' in k,i=round(t+x[0],3),f=round(t+x[1],3)) for k,x in zip(toks,ws)]))
        print(f'{i:2d} {t:6.2f} {dur:5.2f} {limpo}'); t+=dur+gap
    json.dump(dict(dur=round(t+.2,2),linhas=linhas),open('tempo.json','w'),ensure_ascii=False,indent=0)
    p=np.clip(pista[:int((t+.2)*SR)],-1,1)
    with wave.open('voz.wav','wb') as f: f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes((p*32767).astype('<i2').tobytes())
asyncio.run(main())
