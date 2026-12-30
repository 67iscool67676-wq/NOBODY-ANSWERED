# The player, terrified. Chatterbox (Resemble AI, MIT) with the emotion turned far up, speaking with a donated voice (CC0).
# Every line is said several times; the one that is highest, shakiest and still understood is kept. Then the voice is made to tremble.
import sys,subprocess,imageio_ffmpeg
from cb import *
from scipy.signal import butter,sosfilt
V='BrokenHypocrite';FF=imageio_ffmpeg.get_ffmpeg_exe()
# name: (words, how much fear, how hard the shaking, quiet?)
Y={'y_no':('No! No, no, no!',1.6,.5,0),'y_off':('Get off me! Get off! Get off!',1.6,.4,0),'y_please':("Please! Please, no! Don't!",1.6,.7,0),'y_help':('Help! Somebody help me!',1.6,.4,0),'y_let':('Let go! Let go of my leg!',1.6,.4,0),'y_god':('Oh God! Oh God, no!',1.6,.7,0),'y_dont':("No! Don't take me down there!",1.6,.6,0),'y_closet':('No, no, no! Shut the door!',1.6,.5,0),'y_kick':('Get away! Get away from me!',1.25,.4,0),
'y_wake1':('Ugh... what the hell happened?',1.0,.6,0),'y_wake2':('Oh, my head... where am I?',1.0,.6,0),'y_wake3':('What the... I was dead. I was dead!',1.3,.7,0),'y_wake4':('It killed me. Why am I still here?',1.2,.8,0),'y_hide':("Please don't open it. Please don't open it.",1.2,1,1),'y_free':('Oh my God. Okay. Run. Run!',1.6,.6,0),
'y_heard':('Oh God. It heard me. It heard me!',1.35,.6,0),'y_go':('No, no, no! Go! Go! Go!',1.6,.4,0),'y_what':('What was that?',1.2,1,1),'y_who':('Who is there?',1.2,1,1),'y_gone':("Okay. Okay. It's gone.",1.1,1,1),'y_jesus':('Oh Jesus!',1.6,.6,0),'y_omg':('Oh my God!',1.6,.7,0),'y_home':('I want to go home.',1.2,1,1),'y_behind':("It's right behind me!",1.6,.5,0),'y_wall':("It's in the walls!",1.6,.6,0)}
def bright(a):
    f=abs(np.fft.rfft(a))**2;x=np.fft.rfftfreq(len(a),1/SR);return float(f[(x>900)&(x<5000)].sum()/(f[x<5000].sum()+1e-9))
def trim(a):
    e=np.convolve(abs(a),np.ones(480)/480,'same');on=np.where(e>.02*max(e.max(),1e-6))[0];a=a[max(0,on[0]-700):on[-1]+2200].copy();n=min(900,len(a)//4);a[-n:]*=np.linspace(1,0,n);return a
rng=np.random.default_rng(5)
def shake(a,k):
    # fear makes the throat tremble 6 to 10 times a second, unevenly, and more at the ends of words
    n=len(a);t=np.arange(n)/SR;f=7.6+1.5*np.sin(2*np.pi*.7*t+1);ph=2*np.pi*np.cumsum(f)/SR;nz=np.interp(np.arange(n),np.linspace(0,n,max(4,int(n/SR*22))),rng.normal(size=max(4,int(n/SR*22))))
    w=np.cumsum(1+k*(.012*np.sin(ph)+.006*nz));w*=(n-1)/w[-1];a=np.interp(w,np.arange(n),a)
    return a*(1-k*.20*(.5+.5*np.sin(ph+.8)))*(1+k*.05*nz)
def quiet(a):
    # half voice, half breath
    e=np.sqrt(np.convolve(a*a,np.ones(500)/500,'same'));h=sosfilt(butter(2,[1300,7500],'band',fs=SR,output='sos'),rng.normal(size=len(a)));return a*.72+h*e*.55
def fin(a):
    a=np.concatenate([np.zeros(200),a,np.zeros(400)]);a=sosfilt(butter(2,80,'high',fs=SR,output='sos'),a);a=a/np.sqrt((a[abs(a)>.03*abs(a).max()]**2).mean())*.19;p=abs(a).max();return a if p<.95 else np.tanh(a/p*1.4)/np.tanh(1.4)*.95
import os
L=[k for k in list(Y)[int(sys.argv[1])::int(sys.argv[2])] if not os.path.exists('fear/%s.mp3'%k)] if len(sys.argv)>2 else sys.argv[1].split(',')
for k in L:
    t,ex,sh,q=Y[k];B=None;T1=time.time()
    for s in range(5):
        a=say(t,V,ex,.3,.9,s*31+7);a=trim(a);d=len(a)/SR;w=len(t.split());h=hear(a);sc=score(t,h);hz,var=pv(a)
        if not .14*w<d<.62*w+1.6:sc-=.35
        v=min(sc,.95)*2+(min(max(hz-130,0),190)*.004+min(var,7)*.05+min(bright(a),.5)*.6)*(1 if not q else .4)
        if B is None or v>B[0]:B=(v,a,h,round(hz),round(var,1),round(sc,2),round(d,1))
        if s>=1 and B[5]>=.93 and (q or ex<1.3 or B[3]>=255):break
    a=shake(B[1],sh)
    if q:a=quiet(a)
    a=fin(a);subprocess.run([FF,'-loglevel','error','-y','-f','s16le','-ar',str(SR),'-ac','1','-i','-','-b:a','80k','fear/%s.mp3'%k],input=(a*32767).astype('<i2').tobytes(),check=True);print('took',k,B[2:],round(time.time()-T1),flush=True)
