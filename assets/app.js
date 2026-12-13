"use strict";
const menu=document.querySelector('.menu-toggle'),nav=document.getElementById('nav');
function closeMenu(){menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation');nav.classList.remove('open');}
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='false';menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');nav.classList.toggle('open',open);});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
const search=document.getElementById('feed-search');let category='all';
function renderFeed(){let n=0;const q=search.value.trim().toLowerCase();document.querySelectorAll('.feed-card').forEach(card=>{const show=(category==='all'||category===card.dataset.topic)&&(card.textContent+' '+card.dataset.search).toLowerCase().includes(q);card.hidden=!show;if(show)n++;});document.getElementById('feed-status').textContent='Showing '+n+' of 6 information cards.';document.getElementById('feed-empty').hidden=n!==0;}
document.querySelectorAll('[data-feed]').forEach(button=>button.addEventListener('click',()=>{category=button.dataset.feed;document.querySelectorAll('[data-feed]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});renderFeed();}));
search.addEventListener('input',renderFeed);
document.getElementById('reset-feed').addEventListener('click',()=>{search.value='';document.querySelector('[data-feed="all"]').click();search.focus();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();if(e.key==='/'&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!/input|textarea|select/i.test(document.activeElement.tagName)&&!document.activeElement.isContentEditable){e.preventDefault();search.focus();}});
const groups=[...document.querySelectorAll('.regime-fold')],expand=document.getElementById('expand-functions');
function syncExpand(){const visible=groups.filter(g=>!g.hidden);const all=visible.every(g=>g.open);expand.textContent=all?'Collapse all problem groups':'Expand all problem groups';expand.setAttribute('aria-expanded',String(all));}
document.querySelectorAll('[data-group]').forEach(button=>button.addEventListener('click',()=>{const value=button.dataset.group;document.querySelectorAll('[data-group]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});groups.forEach(g=>{g.hidden=value!=='all'&&g.dataset.regime!==value;if(value!=='all'&&!g.hidden)g.open=true;});document.getElementById('filter-status').textContent=value==='all'?'Showing all 24 problems in five groups.':'Showing '+document.querySelectorAll('.regime-fold:not([hidden]) .function-members span').length+' problems in this group.';syncExpand();}));
expand.addEventListener('click',()=>{const open=expand.getAttribute('aria-expanded')!=='true';groups.filter(g=>!g.hidden).forEach(g=>g.open=open);syncExpand();});
document.getElementById('suite-groups').addEventListener('toggle',syncExpand,true);
document.querySelectorAll('[data-landscape]').forEach(button=>button.addEventListener('click',()=>{const n=button.dataset.landscape;document.querySelectorAll('[data-landscape]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});const img=document.getElementById('landscape-photo');img.src='assets/fig'+n+'.jpg';img.alt=(n==='1'?'First':'Second')+' example of a GNBG-III two-dimensional landscape';document.getElementById('landscape-caption').textContent='Landscape example '+n+' · Supplied GNBG-III illustration';}));
document.querySelectorAll('[data-result]').forEach(button=>button.addEventListener('click',()=>{const winners=button.dataset.result==='winners';document.querySelectorAll('[data-result]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});document.querySelectorAll('.leaderboard tbody tr').forEach(row=>row.hidden=winners&&row.dataset.rank!=='1');document.getElementById('result-status').textContent=winners?'Showing the two joint first-place entries':'Showing all four published entries';}));
if('IntersectionObserver' in window){const obs=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)document.querySelectorAll('#nav a').forEach(a=>a.classList.toggle('current',a.getAttribute('href')==='#'+entry.target.id));}),{rootMargin:'-20% 0px -65% 0px'});document.querySelectorAll('section[id]').forEach(s=>obs.observe(s));}
renderFeed();syncExpand();

const citationButton=document.getElementById('copy-citation');
citationButton.addEventListener('click',async()=>{
 const code=document.querySelector('#citation-bibtex code');
 const status=document.getElementById('citation-status');
 try{
  if(!navigator.clipboard?.writeText)throw new Error('Clipboard unavailable');
  await navigator.clipboard.writeText(code.textContent+'\n');
  citationButton.textContent='Copied';status.textContent='BibTeX copied to clipboard.';
 }catch{
  const selection=window.getSelection(),range=document.createRange();range.selectNodeContents(code);selection.removeAllRanges();selection.addRange(range);
  status.textContent='BibTeX selected. Press Ctrl+C or ⌘C to copy.';
 }
});
