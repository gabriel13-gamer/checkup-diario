const API='https://api.restful-api.dev/objects/ff808181a2289a8e01a25283799847f8';
const NAME='checkup-diario';
async function lerTudo(){const r=await fetch(API,{cache:'no-store'});const j=await r.json();return (j.data&&j.data.respostas)||[]}
async function guardar(txt,extra={}){
  const item={t:new Date().toISOString(),r:txt,...extra};
  try{
    for(let i=0;i<3;i++){
      const lista=await lerTudo();lista.push(item);
      const r=await fetch(API,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:NAME,data:{respostas:lista}})});
      if(r.ok){const c=await lerTudo();if(c.some(x=>x.t===item.t))return true}
    }
  }catch(e){}
  const q=JSON.parse(localStorage.getItem('pend')||'[]');q.push(item);localStorage.setItem('pend',JSON.stringify(q));return false;
}
