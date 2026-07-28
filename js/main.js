// nav toggle
document.querySelector('.navtoggle')?.addEventListener('click',()=>{
  document.querySelector('.navlinks')?.classList.toggle('open');
});
// scroll reveal
const io=new IntersectionObserver((es)=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}})},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
