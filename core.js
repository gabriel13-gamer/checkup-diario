const FX=document.getElementById('fx'),fctx=FX.getContext('2d');
const setProg=(p,t)=>{const a=document.getElementById('prog'),b=document.getElementById('step');if(a)a.style.width=p+'%';if(b&&t!=null)b.textContent=t};
function confetti(){FX.width=innerWidth;FX.height=innerHeight;const P=[...Array(70)].map(()=>({x:innerWidth/2,y:innerHeight*.45,vx:(Math.random()-.5)*12,vy:-Math.random()*11-3,c:`hsl(${Math.random()*360},85%,60%)`,s:5+Math.random()*5,r:Math.random()*6}));let f=0;
  (function a(){fctx.clearRect(0,0,FX.width,FX.height);P.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.35;p.r+=.2;fctx.save();fctx.translate(p.x,p.y);fctx.rotate(p.r);fctx.fillStyle=p.c;fctx.fillRect(-p.s/2,-p.s/2,p.s,p.s*.6);fctx.restore()});if(++f<80)requestAnimationFrame(a);else fctx.clearRect(0,0,FX.width,FX.height)})()}
function intro(g,go){st.innerHTML=`<div class="ico">${g.ico}</div><h2>${g.t}</h2><p>${g.d}</p><button id="go">${g.noStart?'Continuar':'Começar'}</button>`;$('#go').onclick=()=>{ac();pop();go()}}
const normTxt=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,'').replace(/\s+/g,' ').trim();
const usedElogios=()=>JSON.parse(localStorage.getItem('elogios')||'[]');
function elogio(g,after){hideSkip();
  st.innerHTML=`<div class="ico">😁</div><h2>Diz uma coisa boa de mim:</h2><p>Para saltares este nível.</p><textarea id="ans" rows="3" placeholder="Escreve aqui…"></textarea><p id="em" style="color:var(--bad);margin:10px 0 0;min-height:1.4em"></p><button id="cs">Enviar</button>`;
  $('#ans').focus();
  $('#cs').onclick=async()=>{const v=$('#ans').value.trim(),n=normTxt(v),u=usedElogios();
    if(v.length<4){$('#em').textContent='Escreve um bocadinho mais.';bad();return}
    if(u.includes(n)){$('#em').textContent='Essa já disseste! Diz outra coisa boa.';bad();return}
    $('#cs').disabled=true;$('#cs').textContent='A enviar…';u.push(n);localStorage.setItem('elogios',JSON.stringify(u));
    await guardar(v,{tipo:'elogio',nivel:g.t});ok();after()}
}
const hideSkip=()=>{const b=document.getElementById('skipb');if(b)b.classList.add('hide')};
function play(g,after0){
  const after=()=>{hideSkip();after0()};g._f=0;
  const sb=document.getElementById('skipb');if(sb){sb.classList.remove('hide');sb.onclick=()=>{clr();ac();pop();elogio(g,after)}}
  const start=()=>{clr();const c={done(){clr();ok();confetti();T(after,700)},fail(m){clr();bad();g._f++;
    st.innerHTML=`<div class="ico">😬</div><h2>Ups</h2><p>${m}</p><button id="rt">Tentar outra vez</button>${g._f>=5?'<div style="height:10px"></div><button id="sk" class="sec">Skip</button>':''}`;
    $('#rt').onclick=()=>{ac();pop();start()};const sk=$('#sk');if(sk)sk.onclick=()=>{ac();pop();elogio(g,after)}}};g.run(c)};
  intro(g,start)}
function final(test){hideSkip();setProg(100,'Concluído');
  st.innerHTML=`<h1>Parabéns...</h1><p>O teu prémio é...</p><div class="prize" id="pz"></div>`;
  ac();for(let i=0;i<64;i++){noise(.06,.1+i*.007,i*.075,['highpass',1200])}tone(80,4.8,'sine',.3,0,50);
  T(()=>{fanfare();confetti();$('#pz').textContent='🥁';
    T(()=>{$('#pz').textContent='';st.innerHTML+=`<div id="type"></div><div id="resp" class="hide"><textarea id="ans" rows="4" placeholder="Escreve aqui…"></textarea><div style="height:12px"></div><button id="send">Enviar</button></div>`;
      const txt='Correu bem o teu dia?',el=$('#type');let i=0;
      const iv=I(()=>{el.textContent=txt.slice(0,++i);tone(1200+rnd(0,300),.03,'square',.04);if(i>=txt.length){clearInterval(iv);T(()=>{$('#resp').classList.remove('hide');$('#ans').focus()},400)}},110);
      $('#send').onclick=async()=>{const v=$('#ans').value.trim();if(!v)return;$('#send').disabled=true;$('#send').textContent='A enviar…';if(!test)await guardar(v);ok();espera(test)}},900)},4900);
}
function espera(test){
  st.innerHTML=`<div class="esp" id="e"></div><div id="hz" class="hide"><div class="horse" id="hs">🐴</div><div><span class="bubble" id="bb">Clica em mim</span></div></div>`;
  const w='ESPERA!';let i=0;const e=$('#e');
  const iv=I(()=>{e.textContent=w.slice(0,++i);tone(180+i*40,.12,'square',.2);noise(.05,.4,0,['lowpass',600]);if(i>=w.length){clearInterval(iv);T(()=>{whoosh();$('#hz').classList.remove('hide');tone(300,.2,'triangle',.2,0,600)},700)}},320);
  $('#hs').onclick=()=>{if($('#hs').dataset.d)return;$('#hs').dataset.d=1;neigh();$('#hs').classList.add('jump');$('#bb').textContent='Iiiiihihihihi!';confetti();
    T(()=>{st.innerHTML=`<div class="ico">💌</div><h1>Obrigado</h1><p>A tua resposta foi guardada. Até amanhã.</p>`;if(!test)T(()=>fireScare(rnd(0,8)),3500)},2600)};
}
