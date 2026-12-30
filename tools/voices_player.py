# the player's own voice: begging, shouting, waking up. Several takes of each; recognition picks the clearest, loud ones also need energy.
from v3 import *
B['you']=B['you'];
B['yell']=([('am_michael',.7),('am_puck',.3)],'en-us',1.08,"No! No, stop! Get away from me! Somebody help me! Please! Oh my God! No! No!")
L=[('y_no','yell',"No! No, no, no!"),('y_off','yell',"Get off me! Get off!"),('y_please','yell',"Please! Please, no! Don't!"),('y_help','yell',"Help! Somebody help me!"),('y_let','yell',"Let go! Let go of my leg!"),('y_god','yell',"Oh God! Oh God, no!"),('y_dont','yell',"No! Don't take me down there!"),('y_closet','yell',"No, no, no! Shut the door!"),('y_kick','yell',"Get away from me!"),
('y_wake1','you',"Ugh... what the hell happened?"),('y_wake2','you',"Oh, my head... Where am I?"),('y_wake3','you',"What the... I was dead. I was dead."),('y_wake4','you',"It killed me. Why am I still here?"),
('y_hide','you',"Please don't open it. Please don't open it."),('y_free','you',"Oh my God. Okay. Run. Run!")]
i,n=int(sys.argv[1]),int(sys.argv[2]);FF=imageio_ffmpeg.get_ffmpeg_exe()
for k,w,t in L[i::n]:
    best=None
    for s in range(7):
        a,_=gen(T3,t,ref(w),seed=s*37+5,temp=.85 if w=='yell' else .7)
        if len(a)<2400 or not np.isfinite(a).all():continue
        a=trim(a);h=hear(a);q=score(t,h);f=abs(np.fft.rfft(a*np.hanning(len(a))));fr=np.fft.rfftfreq(len(a),1/SR);br=(f[(fr>1000)&(fr<5000)]**2).sum()/(f[fr<5000]**2).sum()
        z=q+(min(br,.4)*.8 if w=='yell' else 0)-(0 if len(a)/SR<.5*len(t.split())+1.6 else .5)
        if q>=.8 and (best is None or z>best[0]):best=(z,a,h,q,br)
        elif best is None and s==6:best=(z,a,h,q,br)
    a=best[1]
    if w=='yell': # shouted: a little higher, brighter and pushed hard
        a=resample(a,int(len(a)/1.06));a=a/abs(a).max();hp=sosfilt(butter(2,900,'high',fs=SR,output='sos'),a);a=np.tanh((a+hp*1.1)*2.2);a=room(a,.5,.07)
    else:a=room(warm(a,11000),.35,.05)
    a=fin(a);f='you/%s.mp3'%k;subprocess.run([FF,'-loglevel','error','-y','-f','s16le','-ar',str(SR),'-ac','1','-i','-','-b:a','80k',f],input=(a*32767).astype('<i2').tobytes(),check=True);print(k,round(len(a)/SR,2),round(best[3],2),round(best[4],2),best[2],flush=True)
