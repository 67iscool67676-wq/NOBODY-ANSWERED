# Natural voices: Pocket TTS (Kyutai, weights CC BY 4.0) speaks every line in made-up voices. The voices are blends made with Kokoro, not copies of real people.
# Each take is checked with speech recognition; the clearest take is kept. usage: v3.py all.json outdir part parts
from pk import *;import os,re,json,difflib,subprocess
src=open('../v2.py').read().split("ls=json.load")[0].replace("'full/","'../full/").replace("'voices-v1","'../voices-v1");exec(src);make2=make
W=glob.glob('dl/x_*whisper*/*/')[0];asr=so.OfflineRecognizer.from_whisper(encoder=W+'base.en-encoder.int8.onnx',decoder=W+'base.en-decoder.int8.onnx',tokens=W+'base.en-tokens.txt',num_threads=2)
NUM={'1':'one','2':'two','3':'three','4':'four','5':'five','6':'six','7':'seven','8':'eight','9':'nine','10':'ten','40':'forty'}
norm=lambda t:[NUM.get(w,w) for w in re.sub(r"[^a-z0-9' ]",' ',t.lower().replace('’',"'").replace('-',' ')).split()]
def hear(a):
    b=resample(a,int(len(a)*16000/SR)).astype(np.float32);b=np.pad(b/max(1e-6,abs(b).max())*.7,(3000,8000));s=asr.create_stream();s.accept_waveform(16000,b);asr.decode_stream(s);return s.result.text
def score(t,h):
    a,b=''.join(norm(t)),''.join(norm(h));return difflib.SequenceMatcher(None,a,b,autojunk=False).ratio()
B={ # who: (blend, language, speed of the sample, what the sample says)
'voss':([('bm_george',.45),('bm_fable',.3),('bm_lewis',.25)],'en-gb',.98,"Oh, you think I wanted this? Forty years, I've kept this place standing. And nobody, nobody ever thanked me for it. So sit down... and listen."),
'elias':([('am_michael',.6),('am_fenrir',.4)],'en-us',.95,"I don't know if anybody's going to hear this. I'm so tired. I keep thinking about her, you know? About what I should have said... before all of this."),
'ghost':([('am_michael',.5),('am_puck',.5)],'en-us',.88,"I was somebody once. I had a little girl. I think about her, in the dark... I think about her all the time."),
'hermit':([('am_santa',.5),('am_michael',.5)],'en-us',.93,"Well, come in, come in, before it hears you. I'm an old man, and I've seen some things in this house, let me tell you... some terrible things."),
'narr':([('bm_george',.6),('bm_lewis',.4)],'en-gb',.93,"It was a cold night, the kind of night when nobody goes outside. And somewhere, down the hill, very quietly... a bell began to ring."),
'child':([('af_heart',.6),('af_sky',.4)],'en-us',.97,"Daddy? Are you there? I heard something in the hall again. I don't like it here. Please... can we go home now?"),
'josiah':([('bm_fable',.6),('bm_george',.4)],'en-gb',.93,"I have written it all down, every word, just as it happened. God forgive me, I heard him ringing... and I did nothing."),
'man1':([('am_fenrir',.7),('am_puck',.3)],'en-us',1,"Okay, listen to me. There's something out there, I saw it, I swear I saw it! We need to leave, right now... we need to go."),
'man2':([('bm_george',.5),('bm_daniel',.5)],'en-gb',.94,"Evening. All quiet so far. I did my rounds at midnight, and I didn't see a soul... well. Not a living one, anyway."),
'marg':([('bf_emma',.7),('af_heart',.3)],'en-gb',.93,"Oh, my dear. I waited for you, you know. Every single night, I waited... and I'm so glad that somebody finally came."),
'you':([('am_michael',.7),('am_puck',.3)],'en-us',1,"Okay. Okay, just breathe. It's an old house, that's all. Old houses make noises... right? Oh, God. What was that?"),
'mon':([('bm_george',.5),('am_fenrir',.5)],'en-gb',.92,"I know you're here. I can hear you breathing, little one. Don't be afraid... come here. Come closer. Let me look at you.")}
B['pa']=B['voss'];B['phone']=B['elias']
LT=[[('bf_emma',1),('af_heart',0)],[('af_heart',1),('bf_emma',0)],[('bf_isabella',.5),('bf_emma',.5)],[('af_bella',1),('af_heart',0)],[('bf_isabella',.6),('bf_emma',.4)]]
for i in range(5): B['l%d'%i]=(LT[i],'en-gb' if i in(0,2,4) else 'en-us',.97,"My dear sister, I hardly know how to tell you this. We're all quite frightened now, and the children won't sleep... so we've decided to leave.")
REF={}
def ref(w):
    if w not in REF:
        q,l,s,t=B[w];r=say(t,mixv(*q),s,l,.22);REF[w]=r/abs(r).max()*.8
    return REF[w]
T3=load(2)
def clean(t):
    t=t.replace('AARGH','Aaargh').replace('HELP M','help me')
    t=re.sub(r"\b[A-Z]{2,}(?:'[A-Z]+)?\b",lambda m:m[0].capitalize() if m[0]=='ELIAS' else m[0].lower(),t);t=t.replace('—',', ').replace('…','...').replace(' ,',',')
    return t[:1].upper()+t[1:]
def parts_(t):
    o=[];
    for s in re.split(r'(?<=[.!?])\s+',t):
        if o and (len(o[-1])+len(s)<170 or len(s)<22): o[-1]+=' '+s
        else: o.append(s)
    return o
def trim(a,pre=700,post=2200):
    e=abs(a)>.018*abs(a).max();b0=max(0,int(np.argmax(e))-pre);b1=len(a)-int(np.argmax(e[::-1]))+post;a=a[b0:b1].copy();n=min(600,len(a)//4);a[-n:]*=np.linspace(1,0,n);return a
def take(w,t,k):
    best=None;n=len(norm(t));T=.62 if len(t)<40 else .7
    for i in range(9):
        a,_=gen(T3,t,ref(w),seed=k*100+i+1,temp=T);
        if len(a)<2400 or not np.isfinite(a).all(): continue
        a=trim(a);d=len(a)/SR;h=hear(a);q=score(t,h);ok=.13*n+.12<d<.85*n+1.8
        if not ok:q-=.4
        if best is None or q>best[0]: best=(q,a,h)
        if q>=.93 or i>=3 and best[0]>=.86: break
    return best
def body(w,t):
    out=[];qs=[]
    for i,p in enumerate(parts_(t)):
        b=take(w,p,i+1);qs.append((round(b[0],2),b[2] if b[0]<.9 else ''));a=b[1]/np.sqrt((b[1]**2).mean())*.12;out+=[a,np.zeros(int(SR*rng.uniform(.28,.5)))]
    return np.concatenate(out[:-1]),qs
def fin(a):
    a=np.concatenate([np.zeros(600),a]);e=abs(a)>.01*abs(a).max();a=a[:len(a)-int(np.argmax(e[::-1]))+600];a=a/np.sqrt((a[abs(a)>.02*abs(a).max()]**2).mean())*.16;p=abs(a).max();return a if p<.95 else np.tanh(a/p*1.2)/np.tanh(1.2)*.95
def make3(w,t0):
    t=clean(t0);k='l%d'%(int(w[6:])%5) if w.startswith('letter') else w if w in B else 'mon'
    a,q=body(k,t)
    if k=='pa': a=room(band(a,350,3800),1.0,.22,2500)
    elif k=='phone': a=band(a,320,3400)
    elif k=='ghost': a=room(a,1.4,.2)
    elif k=='marg': a=room(warm(a,11000),.8,.09,3500)
    elif k=='child': a=room(resample(a,int(len(a)/1.07)),.4,.05)
    elif k=='mon': # still the monster, but a real throat: a little lower, with its own breath beside it
        d=pitch(a,.86);b=sosfilt(butter(2,[1500,7000],'band',fs=SR,output='sos'),rng.normal(size=len(d)));env=sosfilt(butter(1,9,fs=SR,output='sos'),abs(d));a=room(warm(d,6500)+b*np.clip(env,0,1)*.35,.9,.12,2600)
    else: a=room(warm(a,11000),.3,.035)
    return fin(a),q
if __name__=='__main__':
    ls=json.load(open(sys.argv[1]));p,n=int(sys.argv[3]),int(sys.argv[4]);FF=imageio_ffmpeg.get_ffmpeg_exe()
    for k,w,t in sorted(ls,key=lambda l:-len(l[2]))[p::n]:
        f=f'{sys.argv[2]}/{k}.mp3'
        if os.path.exists(f): continue
        a,q=make3(w,t);assert np.isfinite(a).all();subprocess.run([FF,'-loglevel','error','-y','-f','s16le','-ar',str(SR),'-ac','1','-i','-','-b:a','80k',f+'.tmp.mp3'],input=(a*32767).astype('<i2').tobytes(),check=True);os.rename(f+'.tmp.mp3',f)
        print(k,'|',w,'|',round(len(a)/SR,1),'|',min(x[0] for x in q),'|',[x[1] for x in q if x[1]],flush=True)
