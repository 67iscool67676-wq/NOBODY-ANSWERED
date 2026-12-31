# growl, whine and panting made from nothing; barks are CC0 recordings (OpenGameArt)
import numpy as np, subprocess, base64, json, sys
SR=22050; r=np.random.RandomState(5); D=sys.argv[1]
def bp(x,f,q):
    w=2*np.pi*f/SR; a=np.sin(w)/(2*q); b0=a; a0=1+a; a1=-2*np.cos(w); a2=1-a; y=np.zeros_like(x); x1=x2=y1=y2=0.
    for i,v in enumerate(x): o=(b0*v-b0*x2-a1*y1-a2*y2)/a0; x2=x1; x1=v; y2=y1; y1=o; y[i]=o
    return y
def env(n,a,b): t=np.arange(n)/SR; T=n/SR; return np.clip(t/a,0,1)*np.clip((T-t)/b,0,1)
def growl(T,f0,sd):
    r=np.random.RandomState(sd); n=int(T*SR); t=np.arange(n)/SR; f=f0*(1+.10*np.sin(2*np.pi*.9*t+sd)+.03*np.interp(t,np.arange(0,T+.1,.05),r.normal(size=len(np.arange(0,T+.1,.05))))); ph=np.cumsum(f)/SR; k=np.floor(ph); j=r.normal(1,.28,int(k[-1])+2)[k.astype(int)]; s=(np.exp(-(ph%1)*7)-.14)*j+r.normal(size=n)*.10*(.4+np.exp(-(ph%1)*5))
    y=bp(s,190,1.6)*1.0+bp(s,420,2.4)*.9+bp(s,850,3)*.45+bp(s,1900,3)*.18; y=np.tanh(y*1.6/np.abs(y).max()*1.4); return y*env(n,.22,.35)*(.75+.25*np.sin(2*np.pi*1.7*t+sd))
def whine(T,f0,sd):
    r=np.random.RandomState(sd); n=int(T*SR); t=np.arange(n)/SR; u=t/T; f=f0*(1+.28*np.sin(np.pi*u)-.12*u+.012*np.sin(2*np.pi*7*t)); p=2*np.pi*np.cumsum(f)/SR; y=np.sin(p)+.35*np.sin(2*p)+.10*np.sin(3*p)+r.normal(size=n)*.03; return y*env(n,.05,.14)*(.8+.2*np.sin(2*np.pi*5*t))
def pant(sd):
    r=np.random.RandomState(sd); o=[]
    for i in range(6): n=int(SR*(.13 if i%2 else .15)); x=r.normal(size=n); o+=[(bp(x,1500 if i%2 else 1050,1.2)+bp(x,2700,2)*.5)*np.sin(np.pi*np.arange(n)/n)**1.4*(1 if i%2 else .7),np.zeros(int(SR*.035))]
    return np.concatenate(o)
def mp3(y,g=None):
    y=y/np.abs(y).max()*.8; b=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-b:a','40k','-f','mp3','-'],input=y.astype('<f4').tobytes(),capture_output=True,check=True).stdout; return base64.b64encode(b).decode()
O=dict(dgrowl=[[.8,mp3(growl(1.9,34,1))],[.8,mp3(growl(1.6,39,2))],[.8,mp3(growl(2.2,31,3))]],dwhine=[[.5,mp3(whine(.42,900,1))],[.5,mp3(whine(.55,780,2))]],dpant=[[.4,mp3(pant(1))],[.4,mp3(pant(2))]],dbark=[[1.0,base64.b64encode(open(f'{D}/dog-{i}.mp3','rb').read()).decode()] for i in (1,2,3,4)])
open('out/h_dogsnd.js','w').write('window.HDOGS='+json.dumps(O,separators=(',',':'))+';')
for k in O:
    for i,q in enumerate(O[k]): open(f'snd/{k}{i}.mp3','wb').write(base64.b64decode(q[1]))
