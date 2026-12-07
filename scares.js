const SV={
face:`<svg viewBox="0 0 200 200"><rect width="200" height="200" fill="#100"/><path d="M38 60Q30 150 60 190L140 190Q170 150 162 60Q100 -10 38 60Z" fill="#d8d2c4"/><ellipse cx="70" cy="86" rx="19" ry="27" fill="#000"/><ellipse cx="130" cy="86" rx="19" ry="27" fill="#000"/><circle cx="70" cy="90" r="4.5" fill="#f22"/><circle cx="130" cy="90" r="4.5" fill="#f22"/><path d="M96 105L88 135 100 130 112 135 104 105Z" fill="#9a948a"/><path class="jaw" d="M58 138Q100 215 142 138Q100 152 58 138Z" fill="#000"/><path d="M66 142L71 160 79 144 88 166 100 146 112 166 121 144 129 160 134 142" stroke="#eee" stroke-width="3.5" fill="none"/><path d="M45 60Q60 15 100 22M155 60Q140 15 100 22" stroke="#500" stroke-width="3" fill="none"/></svg>`,
skull:`<svg viewBox="0 0 200 200"><rect width="200" height="200" fill="#050505"/><path d="M100 14C50 14 30 52 34 90 36 110 46 118 54 124L54 156 72 156 76 140 88 156 100 140 112 156 124 140 128 156 146 156 146 124C154 118 164 110 166 90 170 52 150 14 100 14Z" fill="#ece6d4"/><ellipse cx="68" cy="88" rx="22" ry="26" fill="#000"/><ellipse cx="132" cy="88" rx="22" ry="26" fill="#000"/><circle cx="68" cy="90" r="5" fill="#f00"/><circle cx="132" cy="90" r="5" fill="#f00"/><path d="M100 108L88 132 112 132Z" fill="#000"/><path d="M60 100L42 70M142 94L160 66M96 20L92 50" stroke="#555" stroke-width="2"/></svg>`,
ghost:`<svg viewBox="0 0 200 200"><rect width="200" height="200" fill="#020208"/><path d="M100 10C40 10 22 60 26 120 28 160 14 190 6 200L194 200C186 190 172 160 174 120 178 60 160 10 100 10Z" fill="#0a0a0a"/><ellipse cx="100" cy="92" rx="40" ry="54" fill="#e8e8e2"/><path d="M60 60Q100 20 140 60Q120 40 100 52Q80 40 60 60Z" fill="#0a0a0a"/><ellipse cx="82" cy="88" rx="11" ry="17" fill="#000"/><ellipse cx="118" cy="88" rx="11" ry="17" fill="#000"/><ellipse class="jaw" cx="100" cy="136" rx="14" ry="26" fill="#000"/><path d="M78 108Q80 130 76 150M122 108Q120 130 124 150" stroke="#222" stroke-width="3" fill="none"/></svg>`,
grin:`<svg viewBox="0 0 200 200"><rect width="200" height="200" fill="#000"/><ellipse cx="100" cy="100" rx="70" ry="88" fill="#e9e4d6"/><ellipse cx="70" cy="78" rx="15" ry="20" fill="#000"/><ellipse cx="130" cy="78" rx="15" ry="20" fill="#000"/><path d="M30 118Q100 200 170 118Q100 168 30 118Z" fill="#100"/><path d="M34 120Q100 172 166 120" stroke="#f5f5f5" stroke-width="10" fill="none"/><path d="M40 123L44 140M56 130L59 150M72 136L74 156M88 140L89 160M104 141L104 161M120 140L119 160M136 136L134 156M152 130L149 150M164 124L160 140" stroke="#000" stroke-width="2"/><path d="M80 52Q100 40 120 52" stroke="#333" stroke-width="3" fill="none"/></svg>`,
eye:`<svg viewBox="0 0 200 200"><rect width="200" height="200" fill="#1a0000"/><ellipse cx="100" cy="100" rx="96" ry="64" fill="#f1e4de"/><g stroke="#c00" stroke-width="1.2" fill="none"><path d="M10 100Q40 90 70 98M190 100Q160 90 130 98M30 78Q60 88 72 96M170 78Q140 88 128 96M30 124Q60 112 72 104M170 124Q140 112 128 104M60 60Q80 80 84 92M140 60Q120 80 116 92"/></g><circle cx="100" cy="100" r="40" fill="#5a1d0e"/><circle cx="100" cy="100" r="22" fill="#000"/><circle cx="90" cy="90" r="6" fill="#fff"/></svg>`,
demon:`<svg viewBox="0 0 200 200"><rect width="200" height="200" fill="#3a0000"/><path d="M42 70L22 10 70 40M158 70L178 10 130 40" fill="#1a0000"/><path d="M36 70Q34 150 70 188L130 188Q166 150 164 70Q100 18 36 70Z" fill="#7a1010"/><path d="M52 78Q76 62 92 90Q70 98 52 78ZM148 78Q124 62 108 90Q130 98 148 78Z" fill="#000"/><circle cx="76" cy="84" r="5" fill="#ff0"/><circle cx="124" cy="84" r="5" fill="#ff0"/><path class="jaw" d="M50 128Q100 190 150 128Q100 146 50 128Z" fill="#000"/><path d="M58 131L64 152 72 135 80 158 90 138 100 160 110 138 120 158 128 135 136 152 142 131" stroke="#fff" stroke-width="3.5" fill="none"/></svg>`
};
function show(html,{cls='',ms=1200,zoom=true,strobe=false,rgb=false}={}){
  const s=document.getElementById('scare');
  s.className='on'+(strobe?' strobe':'')+(rgb?' rgb':'');
  s.innerHTML=`<div class="s ${zoom?'zoom':''}">${html}</div>`;
  const fl=document.getElementById('flash');fl.style.opacity=1;setTimeout(()=>fl.style.opacity=0,70);
  if(navigator.vibrate)navigator.vibrate([250,60,350]);
  return new Promise(r=>setTimeout(()=>{s.className='';s.innerHTML='';r()},ms));
}
const dark=(html,ms)=>{const s=document.getElementById('scare');s.className='on';s.innerHTML=html;return new Promise(r=>setTimeout(r,ms))};
const hide=()=>{const s=document.getElementById('scare');s.className='';s.innerHTML=''};

function flick(svg,ms){const s=document.getElementById('scare');s.className='on';s.innerHTML=`<div class="s inv">${svg}</div>`;return new Promise(r=>setTimeout(r,ms))}
async function creep(ms){ // escuridão a tremer + subida de tensão, depois silêncio
  const s=document.getElementById('scare');s.className='on clear';s.innerHTML='<div id="cr" style="position:absolute;inset:0;background:#000;opacity:0"></div>';
  riser(ms);const cr=document.getElementById('cr');const t0=performance.now();
  const iv=setInterval(()=>{const p=(performance.now()-t0)/ms;cr.style.opacity=Math.min(1,Math.random()<.35?0:.2+p*.8*Math.random()+p*.2)},70);
  await new Promise(r=>setTimeout(r,ms));clearInterval(iv);cr.style.opacity=1;
  await new Promise(r=>setTimeout(r,450)); // silêncio total
}
async function hit(svg,{base=560,ms=1900,strobe=true,rgb=true}={}){
  scream(0,2.3,base);scream(.04,2.3,base*.72);scream(.09,1.9,base*1.38);slam();growl(0,1.8);glass(.1);noise(1.6,.9,0,['highpass',900]);
  const fs=[SV.skull,SV.ghost,SV.demon,SV.grin,SV.face];
  for(let i=0;i<3;i++)await flick(fs[rnd(0,fs.length-1)],65);
  await show(svg,{ms,strobe,rgb});
  await dark('<div style="width:100%;height:100%;background:#000"></div>',1500);
}
let scareBusy=false;
const SCARES=[
 async()=>{await creep(2400);await hit(SV.face)},
 async()=>{heartbeat(4,.55);await dark('<div class="eyes"><i></i><i></i></div>',2300);riser(900);await new Promise(r=>setTimeout(r,900));await new Promise(r=>setTimeout(r,400));await hit(SV.demon,{base:480})},
 async()=>{glass();await dark('<div class="bsod"><h3>:(</h3>O teu dispositivo encontrou um erro grave e vai reiniciar.<br><br>A recolher informações… 12%</div>',2300);await dark('<div style="width:100%;height:100%;background:#000"></div>',700);await hit(SV.ghost,{base:640})},
 async()=>{whisper(0,2.6);await dark('<div style="color:#333;font-size:5vmin;text-align:center;width:100%">…atrás de ti…</div>',2800);await creep(1400);await hit(SV.ghost,{base:700})},
 async()=>{giggle();await dark('<div style="width:100%;height:100%;background:#000"></div>',1600);giggle(0);await creep(1600);await hit(SV.skull,{base:520})},
 async()=>{heartbeat(5,.5);await dark('<div class="eyes"><i></i><i></i></div>',2500);await hit(SV.face,{base:800})},
 async()=>{growl();whisper(.2,1.8);await dark('<div style="width:100%;height:100%;background:#200"></div>',1900);await creep(1500);await hit(SV.demon,{base:500})},
 async()=>{whisper(0,3);giggle(1.2);await dark('<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center"><div class="grow" style="width:100%">'+SV.grin+'</div></div>',2300);await hit(SV.grin,{base:600})},
 async()=>{heartbeat(3,.6);riser(2200);await dark('<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center"><div class="grow" style="width:100%">'+SV.eye+'</div></div>',2200);await new Promise(r=>setTimeout(r,450));await hit(SV.eye,{base:540})}
];
async function fireScare(i){if(scareBusy)return;scareBusy=true;try{await SCARES[i%SCARES.length]()}finally{hide();scareBusy=false}}
