const $=s=>document.querySelector(s), st=$('#stage');
const rnd=(a,b)=>Math.floor(Math.random()*(b-a+1))+a;
const shuf=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
let timers=[];
const clr=()=>{timers.forEach(t=>{if(t&&t.__k)document.removeEventListener('keydown',t.__k);else{clearInterval(t);clearTimeout(t)}});timers=[]};
const T=(f,ms)=>{const t=setTimeout(f,ms);timers.push(t);return t};
const I=(f,ms)=>{const t=setInterval(f,ms);timers.push(t);return t};
const fmt=n=>n.toFixed(1);
// contagem decrescente genérica
function countdown(sec,el,onEnd){const t0=performance.now();return I(()=>{const left=sec-(performance.now()-t0)/1000;el.textContent=fmt(Math.max(0,left));if(left<=0){onEnd()}},50)}

const FIRST={ico:'👆',t:'Aquecimento',d:'Clica <b>50 vezes</b> no botão em menos de <b>10 segundos</b>.',run(c){
  let n=0,run=false;
  st.innerHTML=`<div class="stat"><span id="c">0</span>/50 · <span id="t">10.0</span>s</div><button class="big" id="b">Clica!</button>`;
  $('#b').onclick=()=>{pop();n++;$('#c').textContent=n;if(!run){run=true;countdown(10,$('#t'),()=>c.fail(`Fizeste ${n} cliques. Faltou pouco.`))}if(n>=50)c.done()};
}};

const POOL=[
{ico:'✋',t:'Paciência',d:'Mantém o botão premido durante <b>5 segundos</b>. Sem largar.',run(c){
  st.innerHTML=`<button class="hold" id="h"><i id="f"></i>Segura aqui</button>`;
  const h=$('#h'),f=$('#f');let t0=0,iv;
  const stop=()=>{if(t0){clearInterval(iv);t0=0;f.style.width=0}};
  const start=e=>{e.preventDefault();ac();t0=performance.now();iv=I(()=>{const p=(performance.now()-t0)/5000;f.style.width=Math.min(100,p*100)+'%';if(p>=1){clearInterval(iv);c.done()}},30)};
  h.onmousedown=start;h.ontouchstart=start;['mouseup','mouseleave','touchend','touchcancel'].forEach(ev=>h.addEventListener(ev,stop));
}},
{ico:'🟢',t:'Reflexos',d:'Apanha <b>12 bolinhas verdes</b> antes que fujam.',run(c){
  let n=0,cur=-1;st.innerHTML=`<div class="stat"><span id="c">0</span>/12</div><div class="grid" id="g" style="grid-template-columns:repeat(3,1fr)"></div>`;
  const bs=[];for(let i=0;i<9;i++){const b=document.createElement('button');b.className='mole';$('#g').appendChild(b);bs.push(b)}
  const show=()=>{bs.forEach(b=>b.textContent='');cur=rnd(0,8);bs[cur].textContent='🟢'};
  bs.forEach((b,i)=>b.onclick=()=>{if(i===cur){pop();n++;$('#c').textContent=n;cur=-1;b.textContent='';if(n>=12)c.done()}else bad()});
  I(show,850);show();
}},
{ico:'🔢',t:'Ordem',d:'Clica nos números de <b>1 a 16</b> por ordem. Os números trocam de sítio a cada acerto. Tens 40 segundos.',run(c){
  let n=1;st.innerHTML=`<div class="stat"><span id="t">40.0</span>s</div><div class="grid" id="g" style="grid-template-columns:repeat(4,1fr)"></div>`;
  const draw=()=>{$('#g').innerHTML='';shuf([...Array(16)].map((_,i)=>i+1)).forEach(v=>{const b=document.createElement('button');b.textContent=v;if(v<n){b.classList.add('ok');b.style.visibility='hidden'}b.onclick=()=>{if(v===n){pop();n++;if(n>16)c.done();else draw()}else bad()};$('#g').appendChild(b)})};
  draw();countdown(40,$('#t'),()=>c.fail('Acabou o tempo.'));
}},
{ico:'🧠',t:'Memória',d:'Encontra os <b>8 pares</b>.',run(c){
  const em=['🍎','🐱','🌙','⚽','🎧','🌸','🚀','🍕'];let first=null,lock=false,found=0;
  st.innerHTML=`<div class="grid" id="g" style="grid-template-columns:repeat(4,1fr)"></div>`;
  shuf([...em,...em]).forEach(e=>{const b=document.createElement('button');b.className='c3';b.textContent=e;b.onclick=()=>{if(lock||b.classList.contains('up')||b.classList.contains('done'))return;pop();b.classList.add('up');
    if(!first){first=b;return}
    if(first.textContent===e){first.classList.replace('up','done');b.classList.replace('up','done');first=null;found++;ok();if(found===8)c.done()}
    else{lock=true;const a=first;first=null;T(()=>{a.classList.remove('up');b.classList.remove('up');lock=false},650)}};$('#g').appendChild(b)});
}},
{ico:'⚡',t:'Atenção',d:'Espera que o quadrado fique <b>verde</b> e clica. 5 vezes seguidas, sem clicar cedo.',run(c){
  let n=0,go=false,tm;
  st.innerHTML=`<div class="stat"><span id="c">0</span>/5</div><div class="react" id="r">Espera…</div>`;
  const r=$('#r');
  const arm=()=>{go=false;r.className='react';r.textContent='Espera…';tm=T(()=>{go=true;r.className='react go';r.textContent='AGORA!';tone(440,.12,'square',.12)},rnd(1200,3500))};
  r.onclick=()=>{if(go){n++;$('#c').textContent=n;pop();if(n>=5){c.done();return}arm()}else c.fail('Clicaste cedo demais.')};
  arm();
}},
{ico:'🪂',t:'Gravidade',d:'O botão cai do ecrã. Apanha-o <b>12 vezes</b> antes de ele cair. Se cair, perdes um ponto.',run(c){
  let n=0;st.innerHTML=`<div class="stat"><span id="c">0</span>/12</div><div class="arena" id="A"></div>`;
  const A=$('#A');let b,x,y,v,w,ph;
  const spawn=()=>{if(b)b.remove();b=document.createElement('button');b.className='abs';b.textContent='Apanha-me';A.appendChild(b);x=rnd(10,Math.max(11,A.clientWidth-120));y=-50;v=1.5+n*.35;w=n>3?rnd(0,1)?1:-1:0;ph=Math.random()*6;
    b.onpointerdown=e=>{e.preventDefault();pop();n++;$('#c').textContent=n;if(n>=12){c.done();return}spawn()}};
  spawn();
  I(()=>{if(!b)return;y+=v;v+=.06+n*.004;ph+=.12;const xx=x+w*Math.sin(ph)*40;b.style.left=Math.max(0,Math.min(A.clientWidth-b.offsetWidth,xx))+'px';b.style.top=y+'px';
    if(y>A.clientHeight){bad();n=Math.max(0,n-1);$('#c').textContent=n;spawn()}},16);
}},
{ico:'💾',t:'A guardar',d:'A guardar o teu progresso. Não feches a página.',noStart:true,run(c){
  st.innerHTML=`<div class="ico">💾</div><h2>A guardar o progresso…</h2><p id="lp">0%</p><div class="bar"><i id="lb" style="width:0"></i></div>`;
  let p=0;const iv=I(()=>{p+=p<90?rnd(2,6):p<98?.3:.15;if(p>=99.4){p=99;$('#lb').style.width='99%';$('#lp').textContent='99%…';clearInterval(iv);T(()=>{$('#lp').textContent='Erro. A tentar de novo…';T(()=>c.done(),1800)},4200);return}$('#lb').style.width=p+'%';$('#lp').textContent=Math.floor(p)+'%'},120);
}},
// ---------- 15 novos ----------
{ico:'🎨',t:'Simão diz',d:'Repete a sequência de cores e sons. Vão ser <b>7 rondas</b>.',run(c){
  const cols=['#ff5b6e','#35d49a','#4f8bff','#ffc531'],F=[262,330,392,523];let seq=[],pos=0,lock=true;
  st.innerHTML=`<div class="stat" id="s">Observa…</div><div class="simon">${cols.map(x=>`<div style="background:${x};color:${x}"></div>`).join('')}</div>`;
  const pads=[...document.querySelectorAll('.simon div')];
  const flash=i=>{pads[i].classList.add('lit');tone(F[i],.35,'triangle',.28);T(()=>pads[i].classList.remove('lit'),320)};
  const round=()=>{seq.push(rnd(0,3));pos=0;lock=true;$('#s').textContent=`Ronda ${seq.length}/7 · Observa…`;seq.forEach((v,k)=>T(()=>flash(v),700+k*620));T(()=>{lock=false;$('#s').textContent=`Ronda ${seq.length}/7 · A tua vez`},700+seq.length*620)};
  pads.forEach((p,i)=>p.onclick=()=>{if(lock)return;flash(i);if(i!==seq[pos]){c.fail('Sequência errada.');return}pos++;if(pos===seq.length){if(seq.length===7){c.done();return}lock=true;T(round,800)}});
  round();
}},
{ico:'⌨️',t:'Dactilografia',d:'Escreve a frase <b>exatamente</b> como está em 25 segundos. Colar não funciona.',run(c){
  const ph=['o rato roeu a roupa do rei de roma','três tigres tristes comem trigo em três pratos','a aranha arranha a rã e a rã arranha a aranha'][rnd(0,2)];
  st.innerHTML=`<div class="stat"><span id="t">25.0</span>s</div><p style="font-size:1.15rem;color:var(--ink);font-weight:700">${ph}</p><input type="text" id="i" autocomplete="off" autocapitalize="off" spellcheck="false">`;
  const i=$('#i');i.onpaste=e=>e.preventDefault();i.focus();
  i.oninput=()=>{const v=i.value;i.style.borderColor=ph.startsWith(v)?'var(--mint)':'var(--bad)';if(v===ph)c.done()};
  countdown(25,$('#t'),()=>c.fail('Tempo esgotado.'));
}},
{ico:'➗',t:'Cálculo mental',d:'Responde a <b>6 contas</b> em 50 segundos. Sem calculadora.',run(c){
  const qs=[];for(let k=0;k<6;k++){const a=rnd(6,19),b=rnd(3,12),d=rnd(5,40),t=rnd(0,2);qs.push(t==0?[`${a} × ${b} + ${d}`,a*b+d]:t==1?[`${a*b} − ${d} + ${b}`,a*b-d+b]:[`${a} × ${b} − ${d}`,a*b-d])}
  let q=0;st.innerHTML=`<div class="stat"><span id="t">50.0</span>s · <span id="c">1</span>/6</div><div class="word" id="w"></div><input type="number" id="i" inputmode="numeric"><div style="height:12px"></div><button id="b">Responder</button>`;
  const set=()=>{$('#w').textContent=qs[q][0]+' = ?';$('#i').value='';$('#i').focus()};set();
  const go=()=>{if(parseInt($('#i').value)===qs[q][1]){ok();q++;if(q>=6){c.done();return}$('#c').textContent=q+1;set()}else{c.fail('Resposta errada. Tenta de novo.')}};
  $('#b').onclick=go;$('#i').onkeydown=e=>{if(e.key==='Enter')go()};countdown(50,$('#t'),()=>c.fail('Acabou o tempo.'));
}},
{ico:'🌈',t:'Cores traiçoeiras',d:'Clica na <b>cor da tinta</b>, não no que a palavra diz. Faz <b>8 seguidas</b>.',run(c){
  const N=[['vermelho','#ef4444'],['azul','#3b82f6'],['verde','#16a34a'],['amarelo','#eab308']];let streak=0;
  st.innerHTML=`<div class="stat"><span id="c">0</span>/8</div><div class="word" id="w"></div><div class="cwrap" id="o"></div>`;
  N.forEach((n,i)=>{const b=document.createElement('button');b.className='sec';b.textContent=n[0];b.onclick=()=>{if(i===ink){streak++;pop();$('#c').textContent=streak;if(streak>=8)c.done();else nx()}else{streak=0;$('#c').textContent=0;bad();nx()}};$('#o').appendChild(b)});
  let ink=0;const nx=()=>{const w=rnd(0,3);ink=(w+rnd(1,3))%4;$('#w').textContent=N[w][0];$('#w').style.color=N[ink][1]};nx();
}},
{ico:'🎯',t:'Segue o círculo',d:'Mantém o dedo ou rato <b>premido dentro do círculo</b> em movimento durante 8 segundos acumulados.',run(c){
  st.innerHTML=`<div class="stat"><span id="c">0.0</span>/8.0 s</div><div class="arena" id="A"><div id="o" style="position:absolute;width:76px;height:76px;border-radius:50%;background:radial-gradient(circle,#5b6cff,#7b5bff);box-shadow:0 0 0 8px #5b6cff33"></div></div>`;
  const A=$('#A'),o=$('#o');let px=0,py=0,down=false,prog=0,t=0;
  const pos=e=>{const r=A.getBoundingClientRect();px=e.clientX-r.left;py=e.clientY-r.top};
  A.onpointerdown=e=>{down=true;pos(e);ac()};A.onpointermove=pos;A.onpointerup=A.onpointercancel=()=>down=false;
  const ph=[Math.random()*6,Math.random()*6];
  I(()=>{t+=.016;const W=A.clientWidth-76,H=A.clientHeight-76,sp=1+prog/8*.8;const x=W/2+Math.sin(t*1.3*sp+ph[0])*W/2*.92,y=H/2+Math.cos(t*1.7*sp+ph[1])*H/2*.92;o.style.left=x+'px';o.style.top=y+'px';
    const inside=down&&Math.hypot(px-(x+38),py-(y+38))<44;prog=Math.max(0,prog+(inside?.016:-.024));$('#c').textContent=prog.toFixed(1);o.style.opacity=inside?1:.7;if(prog>=8)c.done()},16);
}},
{ico:'🔴',t:'Vermelho não!',d:'Clica só nas bolinhas <b>verdes</b>. Cada vermelha custa 3 pontos. Faz 15 pontos em 30 segundos.',run(c){
  let n=0;st.innerHTML=`<div class="stat"><span id="c">0</span>/15 · <span id="t">30.0</span>s</div><div class="arena" id="A"></div>`;const A=$('#A');
  const spawn=()=>{const b=document.createElement('button');b.className='dot';const g=Math.random()<.62;b.style.background=g?'#2fd1a5':'#ff5b6e';b.style.left=rnd(4,Math.max(5,A.clientWidth-60))+'px';b.style.top=rnd(4,A.clientHeight-60)+'px';
    b.onpointerdown=e=>{e.preventDefault();if(g){pop();n++}else{bad();n=Math.max(0,n-3)}$('#c').textContent=n;b.remove();if(n>=15)c.done()};A.appendChild(b);T(()=>b.remove(),rnd(900,1400))};
  I(spawn,520);countdown(30,$('#t'),()=>c.fail('Acabou o tempo.'));
}},
{ico:'🐱',t:'Conta os gatos',d:'Vão aparecer vários bichos. Conta quantos <b>gatos 🐱</b> viste.',run(c){
  const k=rnd(5,9),total=22;let ev=[...Array(k).fill('🐱'),...Array(total-k).fill(0).map(()=>['🐶','🐭','🐰','🐻'][rnd(0,3)])];ev=shuf(ev);
  st.innerHTML=`<div class="stat">Observa com atenção…</div><div class="arena" id="A"></div>`;const A=$('#A');
  ev.forEach((e,i)=>T(()=>{const s=document.createElement('div');s.className='fly';s.style.fontSize='2.6rem';s.textContent=e;s.style.left=rnd(10,Math.max(11,A.clientWidth-60))+'px';s.style.top=rnd(10,A.clientHeight-60)+'px';A.appendChild(s);tick();T(()=>s.remove(),450)},600+i*340));
  T(()=>{st.innerHTML=`<h2>Quantos gatos 🐱 viste?</h2><input type="number" id="i" inputmode="numeric"><div style="height:12px"></div><button id="b">Confirmar</button>`;$('#i').focus();const go=()=>parseInt($('#i').value)===k?c.done():c.fail(`Eram ${k} gatos.`);$('#b').onclick=go;$('#i').onkeydown=e=>{if(e.key==='Enter')go()}},600+ev.length*340+700);
}},
{ico:'🔍',t:'O diferente',d:'Encontra o emoji <b>diferente</b>. 5 rondas, 9 segundos cada.',run(c){
  const pairs=[['😀','😃'],['🔵','🟣'],['🐶','🐕'],['⭐','🌟'],['🍊','🍑'],['🌑','🌚'],['😊','☺️']];let r=0;
  const round=()=>{clr();const [a,b]=pairs[rnd(0,pairs.length-1)],n=7,odd=rnd(0,n*n-1);
    st.innerHTML=`<div class="stat">Ronda ${r+1}/5 · <span id="t">9.0</span>s</div><div class="grid" id="g" style="grid-template-columns:repeat(${n},1fr);gap:3px"></div>`;
    for(let i=0;i<n*n;i++){const x=document.createElement('button');x.textContent=i===odd?b:a;x.style.fontSize='1.1rem';x.style.borderRadius='8px';x.onclick=()=>{if(i===odd){pop();r++;if(r>=5)c.done();else round()}else c.fail('Esse não era.')};$('#g').appendChild(x)}
    countdown(9,$('#t'),()=>c.fail('Acabou o tempo.'))};round();
}},
{ico:'🐍',t:'Cobra',d:'Come <b>8 maçãs</b> 🍎 sem bater nas paredes nem em ti. Usa as setas (ou desliza o dedo).',run(c){
  const N=13,S=22;st.innerHTML=`<div class="stat"><span id="c">0</span>/8</div><canvas id="cv" width="${N*S}" height="${N*S}" style="background:#eef0fb;border-radius:14px;max-width:100%;touch-action:none"></canvas><div class="cwrap" style="max-width:240px;margin:12px auto 0;grid-template-columns:repeat(3,1fr)"><span></span><button class="sec" data-d="0,-1">▲</button><span></span><button class="sec" data-d="-1,0">◀</button><button class="sec" data-d="0,1">▼</button><button class="sec" data-d="1,0">▶</button></div>`;
  const cv=$('#cv'),x=cv.getContext('2d');let sn=[[6,6],[5,6],[4,6]],d=[1,0],nd=[1,0],ap=null,n=0;
  const place=()=>{do{ap=[rnd(0,N-1),rnd(0,N-1)]}while(sn.some(p=>p[0]===ap[0]&&p[1]===ap[1]))};place();
  const set=v=>{if(v[0]!==-d[0]||v[1]!==-d[1])nd=v};
  document.querySelectorAll('[data-d]').forEach(b=>b.onpointerdown=()=>set(b.dataset.d.split(',').map(Number)));
  const key=e=>{const m={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];if(m){e.preventDefault();set(m)}};document.addEventListener('keydown',key);timers.push({__k:key});
  let sx,sy;cv.ontouchstart=e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY};cv.ontouchend=e=>{const t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;if(Math.abs(dx)>Math.abs(dy))set([Math.sign(dx),0]);else set([0,Math.sign(dy)])};
  const draw=()=>{x.clearRect(0,0,N*S,N*S);x.font=S-3+'px serif';x.fillText('🍎',ap[0]*S,ap[1]*S+S-4);sn.forEach((p,i)=>{x.fillStyle=i?'#2fd1a5':'#14a37a';x.beginPath();x.roundRect(p[0]*S+1,p[1]*S+1,S-2,S-2,6);x.fill()})};
  I(()=>{d=nd;const h=[sn[0][0]+d[0],sn[0][1]+d[1]];if(h[0]<0||h[1]<0||h[0]>=N||h[1]>=N||sn.some(p=>p[0]===h[0]&&p[1]===h[1])){document.removeEventListener('keydown',key);c.fail('Bateste.');return}
    sn.unshift(h);if(h[0]===ap[0]&&h[1]===ap[1]){n++;$('#c').textContent=n;pop();if(n>=8){document.removeEventListener('keydown',key);c.done();return}place()}else sn.pop();draw()},150);draw();
}},
{ico:'🔤',t:'Anagramas',d:'As letras estão baralhadas. Descobre <b>4 palavras</b> em 70 segundos.',run(c){
  const W=['janela','chocolate','borboleta','computador','telemovel','elefante','biblioteca','amizade','paisagem','guitarra','montanha','sorvete'];
  const ws=shuf(W).slice(0,4);let k=0;const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
  const sc=w=>{let r;do{r=shuf(w.split('')).join('')}while(r===w);return r.toUpperCase().split('').join(' ')};
  st.innerHTML=`<div class="stat"><span id="t">70.0</span>s · <span id="c">1</span>/4</div><div class="word" id="w" style="font-size:1.9rem;letter-spacing:.05em"></div><input type="text" id="i" autocomplete="off" autocapitalize="off" spellcheck="false"><div style="height:12px"></div><button id="b">Confirmar</button>`;
  const set=()=>{$('#w').textContent=sc(ws[k]);$('#i').value='';$('#i').focus()};set();
  const go=()=>{if(norm($('#i').value)===ws[k]){ok();k++;if(k>=4){c.done();return}$('#c').textContent=k+1;set()}else{bad();$('#i').style.borderColor='var(--bad)'}};
  $('#b').onclick=go;$('#i').onkeydown=e=>{if(e.key==='Enter')go()};countdown(70,$('#t'),()=>c.fail('Acabou o tempo.'));
}},
{ico:'🎯',t:'Alvo',d:'Acerta no alvo <b>12 vezes</b> em 25 segundos. Ele encolhe e salta. Falhar custa um ponto.',run(c){
  let n=0;st.innerHTML=`<div class="stat"><span id="c">0</span>/12 · <span id="t">25.0</span>s</div><div class="arena" id="A"></div>`;const A=$('#A');let tg;
  const mk=()=>{if(tg)tg.remove();const sz=Math.max(26,70-n*4);tg=document.createElement('button');tg.className='dot';tg.style.cssText=`width:${sz}px;height:${sz}px;background:radial-gradient(circle,#ff5b6e 0 25%,#fff 25% 50%,#ff5b6e 50% 75%,#fff 75%);box-shadow:0 0 0 2px #ff5b6e;left:${rnd(2,Math.max(3,A.clientWidth-sz-2))}px;top:${rnd(2,A.clientHeight-sz-2)}px`;
    tg.onpointerdown=e=>{e.preventDefault();e.stopPropagation();pop();n++;$('#c').textContent=n;if(n>=12){c.done();return}mk()};A.appendChild(tg)};
  A.onpointerdown=()=>{bad();n=Math.max(0,n-1);$('#c').textContent=n};mk();I(mk,Math.max(700,1200-n*40));countdown(25,$('#t'),()=>c.fail('Acabou o tempo.'));
}},
{ico:'🎹',t:'Piano',d:'Toca só nas teclas <b>pretas</b>, de baixo para cima. 25 teclas. Vai acelerando.',run(c){
  st.innerHTML=`<div class="stat"><span id="c">0</span>/25</div><div class="piano" id="P"></div>`;
  const P=$('#P'),H=95,rows=[];let hit=0,spawned=0,speed=2.2,off=0;
  for(let k=1;k<=4;k++){const d=document.createElement('div');d.className='col';d.style.left=(k-1)*25+'%';P.appendChild(d)}
  const spawn=()=>{const col=rnd(0,3),el=document.createElement('div');el.className='t';el.style.left=col*25+'%';P.appendChild(el);rows.push({col,y:-H,el,hit:false});spawned++};
  P.onpointerdown=e=>{e.preventDefault();const r=P.getBoundingClientRect(),col=Math.floor((e.clientX-r.left)/r.width*4);const row=rows.find(x=>!x.hit);if(!row)return;if(row.col===col){row.hit=true;row.el.classList.add('h');hit++;tone(262*Math.pow(2,col/4),.2,'triangle',.25);$('#c').textContent=hit;speed+=.07;if(hit>=25)c.done()}else c.fail('Tecla errada.')};
  spawn();
  I(()=>{rows.forEach(r=>{r.y+=speed;r.el.style.top=r.y+'px'});const last=rows[rows.length-1];if(spawned<25&&last.y>=0)spawn();const f=rows.find(x=>!x.hit);if(f&&f.y>P.clientHeight)c.fail('Deixaste cair uma tecla.')},16);
}},
{ico:'🎲',t:'Adivinha o número',d:'Estou a pensar num número entre <b>1 e 100</b>. Tens 7 tentativas.',run(c){
  const s=rnd(1,100);let left=7;st.innerHTML=`<div class="stat">Tentativas: <span id="c">7</span></div><p id="h">Faz o teu palpite.</p><input type="number" id="i" inputmode="numeric"><div style="height:12px"></div><button id="b">Tentar</button>`;
  const go=()=>{const v=parseInt($('#i').value);if(isNaN(v))return;left--;$('#c').textContent=left;if(v===s){c.done();return}if(left<=0){c.fail(`Era o ${s}.`);return}$('#h').textContent=v<s?'Mais alto ⬆️':'Mais baixo ⬇️';$('#i').value='';$('#i').focus();tick()};
  $('#b').onclick=go;$('#i').onkeydown=e=>{if(e.key==='Enter')go()};$('#i').focus();
}},
{ico:'🪰',t:'Moscas',d:'Apanha <b>15 moscas</b> em 25 segundos. Elas são rápidas.',run(c){
  let n=0;st.innerHTML=`<div class="stat"><span id="c">0</span>/15 · <span id="t">25.0</span>s</div><div class="arena" id="A"></div>`;const A=$('#A'),fl=[];
  const add=()=>{const e=document.createElement('div');e.className='fly';e.textContent='🪰';A.appendChild(e);const o={e,x:rnd(0,200),y:rnd(0,200),vx:(Math.random()-.5)*7,vy:(Math.random()-.5)*7};e.onpointerdown=ev=>{ev.preventDefault();pop();n++;$('#c').textContent=n;e.remove();fl.splice(fl.indexOf(o),1);if(n>=15)c.done();else add()};fl.push(o)};
  for(let i=0;i<5;i++)add();
  I(()=>{fl.forEach(o=>{if(Math.random()<.04){o.vx=(Math.random()-.5)*9;o.vy=(Math.random()-.5)*9}o.x+=o.vx;o.y+=o.vy;if(o.x<0||o.x>A.clientWidth-36)o.vx*=-1;if(o.y<0||o.y>A.clientHeight-36)o.vy*=-1;o.e.style.left=o.x+'px';o.e.style.top=o.y+'px'})},16);
  countdown(25,$('#t'),()=>c.fail('Fugiram todas.'));
}},
{ico:'⏱️',t:'Relógio invisível',d:'O cronómetro vai desaparecer. Clica em <b>Parar</b> quando achares que passaram exatamente <b>7 segundos</b> (margem de 0,4 s). Precisas de acertar 3 vezes.',run(c){
  let hits=0,t0=0,running=false;
  st.innerHTML=`<div class="stat"><span id="c">0</span>/3 certos</div><div class="word" id="w">0.00</div><button id="b">Começar</button><p id="m" style="margin-top:14px"></p>`;
  let iv;const b=$('#b');
  b.onclick=()=>{ac();if(!running){running=true;t0=performance.now();b.textContent='Parar';$('#m').textContent='';$('#w').style.visibility='visible';iv=I(()=>{const s=(performance.now()-t0)/1000;$('#w').textContent=s.toFixed(2);if(s>1.5)$('#w').style.visibility='hidden'},30)}
    else{running=false;clearInterval(iv);const s=(performance.now()-t0)/1000;$('#w').style.visibility='visible';$('#w').textContent=s.toFixed(2);b.textContent='Começar';if(Math.abs(s-7)<=.4){hits++;ok();$('#c').textContent=hits;$('#m').textContent='Boa!';if(hits>=3)c.done()}else{bad();$('#m').textContent=s<7?'Cedo demais. Tenta outra vez.':'Tarde demais. Tenta outra vez.'}}};
}},
{ico:'🔦',t:'Lanterna',d:'Está tudo escuro. Move o dedo ou rato para iluminar e encontra a <b>estrela ⭐</b>. 3 vezes.',run(c){
  let n=0;st.innerHTML=`<div class="stat"><span id="c">0</span>/3</div><div class="arena" id="A" style="height:340px;background:#e9ebfa"><div id="s" class="fly" style="font-size:2.2rem">⭐</div><div class="dark" id="D"></div></div>`;
  const A=$('#A'),s=$('#s'),D=$('#D');const place=()=>{s.style.left=rnd(10,A.clientWidth-50)+'px';s.style.top=rnd(10,A.clientHeight-50)+'px'};place();
  const light=(x,y)=>{D.style.background=`radial-gradient(circle 62px at ${x}px ${y}px,transparent 0,#0b0b1a 100%)`};light(-200,-200);D.style.background='#0b0b1a';
  A.onpointermove=e=>{const r=A.getBoundingClientRect();light(e.clientX-r.left,e.clientY-r.top)};A.onpointerdown=A.onpointermove;
  s.onpointerdown=e=>{e.preventDefault();e.stopPropagation();pop();n++;$('#c').textContent=n;if(n>=3)c.done();else place()};
}},
{ico:'🚦',t:'Não sou um robô',d:'Seleciona todos os quadrados com o objeto pedido. 3 rondas.',run(c){
  const sets=[['semáforos','🚦',['🚥','🚧','🛑','🛣️']],['bicicletas','🚲',['🛵','🛴','🏍️','🚜']],['árvores','🌳',['🌵','🌴','🍄','🌿']],['carros','🚗',['🚕','🚌','🚚','🛺']]];let r=0;
  const round=()=>{const [nome,t,d]=sets[rnd(0,sets.length-1)];const k=rnd(3,5),cells=shuf([...Array(k).fill(t),...Array(9-k).fill(0).map(()=>d[rnd(0,3)])]);const sel=new Set();
    st.innerHTML=`<div class="stat">Ronda ${r+1}/3</div><p>Seleciona todos os <b>${nome}</b> ${t}</p><div class="grid" id="g" style="grid-template-columns:repeat(3,1fr);max-width:300px"></div><button id="b">Verificar</button>`;
    cells.forEach((e,i)=>{const b=document.createElement('button');b.textContent=e;b.style.fontSize='1.8rem';b.onclick=()=>{pop();sel.has(i)?sel.delete(i):sel.add(i);b.classList.toggle('sel')};$('#g').appendChild(b)});
    $('#b').onclick=()=>{const good=cells.every((e,i)=>(e===t)===sel.has(i));if(good){ok();r++;if(r>=3)c.done();else round()}else c.fail('Não foi desta. Os robôs também enganam.')}};round();
}}
];
