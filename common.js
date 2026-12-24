'use strict';
const preview = new URLSearchParams(location.search).get('view') === 'sp' || location.hash === '#sp';
(() => {
 const mobile = matchMedia('(max-width:760px)');
 const trigger = document.querySelector('.menu');
 const panel = document.querySelector('.overlay');
 const close = panel.querySelector('.close');
 const top = document.getElementById('top');
 const resize = () => document.body.classList.toggle('sp', mobile.matches || preview);
 resize();
 mobile.addEventListener('change',resize);
 if (preview) {
  for (const a of document.links) {
   if (a.origin !== location.origin || a.getAttribute('href').startsWith('#')) continue;
   const dest = new URL(a.href);
   dest.searchParams.set('view','sp');
   a.href = dest.href;
  }
 }
 function toggle(open, focus=true) {
  trigger.setAttribute('aria-expanded',String(open));
  panel.hidden = !open;
  if (focus) (open ? close : trigger).focus({preventScroll:true});
 }
 trigger.addEventListener('click',()=>toggle(true));
 close.addEventListener('click',()=>toggle(false));
 panel.addEventListener('click',e=>{if(e.target.closest('a')) toggle(false,false)});
 document.addEventListener('click',e=>{
  if(!panel.hidden && !panel.contains(e.target) && !trigger.contains(e.target)) toggle(false,false);
 });
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && !panel.hidden) toggle(false);
 });
 panel.addEventListener('focusout',e=>{
  if(e.relatedTarget && !panel.contains(e.relatedTarget)) toggle(false,false);
 });
 window.addEventListener('pagehide',()=>toggle(false,false));
 document.querySelector('.up').addEventListener('click',()=>{
  top.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
  top.querySelector('header .brand').focus({preventScroll:true});
 });
})();
