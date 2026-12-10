(()=>{
const segs=[...document.querySelectorAll('.seg')];
const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){segs.forEach(s=>s.classList.toggle('on',s.dataset.z===e.target.dataset.name))}})},{rootMargin:'-45% 0px -50% 0px'});
document.querySelectorAll('.zone').forEach(z=>io.observe(z));
function show(id,scroll){const c=document.getElementById(id);if(!c)return;const z=c.closest('.zone');
  z.querySelectorAll('.sc').forEach(x=>x.classList.toggle('on',x===c));
  z.querySelectorAll('.pill').forEach(p=>{const on=p.dataset.p===id;p.classList.toggle('on',on);p.setAttribute('aria-pressed',on)});
  z.querySelectorAll('.hot').forEach(h=>h.classList.toggle('on',h.dataset.p===id));
  if(scroll)requestAnimationFrame(()=>{const s=z.querySelector('.scs');window.scrollTo({top:s.getBoundingClientRect().top+scrollY-70,behavior:'smooth'})});}
document.querySelectorAll('.pill').forEach(p=>p.addEventListener('click',()=>show(p.dataset.p,false)));
document.addEventListener('click',e=>{const a=e.target.closest('a.pref');if(!a)return;const id=a.getAttribute('href').slice(1);const c=document.getElementById(id);if(c&&c.classList.contains('sc')){e.preventDefault();show(id,true)}});
document.querySelectorAll('.hot').forEach(h=>h.addEventListener('click',()=>show(h.dataset.p,true)));
document.querySelectorAll('.zone').forEach(z=>{const c=z.querySelector('.sc.on');if(c)show(c.id,false)});
document.querySelectorAll('.cmp').forEach(c=>{
  const card=c.closest('.sc'),img=card.querySelector('.cimg');
  c.querySelectorAll('.ck').forEach(b=>b.addEventListener('click',()=>{
    const i=+b.dataset.i;c.querySelectorAll('.ck').forEach((x,j)=>x.classList.toggle('on',j===i));
    c.querySelectorAll('.pane').forEach((p,j)=>{p.classList.toggle('on',j===i);if(j===i&&img)img.src=p.dataset.src});
  }));
});
const lb=document.querySelector('.lb'),li=lb.querySelector('img');
document.addEventListener('click',e=>{const im=e.target.closest('img[data-zoom]');if(im){li.src=im.src;lb.hidden=false}});
lb.onclick=()=>lb.hidden=true;document.addEventListener('keydown',e=>{if(e.key==='Escape')lb.hidden=true});
})();
