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
prog[:]=[(60,[72,76,79]),(57,[72,76,81]),(53,[69,72,77]),(55,[71,74,79])]
F=lambda l:J['linhas'][l]['fim']
def mar(a,b,g=.2):
    g*=.45
    t=tt(b-a); poe(fx,a,lp(rg.normal(size=len(t)),380)*(.7+.3*np.sin(2*np.pi*.35*t))*np.minimum(1,t/.15)*np.minimum(1,(b-a-t)/.15)*2.2,g)
def ronco(d=1.2,f=38): t=tt(d); return lp(np.sign(np.sin(2*np.pi*f*t+2*np.sin(2*np.pi*5*t)))+rg.normal(size=len(t))*.6,240)*np.sin(np.pi*t/d)**.6*1.5
def solu(): t=tt(.32); f=140+520*np.exp(-((t-.09)/.05)**2); return np.tanh(2.5*np.sin(2*np.pi*np.cumsum(f)/SR))*np.exp(-((t-.1)/.08)**2)*1.1
def trompa(d=2.2,m=26): t=tt(d); return lp(sum(np.sign(np.sin(2*np.pi*hz(m+k)*(1+.002*q)*t)) for k in(0,7,12) for q in(-1,1)),620)*np.minimum(1,t/.05)*np.exp(-t*1.1)*.45
def hic(x,g=1): poe(fx,x,solu(),g); poe(fx,x+.06,boom(.8),.7*g)
trecho(0,I(4)-.05,1); trecho(I(4),F(4)+.05,.9); trecho(I(5),I(6)-.1,1.05)
E1(I(6),I(7)-.1,[45,48,52],.36)
for q in range(4): poe(fx,I(6)+q*.55,tique(q),.3)
poe(fx,F(7)+.12,quebra(),.25); poe(fx,F(7)+.12,boom(1),.6)
balada(I(8),I(9)-.1,.75,inst=caixinha,passo=.38); balada(I(9)-.05,I(10)-.1,.7,passo=.42)
E1(I(10)-.1,I(13),[33,40,45,46],.44); E1(I(13),I(16)-.1,[29,30,36],.42)
for q,m in enumerate([69,72,76,75,69,72,75,74,68,72,75,71,69,68]):
    x=I(10)+q*.62
    if x<I(13)-.3: poe(mus,x,sino(m,1.1),.16)
coracao(I(13)+.6,I(15)+.3,.8,.55,.5)
balada(I(16)-.1,I(17)-.1,.9,True,passo=.36); tensao(I(17)-.1,F(17)+.15,1.1)
balada(I(18)-.1,I(19)-.12,1.55,True,passo=.32); tensao(I(19)-.1,I(20)-.1,1.0); E1(I(20)-.1,I(21)-.1,[33,34,40],.42)
for a,b,g in((0,I(2)-.1,.22),(I(11)-.1,I(13)-.1,.22),(I(14)-.1,I(18)-.1,.24),(F(18)+.1,D-.2,.26)): mar(a,b,g)
for c in J2[1:]:
    if c<I(21)-.3: poe(fx,c-.15,whoosh(),.15)
poe(fx,.15,rangido(.9),.25); poe(fx,W(0,'shark')-.1,boom(1),.55); poe(fx,W(1,'kevin'),pop(420,.5),.4); poe(fx,W(2,'mouth')-.2,rangido(1.0),.3); poe(fx,W(2,'morning'),brilho(6,72,.06),.45)
for q in range(9): poe(fx,I(3)+.5+q*.17,splat(),.16); poe(fx,I(3)+.5+q*.17,pop(200+rg.random()*160,.3),.22)
hic(F(4)+.08,1.15); poe(fx,F(4)+.85,splat(),.5); poe(fx,F(4)+.85,boom(.6),.5); hic(F(5)+.03,.9)
x=I(10)
while x<I(10)+1.7: poe(fx,x,pop(140,.1),.25); x+=.26
poe(fx,W(11,'scars'),boom(1),.5); poe(fx,W(11,'outside'),boom(1.1),.6); poe(fx,W(12,'biting'),raspa(.5),.4); poe(fx,W(12,'kevin'),ronco(1.0,45),.3)
poe(fx,W(13,'mouth')-.15,rangido(1.0),.32); poe(fx,W(14,'light')-.1,sino(88,1.4),.22)
poe(fx,W(15,'blinked'),pop(700,-.2),.35); poe(fx,W(15,'blinked')+.55,trompa(1.6,24),.7); poe(fx,W(15,'blinked')+.55,boom(1.2),.9)
poe(fx,W(16,'hiding')-.1,rangido(.8),.25); poe(fx,W(16,'hiding')+.6,boom(.8),.5); poe(fx,W(17,'running'),trompa(1.6,25),.4)
poe(fx,W(18,'kevin')+.35,ronco(1.4,52),.45); poe(fx,F(18)+.15,brilho(7,72,.07),.4)
poe(fx,I(19)+.6,sobe(2.6,90,420),.2); poe(fx,W(20,'shark')-.1,arrepio(1.1),.25)
B=W(21,'behind')-.35
poe(fx,B-.05,trompa(3.0,21),1.0); poe(fx,B,boom(1.4),1.0); poe(fx,B+.7,ronco(2.2,31),1.1); poe(fx,B+.75,trompa(2.4,22),.7); poe(fx,B+1.9,pop(90,.2),.5); poe(fx,B+2.05,boom(1.3),1.0)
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
