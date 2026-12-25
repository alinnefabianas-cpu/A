"""Trilha e efeitos 100% sintetizados (sem direitos autorais) + mixagem -> dist/som.wav"""
import json, os, subprocess, wave, numpy as np
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')); SR=44100; J=json.load(open('public/tempo.json')); D=J['dur']; L=J['linhas']; N=int(D*SR)
rg=np.random.default_rng(3); I=lambda l,p=0:L[l]['pal'][p]['i']
mus=np.zeros(N+SR*3); fx=np.zeros(N+SR*3)
def poe(b,t,x,g=1):
    a=int(t*SR)
    if a<0: x=x[-a:]; a=0
    x=x[:max(0,len(b)-a)]; b[a:a+len(x)]+=x*g
tt=lambda d:np.arange(int(d*SR))/SR
def lp(x,f):
    X=np.fft.rfft(x); q=np.fft.rfftfreq(len(x),1/SR); return np.fft.irfft(X/(1+(q/f)**4),len(x))
def bp(x,a,b):
    X=np.fft.rfft(x); q=np.fft.rfftfreq(len(x),1/SR); X[(q<a)|(q>b)]=0; return np.fft.irfft(X,len(x))
hz=lambda m:440*2**((m-69)/12)
def marimba(m,d=.4): t=tt(d); f=hz(m); return (np.sin(2*np.pi*f*t)*np.exp(-t*9)+.35*np.sin(2*np.pi*f*4*t)*np.exp(-t*28))*np.minimum(1,t/.002)
def baixo(m,d=.35): t=tt(d); f=hz(m); return (np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t))*np.exp(-t*6)*np.minimum(1,t/.005)
def bumbo(): t=tt(.25); return np.sin(2*np.pi*(45*t+70*(1-np.exp(-t*30))/30))*np.exp(-t*14)
def chimb(): t=tt(.05); return bp(rg.normal(size=len(t)),6000,14000)*np.exp(-t*90)
def caixa(): t=tt(.14); return bp(rg.normal(size=len(t)),900,7000)*np.exp(-t*28)
def sino(m,d=1.6): t=tt(d); f=hz(m); return (np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*5))*np.exp(-t*2.6)*np.minimum(1,t/.003)
def pad(ms,d): t=tt(d); e=np.minimum(1,t/.6)*np.minimum(1,(d-t)/.5); return lp(sum(np.sign(np.sin(2*np.pi*hz(m)*(1+k*.003)*t)) for m in ms for k in(-1,1)),700)*e/len(ms)
def whoosh(d=.3): t=tt(d); return bp(rg.normal(size=len(t)),400,3500)*np.sin(np.pi*t/d)**2
def pop(f=350,s=1): t=tt(.22); return np.sin(2*np.pi*(f*t+s*f*3.2*t*t))*np.exp(-t*10)*np.minimum(1,t/.004)
def boom(d=1.1): t=tt(d); return np.sin(2*np.pi*(34*t+60*(1-np.exp(-t*18))/18))*np.exp(-t*4)*1.2+lp(rg.normal(size=len(t)),260)*np.exp(-t*7)*2.2
def quebra(): t=tt(.7); return bp(rg.normal(size=len(t)),300,6000)*np.exp(-t*7)*(rg.random(len(t))>.4)
def desce(d=.4,a=900,b=180): t=tt(d); return np.sin(2*np.pi*np.cumsum(a*(b/a)**(t/d))/SR)*np.sin(np.pi*t/d)
BT=.5; prog=[(57,[69,72,76]),(53,[65,69,72]),(55,[67,71,74]),(52,[64,68,71])]
mel=[0,2,1,2,0,2,1,1]
def trecho(a,b,forca=1,batera=True,tom=0):
    k=0; t=a
    while t<b-.05:
        r,ac=prog[(k//8)%4]; p=k%8
        poe(mus,t,marimba(ac[mel[p]]+tom+(12 if p in(3,6) else 0)),.3*forca)
        if p%2==0: poe(mus,t,baixo(r-12+tom),.42*forca)
        if batera:
            if p%4==0: poe(mus,t,bumbo(),.75*forca)
            if p%4==2: poe(mus,t,caixa(),.3*forca)
            poe(mus,t,chimb(),.16*forca)
        t+=BT/2; k+=1
trecho(0,I(5)); trecho(I(5),I(7),.75,False)
trecho(I(7),I(8)); poe(mus,I(8),pad([33,40,45],I(11)-I(8)),.35); trecho(I(9),I(11),.9)
trecho(I(11),I(14)-.2,.7,False)
trecho(I(15),I(20),1.05,tom=3); trecho(I(20),I(23)-.15,.9,tom=3)
trecho(I(24),L[27]['pal'][7]['f'],.95,tom=3)
a=I(27,9)-.1; poe(mus,a,pad([33,39,45],I(29)-a+.3),.45); poe(mus,I(29)-.1,pad([33,40,48],D-I(29)+.6),.38)
for k,m in enumerate([81,84,83,80,81,76,77,75]*3):
    x=I(29)+k*.62
    if x<D-.3: poe(mus,x,sino(m),.13)
for k,a in enumerate([.15,.75,1.4,I(0,9)-.05]): poe(fx,a,pop(260-k*35,1.3),.5+.1*k)
poe(fx,I(0,9),boom(.7),.35)
for c in json.load(open('dist/cenas.json'))[1:]: poe(fx,c-.15,whoosh(),.16)
for l in(4,18):
    for k,p in enumerate(L[l]['pal']): poe(fx,p['i']+.15,pop(230+k*50),.4)
poe(fx,I(2),sino(88,.8),.2); poe(fx,I(5)+.05,sino(91,.7),.2)
poe(fx,I(5,4)+.55,boom(),.75); poe(fx,I(6,7)+.9,pop(700,.8),.3); poe(fx,I(6,11)+.5,pop(600,1),.35)
poe(fx,I(8)-.05,boom(),.5)
for b in(I(9,6)+.1,I(9,9)+.1): poe(fx,b,boom(),1); poe(fx,b,quebra(),.5); poe(fx,b-.35,desce(.35,700,150),.12)
for k in(.25,.9,1.35): poe(fx,I(10,5)+k,pop(140,1),.5); poe(fx,I(10,5)+k,boom(.6),.3)
for k in(.35,.95,1.6): poe(fx,I(11,7)+k,desce(.35),.25)
poe(fx,I(14)-.1,sino(76),.3); poe(fx,I(16),sino(88,1),.25)
for k in range(12): poe(fx,I(18)+k*.11,pop(180+k*28,.5),.12+.02*k)
poe(fx,I(19),quebra(),.6); poe(fx,I(19),boom(.7),.6)
for k,p in enumerate((0,6,10)): poe(fx,I(19,p)+.05,pop(260-k*60,1.5),.6); poe(fx,I(19,p)+.1,boom(.6),.25+.15*k)
poe(fx,I(20)+.9,desce(.5),.25)
for x in(I(21)+.1,I(21,1),I(21,3),I(22)+.3): poe(fx,x,desce(.4,1100,220),.3)
poe(fx,I(24),desce(.5,300,900),.18); poe(fx,I(24,8)+.4,boom(.4),.4); poe(fx,I(24,8)+.4,pop(180,.2),.4)
poe(fx,I(25),quebra(),.18); poe(fx,I(28)-.08,boom(1.6),1); poe(fx,I(29)-.05,boom(1.4),.35)
for k in range(9): poe(fx,I(31,3)+k*.12,pop(420+k*30,.8),.16)
def le(f):
    r=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout; return np.frombuffer(r,np.float32).astype(float)
def coro(nome,a,b,g,cor=2500,passo=.42):
    vs=[le(f'public/voz/{nome}{j}.mp3') for j in range(8)]; m=np.zeros(int((b-a+1.5)*SR)); t=0
    while t<b-a:
        for v in vs:
            i=np.argmax(np.abs(v)>.02); poe(m,t+rg.random()*.05,v[i:i+int(.42*SR)],.3)
        t+=passo
    q=np.arange(len(m))/SR; e=np.clip(np.minimum(q/.2,(b-a+.3-q)/.3),0,1); poe(fx,a,lp(m,cor)*e,g)
coro('cC',I(10),I(11)-.2,.55,2200,.36); coro('cC2',I(17,6),I(18)-.05,.5); coro('cC2',I(19),I(20)+1.4,.4,1800); coro('cC2',I(25),I(27,8),.42,1700); coro('cC2',I(29),I(29,4)+.7,.35,900,.8); coro('cC2',I(31,4),D-.1,.22,700,.8)
voz=le('public/voz.wav'); voz=np.pad(voz,(0,max(0,N-len(voz))))[:N]
env=np.clip(lp(np.abs(voz),6)/.05,0,1)
mus=mus[:N]/np.sqrt(np.mean(mus**2)); fx=fx[:N]
mix=voz+mus*.05*(1-.45*env)+fx*.24*(1-.25*env)
mix[-2600:]*=np.linspace(1,0,2600); mix=np.tanh(mix*1.5)/1.5
with wave.open('dist/som.wav','wb') as f: f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes((np.clip(mix,-1,1)*32767).astype('<i2').tobytes())
print('ok',*[round(float(np.sqrt(np.mean(x**2))),4) for x in(voz,mus*.05,fx*.24)])
