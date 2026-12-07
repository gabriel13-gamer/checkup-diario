let AC,MASTER,DIST;
function ac(){
  if(!AC){AC=new (window.AudioContext||window.webkitAudioContext)();
    const comp=AC.createDynamicsCompressor();comp.threshold.value=-14;comp.ratio.value=8;
    MASTER=AC.createGain();MASTER.gain.value=1;MASTER.connect(comp);comp.connect(AC.destination);
    DIST=AC.createWaveShaper();const n=2048,c=new Float32Array(n);for(let i=0;i<n;i++){const x=i*2/n-1;c[i]=Math.tanh(x*14)}DIST.curve=c;DIST.oversample='4x';}
  if(AC.state==='suspended')AC.resume();return AC}
const out=()=>(ac(),MASTER);
function noiseBuf(d){const a=ac(),n=Math.floor(a.sampleRate*d),b=a.createBuffer(1,n,a.sampleRate),x=b.getChannelData(0);for(let i=0;i<n;i++)x[i]=Math.random()*2-1;return b}
function noise(d,vol,t0=0,filt){const a=ac(),s=a.createBufferSource();s.buffer=noiseBuf(d);const g=a.createGain();g.gain.setValueAtTime(vol,a.currentTime+t0);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+t0+d);let n=s;if(filt){const f=a.createBiquadFilter();f.type=filt[0];f.frequency.value=filt[1];n.connect(f);n=f}n.connect(g).connect(out());s.start(a.currentTime+t0)}
function tone(f,d,type='sine',vol=.2,t0=0,f2){const a=ac(),o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f,a.currentTime+t0);if(f2)o.frequency.exponentialRampToValueAtTime(f2,a.currentTime+t0+d);g.gain.setValueAtTime(vol,a.currentTime+t0);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+t0+d);o.connect(g).connect(out());o.start(a.currentTime+t0);o.stop(a.currentTime+t0+d+.05)}
const pop=()=>tone(620,.07,'sine',.13,0,950);
const tick=()=>tone(1400,.03,'square',.05);
const ok=()=>{[523,659,784,1047].forEach((f,i)=>tone(f,.25,'triangle',.18,i*.07))};
const bad=()=>{tone(220,.3,'sawtooth',.14,0,90);tone(165,.3,'square',.08,.05,70)};
const whoosh=()=>noise(.5,.18,0,['bandpass',900]);
function scream(t0=0,dur=1.7,base=560){
  const a=ac(),now=a.currentTime+t0;
  const src=a.createGain();src.gain.value=.5;
  const o1=a.createOscillator(),o2=a.createOscillator(),o3=a.createOscillator();
  o1.type='sawtooth';o2.type='square';o3.type='sawtooth';o2.detune.value=23;o3.detune.value=-31;
  const lfo=a.createOscillator(),lg=a.createGain();lfo.frequency.value=6+Math.random()*3;lg.gain.value=base*.06;lfo.connect(lg);
  [o1,o2,o3].forEach((o,i)=>{lg.connect(o.frequency);const m=i==2?.5:1;o.frequency.setValueAtTime(base*m,now);o.frequency.exponentialRampToValueAtTime(base*2.7*m,now+.22);o.frequency.exponentialRampToValueAtTime(base*1.8*m,now+dur*.7);o.frequency.exponentialRampToValueAtTime(base*1.1*m,now+dur);o.connect(src);o.start(now);o.stop(now+dur+.1)});
  lfo.start(now);lfo.stop(now+dur+.1);
  const env=a.createGain();env.gain.setValueAtTime(0,now);env.gain.linearRampToValueAtTime(1,now+.03);env.gain.setValueAtTime(1,now+dur*.75);env.gain.exponentialRampToValueAtTime(.001,now+dur);
  src.connect(DIST);DIST.connect(env);
  const bus=a.createGain();bus.gain.value=1.6;
  [[900,5],[1750,7],[3200,8]].forEach(([f,q])=>{const b=a.createBiquadFilter();b.type='bandpass';b.frequency.setValueAtTime(f*.7,now);b.frequency.linearRampToValueAtTime(f*1.25,now+.3);b.Q.value=q;env.connect(b);b.connect(bus)});
  bus.connect(out());
  noise(dur*.8,.55,t0,['highpass',1800]);
}
function growl(t0=0,d=1.6){const a=ac(),now=a.currentTime+t0,o=a.createOscillator(),g=a.createGain(),l=a.createOscillator(),lg=a.createGain();o.type='sawtooth';o.frequency.setValueAtTime(70,now);o.frequency.exponentialRampToValueAtTime(40,now+d);l.frequency.value=28;lg.gain.value=.5;g.gain.setValueAtTime(.0,now);g.gain.linearRampToValueAtTime(.9,now+.05);g.gain.exponentialRampToValueAtTime(.001,now+d);l.connect(lg).connect(g.gain);o.connect(DIST);DIST.connect(g);g.connect(out());o.start(now);l.start(now);o.stop(now+d);l.stop(now+d);noise(d,.5,t0,['lowpass',400])}
function glass(t0=0){for(let i=0;i<14;i++)noise(.12+Math.random()*.2,.5,t0+Math.random()*.5,['highpass',4000+Math.random()*3000])}
function slam(t0=0){tone(140,.5,'sine',.9,t0,28);noise(.35,.9,t0,['lowpass',900])}
function heartbeat(n,gap=.7,t0=0){for(let i=0;i<n;i++){const t=t0+i*gap;tone(70,.14,'sine',.8,t,40);tone(60,.16,'sine',.7,t+.2,35)}}
function giggle(t0=0){for(let i=0;i<7;i++){const f=720+Math.random()*120+(i%2?90:0);tone(f,.16,'square',.12,t0+i*.2,f*1.25);noise(.12,.1,t0+i*.2,['bandpass',2500])}}
function whisper(t0=0,d=2){const a=ac(),s=a.createBufferSource();s.buffer=noiseBuf(d);const f=a.createBiquadFilter();f.type='bandpass';f.frequency.value=2600;f.Q.value=3;const g=a.createGain(),now=a.currentTime+t0;for(let i=0;i<8;i++){g.gain.setValueAtTime(.0,now+i*d/8);g.gain.linearRampToValueAtTime(.45,now+i*d/8+.12);g.gain.linearRampToValueAtTime(0,now+(i+.8)*d/8)}s.connect(f).connect(g).connect(out());s.start(now)}
function fanfare(){[[523,0],[659,.12],[784,.24],[1047,.4]].forEach(([f,t])=>{tone(f,.5,'triangle',.25,t);tone(f/2,.5,'sine',.2,t)});noise(.6,.3,0,['highpass',5000])}

function riser(ms,t0=0){const a=ac(),now=a.currentTime+t0,d=ms/1000,o=a.createOscillator(),o2=a.createOscillator(),g=a.createGain();o.type='sawtooth';o2.type='sine';o.frequency.setValueAtTime(55,now);o.frequency.exponentialRampToValueAtTime(1400,now+d);o2.frequency.setValueAtTime(110,now);o2.frequency.exponentialRampToValueAtTime(2200,now+d);g.gain.setValueAtTime(.0,now);g.gain.exponentialRampToValueAtTime(.35,now+d*.98);g.gain.setValueAtTime(0,now+d);o.connect(g);o2.connect(g);g.connect(out());o.start(now);o2.start(now);o.stop(now+d);o2.stop(now+d);noise(d,.01,t0);const n=a.createBufferSource();n.buffer=noiseBuf(d);const ng=a.createGain();ng.gain.setValueAtTime(.0,now);ng.gain.linearRampToValueAtTime(.3,now+d*.98);ng.gain.setValueAtTime(0,now+d);const f=a.createBiquadFilter();f.type='bandpass';f.frequency.setValueAtTime(300,now);f.frequency.exponentialRampToValueAtTime(5000,now+d);n.connect(f).connect(ng).connect(out());n.start(now)}
function ring(d=2.5){tone(3400,d,'sine',.14);tone(3410,d,'sine',.1)}
function neigh(){const a=ac(),now=a.currentTime,g=a.createGain(),lfo=a.createOscillator(),lg=a.createGain();lfo.frequency.value=24;lg.gain.value=70;lfo.connect(lg);
  g.gain.setValueAtTime(0,now);g.gain.linearRampToValueAtTime(.55,now+.05);g.gain.setValueAtTime(.55,now+1.2);g.gain.exponentialRampToValueAtTime(.001,now+1.7);
  [['sawtooth',1],['square',.5]].forEach(([ty,m])=>{const o=a.createOscillator();o.type=ty;lg.connect(o.frequency);o.frequency.setValueAtTime(420*m,now);o.frequency.exponentialRampToValueAtTime(1300*m,now+.28);o.frequency.setValueAtTime(1300*m,now+.55);o.frequency.exponentialRampToValueAtTime(760*m,now+1.1);o.frequency.exponentialRampToValueAtTime(360*m,now+1.65);const s=a.createGain();s.gain.value=.5;o.connect(s);s.connect(g);o.start(now);o.stop(now+1.7)});
  lfo.start(now);lfo.stop(now+1.7);const bus=a.createGain();
  [[850,4],[2300,5]].forEach(([f,q])=>{const b=a.createBiquadFilter();b.type='bandpass';b.frequency.value=f;b.Q.value=q;g.connect(b);b.connect(bus)});bus.gain.value=1.8;bus.connect(out());
  noise(.3,.5,1.75,['bandpass',500]);noise(.25,.4,2.1,['bandpass',700]);noise(.3,.3,2.4,['bandpass',500])}
