// Voice effects shared by the game. Kept separate from the recordings so either can be rebuilt alone.
// tel():  an intercom or a telephone receiver: only 400 to 3000 Hz gets through, with light distortion.
// echo(): the voice, then a faint darker copy of it a moment later.
// Both return {in, out, end(seconds)}. Call end() when the sound is over and the nodes are let go.
window.VFX={
 curve(k){const c=new Float32Array(1024);for(let i=0;i<1024;i++){const x=i/512-1;c[i]=Math.tanh(x*k)/Math.tanh(k);}return c;},
 band(ac){const f=ac.createBiquadFilter();f.type='bandpass';f.frequency.value=Math.sqrt(400*3000);f.Q.value=f.frequency.value/(3000-400);return f;},
 off(L){return s=>setTimeout(()=>L.forEach(n=>{try{n.disconnect();}catch(e){}}),Math.max(0,s)*1000+400);},
 tel(ac,drive){const a=this.band(ac),w=ac.createWaveShaper(),b=this.band(ac),g=ac.createGain();w.curve=this.curve(drive||2.4);w.oversample='2x';g.gain.value=1.5;a.connect(w);w.connect(b);b.connect(g);return {in:a,out:g,end:this.off([a,w,b,g])};},
 echo(ac,time,level){const i=ac.createGain(),o=ac.createGain(),d=ac.createDelay(1),lp=ac.createBiquadFilter(),fb=ac.createGain(),v=ac.createGain();d.delayTime.value=time||.31;lp.type='lowpass';lp.frequency.value=1500;fb.gain.value=.3;v.gain.value=level||.26;i.connect(o);i.connect(d);d.connect(lp);lp.connect(v);v.connect(o);lp.connect(fb);fb.connect(d);return {in:i,out:o,end:this.off([i,d,lp,fb,v,o])};}
};
