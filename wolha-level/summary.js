(()=>{
const T=[['intent','기획 의도'],['map','레벨 전체'],['pacing','레벨 완급'],['principle','설계 원칙'],['enemy','적 종류']];
const zones=[...document.querySelectorAll('.zone')].map(z=>[z.id,z.dataset.name]);
const seq=[...T,...zones,['sum','정리']].map(([id,n])=>({el:document.getElementById(id),n})).filter(x=>x.el);
// 떠 있는 다음 버튼
const fb=document.createElement('button');fb.className='fnext hide';fb.type='button';document.body.appendChild(fb);
const bar=document.querySelector('.rbar');
let cur=-1;
function update(){
  const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;
  bar&&bar.style.setProperty('--p',h>0?(y/h).toFixed(4):0);
  document.body.classList.toggle('scrolled',y>40);
  const line=innerHeight*.4;let c=-1;
  seq.forEach((s,i)=>{if(s.el.getBoundingClientRect().top<=line)c=i});
  if(c!==cur){cur=c;
    const nx=seq[c+1];
    if(c<0){fb.classList.add('hide')}
    else{fb.classList.remove('hide');
      fb.innerHTML=nx?'<small>다음</small><b>'+nx.n+'</b><i aria-hidden="true">↓</i>':'<b>맨 위로</b><i aria-hidden="true">↑</i>';}
  }
}
fb.addEventListener('click',()=>{const nx=seq[cur+1];const t=nx?nx.el.getBoundingClientRect().top+scrollY-60:0;scrollTo({top:t,behavior:'smooth'})});
addEventListener('scroll',update,{passive:true});addEventListener('resize',update);update();
// 다음 장면 버튼
document.querySelectorAll('button.snext').forEach(b=>b.addEventListener('click',()=>{const p=b.closest('.zone').querySelector('.pill[data-p="'+b.dataset.p+'"]');if(p){p.click();const s=b.closest('.zone').querySelector('.scs');scrollTo({top:s.getBoundingClientRect().top+scrollY-70,behavior:'smooth'})}}));
// 등장 효과
const rv=[...document.querySelectorAll('.blk,.zone')];rv.forEach(e=>e.classList.add('rv'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -10% 0px'});
rv.forEach(e=>io.observe(e));
})();
