import sherpa_onnx as so,numpy as np,sys,time,glob,wave
D=glob.glob('/tmp/claude-0/s/695984670845/scratchpad/tts/nat/dl/x_*pocket-tts-2026*/*/')[0]
def load(th=2):
    c=so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(pocket=so.OfflineTtsPocketModelConfig(lm_flow=D+'lm_flow.onnx',lm_main=D+'lm_main.onnx',encoder=D+'encoder.onnx',decoder=D+'decoder.onnx',text_conditioner=D+'text_conditioner.onnx',vocab_json=D+'vocab.json',token_scores_json=D+'token_scores.json'),num_threads=th));assert c.validate();return so.OfflineTts(c)
def gen(t,text,ref,sr=24000,seed=1,temp=.7,steps=5):
    g=so.GenerationConfig();g.reference_audio=np.asarray(ref,dtype=np.float32);g.reference_sample_rate=sr;g.num_steps=steps;g.extra={'seed':str(seed),'temperature':str(temp),'max_reference_audio_len':'14'}
    a=t.generate(text,g);return np.array(a.samples,dtype=float),a.sample_rate
def wr(f,a,sr=24000):
    w=wave.open(f,'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((np.clip(a,-1,1)*32767).astype('<i2').tobytes());w.close()
