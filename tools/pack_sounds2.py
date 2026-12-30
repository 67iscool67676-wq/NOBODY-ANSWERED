# packs Muse's sounds: takes out rumble no speaker can play, cuts the silence at the start, evens the loudness
import subprocess,numpy as np,base64,json,os
from concurrent.futures import ThreadPoolExecutor
os.chdir('/tmp/claude-0/s/695984670845/scratchpad/musefx/x')
n=lambda d,b,k:[f'{d}/{b}{i}.mp3' for i in range(1,k+1)]
M={'mstep':n('monster','mon_step',6),'mrun':n('monster','mon_run',4),'mneck':n('monster','mon_neck',5),'mclick':n('monster','mon_click',4),'mbreath':n('monster','mon_breath',4),'msniff':n('monster','mon_sniff',3),'mgrowl':n('monster','mon_growl',4),'mscream':n('monster','mon_scream',3),'mbite':n('monster','mon_bite',3),'mgrab':n('monster','mon_grab',2),'mhurt':n('monster','mon_hurt',3),'mfing':n('monster','mon_fingers',4),'mduck':n('monster','mon_duck',3),
'wthump':n('wall','wall_thump',3),'wbreak':n('wall','wall_break',3),'wdeb':n('wall','wall_debris',2),'wreach':n('wall','wall_reach',2),
'shit':n('scares','scare_hit',5),'slaugh':n('scares','scare_laugh',2),'swhis':[f'scares/scare_whisper{i}.wav' for i in range(1,5)],'swhistle':n('scares','sack_whistle',2),
'hshift':n('house','house_shift',3),'hgroan':n('house','house_groan',3),'upstairs':n('house','steps_upstairs',2),'piano':n('house','piano_note',3),'gtap':['house/glass_tap.mp3'],'ring':['house/phone_ring.mp3'],'static':['house/phone_static.mp3'],
'wopen':['player/wardrobe_open.mp3'],'wclose':['player/wardrobe_close.mp3'],'wscratch':['player/wardrobe_scratch.mp3'],'throw':['player/rock_throw.mp3'],'rockm':['player/rock_hit_monster.mp3'],'rockw':['player/rock_hit_wall.mp3'],'drag':['player/body_drag.mp3'],'bfall':['player/body_fall.mp3'],'bottle':['player/bottle_smash.mp3'],'keyp':['player/key_pickup.mp3'],'itemp':['player/item_pickup.mp3'],
# more takes of sounds the game already had
'creak':n('house','house_creak',6),'dopen':n('house','door_open',2),'dclose':n('house','door_close',2),'crow':n('house','crow',3),'owl':['house/owl.mp3'],'thunder':n('house','thunder',3),'gasp':n('player','breath_gasp',2),'wood':n('player','step_wood',5),'carpet':n('player','step_carpet',5),'stone':n('player','step_stone',5)}
FF='/usr/bin/ffmpeg'
def one(f):
    a=np.frombuffer(subprocess.run([FF,'-v','error','-i',f,'-ac','1','-af','highpass=f=45:p=2,highpass=f=45:p=2','-ar','32000','-f','f32le','-'],capture_output=True).stdout,'f4').copy()
    pk=np.abs(a).max();i=max(0,int(np.argmax(np.abs(a)>.04*pk))-160) if 'reach' not in f else 0;a=a[i:]
    e=len(a)-int(np.argmax(np.abs(a[::-1])>.004*pk));a=a[:min(len(a),e+800)];k=min(480,len(a)//4);a[-k:]*=np.linspace(1,0,k);a[:40]*=np.linspace(0,1,40)
    n=3200;w=max(np.sqrt((a[i:i+n]**2).mean()) for i in range(0,max(1,len(a)-n//2),n))
    a=a*min(.89/np.abs(a).max(),4)
    w*=1 if 0 else min(.89/pk if pk else 1,1) if 0 else 1
    n=3200;w=max(np.sqrt((a[i:i+n]**2).mean()) for i in range(0,max(1,len(a)-n//2),n))
    r=subprocess.run([FF,'-v','error','-f','f32le','-ar','32000','-ac','1','-i','-','-c:a','libmp3lame','-q:a','6','-f','mp3','-'],input=a.astype('f4').tobytes(),capture_output=True).stdout
    return [round(float(min(.2/w,2.2)),2),base64.b64encode(r).decode()],len(a)/32000
o={}
with ThreadPoolExecutor(4) as e:
    for k,v in M.items():
        q=list(e.map(one,v));o[k]=[x[0] for x in q];print(k,[(x[0][0],round(x[1],2)) for x in q])
s='// Sound pack made for this game by Rick (Muse). See SOURCES in tools/SOUNDS.md\nwindow.SPACK2='+json.dumps(o,separators=(',',':'))+';\n'
open('/home/user/the-crawler/models/sounds2.js','w').write(s);print(len(s)>>10,'KB',sum(map(len,o.values())))
