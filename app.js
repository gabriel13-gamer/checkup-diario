let step=-1,order=[],scarePlan={};
const FX=document.getElementById('fx'),fctx=FX.getContext('2d');
function confetti(){FX.width=innerWidth;FX.height=innerHeight;const P=[...Array(70)].map(()=>({x:innerWidth/2,y:innerHeight*.45,vx:(Math.random()-.5)*12,vy:-Math.random()*11-3,c:`hsl(${Math.random()*360},85%,60%)`,s:5+Math.random()*5,r:Math.random()*6}));let f=0;
  (function a(){fctx.clearRect(0,0,FX.width,FX.height);P.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.35;p.r+=.2;fctx.save();fctx.translate(p.x,p.y);fctx.rotate(p.r);fctx.fillStyle=p.c;fctx.fillRect(-p.s/2,-p.s/2,p.s,p.s*.6);fctx.restore()});if(++f<80)requestAnimationFrame(a);else fctx.clearRect(0,0,FX.width,FX.height)})()}
function intro(g,go){st.innerHTML=`<div class="ico">${g.ico}</div><h2>${g.t}</h2><p>${g.d}</p><button id="go">${g.noStart?'Continuar':'Começar'}</button>`;$('#go').onclick=()=>{ac();pop();go()}}
function play(g){
  const start=()=>{clr();const c={done(){clr();ok();confetti();T(next,700)},fail(m){clr();bad();st.innerHTML=`<div class="ico">😬</div><h2>Ups</h2><p>${m}</p><button id="rt">Tentar outra vez</button>`;$('#rt').onclick=()=>{ac();pop();start()}}};g.run(c)};
  intro(g,start)}
const TOTAL=()=>order.length;
function next(){clr();step++;
  $('#prog').style.width=(step/(TOTAL()+1)*100)+'%';$('#step').textContent=step<TOTAL()?`Desafio ${step+1} de ${TOTAL()}`:'Quase lá';
  if(scarePlan[step]!==undefined){const k=scarePlan[step];setTimeout(()=>fireScare(k),rnd(2500,9000))}
  if(step<TOTAL())play(order[step]);else final();
}
function final(){$('#prog').style.width='100%';$('#step').textContent='Concluído';
  st.innerHTML=`<h1>Parabéns...</h1><p>O teu prémio é...</p><div class="prize" id="pz"></div>`;
  ac();for(let i=0;i<64;i++){noise(.06,.1+i*.007,i*.075,['highpass',1200])}tone(80,4.8,'sine',.3,0,50);
  T(()=>{fanfare();confetti();$('#pz').textContent='🥁';
    T(()=>{$('#pz').textContent='';st.innerHTML+=`<div id="type"></div><div id="resp" class="hide"><textarea id="ans" rows="4" placeholder="Escreve aqui…"></textarea><div style="height:12px"></div><button id="send">Enviar</button></div>`;
      const txt='Correu bem o teu dia?',el=$('#type');let i=0;
      const iv=I(()=>{el.textContent=txt.slice(0,++i);tone(1200+rnd(0,300),.03,'square',.04);if(i>=txt.length){clearInterval(iv);T(()=>{$('#resp').classList.remove('hide');$('#ans').focus()},400)}},110);
      $('#send').onclick=async()=>{const v=$('#ans').value.trim();if(!v)return;$('#send').disabled=true;$('#send').textContent='A enviar…';await guardar(v);ok();
        st.innerHTML='<div class="ico">💌</div><h1>Obrigado</h1><p>A tua resposta foi guardada. Até amanhã.</p>';
        setTimeout(()=>fireScare(0),3500)}},900)},4900);
}
// arranque
order=[FIRST,...shuf(POOL)];
// sustos espaçados: um a cada 3-4 desafios, nunca seguidos
{let s=2,k=0,ks=shuf([0,1,2,3,4,5,6]);while(s<order.length){scarePlan[s]=ks[k++%ks.length];s+=rnd(3,4)}}
next();
