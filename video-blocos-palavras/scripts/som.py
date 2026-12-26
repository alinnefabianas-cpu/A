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
def balada(a,b,g=1,st=False,bat=False,inst=caixinha,passo=.33,desc=0):
    k=0; t=a
    while t<b-.05:
        r,ac=AC[(k//6)%4]; p=k%6
        poe(mus,t,inst(ac[[0,1,2,1,2,1][p]]+12+desc),.3*g)
        if p==0:
            poe(mus,t,piano(r+desc,2),.4*g); poe(mus,t,inst([76,74,72,77][(k//6)%4]+12+desc),.28*g)
            if st: poe(mus,t,cordas([m+desc for m in ac],min(6*passo+.5,b-t+.4)),.26*g)
        if p==3: poe(mus,t,inst([79,79,76,72][(k//6)%4]+12+desc),.24*g)
        if bat:
            if p in(0,3): poe(mus,t,bumbo(),.55*g)
            poe(mus,t,chimb(),.12*g)
            if p==3: poe(mus,t,caixa(),.22*g)
        t+=passo; k+=1
E1=lambda a,b,ms,g=.36: poe(mus,a,pad(ms,b-a+.3),g)
prog[:]=[(60,[72,76,79]),(57,[72,76,81]),(53,[69,72,77]),(55,[71,74,79])]
trecho(0,I(7)-.1,1); balada(I(7),I(11)-.1,.85,passo=.36,desc=-3); E1(I(11),I(12),[33,40,45],.25)
balada(I(12)+.3,I(17)-.3,.95,True,inst=piano,passo=.38); E1(I(17)-.1,I(19),[33,41,44],.42)
balada(I(19)+.1,I(20)-.1,1.25,True,inst=caixinha,passo=.28); trecho(I(20)-.05,I(22)-.05,1.1)
balada(I(22),W(24,'run')-.05,.9,True,inst=piano,passo=.4); E1(I(25)-.45,D-.3,[33,41,44,48],.42)
for q in range(20):
    x=I(25)+q*.25
    if x<D-.35: poe(mus,x,piano([69,72,76,72][q%4]+(1 if q>12 else 0),.5),.2)
for c in J2[1:]:
    if not W(24,'run')<c<I(25)-1: poe(fx,c-.15,whoosh(),.13)
# cada palavra dela = um clique do contador; no fim vira relogio
cont=[x['i'] for l in L if l['q'] in 'PQ' for x in l['pal']]
for n_,x in enumerate(cont):
    v=len(cont)-n_-1; poe(fx,x,pop(1500 if v>12 else 900,.05),.05 if v>28 else .13 if v>12 else .3)
for q in range(14): poe(fx,.1+q*.13,pop(700+q*40,.1),.13)
poe(fx,W(0,'number'),brilho(5,76,.05),.4)
for x in L[2]['pal']: poe(fx,x['i'],pop(520,-.2),.35)
poe(fx,L[2]['pal'][-1]['i']+.05,sino(88,.8),.35); poe(fx,W(3,'zero'),boom(.8),.45)
def sobe(d=1.2,a=250,b=1300): t=tt(d); f=a*(b/a)**(t/d); return np.sin(2*np.pi*np.cumsum(f*(1+.03*np.sin(2*np.pi*7*t)))/SR)*np.sin(np.pi*t/d)**.7
poe(fx,W(3,'float')-.05,sobe(1.3),.32); 
for q in range(3): poe(fx,I(4)+q*.3,sino([79,83,86][q],1),.18)
for x in(I(5),I(6)): poe(fx,x+.25,pop(700,.4),.35); poe(fx,x+.25,sino(91,.4),.14)
poe(fx,W(9,'big')-.05,caixa(),.4); poe(fx,W(11,'fell')-.1,desce(.55,900,260),.3); poe(fx,W(11,'fell')+.5,boom(.5),.4)
poe(fx,I(12)-.02,boom(1.3),.75); poe(fx,I(12),sino(64,1.6),.35); poe(fx,W(13,'photo')-.35,brilho(6,79,.07),.32)
poe(fx,W(13,'me'),whoosh(.5),.3); poe(fx,W(14,'zero'),boom(1),.5); poe(fx,W(14,'zero')+.05,sobe(1,300,700),.13)
for q in range(26): poe(fx,I(15)+.25+q*.1,sino([72,76,79,84,88,91][q%6]+(q//13)*12,.5),.11)
coracao(I(16)+.3,I(17),.85,.7,.4)
for x in L[17]['pal']: poe(fx,x['i'],boom(.9),.7); poe(fx,x['i'],pop(520,-.2),.35)
poe(fx,I(18)-.08,whoosh(.35),.7); poe(fx,I(18)+.1,caixa(),.4); coracao(I(18),I(19)+.4,.42,.4,.6)
for q in range(30): poe(fx,I(19)+.4+q*.095,sino([72,76,79,84,88,91][q%6]+(q//12)*4,.5),.12)
poe(fx,I(20)-.12,brilho(8,72,.06),.5); poe(fx,W(22,'top')-.15,brilho(4,81,.06),.35); poe(fx,W(22,'that'),boom(.9),.4)
X=W(24,'run'); poe(fx,X+.12,boom(1.4),1); poe(fx,X+.45,sobe(1.5,200,900),.2); coracao(X+.6,I(25)-.2,.55,.5,.4)
for q in range(4): poe(fx,I(25)-.45+q*.16,pop(170,.1),.4)
poe(fx,I(25)+.12,caixa(),.45); poe(fx,I(25)+.12,boom(.5),.4); coracao(I(25)+.5,D-.4,.55,.33,.5)
poe(fx,W(26,'word')+.15,sobe(1.2,220,1100),.25); poe(fx,D-.3,boom(.3),.9)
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
