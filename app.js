let step=-1,order=[],scarePlan={};
const TOTAL=()=>order.length;
function next(){clr();step++;
  setProg(step/(TOTAL()+1)*100,step<TOTAL()?`Desafio ${step+1} de ${TOTAL()}`:'Quase lá');
  if(scarePlan[step]!==undefined){const k=scarePlan[step];setTimeout(()=>fireScare(k),rnd(2500,9000))}
  if(step<TOTAL())play(order[step],next);else final();
}
order=[FIRST,...shuf(POOL)];
{let s=2,k=0,ks=shuf([0,1,2,3,4,5,6,7,8]);while(s<order.length){scarePlan[s]=ks[k++%ks.length];s+=rnd(3,4)}}
next();
