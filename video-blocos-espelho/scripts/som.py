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
A1,A2=J['marcas']
prog[:]=[(57,[69,72,76]),(62,[65,69,74]),(55,[67,71,74]),(60,[67,72,76])]
trecho(0,W(5,'if')-.05,1); E1(W(5,'if'),I(6),[33,40,45,46],.36)
balada(I(6),A1-.6,.9,inst=caixinha,passo=.3)
def tensao(a,z,g=1):
    E1(a,z,[33,40,45,46],.34*g); k=0; t=a
    while t<z-.1:
        poe(mus,t,baixo([45,45,46,45,45,48,46,45][k%8],.25),.5*g); poe(mus,t,marimba([69,70,69,72,69,70,68,69][k%8]+(12 if t>a+7 else 0),.25),.2*g)
        if t>a+4 and k%2==0: poe(mus,t,bumbo(),.6*g)
        t+=.25; k+=1
tensao(A1,A1+9.9); trecho(I(13),I(14)-.05,.9,False)
balada(I(14),I(15)-.1,.9,True,passo=.36); E1(I(15),A2,[33,40,44,45],.42)
for q,m in enumerate([76,75,76,72,69,68,69,64]):
    x=I(15)+q*.62
    if x<A2-.4: poe(mus,x,sino(m,1),.16)
tensao(A2,A2+9.3,.85)
balada(I(24)+.75,I(27)-.1,1.45,True,passo=.29); balada(I(27),I(29)-.05,.8,False,inst=caixinha,passo=.33); balada(I(29),I(30)-.05,1.1,True,inst=caixinha,passo=.29)
E1(I(30),I(31)-.05,[33,39,45,46],.45)
for c in J2[1:]:
    if not(A1<c<A1+11 or A2<c<A2+10.5 or c>I(31)-.5): poe(fx,c-.15,whoosh(),.14)
for A in(A1,A2):
    for v in range(11):
        poe(fx,A+v,tique(v),.55 if v<7 else .85)
        if v>=7: poe(fx,A+v,bumbo(),.8)
        elif v>2: poe(fx,A+v+.5,tique(1),.22)
poe(fx,W(0,'ten'),sino(88,.8),.35); poe(fx,W(0,'mirrors')-.05,brilho(5,79,.05),.25)
for q in range(6): poe(fx,I(1)+q*.24,tique(q),.3)
ps=W(2,'what')+.55-.06
for q in range(3): poe(fx,I(2)+q*(ps-I(2))/3,tique(q),.45)
poe(fx,ps-.32,desce(.32,900,350),.35); poe(fx,ps,splat(),1.0); poe(fx,ps,boom(.5),.6); poe(fx,ps+.12,pop(300,-.2),.4)
poe(fx,I(3),chuvaS(1.75),.5); poe(fx,I(3)+.68,whoosh(.25),.6); poe(fx,I(3)+.95,boom(1.0),.35)
poe(fx,I(4)+.4,whoosh(.35),.5); poe(fx,I(4)+.93,bumbo(),1.0); poe(fx,I(4)+1.33,caixa(),.8); poe(fx,I(4)+1.4,brilho(4,79,.05),.3)
poe(fx,W(5,'empty'),boom(1),.5); poe(fx,W(5,'run'),whoosh(.4),.8)
for q in range(8): poe(fx,I(6)+.1+q*.21,bp(rg.normal(size=int(.12*SR)),2500,7000)*np.hanning(int(.12*SR)),.35)
poe(fx,A1-.03,boom(1.3),.95); poe(fx,A1-.03,arrepio(.5),.25)
for q in range(4): poe(fx,I(8)+q*.17,pop(150,.1),.4)
poe(fx,W(8,'out')-.12,rangido(.25),.5); poe(fx,A1+9.05,arrepio(.9),.22); poe(fx,A1+10,pop(500,-.2),.5)
poe(fx,W(13,'ran'),sino(83,.7),.25); poe(fx,W(13,'empty',1),sino(88,.7),.25)
poe(fx,W(15,'crying')-.05,boom(1.2),.7); poe(fx,W(16,'not'),boom(1.2),.6); poe(fx,W(16,'not')-.5,arrepio(.5),.18)
poe(fx,A2-.1,boom(1.4),1.1); poe(fx,A2-.1,arrepio(.45),.4); poe(fx,I(18)+.02,whoosh(.3),.6)
poe(fx,I(19)+.45,rangido(1.0),.45)
for q in range(4): poe(fx,I(20)-.1+q*.37,boom(.35),.65)
coracao(A2+7,A2+9.8,.5,.33,.55); poe(fx,A2+10-.04,boom(1),.9); poe(fx,I(24)+.5,brilho(8,72,.06),.45)
poe(fx,I(26),brilho(7,76,.08),.35); poe(fx,W(27,'phone')-.2,pop(700,.3),.4); poe(fx,W(28,'black'),boom(.8),.3)
poe(fx,I(29),brilho(5,79,.06),.35); poe(fx,W(30,'empty')-.3,arrepio(1.3),.28); poe(fx,I(31)-.02,boom(1.5),1.15)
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
