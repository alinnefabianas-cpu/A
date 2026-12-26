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
prog[:]=[(57,[69,72,76]),(57,[69,72,76]),(50,[69,74,77]),(52,[68,71,76])]
F=lambda l:J['linhas'][l]['fim']
def latido(f=430): t=tt(.16); q=f*(1+.9*np.exp(-t*22)); return lp(np.sign(np.sin(2*np.pi*np.cumsum(q)/SR)),1500)*np.exp(-t*17)*np.minimum(1,t/.008)+bp(rg.normal(size=len(t)),500,2200)*np.exp(-t*30)*.5
def dindom(): x=np.zeros(int(SR*2)); poe(x,0,sino(76,1.4),.8); poe(x,.45,sino(72,1.5),.8); return x
def caixaReg(): x=np.zeros(int(SR*1.2)); poe(x,0,caixa(),.5); poe(x,.09,sino(91,.9),.6); poe(x,.12,sino(96,.8),.4); return x
def patinhas(a,z):
    k=0; x=a
    while x<z: poe(fx,x,pop(900+80*(k%2),.05),.22); x+=.121; k+=1
def carro(): t=tt(1.5); return lp(np.sign(np.sin(2*np.pi*np.cumsum(95-35*t/1.5)/SR)),350)*np.minimum(1,t/.4)*np.minimum(1,(1.5-t)/.2)*.8
def freio(): t=tt(.35); return bp(rg.normal(size=len(t)),1700,2900)*np.sin(np.pi*t/.35)*1.2
trecho(0,I(5)-.1,1.05); trecho(I(5)-.1,I(8)-.3,.8,tom=-3); E1(I(8)-.3,I(9)-.1,[45,52,57,60],.4)
for q,m in enumerate([72,69,76,72,69,64]): poe(mus,I(8)+q*.66,caixinha(m,1.2),.3)
E1(I(9)-.1,I(10)-.1,[33,40,45,46],.4); tensao(I(10)-.1,I(14)-.1,1)
balada(I(14)-.1,I(16)+.6,1.35,True,passo=.36); E1(I(16)+.6,I(17)-.1,[33,40,45],.3)
trecho(I(17)-.1,I(18)-.1,1.1,tom=-3); tensao(I(18)-.1,I(18,2)-.05,.9); trecho(I(18,2)-.05,I(19)-.1,1.05); balada(I(19)-.1,I(20)-.1,1.4,True,passo=.33)
tensao(I(20)-.1,I(21)-.15,1.15); trecho(I(21)-.1,D-.15,1.15,tom=-3)
for c in J2[1:]: poe(fx,c-.15,whoosh(),.16)
patinhas(.05,2.0); poe(fx,W(0,'dez'),caixaReg(),.9); poe(fx,W(0,'dez')+.35,latido(),.35)
poe(fx,W(1,'sorte'),brilho(5,76,.06),.35); poe(fx,W(1,'biscoito')-.1,latido(520),.45); poe(fx,W(1,'biscoito')+.12,latido(500),.4)
patinhas(I(2)-.1,I(2)+1.4); poe(fx,W(2,'cem'),caixaReg(),1); poe(fx,W(2,'cem'),boom(.7),.5)
poe(fx,W(3,'chap'),pop(300,.6),.5); poe(fx,I(3)+.7,corda(82,1.1),.6)
poe(fx,I(4)-.08,carro(),.6); poe(fx,I(4)+1.0,freio(),.3); poe(fx,I(4)+1.42,boom(.5),.45); poe(fx,W(5,'caramelo'),brilho(5,76,.07),.35)
poe(fx,W(6,'doutor'),pop(380,.8),.4); poe(fx,F(6)-.1,desce(.45,600,240),.3)
poe(fx,W(7,'um',1)-.15,rangido(.35),.25); poe(fx,W(7,'um',1),caixaReg(),1); poe(fx,W(7,'um',1),brilho(8,76,.05),.4); poe(fx,W(7,'foto'),pop(700,.1),.5)
poe(fx,W(8,'mil'),boom(1.1),.9); poe(fx,W(8,'mil')-.5,arrepio(.7),.25)
poe(fx,W(9,'campainha')+.3,dindom(),.9); poe(fx,F(9)+.4,rangido(.6),.3); poe(fx,W(10,'s'+chr(243)+'cio'),boom(1.1),.9)
poe(fx,I(11),caixaReg(),.6); poe(fx,W(12,'n'),desce(.4,700,200),.4); poe(fx,I(13),caixaReg(),.7); poe(fx,W(13,'vinte'),caixaReg(),1); poe(fx,W(13,'vinte'),boom(.9),.8)
poe(fx,W(15,'pata')-.05,brilho(9,72,.07),.55); poe(fx,W(16,'bilhete')-.4,bp(rg.normal(size=9000),2500,9000)*np.hanning(9000),.35)
poe(fx,W(17,'mais'),caixaReg(),.6); poe(fx,W(17,'mais')+.25,corda(82,1.1),.7)
poe(fx,I(18,2),pop(420,.8),.6); poe(fx,W(18,'vinte'),caixaReg(),.7); poe(fx,W(18,'entrega'),desce(.6,560,230),.3)
poe(fx,W(19,'b:'),pop(520,.8),.6); poe(fx,W(19,'b:')+.72,boom(.5),1); poe(fx,W(19,'ele',0),latido(480),.4); poe(fx,W(20,'a'),pop(420,.8),.4); poe(fx,W(20,'b'),pop(520,.8),.4)
c0=F(20)+.1
for q in range(3): poe(fx,c0+q,sino([72,72,79][q],.6),.55); poe(fx,c0+q,boom(.4),.55); poe(fx,c0+q+.5,tique(q),.3)
poe(fx,F(21)+.1,corda(82,1.2),.8); poe(fx,F(21)+.35,latido(400),.5)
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
mix=voz+mus*.047*(1-.45*env)+fx*.19*(1-.25*env)
mix[-2600:]*=np.linspace(1,0,2600); mix=np.tanh(mix*1.5)/1.5
with wave.open('dist/som.wav','wb') as f: f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes((np.clip(mix,-1,1)*32767).astype('<i2').tobytes())
print('ok',*[round(float(np.sqrt(np.mean(x**2))),4) for x in(voz,mus*.047,fx*.19)])
