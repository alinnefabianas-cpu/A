"""Trilha original (120 bpm, 26 s) sincronizada com src/Motion.tsx. Gera public/trilha.wav"""
import wave
import numpy as np
SR=48000; D=26.; n=int(SR*D); g=np.random.default_rng(7)
mus=np.zeros(n); fx=np.zeros(n)
def put(b,t,x,v=1.):
    i=int(t*SR); x=x[:max(0,n-i)]; b[i:i+len(x)]+=x*v
T=lambda d: np.arange(int(d*SR))/SR
def filt(x,lo=0,hi=1e9):
    X=np.fft.rfft(x); q=np.fft.rfftfreq(len(x),1/SR)
    return np.fft.irfft(X/(1+(q/hi)**4)*(1-1/(1+(q/max(lo,1e-6))**4) if lo else 1),len(x))
t=T(.32); kick=np.sin(2*np.pi*(48*t+110*.035*(1-np.exp(-t/.035))))*np.exp(-t*11)
t=T(.2); clap=filt(g.standard_normal(len(t)),900,6000)*np.exp(-t*24); clap/=abs(clap).max()
t=T(.06); hat=filt(g.standard_normal(len(t)),7000)*np.exp(-t*75); hat/=abs(hat).max()
t=T(.09); tick=np.sin(2*np.pi*1500*t)*np.exp(-t*70)
t=T(.13); snip=filt(g.standard_normal(len(t)),2500,9000)*(np.exp(-t*90)+.7*np.exp(-np.maximum(t-.045,0)*90)*(t>.045)); snip/=abs(snip).max()
def nota(f,d,k,bri=5):
    t=T(d); return sum(np.sin(2*np.pi*f*h*t)/h**1.4 for h in range(1,bri))*np.exp(-t*k)*np.clip(t*300,0,1)*np.clip((d-t)*80,0,1)
def acorde(fs,d,k): return sum(nota(f*a,d,k) for f in fs for a in(1,1.004))/len(fs)/2
def whoosh(d=.35):
    t=T(d); return filt(g.standard_normal(len(t)),500,4500)*np.sin(np.pi*t/d)**3
F=lambda f:f/30
# contagem: tiques acelerando + subida
for x in (0,.5,1.,1.25,1.5,1.625,1.75,1.875): put(fx,x,tick,.35)
t=T(1.95); r=filt(g.standard_normal(len(t)),800,7000)*(t/1.95)**3; put(fx,0,r/abs(r).max(),.28)
put(fx,2.,nota(392,.4,9),.3)
acs=[[220,261.6,329.6],[174.6,220,261.6],[261.6,329.6,392],[196,246.9,293.7]]; bx=[55,43.65,65.4,49]
put(mus,3.,kick,1.); put(mus,3.,acorde(acs[0],1.,3),.8); put(mus,3.,clap,.35)
for b in range(8,42):                      # groove: 4 s a 21 s
    x=b*.5; k=(b//4)%4
    put(mus,x,kick,.85); put(mus,x+.25,hat,.2); put(mus,x+.125,hat,.08); put(mus,x+.375,hat,.08)
    if b%2: put(mus,x,clap,.38)
    put(mus,x+.25,nota(bx[k]*2,.23,6,7),.42); put(mus,x+.375,nota(bx[k]*2,.12,10,7),.28)
    put(mus,x+(.25 if b%2 else 0),acorde(acs[k],.3,9),.42)
    for j in range(4): put(mus,x+j*.125,nota(acs[k][(j+b)%3]*4,.12,22,3),.07)
for x,k in ((21,1),(22,3),(23,0)):         # fechamento
    put(mus,x,kick,.95); put(mus,x,acorde(acs[k],3. if k==0 else 1.,1.3 if k==0 else 2.2),.75); put(mus,x,nota(bx[k]*2,1.,3,6),.4)
for b in (43,45): put(mus,b*.5,clap,.35)
# legenda (f300-390): a música some, como se alguém tirasse o som
abaf=filt(mus,0,170); a,b=int(10.1*SR),int(12.95*SR); e=np.ones(n); r=int(.05*SR)
e[a:b]=0; e[a-r:a]=np.linspace(1,0,r); e[b:b+r]=np.linspace(0,1,r)
mus=mus*e+abaf*(1-e)*.3
for f in (135,150,165): put(fx,F(f),snip,.6)
for f in (120,210,300,390,480,570,630): put(fx,F(f)-.17,whoosh(),.3/1.)
put(fx,F(300),tick,.4); put(fx,F(690),nota(784,.8,5),.16); put(fx,F(693),nota(1174.7,.9,5),.12)
for i in range(6): put(fx,F(483+i*3),nota(523.3*[1,1.122,1.26,1.498,1.682,2][i],.18,16,3),.12)
x=np.tanh((mus*.62+fx*.9)*1.15); x*=.89/abs(x).max(); x[-int(.3*SR):]*=np.linspace(1,0,int(.3*SR))
with wave.open('public/trilha.wav','wb') as w:
    w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype(np.int16).tobytes())
