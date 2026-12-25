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
J2=json.load(open('dist/cenas.json'))
W=lambda l,p,n=0:[x['i'] for x in L[l]['pal'] if x['t'].lower().startswith(p)][n]
def brilho(n=6,b=72,d=.06):
    x=np.zeros(int(SR*(n*d+1)))
    for q in range(n): poe(x,q*d,sino(b+[0,4,7,12,16,19,24,28][q%8],.7),.4)
    return x
def moeda(): x=np.zeros(int(SR*.6)); poe(x,0,sino(83,.3),.5); poe(x,.07,sino(88,.5),.5); return x
def raspa(d=.9): t=tt(d); return bp(rg.normal(size=len(t)),180,1400)*(.5+.5*np.sign(np.sin(2*np.pi*23*t)))*np.sin(np.pi*t/d)*1.6
trecho(0,I(2)-.05); poe(mus,I(2),pad([33,40,45],2.8),.35)
trecho(I(3),I(4)-.05,1); trecho(I(4),I(6)-.05,.7,False); poe(mus,I(6),pad([45,52,57],I(8)-I(6)),.3)
for q in range(8): poe(mus,I(6)+q*.46,marimba([69,72,76,72,65,69,72,69][q]),.22)
trecho(I(9),I(14)-.1,1); poe(mus,I(14),pad([45,48,52],I(15)-I(14)+.2),.32); poe(mus,I(15),pad([33,39,45],I(16)-I(15)+.3),.42)
trecho(I(16),I(17)-.15,.6,False,3)
trecho(I(17),I(21)-.05,1.1,tom=3); poe(mus,I(21),pad([36,42,48],I(23)-I(21)-.3),.42)
trecho(I(23),I(25)-.05,1.1,tom=3); trecho(I(25),I(27)-.05,.6,False,3); poe(mus,I(27),pad([45,48,51],I(29)-I(27)+.3),.36); poe(mus,I(29),pad([33,40,48],D-I(29)+.4),.42)
for q,mm in enumerate([81,84,83,80,81,76,77,75]*3):
    x=I(29)+q*.58
    if x<D-.3: poe(mus,x,sino(mm),.13)
# tique-taque acelerando no fim
x=I(30)
while x<D-.2: poe(fx,x,chimb(),.9); poe(fx,x,pop(900,.1),.12); x+=.5-.3*(x-I(30))/(D-I(30))
for c in J2[1:]: poe(fx,c-.15,whoosh(),.16)
for x in(.55,1.35,W(0,'color')-.05,W(1,'shoes'),W(1,'hair')): poe(fx,x,moeda(),.32); poe(fx,x,desce(.4,800,200),.22)
poe(fx,I(2)+.3,raspa(1.8),.6); poe(fx,I(2)+2.05,boom(.8),.6)
poe(fx,I(3),boom(.8),.4); poe(fx,W(3,'he'),brilho(8,69,.1),.3); poe(fx,I(4),sino(91,.7),.2); poe(fx,W(4,'red'),brilho(4,76),.3)
for x in(.2,.65,1.1,1.5): poe(fx,I(5)+x,moeda(),.25); poe(fx,I(5)+x,desce(.35,900,250),.18)
poe(fx,W(6,'and')+.25,moeda(),.3); poe(fx,I(8)-.05,boom(.6),.4)
for q in range(9): poe(fx,I(9)+q*.185,caixa(),.18)
poe(fx,I(10),boom(.7),.3); poe(fx,W(12,'every')+.3,brilho(3,72),.3); poe(fx,W(12,'first'),boom(.9),.5); poe(fx,W(13,'thousands'),brilho(8,72,.05),.45)
poe(fx,W(14,'scarf')+.15,brilho(5,74),.35); poe(fx,W(14,'grey'),desce(.6,700,120),.35); poe(fx,I(15),raspa(2),.75); poe(fx,W(15,'the',1),boom(.8),.35)
poe(fx,W(16,"it's"),desce(.4,700,150),.35); poe(fx,W(16,'double'),brilho(6,76),.45)
for n,p in enumerate((I(17),W(17,'gold'),W(17,'pink'))): poe(fx,p,brilho(8,69+n*3,.035),.55); poe(fx,p,boom(.6),.45); poe(fx,p,pop(260+n*60,1.5),.5)
for q in range(7): poe(fx,I(18)+q*.24,pop(300+q*20,.8),.25)
poe(fx,I(19),boom(.5),.35); poe(fx,W(19,'you',1),boom(.5),.35)
for q in range(7): poe(fx,I(21)+.15+q*.1,desce(.35,1000-q*90,200),.2)
poe(fx,W(21,'hat'),desce(.5,800,120),.35); poe(fx,W(21,'hands')-.3,raspa(1.1),.7); poe(fx,I(22)+.1,raspa(.8),.8); poe(fx,I(22)+.8,boom(1.3),1)
poe(fx,I(23)+.2,brilho(8,72,.09),.6); poe(fx,I(23)+.2,boom(1.2),.6); poe(fx,I(23),whoosh(1.6),.5); poe(fx,W(23,'teo'),brilho(6,79,.07),.35)
for q in range(8): poe(fx,I(24)+q*.33,sino(84+[0,4,7,12][q%4],.5),.13)
poe(fx,I(28)-.06,boom(1.5),.8); poe(fx,I(29)+.4,raspa(2.4),.7); poe(fx,I(30)+.5,raspa(1.4),.3); poe(fx,I(30)+2.6,raspa(2.6),.6); poe(fx,D-.45,boom(.45),.9)
def le(f):
    r=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout; return np.frombuffer(r,np.float32).astype(float)
def coro(nome,a,b,g,cor=2500,passo=.42):
    vs=[le(f'public/voz/{nome}{j}.mp3') for j in range(8)]; m=np.zeros(int((b-a+1.5)*SR)); t=0
    while t<b-a:
        for v in vs:
            i=np.argmax(np.abs(v)>.02); poe(m,t+rg.random()*.05,v[i:i+int(.42*SR)],.3)
        t+=passo
    q=np.arange(len(m))/SR; e=np.clip(np.minimum(q/.2,(b-a+.3-q)/.3),0,1); poe(fx,a,lp(m,cor)*e,g)
voz=le('public/voz.wav'); voz=np.pad(voz,(0,max(0,N-len(voz))))[:N]
env=np.clip(lp(np.abs(voz),6)/.05,0,1)
mus=mus[:N]/np.sqrt(np.mean(mus**2)); fx=fx[:N]
mix=voz+mus*.05*(1-.45*env)+fx*.24*(1-.25*env)
mix[-2600:]*=np.linspace(1,0,2600); mix=np.tanh(mix*1.5)/1.5
with wave.open('dist/som.wav','wb') as f: f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes((np.clip(mix,-1,1)*32767).astype('<i2').tobytes())
print('ok',*[round(float(np.sqrt(np.mean(x**2))),4) for x in(voz,mus*.05,fx*.24)])
