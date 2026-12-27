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
def tique(a,b,n=16):
    for k in range(n): poe(fx,a+(b-a)*k/n,sino(88+k%5,.08),.12)
trecho(0,I(4)); trecho(I(4),I(6),.7,False); trecho(I(6),I(7)); poe(mus,I(7),pad([33,40,45],I(8)-I(7)+.2),.4); trecho(I(8),I(9)-.1,.95)
trecho(I(9),I(13)-.1,1.05,tom=3); poe(mus,I(13)-.1,pad([33,40,44],I(15)-I(13)+.1),.42); trecho(I(15),I(16)-.1,.55,False)
poe(mus,I(16)-.1,pad([45,52,57],I(18)-I(16)),.3); trecho(I(18),F(20)+.1,.95)
for c in J2[1:]: poe(fx,c-.15,whoosh(),.15)
for k,x in enumerate([.18,.7,1.2,1.75]): poe(fx,x,incha(k),.55+.12*k); poe(fx,x,sino(76+k*4,.4),.25); poe(fx,x,boom(.5+.1*k),.3+.12*k)
poe(fx,I(1)+.05,pop(900,.3),.4); poe(fx,W(1,'house')-.1,boom(1),.7)
poe(fx,I(2)-.03,boom(1.1),.7); tique(I(2)+.5,I(2)+1.4); poe(fx,W(2,'uses')+.3,boom(1.2),.8); poe(fx,W(2,'uses')+.3,rangido(.3),.5)
for l in(3,11):
    for k in range(3): poe(fx,I(l,k)-.03,boom(.45),.7); poe(fx,I(l,k),sino(84+k*2+(l==11)*3,.35),.25); poe(fx,I(l,k),incha(k),.45)
poe(fx,W(4,'duck')+.3,quack(1.7),.3); poe(fx,W(4,'zero'),sino(64,.5),.3); poe(fx,I(5)+.84,quack(1.8),.35)
poe(fx,I(6)+.3,boom(1.2),.8); poe(fx,I(6)+.9,boom(1.2),.8); poe(fx,I(7)-.05,boom(1.4),1)
for x in(I(8)+.34,Wn(8,'then',0)+.24): poe(fx,x,rangido(.3),.7); poe(fx,x+.02,boom(1),.8); poe(fx,x+.1,ar(.6,300,900),.25)
poe(fx,W(8,'mom')-.3,ar(.5,500,1200),.25)
poe(fx,Wn(9,'gary',1)-.27,pop(520,1.2),.8); poe(fx,Wn(9,'gary',1)-.2,sino(88,.5),.35); poe(fx,F(9)-.02,quack(1.),.55)
q=W(10,'he')
for k in range(9): poe(fx,I(10)+.35+k*(q-I(10)-.4)/9,sino(80+k,.15),.2)
poe(fx,q+.04,incha(3),.8); poe(fx,W(10,'horse')+.35,quack(.8),.55); tique(Wn(10,'then',1),I(11)); poe(fx,Wn(10,'then',1)+.35,incha(4),.7)
q=F(12)+.06; poe(fx,q,quack(.42),1.5); poe(fx,q,quack(.55),1.0); poe(fx,q,boom(1.5),1.1)
poe(fx,W(13,'million')-.1,boom(1.5),.9); poe(fx,W(13,'forty'),sino(76,.5),.3); poe(fx,F(13)+.02,quack(.75),.4)
poe(fx,I(14)-.05,boom(1.3),.8); poe(fx,I(16)+.5,whoosh(),.25); poe(fx,I(17)-.08,boom(1),.8); poe(fx,I(17)-.05,sino(81,.9),.35)
q=W(18,'and')
for k in range(8): poe(fx,I(18)+.3+k*.2,sino(80+k*2,.2),.18)
D2=F(20)+.09; poe(fx,q-.1,pad([45,46,51],D2-q),.5)
x=q; 
while x<D2: poe(fx,x,boom(.4),.55); x+=max(.24,.62-(x-q)*.05)
poe(fx,W(19,'follow'),pop(420,1.2),.9); poe(fx,W(19,'follow'),brilho(8,76,.05),.55)
poe(fx,D2+.12,quack(.95),1.0)
def le(f):
    r=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout; return np.frombuffer(r,np.float32).astype(float)
def coro(nome,a,b,g,cor=2500,passo=.42):
    vs=[le(f'public/voz/{nome}{j}.mp3') for j in range(8)]; m=np.zeros(int((b-a+1.5)*SR)); t=0
    while t<b-a:
        for v in vs:
            i=np.argmax(np.abs(v)>.02); poe(m,t+rg.random()*.05,v[i:i+int(.42*SR)],.3)
        t+=passo
    q=np.arange(len(m))/SR; e=np.clip(np.minimum(q/.2,(b-a+.3-q)/.3),0,1); poe(fx,a,lp(m,cor)*e,g)
coro('cC',I(9)+1,I(11)-.1,.25,1700); coro('cC',I(12),I(13)-.2,.4,2000); coro('cC',I(18),F(20),.28,1300,.6)
voz=le('public/voz.wav'); voz=np.pad(voz,(0,max(0,N-len(voz))))[:N]
env=np.clip(lp(np.abs(voz),6)/.05,0,1)
mus=mus[:N]/np.sqrt(np.mean(mus**2)); fx=fx[:N]
mix=voz+mus*.047*(1-.45*env)+fx*.19*(1-.25*env)
mix[-2600:]*=np.linspace(1,0,2600); mix=np.tanh(mix*1.5)/1.5
with wave.open('dist/som.wav','wb') as f: f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes((np.clip(mix,-1,1)*32767).astype('<i2').tobytes())
print('ok',*[round(float(np.sqrt(np.mean(x**2))),4) for x in(voz,mus*.047,fx*.19)])
