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
def caixinha(m,d=1.1): t=tt(d); f=hz(m); return (np.sin(2*np.pi*f*t)+.25*np.sin(2*np.pi*f*3.0*t)*np.exp(-t*8)+.12*np.sin(2*np.pi*f*5.4*t)*np.exp(-t*16))*np.exp(-t*3.6)*np.minimum(1,t/.003)
def piano(m,d=1.6): t=tt(d); f=hz(m); return sum(a*np.sin(2*np.pi*f*k*t)*np.exp(-t*(2+k*1.3)) for k,a in((1,1),(2,.45),(3,.22),(4,.1)))*np.minimum(1,t/.006)
def cordas(ms,d): t=tt(d); e=np.minimum(1,t/.7)*np.minimum(1,(d-t)/.6); return lp(sum(((hz(m)*(1+k*.0025)*t+.002*np.sin(2*np.pi*5*t+m))%1)*2-1 for m in ms for k in(-1,1)),1100)*e/len(ms)
def coracao(a,b,p0=.75,p1=.5,g=.55):
    x=a
    while x<b: poe(fx,x,bumbo(),g); poe(fx,x+.17,bumbo(),g*.65); x+=p0+(p1-p0)*(x-a)/(b-a)
AC=[(48,[60,64,67]),(43,[59,62,67]),(45,[60,64,69]),(41,[60,65,69])]
def balada(a,b,g=1,st=False,inst=piano,passo=.33):
    k=0; t=a
    while t<b-.05:
        r,ac=AC[(k//6)%4]; p=k%6
        poe(mus,t,inst(ac[[0,1,2,1,2,1][p]]+12),.3*g)
        if p==0:
            poe(mus,t,piano(r,2),.4*g); poe(mus,t,inst([76,74,72,77][(k//6)%4]+12),.3*g)
            if st: poe(mus,t,cordas(ac,min(6*passo+.5,b-t+.4)),.34*g)
        t+=passo; k+=1
E1=lambda a,b,ms,g=.36: poe(mus,a,pad(ms,b-a+.3),g)
def tique(v): return pop(1900 if v%2 else 1500,.02)*1.0
def rangido(d=1.0): t=tt(d); f=170+130*np.sin(np.pi*t/d)+25*np.sin(2*np.pi*9*t); return lp(np.sign(np.sin(2*np.pi*np.cumsum(f)/SR)),1700)*np.sin(np.pi*t/d)*.5
def splat(): t=tt(.4); return lp(rg.normal(size=len(t)),900)*np.exp(-t*13)*3
def chuvaS(d): t=tt(d); return bp(rg.normal(size=len(t)),1500,9000)*np.minimum(1,t/.1)*np.minimum(1,(d-t)/.3)*.35
def sobe(d=1.2,a=250,b=1300): t=tt(d); f=a*(b/a)**(t/d); return np.sin(2*np.pi*np.cumsum(f*(1+.03*np.sin(2*np.pi*7*t)))/SR)*np.sin(np.pi*t/d)**.7
def arrepio(d=1.2): t=tt(d); return sum(np.sin(2*np.pi*hz(m)*(1+.004*np.sin(2*np.pi*6*t+m))*t) for m in(83,84,89,90))*np.minimum(1,t/(d*.8))**2*np.minimum(1,(d-t)/.08)*.35
def agua(): t=tt(.35); return np.sin(2*np.pi*(420*t+900*t*t))*np.exp(-t*14)*.8+bp(rg.normal(size=len(t)),700,3000)*np.exp(-t*12)*.6
def corda(f=110,d=.9): t=tt(d); return sum(np.sin(2*np.pi*f*k*(1+.02*np.exp(-t*20))*t)*np.exp(-t*(3+k*1.6))/k for k in range(1,9))*np.minimum(1,t/.002)*.7
def tug(x,g=1): poe(fx,x-.02,corda(98),.95*g); poe(fx,x-.02,boom(.5),.7*g); poe(fx,x-.05,whoosh(.16),.4*g)
def tensao(a,z,g=1):
    E1(a,z,[33,40,45,46],.34*g); k=0; t=a
    while t<z-.1:
        poe(mus,t,baixo([45,45,46,45,45,48,46,45][k%8],.25),.5*g); poe(mus,t,marimba([69,70,69,72,69,70,68,69][k%8],.25),.2*g)
        if k%2==0: poe(mus,t,bumbo(),.55*g)
        t+=.25; k+=1
F=lambda l:J['linhas'][l]['fim']
prog[:]=[(60,[72,76,79]),(57,[72,76,81]),(53,[69,72,77]),(55,[71,74,79])]
F=lambda l:J['linhas'][l]['fim']
def flutuaS(x,g=.4,d=1.3): poe(fx,x,sobe(d,240,1300),g)
prog[:]=[(60,[72,76,79]),(57,[72,76,81]),(53,[69,72,77]),(55,[71,74,79])]
def notif(): x=np.zeros(int(SR*.6)); poe(x,0,pop(700,.5),.7); poe(x,.08,sino(88,.4),.35); return x
def teclas(a,n,v=26):
    for q in range(n): poe(fx,a+.12+q/v,pop(1500+300*rg.random(),.02)[:1800],.16)
def bolhaS(l,txt): poe(fx,I(l)-.1,notif(),.6); teclas(I(l)-.1,len(txt))
def latido(f=430): t=tt(.16); q=f*(1+.9*np.exp(-t*22)); return lp(np.sign(np.sin(2*np.pi*np.cumsum(q)/SR)),1500)*np.exp(-t*17)*np.minimum(1,t/.008)
def alarme(d): t=tt(d); return lp(np.sign(np.sin(2*np.pi*np.cumsum(np.where((t*2)%1<.5,520,390))/SR)),1300)*np.minimum(1,t/.1)*np.minimum(1,(d-t)/.2)*.3
def grilos(d): t=tt(d); return np.sin(2*np.pi*4300*t)*(np.sin(2*np.pi*28*t)>0)*((t*1.6)%1<.45)*.25
prog[:]=[(57,[69,72,76]),(53,[65,69,72]),(55,[67,71,74]),(52,[64,68,71])]
Wn=lambda l,p,n:[x['i'] for x in L[l]['pal'] if x['t'].lower().startswith(p)][n]
def ar(d=.9,a=900,b=250): t=tt(d); f=a*(b/a)**(t/d)*(1+.12*np.sin(2*np.pi*17*t)); return lp(np.sign(np.sin(2*np.pi*np.cumsum(f)/SR)),2200)*np.minimum(1,t/.03)*np.minimum(1,(d-t)/.1)*.4+bp(rg.normal(size=len(t)),1500,6000)*.35*np.minimum(1,(d-t)/.2)
def incha(k=0): x=np.zeros(int(SR*.6)); poe(x,0,pop(260-k*30,1.4),1); poe(x,.02,rangido(.3),.25); return x
def quack(v=1.):
    d=.24; t=tt(d); f=(330-150*t/d)*v; x=np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*(1+.5*np.sin(2*np.pi*70*t)); return (bp(x,700,2600)*1.1+lp(x,900)*.25)*np.minimum(1,t/.012)*np.minimum(1,(d-t)/.07)
def passos(a,b,g=.5,per=.42):
    x=a
    while x<b: poe(fx,x,boom(.32),g); poe(fx,x,pop(130,.8),g*.6); x+=per
def multi(a,b,n=14,f=300,g=.4):
    for k in range(n): poe(fx,a+(b-a)*k/n,pop(f+(k*89)%300+k*12,.8),g)
trecho(0,I(4)); trecho(I(4),I(6),.75,False); trecho(I(6),I(7)); poe(mus,I(7),pad([33,40,45],I(8)-I(7)+.2),.4); trecho(I(8),I(10)-.15,.95)
poe(mus,I(10)-.1,pad([33,40,44],I(11)-I(10)+.1),.4); trecho(I(11),I(13)-.2,.7,False); trecho(I(16),I(17)-.05,1.0,tom=3); trecho(I(17),I(18)-.1,.5,False)
trecho(I(19),I(20),.7,False,tom=3); trecho(I(20),I(24)-.3,1.05,tom=3)
a=I(24)-.2; poe(mus,a,pad([33,39,45],I(26)-a+.3),.42); poe(mus,I(26)-.1,pad([33,40,48],D-I(26)+.6),.38)
for k,q in enumerate([81,84,83,80,81,76,77,75]*3):
    x=I(26)+k*.62
    if x<D-.3: poe(mus,x,sino(q),.13)
for c in J2[1:]: poe(fx,c-.15,whoosh(),.15)
for k,x in enumerate([.22,.35,.75,.83,1.33,1.41]): poe(fx,x,pop(320+k*60,1),.65); poe(fx,x,sino(76+k*2,.4),.22)
multi(W(0,'another'),W(0,'another')+.55,16); poe(fx,W(0,'another'),boom(.8),.6)
poe(fx,W(1,'homework'),sino(84,.4),.2)
for k in range(5): poe(fx,W(1,'chores')-.5+k*.25,whoosh(),.14)
poe(fx,I(2)-.03,boom(.8),.5); multi(W(2,'million')-.5,W(2,'million')+.5,20,240,.35); poe(fx,W(2,'million'),boom(.9),.6)
poe(fx,W(2,'teacher'),sino(79,.6),.3)
for k in range(3): poe(fx,I(3,k)-.03,boom(.4),.7); poe(fx,I(3,k),sino(84+k*2,.35),.25)
poe(fx,F(5)+.04,quack(.95),.9)
multi(I(6),W(6,'everybody')+.2,22,200,.3); poe(fx,W(6,'everybody'),boom(1),.7); poe(fx,I(7)-.05,boom(),.9)
for w in('bakery','school'): poe(fx,W(8,w)-.2,boom(1),.7); multi(W(8,w)-.2,W(8,w)+.45,12,260,.35)
multi(W(8,'bathtub')-.1,W(8,'bathtub')+.6,6,500,.5); poe(fx,W(8,'bathtub')-.1,agua(),.5)
for k in range(6): poe(fx,I(9)+.15+k*.2,pop(170+(k%2)*40,.5),.35)
poe(fx,F(9),quack(1.1),.4); poe(fx,I(10)-.05,boom(1.4),.9); poe(fx,W(11,'every'),sino(84,.6),.35)
poe(mus,I(12)+.9,pad([57,58],I(13)-I(12)-.7),.2)
for k,l in enumerate((13,14,15)): poe(fx,I(l)-.08,boom(.5),.6); poe(fx,I(l)-.08,whoosh(),.3)
a=W(16,'every')+.4; b=I(17)
for k in range(34): poe(fx,a+(b-a)*(k/34)**.8,pop(380+(k*131)%520,.9),.42)
poe(fx,W(16,'pop')-.03,pop(260,1.4),.9); poe(fx,I(18)-.08,sino(70,.6),.3); poe(fx,I(18)+.05,desce(.4,420,260),.25)
poe(fx,I(19),brilho(8,72,.06),.4); poe(fx,I(20)+.15,pop(420,1.2),.7); multi(Wn(20,'then',0),Wn(20,'then',0)+.35,8,420,.4); multi(Wn(20,'then',1),I(21),20,300,.35); poe(fx,Wn(20,'then',1),boom(.9),.7)
for k in range(3): poe(fx,I(21,k)-.03,boom(.4),.7); poe(fx,I(21,k),sino(88+k*2,.35),.25)
poe(fx,W(22,'it'),brilho(12,72,.06),.6); poe(fx,F(22)-.2,quack(1.1),.4)
poe(fx,W(24,'and'),desce(.9,300,120),.3); poe(fx,I(25)-.08,boom(1.6),1.1)
multi(I(26),I(26)+1.6,20,180,.22); poe(fx,W(27,'gary')+.45,quack(.85),.35); poe(fx,W(27,'real')+.35,quack(.75),.3)
q=W(28,"don't"); poe(fx,q-.02,boom(1.4),.9); poe(fx,q-.05,whoosh(),.6); poe(fx,F(28)+.02,boom(1.2),.8)
def le(f):
    r=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout; return np.frombuffer(r,np.float32).astype(float)
def coro(nome,a,b,g,cor=2500,passo=.42):
    vs=[le(f'public/voz/{nome}{j}.mp3') for j in range(8)]; m=np.zeros(int((b-a+1.5)*SR)); t=0
    while t<b-a:
        for v in vs:
            i=np.argmax(np.abs(v)>.02); poe(m,t+rg.random()*.05,v[i:i+int(.42*SR)],.3)
        t+=passo
    q=np.arange(len(m))/SR; e=np.clip(np.minimum(q/.2,(b-a+.3-q)/.3),0,1); poe(fx,a,lp(m,cor)*e,g)
coro('cC',I(6),I(7)-.1,.28,1500,.5); coro('cC',I(16),I(17)-.1,.3,1300); coro('cC',I(19),I(20)-.05,.3,1800); coro('cC',W(22,'it'),I(23)-.1,.3,1700); coro('cC',I(26),I(27)-.1,.32,900,.8); coro('cC',W(27,"that's"),D-.1,.18,700,.8)
voz=le('public/voz.wav'); voz=np.pad(voz,(0,max(0,N-len(voz))))[:N]
env=np.clip(lp(np.abs(voz),6)/.05,0,1)
mus=mus[:N]/np.sqrt(np.mean(mus**2)); fx=fx[:N]
mix=voz+mus*.047*(1-.45*env)+fx*.19*(1-.25*env)
mix[-2600:]*=np.linspace(1,0,2600); mix=np.tanh(mix*1.5)/1.5
with wave.open('dist/som.wav','wb') as f: f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes((np.clip(mix,-1,1)*32767).astype('<i2').tobytes())
print('ok',*[round(float(np.sqrt(np.mean(x**2))),4) for x in(voz,mus*.047,fx*.19)])
