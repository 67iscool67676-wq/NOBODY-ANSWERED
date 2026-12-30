# Makes every spoken line with Kokoro (Apache-2.0). usage: voices.py lines.json outdir part parts
import sys,json,subprocess,numpy as np
from scipy.signal import butter,sosfilt,resample
from kokoro_onnx import Kokoro
import imageio_ffmpeg
SR=24000;K=Kokoro('full/kokoro-v1.0.onnx','voices-v1.0.bin');rng=np.random.default_rng(3)
def tts(t,v,s,lang): return K.create(t,voice=v,speed=s,lang=lang)[0].astype(float)
def pitch(a,f): return resample(a,int(len(a)/f))           # f<1 is deeper (and slower)
def band(a,lo,hi): return sosfilt(butter(3,[lo,hi],'band',fs=SR,output='sos'),a)
def room(a,sec,wet,dark=3500):
    n=int(sec*SR);ir=rng.normal(size=n)*np.exp(-6.5*np.arange(n)/n);ir=sosfilt(butter(2,dark,fs=SR,output='sos'),ir);ir/=np.sqrt((ir**2).sum())
    m=len(a)+n;w=np.fft.irfft(np.fft.rfft(a,2*m)*np.fft.rfft(ir,2*m))[:m];return np.pad(a,(0,n))+w*wet
def mix(*x):
    n=max(map(len,x));return sum(np.pad(i,(0,n-len(i))) for i in x)
def mixv(*q):
    return sum(K.get_voice_style(v)*k for v,k in q)
V={}
def vo(n,*q):
    if n not in V: V[n]=mixv(*q)
    return V[n]
import re
def say(t,v,s,lang,gap=.34,j=.05):
    """sentence by sentence, each at its own pace, with real pauses between them"""
    out=[]
    for q in [x.strip() for x in re.split(r'(?<=[.!?])\s+',t.replace('...','… ').replace('…','. ')) if re.search('[A-Za-z]',x)]:
        k=s*(1+rng.uniform(-j,j))*(1.07 if q.endswith('!') else .95 if len(q)<18 else 1)
        a=tts(q,v,k,lang);e=np.abs(a)>.012*np.abs(a).max();b0=max(0,int(np.argmax(e))-500);b1=len(a)-int(np.argmax(e[::-1]))+1400;out+=[a[b0:b1],np.zeros(int(SR*(gap+rng.uniform(-.08,.18))))]
    return np.concatenate(out[:-1])
def warm(a,hi=9000): return sosfilt(butter(1,70,'high',fs=SR,output='sos'),sosfilt(butter(2,hi,fs=SR,output='sos'),a))
def make(w,t):
    t=t.replace('AARGH','Aaargh').replace('LEAVE','leave').replace('FELL','fell').replace('SAFE','safe').replace('EYES','eyes').replace('HELP M','help me').replace('GET OFF','Get off').replace('ELIAS','Elias').replace('HEARS','hears').replace('—',', ')
    old=vo('old',('bm_george',.6),('bm_lewis',.4));us=vo('us',('am_michael',.6),('am_fenrir',.4));em=vo('em',('bf_emma',.7),('af_heart',.3))
    if w in('voss','pa'):
        a=say(t,vo('vs',('bm_george',.45),('bm_fable',.3),('bm_lewis',.25)),.93,'en-gb')
        a=room(band(a,350,3600),1.2,.3,2500) if w=='pa' else room(warm(a),.4,.06)
    elif w=='elias': a=warm(say(t,us,.86,'en-us',.5),5200);n=len(a);a=a+band(rng.normal(size=n),1500,6000)*.004
    elif w=='ghost': a=room(say(t,vo('gh',('am_michael',.5),('am_puck',.5)),.8,'en-us',.5)*.9,1.8,.3)
    elif w=='phone': a=band(say(t,us,.88,'en-us'),320,3400)
    elif w=='hermit': a=room(warm(say(t,vo('hm',('am_santa',.5),('am_michael',.5)),.92,'en-us')),.3,.08)
    elif w=='narr': a=room(warm(say(t,old,.9,'en-gb',.45)),.5,.06)
    elif w=='child': a=room(resample(say(t,vo('ch',('af_heart',.6),('af_sky',.4)),.9,'en-us'),int(len(say(t,vo('ch',('af_heart',.6),('af_sky',.4)),.9,'en-us'))/1.09)),.5,.1)
    elif w=='josiah': a=room(warm(say(t,vo('jo',('bm_fable',.6),('bm_george',.4)),.88,'en-gb')),.6,.1)
    elif w=='man1': a=room(warm(say(t,vo('m1',('am_fenrir',.7),('am_puck',.3)),.94,'en-us')),.3,.06)
    elif w=='man2': a=room(warm(say(t,vo('m2',('bm_george',.5),('bm_daniel',.5)),.88,'en-gb')),.5,.08)
    elif w=='marg': a=room(warm(say(t,em,.84,'en-gb',.45)),.9,.16,3500)
    elif w=='you': a=room(warm(say(t,us,.92,'en-us')),.25,.05)
    elif w.startswith('letter'): a=room(warm(say(t,vo(w,[('bf_emma',1),('af_heart',1),('bf_isabella',.6),('af_bella',1),('bf_emma',.5)][int(w[6:])%5],('af_heart',0)) if int(w[6:])%5 not in(2,4) else vo(w,('bf_isabella',.5),('bf_emma',.5)),.92,'en-gb')),.3,.05)
    else: # the crawler: one real voice, slowed and lowered a little, with a breathy whisper beside it
        d=say(t,vo('mo',('bm_george',.5),('am_fenrir',.5)),1.02,'en-gb',.4);d=pitch(d,.83);b=say(t,vo('wh',('af_nicole',1),('af_nicole',0)),.84,'en-us',.4);b=resample(b,len(d));b=sosfilt(butter(2,1200,'high',fs=SR,output='sos'),b)
        a=room(mix(warm(d,5200),b*.55),1.1,.16,2600)
    a=np.concatenate([np.zeros(600),a]);e=np.abs(a)>.01*np.abs(a).max();a=a[:len(a)-int(np.argmax(e[::-1]))+600];a=a/np.sqrt((a[np.abs(a)>.02*np.abs(a).max()]**2).mean())*.16
    p=np.abs(a).max();return a if p<.95 else np.tanh(a/p*1.2)/np.tanh(1.2)*.95
ls=json.load(open(sys.argv[1]));p,n=int(sys.argv[3]),int(sys.argv[4])
for k,w,t in sorted(ls,key=lambda l:-len(l[2]))[p::n]:
    a=make(w,t);assert np.isfinite(a).all()
    subprocess.run([imageio_ffmpeg.get_ffmpeg_exe(),'-loglevel','error','-y','-f','s16le','-ar',str(SR),'-ac','1','-i','-','-b:a','72k',f'{sys.argv[2]}/{k}.mp3'],input=(a*32767).astype('<i2').tobytes(),check=True);print(k,w,round(len(a)/SR,1),flush=True)
