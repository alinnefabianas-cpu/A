# Original synthesized soundtrack + sound effects + narration -> build/mix.wav
import json,subprocess,wave,numpy as np
SR=48000;TL=json.load(open('build/timeline.json'));N=int(TL['total']*SR);rng=np.random.default_rng(1)
mus=np.zeros(N);fx=np.zeros(N);vo=np.zeros(N)
def put(b,x,t,g=1):
    i=int(t*SR);n=min(len(x),N-i)
    if n>0:b[i:i+n]+=x[:n]*g
T=lambda d:np.arange(int(d*SR))/SR
def tone(f,d,dec,h=(1,.4,.15)):
    t=T(d);return sum(a*np.sin(2*np.pi*f*(k+1)*t) for k,a in enumerate(h))*np.exp(-t*dec)*np.minimum(1,t*400)*np.minimum(1,(d-t)*100)
m=lambda n:440*2**((n-69)/12)
t=T(.3);kick=np.sin(2*np.pi*(48*t+110/28*(1-np.exp(-28*t))))*np.exp(-t*13)
nz=lambda d,dec:np.diff(rng.standard_normal(int(d*SR)+1))*np.exp(-T(d)*dec)
clap=nz(.16,28);hat=nz(.05,90)
B=60/128
chords=[(45,(69,72,76)),(41,(69,72,77)),(48,(67,72,76)),(43,(67,71,74))]
beats=int(TL['total']/B)+1;pat=[0,2,1,2,0,1,2,1]
for b in range(beats):
    tb=b*B;root,ch=chords[(b//4)%4]
    put(mus,kick,tb,.75)
    if b%2:put(mus,clap,tb,.16)
    put(mus,hat,tb+B/2,.13)
    for k in (.5,.75):put(mus,tone(m(root),.2,9,(1,.5,.3)),tb+k*B,.3)
    for h in range(2):put(mus,tone(m(ch[pat[(b*2+h)%8]]),.3,11,(1,.3,.2)),tb+h*B/2,.13)
def whoosh():
    d=.35;t=T(d);x=rng.standard_normal(len(t));x=np.convolve(x,np.ones(12)/12,'same');return x*np.sin(np.pi*t/d)**2
def ding():
    o=np.zeros(int(.9*SR))
    for i,n in enumerate((76,79,84)):
        x=tone(m(n),.7,6);j=int(i*.07*SR);o[j:j+len(x)]+=x
    return o
def voice(k):
    raw=subprocess.run(['ffmpeg','-loglevel','error','-i',f'build/{k}.wav','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout
    x=np.frombuffer(raw,np.float32).astype(float)
    a=np.where(np.abs(x)>.015)[0];x=x[max(0,a[0]-600):a[-1]+3000]
    return x/np.sqrt(np.mean(x**2))*.14
for s in TL['scenes']:
    a=s['t0']
    if a>0:put(fx,whoosh(),max(0,a-.12),.5)
    v=voice(s['voice'])
    if s['type'] in('q','final'):
        e=a+s['think']
        for k in range(1,int(np.ceil(s['think']))):
            put(fx,tone(1500 if k==1 else 1000,.09,45,(1,.2)),e-k,.38 if k<4 else .22)
        put(fx,ding(),e,.24)
    at=s['t0']+(s['think']+.08 if s['type']=='q' else .1)
    end=at+len(v)/SR
    lim=s['t0']+s['think'] if s['type']=='final' else s['t1']
    print(s['type'],s['voice'],'end %.2f limit %.2f'%(end,lim),'OVER' if end>lim+.02 else '')
    put(vo,v,at)
    if s['type']=='final':
        c=voice('cta');put(vo,c,a+s['think']+.2);print('cta end',a+s['think']+.2+len(c)/SR,TL['total'])
env=np.convolve(np.abs(vo),np.ones(4800)/4800,'same');duck=1-.62*np.minimum(1,env/.05)
mix=mus*.42*duck+fx*.6+vo*1.25
mix=np.tanh(mix*1.1);f=int(.03*SR);mix[-f:]*=np.linspace(1,0,f)
w=wave.open('build/mix.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix/np.abs(mix).max()*.95*32767).astype(np.int16).tobytes())
