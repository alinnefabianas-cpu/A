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
def coracao(a,b,p0=.75,p1=.5,g=.55):
    x=a
    while x<b: poe(fx,x,bumbo(),g); poe(fx,x+.17,bumbo(),g*.65); x+=p0+(p1-p0)*(x-a)/(b-a)
def rebobina(d=.7): t=tt(d); return (np.sin(2*np.pi*np.cumsum(500+900*np.abs(np.sin(2*np.pi*7*t))+700*t/d)/SR)*.5+bp(rg.normal(size=len(t)),900,5000)*.8)*np.sin(np.pi*t/d)**.5
def arrepio(d=1.2): t=tt(d); return sum(np.sin(2*np.pi*hz(m)*(1+.004*np.sin(2*np.pi*6*t+m))*t) for m in(83,84,89,90))*np.minimum(1,t/(d*.8))**2*np.minimum(1,(d-t)/.08)*.35
def nhac(): t=tt(.09); return bp(rg.normal(size=len(t)),500,3800)*np.exp(-t*45)*(1+np.sign(np.sin(2*np.pi*70*t)))
def grunhido(d=1.3): t=tt(d); return lp(np.sign(np.sin(2*np.pi*np.cumsum(46+9*np.sin(2*np.pi*3*t))/SR))+rg.normal(size=len(t))*.8,420)*np.sin(np.pi*t/d)
E1=lambda a,b,ms,g=.36: poe(mus,a,pad(ms,b-a+.3),g)
trecho(0,W(2,'except')-.05); E1(W(2,'except'),I(3),[33,40,45]); trecho(I(3),I(4)-.05,.8,False); 
trecho(I(4),I(6)-.05,.85,True,3); E1(I(6),I(8),[36,43,48]); 
for q in range(9): poe(mus,I(6)+q*.46,marimba([72,75,79,75,68,72,75,72,71][q]),.24)
E1(I(8),I(11),[33,40,45,48],.34); E1(I(11),I(13),[29,36,41],.36); E1(I(13),I(15),[33,39,45],.34)
for q,m in enumerate([76,75,76,72,69,68,69,64]*3):
    x=I(8)+q*.46
    if x<I(11)-.3: poe(mus,x,sino(m,.8),.13)
E1(I(15),I(16),[41,48,53,56],.34)
for q,m in enumerate([72,77,80,77,75,72,68,72,77]): poe(mus,I(15)+q*.58,sino(m,1),.15)
E1(I(16),I(20)-.35,[33,39,45,51],.4); E1(I(20),I(21)-.1,[28,34,40],.5)
trecho(I(21),I(22)-.05,1,True,3); E1(I(22),D-.35,[33,40,45,48],.4)
for q,m in enumerate([81,84,83,80,81,76,77,75]*2):
    x=I(22)+q*.5
    if x<D-.9: poe(mus,x,sino(m),.13)
for c in J2[1:]:
    if not I(18)<c<I(21): poe(fx,c-.15,whoosh(),.15)
x=.25+.5
for q in range(3): poe(fx,.4+q*1.013,boom(.4),.3)
for x in(I(1),I(1)+.5): poe(fx,x,pop(500,.6),.25)
for q in range(8): poe(fx,W(1,'but')+.1+q*.2,nhac(),.42)
poe(fx,W(2,'except')-.02,boom(1),.6); poe(fx,W(2,'except')+.1,sino(57,1.2),.35)
poe(fx,W(3,'so')+.4,arrepio(1.2),.12)
for q in range(3): poe(fx,W(4,'disappear')+q*.22-.05,pop(500,-.25),.55); poe(fx,W(4,'disappear')+q*.22,whoosh(.4),.4)
for x in(W(5,'then'),W(5,'then',1),I(6)-.1): poe(fx,x-.28,pop(480,-.25),.6); poe(fx,x-.28,whoosh(.45),.5); poe(fx,x-.95,arrepio(.6),.07)
for q in range(3): poe(fx,W(6,'and')+.35+q*.12,whoosh(.25),.4)
poe(fx,I(7),boom(1.2),.75); poe(fx,W(8,'flashlight'),nhac(),.6)
for q in range(6): poe(fx,I(8)+.1+q*.35,pop(140,.1),.35)
poe(fx,W(8,'inside')-.3,raspa(.8),.22)
poe(fx,I(9)-.12,boom(1.1),.85); poe(fx,I(9)-.12,arrepio(.35),.3); poe(fx,W(10,'so')+.35,nhac(),.9)
poe(fx,I(11)+.5,boom(.8),.45); coracao(I(12),I(13),.5,.42,.4); poe(fx,I(14)+.55,pop(700,.2),.25); poe(fx,W(14,'basement')-.1,boom(.9),.5); poe(fx,I(15)-.2,raspa(.7),.4)
poe(fx,W(15,'he',1),boom(.7),.35); coracao(I(16)+.2,I(18),.8,.5,.5); coracao(I(18),I(19)+2.0,.48,.33,.7)
poe(fx,I(18)+.1,arrepio(1.1),.16); poe(fx,W(19,'my'),raspa(1.2),.4); poe(fx,W(19,"wasn't"),grunhido(1.4),.55); poe(fx,I(20)-.75,arrepio(.66),.35)
poe(fx,I(20)-.08,boom(1.6),1.25); poe(fx,I(20)-.08,quebra(),.35); poe(fx,I(20),grunhido(1.7),.7)
for q in(0,.72,1.36): poe(fx,I(21)+q-.1,rebobina(.5),.3); poe(fx,I(21)+q+.28,sino(88,.5),.3)
poe(fx,I(22),boom(1),.45); poe(fx,W(22,'look')-.05,whoosh(.5),.4)
for q in range(4): poe(fx,W(22,'is')+q*.36,boom(.4),.35)
poe(fx,W(22,'you',1),grunhido(1.1),.8); poe(fx,W(22,'you',1),boom(1.2),1.05); poe(fx,W(22,'you',1)-.7,arrepio(.68),.25)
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
mix=voz+mus*.047*(1-.45*env)+fx*.24*(1-.25*env)
mix[-2600:]*=np.linspace(1,0,2600); mix=np.tanh(mix*1.5)/1.5
with wave.open('dist/som.wav','wb') as f: f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes((np.clip(mix,-1,1)*32767).astype('<i2').tobytes())
print('ok',*[round(float(np.sqrt(np.mean(x**2))),4) for x in(voz,mus*.047,fx*.24)])
