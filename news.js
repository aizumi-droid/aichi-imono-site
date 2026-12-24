(()=>{
 const feed=document.querySelector('.feed');
 const params=new URLSearchParams(location.search);
 const links=[...document.links].filter(a=>a.origin===location.origin&&a.pathname.endsWith('/news.html'));
 if(!feed){
  for(const a of links){
   const to=new URL(a.href);
   for(const k of ['category','page'])if(params.has(k))to.searchParams.set(k,params.get(k));
   if(a.classList.contains('return'))to.hash='feed';
   a.href=to.href;
  }
  return;
 }
 const tabs=[...feed.querySelectorAll('.filters button')];
 const groups=[...feed.querySelectorAll('.groupNews')];
 const entries=[...feed.querySelectorAll('.itemList li')];
 const controls=feed.querySelector('.pager');
 const limit=10;
 let category=tabs.some(t=>t.dataset.category===params.get('category'))?params.get('category'):'';
 let page=Number.parseInt(params.get('page'),10)||1;
 function show(move=false){
  const list=entries.filter(el=>!category||el.dataset.category===category);
  const pages=Math.max(1,Math.ceil(list.length/limit));
  page=Math.min(Math.max(1,page),pages);
  const shown=new Set(list.slice((page-1)*limit,page*limit));
  const current=new URL(location.href);
  if(category)current.searchParams.set('category',category);else current.searchParams.delete('category');
  if(page!==1)current.searchParams.set('page',page);else current.searchParams.delete('page');
  if(preview)current.searchParams.set('view','sp');
  history.replaceState(null,'',current);
  for(const tab of tabs)tab.setAttribute('aria-pressed',String(tab.dataset.category===category));
  for(const el of entries){
   el.hidden=!shown.has(el);
   if(!el.hidden)el.querySelector('a').search=current.search;
  }
  for(const g of groups)g.hidden=!g.querySelector('li:not([hidden])');
  feed.querySelector('.total b').textContent=list.length;
  controls.hidden=pages===1;
  controls.querySelector('span').textContent=page+' / '+pages;
  controls.querySelector('.previous').disabled=page===1;
  controls.querySelector('.next').disabled=page===pages;
  if(move){
   const first=feed.querySelector('li:not([hidden]) a');
   if(first)first.focus({preventScroll:true});
   feed.scrollIntoView({block:'start'});
  }
 }
 tabs.forEach(t=>t.addEventListener('click',()=>{category=t.dataset.category;page=1;show()}));
 controls.querySelector('.previous').addEventListener('click',()=>{page--;show(true)});
 controls.querySelector('.next').addEventListener('click',()=>{page++;show(true)});
 show();
})();
