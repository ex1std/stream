const nav=document.querySelector('#nav');
const menu=document.querySelector('.menu');
function setMenu(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open))}
menu?.addEventListener('click',()=>setMenu(menu.getAttribute('aria-expanded')!=='true'));
nav?.addEventListener('click',()=>setMenu(false));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav?.classList.contains('open')){setMenu(false);menu.focus()}});
for(const button of document.querySelectorAll('[data-filter]')){
 button.addEventListener('click',()=>{
  document.querySelectorAll('[data-filter]').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
  document.querySelectorAll('[data-cat]').forEach(card=>{card.hidden=button.dataset.filter!=='Все'&&card.dataset.cat!==button.dataset.filter});
 });
}
const dialog=document.querySelector('dialog'),form=dialog.querySelector('form'),receipt=document.querySelector('#receipt'),address=document.querySelector('#address'),message=document.querySelector('#message');
let topic='';
for(const button of document.querySelectorAll('[data-topic]')){
 button.addEventListener('click',()=>{topic=button.dataset.topic;dialog.querySelector('.topic').textContent='Тема обращения — '+topic;dialog.showModal()});
}
dialog.querySelectorAll('.close,.dismiss').forEach(button=>button.addEventListener('click',()=>dialog.close()));
dialog.addEventListener('close',()=>{form.reset();address.setCustomValidity('');message.replaceChildren();form.hidden=false;receipt.hidden=true});
address.addEventListener('input',()=>address.setCustomValidity(''));
form.addEventListener('submit',event=>{
 event.preventDefault();
 const value=address.value.trim(), digits=value.replace(/\D/g,'');
 const valid=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)||(/^[\d\s()+-]+$/.test(value)&&digits.length>=7&&digits.length<=15);
 if(!valid){address.setCustomValidity('Укажите телефон с кодом или адрес электронной почты');address.reportValidity();return}
 const items=[['Тема',topic],['Контакт',value],['Страница',document.title.split(' — ')[0]]];
 const comment=form.querySelector('textarea').value.trim();if(comment)items.push(['Комментарий',comment]);
 for(const [key,val] of items){const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=key;dd.textContent=val;message.append(dt,dd)}
 form.hidden=true;receipt.hidden=false;receipt.querySelector('button').focus();
});

const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reducedMotion && 'IntersectionObserver' in window){
 const elements=document.querySelectorAll('.sectionhead,.ways>a,.info>div,.casecard,.expert,.metrics>div,.prices article,.portfolio');
 const observer=new IntersectionObserver(entries=>{
  for(const entry of entries){
   if(entry.isIntersecting){
    entry.target.classList.add('visible');
    observer.unobserve(entry.target);
   }
  }
 },{threshold:.08});
 elements.forEach((element,index)=>{
  element.classList.add('reveal');
  element.style.setProperty('--delay',String(index%3*70)+'ms');
  observer.observe(element);
 });
 let scheduled=false;
 const updateScroll=()=>{
  const length=document.documentElement.scrollHeight-window.innerHeight;
  document.documentElement.style.setProperty('--scroll',String(length>0?window.scrollY/length:0));
  const artwork=document.querySelector('.hero-art');
  if(artwork&&window.innerWidth>680) artwork.style.setProperty('--shift',Math.min(window.scrollY*.08,45)+'px');
  scheduled=false;
 };
 window.addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(updateScroll)}},{passive:true});
 updateScroll();
}
