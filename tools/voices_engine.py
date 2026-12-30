# more natural voices: Chatterbox (Resemble AI, MIT) speaking with donated voices (CC0, kyutai/tts-voices voice-donations)
import os,sys,glob,json,re,time,difflib,warnings;warnings.filterwarnings('ignore')
import numpy as np,torch,librosa,soundfile as sf,sherpa_onnx as so
torch.set_num_threads(int(os.environ.get('TH','2')))
from chatterbox.tts_turbo import ChatterboxTurboTTS
M=ChatterboxTurboTTS.from_local('hf/tb','cpu');SR=M.sr;_nl=M.norm_loudness;M.norm_loudness=lambda *a,**k:np.asarray(_nl(*a,**k),dtype=np.float32)
W=glob.glob('dl/x_*whisper*/*/')[0];asr=so.OfflineRecognizer.from_whisper(encoder=W+'base.en-encoder.int8.onnx',decoder=W+'base.en-decoder.int8.onnx',tokens=W+'base.en-tokens.txt',num_threads=1)
N={'1':'one','2':'two','3':'three','4':'four','5':'five','9':'nine','40':'forty','1987':'nineteeneightyseven'}
norm=lambda t:''.join(N.get(w,w) for w in re.sub(r"[^a-z0-9 ]",'',re.sub(r'\[[^\]]*\]|\([^)]*\)','',t).lower().replace('-',' ')).split())
def hear(a):
    b=librosa.resample(a,orig_sr=SR,target_sr=16000);b=np.pad(b/max(1e-6,abs(b).max())*.7,(3000,8000)).astype('f4');s=asr.create_stream();s.accept_waveform(16000,b);asr.decode_stream(s);return s.result.text.strip()
score=lambda t,h:difflib.SequenceMatcher(None,norm(t),norm(h),autojunk=False).ratio()
def refp(v): return next(p for p in (f'hf/vd/{v}_enhanced.wav',f'hf/al/{v}.wav') if os.path.exists(p))
# the express model picks the words' sounds; the full 10-step model draws the final voice (cleaner, less buzzy than the 2-step one)
from chatterbox.models.s3gen import S3Gen,S3GEN_SR
from chatterbox.tts_turbo import punc_norm,S3GEN_SIL
from safetensors.torch import load_file
FULL=S3Gen();FULL.load_state_dict(load_file('hf/cb/s3gen.safetensors'),strict=False);FULL.eval()
CC={}
def cond(v):
    if v not in CC: M.prepare_conditionals(refp(v));CC[v]=M.conds
    M.conds=CC[v];return M.conds
@torch.inference_mode()
def toks(t,v,temp=.8,seed=1):
    c=cond(v);torch.manual_seed(seed);np.random.seed(seed);x=M.tokenizer(punc_norm(t),return_tensors='pt',padding=True,truncation=True).input_ids
    k=M.t3.inference_turbo(t3_cond=c.t3,text_tokens=x,temperature=temp,top_k=1000,top_p=.95,repetition_penalty=1.2);k=k[k<6561];return torch.cat([k,torch.tensor([S3GEN_SIL]*3).long()])
@torch.inference_mode()
def voice(k,v,full=False,seed=1):
    c=cond(v);torch.manual_seed(seed);G=FULL if full else M.s3gen;w,_=G.inference(speech_tokens=k,ref_dict=c.gen,n_cfm_timesteps=10 if full else 2);w=w.squeeze(0).cpu().numpy();return M.watermarker.apply_watermark(w,sample_rate=SR) if full else w
def say(t,v,temp=.8,seed=1): return voice(toks(t,v,temp,seed),v)
def pv(a):
    b=librosa.resample(a,orig_sr=SR,target_sr=16000);F=np.lib.stride_tricks.sliding_window_view(b,1024)[::320];r=np.sqrt((F**2).mean(1));F=F[r>r.max()*.15]*np.hanning(1024)
    X=np.abs(np.fft.rfft(F,2048))**2;ac=np.fft.irfft(X)[:,:300];ac/=ac[:,:1]+1e-9;L=np.arange(40,267);k=ac[:,40:267].argmax(1);ok=ac[:,40:267].max(1)>.35;p=16000/L[k][ok]
    return (float(np.median(p)),float(np.std(12*np.log2(p/np.median(p))))) if len(p)>5 else (0,0)
