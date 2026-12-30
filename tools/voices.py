# Records every spoken line. Chatterbox Turbo (Resemble AI, MIT) with voices people donated for this (kyutai/tts-voices, CC0) and Alba MacKenna (CC BY 4.0).
# Each line is directed ([whispering], [fear], ...), said several times, checked by speech recognition, and the liveliest clear take is kept.
# usage: act.py outdir workers [names...]
import os,sys;os.environ['TH']='1'
from voices_engine import *
import subprocess,imageio_ffmpeg
from scipy.signal import butter,sosfilt,fftconvolve
FF=imageio_ffmpeg.get_ffmpeg_exe();ALL=json.load(open('../all.json'));rng=np.random.default_rng(4)
# who: voice, usual direction, speed after recording (<1 = bigger throat), room size, how much room
W={'voss':('Midlands_Bedfordshire_Dialect','[dramatic]',1,.3,.04),'pa':('Midlands_Bedfordshire_Dialect','[sarcastic]',1,.3,.02),'elias':('Allen','[sigh]',1,.25,.02),'phone':('Allen','[fear]',1,.2,.0),'ghost':('Allen','[crying]',.98,1,.08),
'hermit':('oldNerd','[narration]',.97,.3,.03),'narr':('Mystery_Sir','[narration]',.97,.35,.04),'josiah':('Louis','[narration]',.97,.3,.04),'man1':('TheFin','[fear]',1,.25,.02),'man2':('ClassicWizard','[narration]',1,.25,.02),
'marg':('casual','[sigh]',1,.5,.04),'child':('Hannah','[crying]',1.07,.5,.06),'you':('BrokenHypocrite','[fear]',1,.3,.04),'mon':('Roscoe','[whispering]',.93,.7,.07)}
for i,v in enumerate(['a-moment-by','Lara','merchant','Hannah','casual']):W['l%d'%i]=(v,'[fear]',1,.3,.03)
D={'got_you':'[angry]','mine':'[angry]','found_you':'[angry]','nobody_leaves':'[angry]','i_have_you_now':'[angry]','there_you_are':'[chuckle]','run_run_little_one':'[chuckle]','found_your_little_hiding_place':'[chuckle]','you_are_just_getting_started':'[laugh]',
'h_voss_aargh_my_leg':'[gasp]','h_voss_elias_elias_help_m':'[fear]','h_voss_elias_elias_what_did_you_d':'[fear]','h_voss_forty_years_i_fed_him_fort':'[angry]','h_voss_i_kept_him_fed_i_kept_this':'[angry]','h_voss_margaret_was_going_to_leav':'[angry]','h_voss_my_eyes':'[gasp]','h_voss_no_no_get_off_me_get_off':'[fear]','h_voss_what_what_is_that':'[fear]','h_voss_come_out_watchman':'[sarcastic]','h_voss_i_can_hear_you_breathing':'[whispering]','h_voss_whatever_you_hear_tonight':'[whispering]','h_voss_lie_still':'[angry]','h_voss_into_the_ground_with_you':'[angry]','hs_read':'[angry]',
'h_hermit_quiet_quiet_here_take_it':'[shush]','h_hermit_walk_soft_boy_walk_soft':'[whispering]','h_hermit_do_not_stay_near_my_door_h':'[whispering]','h_hermit_silver_good_he_cannot_hear':'[chuckle]','ga_1':'[sigh]','ga_6':'[sigh]','ga_5':'[whispering]','hs_step':'[surprised]','hs_run':'[fear]','hv_6':'[fear]','hv_1':'[sigh]','hv_5':'[crying]','hs_end':'[crying]','h_phone_get_out_of_the_house_it_is':'[whispering]',
'mm_hello':'[fear]','mm_help':'[crying]','mm_me':'[whispering]','mm_over':'[whispering]','mm_leave':'[crying]','mm_found':'[happy]','n_hccwbi':'[shush]','n_164ecb':'[sigh]','n_89ckhr':'[sigh]','n_hh23up':'[crying]','n_1f2wkj4':'[sigh]','story':'[narration]','y_wake1':'[groan]','y_wake2':'[groan]','y_wake3':'[gasp]','y_wake4':'[fear]','y_hide':'[whispering]','y_free':'[gasp]','y_no':'[gasp]','y_off':'[angry]','y_let':'[angry]','y_kick':'[angry]'}
T={'got_you':"There you are. I've got you.",'h_voss_margaret_would_have_told_e':'Margaret. She would have told everyone.','n_q7om8z':'Voss cut the props. I saw his boots. I saw what he was hiding down here. There is no light. The roof is too low to stand, so I crawl. I hear the rats before I feel them. I ate what was down here with me. It does not fill me. Nothing fills me. From here, I can hear his heart.','look_behind_you':'Look... behind you.','h_voss_aargh_my_leg':'Aaah! My leg! My leg!','h_voss_my_eyes':'My eyes! Aah, my eyes!','h_voss_elias_elias_help_m':'Elias! Elias, help me!','h_voss_what_what_is_that':'What? What is that?','found_you':'Ah... there. I found you.','n_m1nacg':'Why? Why did nobody come?','mine':'Mine! You are mine.','hs_run':'Run! Run!','closer':'Closer... come closer.','not_here':'Not here... no.','n_1f2wkj4':'Thank you. Thank you.','h_voss_lie_still':'Now, lie still.'}
Y={'y_no':'No! No, no, no!','y_off':'Get off me! Get off!','y_please':"Please! Please, no! Don't!",'y_help':'Help! Somebody help me!','y_let':'Let go! Let go of my leg!','y_god':'Oh God! Oh God, no!','y_dont':"No! Don't take me down there!",'y_closet':'No, no, no! Shut the door!','y_kick':'Get away from me!','y_wake1':'Ugh... what the hell happened?','y_wake2':'Oh, my head... where am I?','y_wake3':'What the... I was dead. I was dead.','y_wake4':'It killed me. Why am I still here?','y_hide':"Please don't open it. Please don't open it.",'y_free':'Oh my God. Okay. Run. Run!'}
YELL={k for k in Y if k[2:] in('no','off','please','help','let','god','dont','closet','kick')}|{'h_voss_no_no_get_off_me_get_off','h_voss_elias_elias_help_m','h_voss_aargh_my_leg','h_voss_my_eyes'}
A=[(k,'you',t) for k,t in Y.items()]+[tuple(x) for x in ALL]
ON='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split();TE='x x twenty thirty forty fifty sixty seventy eighty ninety'.split()
two=lambda n:ON[n] if n<20 else TE[n//10]+(' '+ON[n%10] if n%10 else '')
def year(m):
    n=int(m[0]);a,b=divmod(n,100)
    if a==20:return 'two thousand and '+two(b) if 0<b<10 else 'twenty '+two(b)
    return two(a)+' '+(two(b) if b>9 else 'oh '+two(b))
def clean(t):
    t=t.replace('’',"'").replace('“','"').replace('”','"').replace('—',', ').replace('–',' to ').replace('…','...').replace('·','.')
    t=t.replace("'87",'eighty seven').replace('400 dollars','four hundred dollars').replace('11pm','Eleven p.m').replace('1am','One a.m').replace('2am','Two a.m');t=re.sub(r'\b(1[789]|20)\d\d\b',year,t);t=re.sub(r'\b\d{1,2}\b',lambda m:two(int(m[0])),t)
    t=re.sub(r"\b[A-Z]{2,}(?:'[A-Z]+)?\b",lambda m:m[0].capitalize() if m[0] in('OKAFOR','DANIEL','RUTH','HALE','MARGARET','VOSS','ANNIE','MARROW','ELIAS','HOLLOW','REST') else m[0].lower(),t);t=re.sub(r'\bi\b','I',t);t=re.sub(r'[()"]',' ',t);t=re.sub(r'\s+([,.])',r'\1',t);t=re.sub(r'\s+',' ',t).strip()
    return re.sub(r'(^|[.!?] )([a-z])',lambda m:m[1]+m[2].upper(),t)
# people do not say "do not"
CT=[(r'\b(do|does|did|is|are|was|were|have|has|had|should|would|could) not\b',r"\1n't"),(r'\bcan ?not\b',"can't"),(r'\bwill not\b',"won't"),(r'\b(I) am\b',r"\1'm"),(r'\b(you|we|they) are\b(?=[ ]\w)',r"\1're"),(r'\b(it|he|she|that|there) is\b(?= \w)',r"\1's"),(r'\b(I|you|he|she|it|we|they) will\b',r"\1'll"),(r'\b(I|you|we|they) have (?=\w+(ed|en|pt|ne)\b)',r"\1've ")]
def talk(who,t):
    if who in('narr','josiah','mon','voss','pa'):return t
    for a,b in CT:t=re.sub(a,b,t,flags=re.I)
    return t
def parts(t):
    o=[]
    for s in re.split(r'(?<=[.!?])\s+',t):
        if o and (len(o[-1])+len(s)<230 or len(s)<20):o[-1]+=' '+s
        else:o.append(s)
    return o
def trim(a):
    e=np.convolve(abs(a),np.ones(480)/480,'same');on=np.where(e>.012*max(e.max(),1e-6)*2)[0]
    if len(on)<10:return a
    a=a[max(0,on[0]-900):on[-1]+2600].copy();n=min(900,len(a)//4);a[-n:]*=np.linspace(1,0,n);a[:200]*=np.linspace(0,1,200);return a
def bright(a):
    f=abs(np.fft.rfft(a))**2;x=np.fft.rfftfreq(len(a),1/SR);return float(f[(x>900)&(x<5000)].sum()/(f[x<5000].sum()+1e-9))
def take(k,who,tag,t,n,lo=2):
    v=W[who][0];B=[]
    for i in range(n):
        K=toks((tag+' ' if tag else '')+t,v,.9 if k in YELL or len(t)<60 else .85,i*17+3+int(os.environ.get('SEED','0')));a=trim(voice(K,v));w=len(t.split());d=len(a)/SR
        h=hear(a);q=score(t,h);ok=.12*w+.1<d<.75*w+2.4
        hz,var=pv(a);life=min(var,7)*.035
        if k in YELL:life+=min(bright(a),.5)*.5+min(max(hz-100,0),160)*.0014
        B.append((min(q,.95)*1.6+life-(0 if ok else .6),q,K,h,d))
        if i>=lo and k not in YELL and max(b[1] for b in B)>=(.95 if n>4 else .92):break
    b=max(B,key=lambda b:b[0]);return b[0],b[1],trim(voice(b[2],v,True)),b[3],b[4]
def room(a,size,wet):
    if wet<=0:return a
    n=int(SR*size);ir=np.random.default_rng(1).normal(size=n)*np.exp(-np.linspace(0,6.5,n));ir=sosfilt(butter(1,[250,4200],'band',fs=SR,output='sos'),ir);ir/=np.sqrt((ir**2).sum());r=fftconvolve(a,ir);return np.concatenate([a,np.zeros(len(r)-len(a))])+r*wet*2.2
def fin(a):
    a=np.concatenate([np.zeros(300),a,np.zeros(400)]);a=sosfilt(butter(2,70,'high',fs=SR,output='sos'),a);a=a/np.sqrt((a[abs(a)>.03*abs(a).max()]**2).mean())*.17;p=abs(a).max();return a if p<.95 else np.tanh(a/p*1.25)/np.tanh(1.25)*.95
def line(k,w0,t0):
    who='l%d'%(int(w0[6:])%5) if w0.startswith('letter') else w0;V=W[who];t=clean(T.get(k,t0));t=talk(who,t);P=parts(t);out=[];Q=[]
    for i,p in enumerate(P):
        tag=D.get(k,V[1]) if i==0 or k not in D or D[k] in('[whispering]','[narration]','[fear]','[crying]','[angry]') else V[1]
        if i and tag in('[sigh]','[groan]','[gasp]','[chuckle]','[laugh]','[shush]'):tag=''
        b=take(k,who,tag,p,8 if k in YELL else 7 if len(t)<60 else 4,4 if len(t)<60 else 2);Q.append((round(b[1],2),b[3] if b[1]<.88 else ''));g=np.sqrt((b[2]**2).mean());a=b[2]*(.12/g)**.35*.4;out+=[a,np.zeros(int(SR*(rng.uniform(.45,.95) if who in('narr','josiah','ghost') else rng.uniform(.18,.7))))]
    a=np.concatenate(out[:-1])
    if V[2]!=1:a=librosa.resample(a.astype('f4'),orig_sr=int(SR*V[2]),target_sr=SR)
    return fin(room(a,V[3],V[4])),Q
if __name__=='__main__':
    out,n=sys.argv[1],int(sys.argv[2]);S=sys.argv[3:];L=[x for x in A if (not S or x[0] in S)];L.sort(key=lambda x:(x[1] not in('you','mon','voss','pa','phone','marg') or x[0].startswith('n_'),len(x[2])))
    me=0
    for j in range(1,n):
        if os.fork()==0:me=j;break
    torch.set_num_threads(2);sys.stdout=open(f"{out}/log{os.environ.get('LOGN',me)}.txt",'a')
    for k,w,t in L:
        f=f'{out}/{k}.mp3'
        try:os.close(os.open(f+'.lock',os.O_CREAT|os.O_EXCL))
        except FileExistsError:continue
        if os.path.exists(f):continue
        t0=time.time();a,q=line(k,w,t);subprocess.run([FF,'-loglevel','error','-y','-f','s16le','-ar',str(SR),'-ac','1','-i','-','-b:a','80k',f],input=(np.clip(a,-1,1)*32767).astype('<i2').tobytes(),check=True)
        print(k,'|',w,'|',round(len(a)/SR,1),'s | took',round(time.time()-t0),'|',min(x[0] for x in q),'|',[x[1] for x in q if x[1]],flush=True)
