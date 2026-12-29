# Makes every spoken line with Kokoro (Apache-2.0). usage: voices.py lines.json outdir part parts
import sys,json,subprocess,numpy as np
from scipy.signal import butter,sosfilt,resample
from kokoro_onnx import Kokoro
import imageio_ffmpeg
SR=24000;K=Kokoro('kokoro-v1.0.int8.onnx','voices-v1.0.bin');rng=np.random.default_rng(3)
def tts(t,v,s,lang): return K.create(t,voice=v,speed=s,lang=lang)[0].astype(float)
def pitch(a,f): return resample(a,int(len(a)/f))           # f<1 is deeper (and slower)
def band(a,lo,hi): return sosfilt(butter(3,[lo,hi],'band',fs=SR,output='sos'),a)
def room(a,sec,wet,dark=3500):
    n=int(sec*SR);ir=rng.normal(size=n)*np.exp(-6.5*np.arange(n)/n);ir=sosfilt(butter(2,dark,fs=SR,output='sos'),ir);ir/=np.sqrt((ir**2).sum())
    m=len(a)+n;w=np.fft.irfft(np.fft.rfft(a,2*m)*np.fft.rfft(ir,2*m))[:m];return np.pad(a,(0,n))+w*wet
def mix(*x):
    n=max(map(len,x));return sum(np.pad(i,(0,n-len(i))) for i in x)
def make(w,t):
    t=t.replace('—',', ').replace('AARGH','Aaargh').replace('LEAVE','leave').replace('FELL','fell').replace('SAFE','safe').replace('EYES','eyes').replace('HELP M','help me').replace('GET OFF','Get off').replace('ELIAS','Elias').replace('HEARS','hears')
    if w in('voss','pa'):
        a=pitch(tts(t,'bm_lewis',1.02 if '!' in t else .92,'en-gb'),.93);a=np.tanh(a*2.2)/1.6
        if w=='pa': a=np.tanh(band(a,450,3000)*5)*.5;a=room(a,1.6,.5,2500)
        else: a=room(a,.5,.12)
    elif w=='elias':
        a=tts(t,'am_michael',.88,'en-us');n=len(a);i=np.arange(n);a=np.interp(i+14*np.sin(i/SR*2*np.pi*.9)+5*np.sin(i/SR*2*np.pi*6.1),i,a);a=np.tanh(band(a,220,4200)*2.5)*.6+band(rng.normal(size=n),1500,6000)*.012
    elif w=='ghost': a=room(tts(t,'am_michael',.72,'en-us')*.8,3,.7)
    elif w=='phone': a=band(np.tanh(tts(t,'am_michael',.85,'en-us')*3)*.5,350,3200)
    elif w=='hermit': a=pitch(tts(t,'am_santa',.95,'en-us'),.97);a=room(sosfilt(butter(2,3800,fs=SR,output='sos'),a),.35,.2)
    elif w=='narr': a=room(pitch(tts(t,'bm_george',.88,'en-gb'),.95),1.4,.22)
    elif w=='child': a=room(resample(tts(t,'af_sky',.86,'en-us'),int(len(tts(t,'af_sky',.86,'en-us'))/1.13)),.6,.18)
    elif w=='josiah': a=room(np.tanh(pitch(tts(t,'bm_fable',.88,'en-gb'),.9)*2)/1.6,.9,.2)
    elif w=='man1': a=room(tts(t,'am_fenrir',.93,'en-us'),.4,.12)
    elif w=='man2': a=room(tts(t,'bm_daniel',.86,'en-gb'),.9,.2)
    elif w=='marg': a=room(tts(t,'bf_emma',.8,'en-gb'),1.5,.4,3000)
    elif w=='you': a=room(tts(t,'am_adam',.84,'en-us'),.8,.15)
    elif w.startswith('letter'): a=room(tts(t,['bf_emma','af_heart','bf_isabella','af_bella','bf_lily'][int(w[6:])%5],.9,'en-gb'),.4,.1)
    else: # the crawler: a deep throat with a whisper right on top of it
        t=t.replace('... ',', ');d=pitch(tts(t,'bm_lewis',1.0,'en-gb'),.74);b=tts(t,'af_nicole',.9,'en-us');b=resample(b,len(d));b=sosfilt(butter(2,900,'high',fs=SR,output='sos'),b)
        n=np.arange(len(d))/SR;d=np.tanh(d*2.6)*.6*(1+.28*np.sin(2*np.pi*31*n));a=room(mix(d,b*1.1,pitch(d,.8)[:len(d)]*.25),1.8,.3,2600)
    a=np.concatenate([np.zeros(600),a]);e=np.abs(a)>.01*np.abs(a).max();a=a[:len(a)-int(np.argmax(e[::-1]))+600];a=a/np.sqrt((a[np.abs(a)>.02*np.abs(a).max()]**2).mean())*.16
    return np.tanh(a*1.1)*.92
ls=json.load(open(sys.argv[1]));p,n=int(sys.argv[3]),int(sys.argv[4])
for k,w,t in sorted(ls,key=lambda l:-len(l[2]))[p::n]:
    a=make(w,t);assert np.isfinite(a).all()
    subprocess.run([imageio_ffmpeg.get_ffmpeg_exe(),'-loglevel','error','-y','-f','s16le','-ar',str(SR),'-ac','1','-i','-','-b:a','48k',f'{sys.argv[2]}/{k}.mp3'],input=(a*32767).astype('<i2').tobytes(),check=True);print(k,w,round(len(a)/SR,1),flush=True)
