/* Shared entry/return navigation. Course notes and activity answers are untouched. */
(() => {
  'use strict';
  const caseSelector='a[href*="T-company/T-company.html"],a[href*="pingfanglunyi/pingfang.html"]';
  const jump=document.getElementById('pageJump');
  const knownChapter=url=>url.origin===location.origin&&/\/(chapter3|chapter3-pilot)\.html$/.test(url.pathname);
  if(jump){
    const entry=new URL(location.href),page=entry.searchParams.get('casePage');
    if(page!==null&&[...jump.options].some(o=>o.value===page)){
      jump.value=page;jump.dispatchEvent(new Event('change',{bubbles:true}));
      entry.searchParams.delete('casePage');history.replaceState(history.state,'',entry.href);
    }
    // Attach the exact chapter entry and page to each case link before navigation.
    document.addEventListener('click',event=>{
      const link=event.target.closest(caseSelector);if(!link)return;
      const chapter=new URL(location.href);chapter.searchParams.set('casePage',jump.value);
      const target=new URL(link.href);target.searchParams.set('chapterReturn',chapter.href);link.href=target.href;
    },true);
    return;
  }
  const isAie=document.body.hasAttribute('data-c3-aie');
  if(!isAie&&!document.getElementById('playerArea'))return;
  let target=new URL(location.pathname.includes('/ziliao/')?'../chapter3-pilot.html':'../chapter3.html',location.href);
  const requested=new URLSearchParams(location.search).get('chapterReturn');
  if(requested){try{const candidate=new URL(requested,location.href);if(knownChapter(candidate))target=candidate;}catch{}}
  else if(document.referrer){try{const candidate=new URL(document.referrer);if(knownChapter(candidate))target=candidate;}catch{}}
  if(isAie)document.body.dataset.chapterReturn=target.href;
  const style=document.createElement('style');
  style.textContent=`body{padding-top:42px!important}.c3-case-returnbar{position:fixed;top:0;left:0;right:0;z-index:20000;height:42px;box-sizing:border-box;display:flex;align-items:center;padding:5px 12px;background:rgba(18,30,46,.97);border-bottom:1px solid #ffffff26}.c3-case-returnbar button{font:600 12px/1.2 system-ui,sans-serif!important;padding:6px 11px!important;min-height:30px;border:1px solid #aac8de;border-radius:8px;background:linear-gradient(140deg,#f9fcff,#dbe9f5);color:#173954;cursor:pointer;white-space:nowrap}.c3-case-returnbar button:focus-visible{outline:3px solid #e5b43a;outline-offset:2px}body:has(.c3-case-returnbar) #btn-ch3{display:none!important}@media(max-width:600px){.c3-case-returnbar{padding-inline:8px}}`;
  document.head.append(style);
  const nav=document.createElement('nav');nav.className='c3-case-returnbar';nav.setAttribute('aria-label','Return to chapter');nav.setAttribute('data-bilingual-skip','');
  const button=document.createElement('button');button.type='button';button.lang='en';button.textContent='← Back to Chapter 3';
  button.addEventListener('click',()=>{
    document.querySelectorAll('audio,video').forEach(media=>media.pause());
    if(isAie&&typeof returnToChapter==='function'){returnToChapter();return;}
    location.assign(target.href);
  });nav.append(button);document.body.prepend(nav);
})();
