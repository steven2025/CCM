/* Chapter 3, page 44 onwards: reserve caption space without changing captions or notes. */
(() => {
  const clips=new Set(['eye-contact','personal-space1','nose-greeting','gesture','japan-latin','business-card','gift-giving']);
  const videos=[...document.querySelectorAll('video[data-caption-json]')].filter(video=>clips.has(video.dataset.captionJson.split('/').pop().replace(/\.json$/,'')));
  function stabilise(video){
    const strip=video.previousElementSibling;
    if(!strip?.classList.contains('ccm-video-caption-strip'))return;
    const name=video.dataset.captionJson.split('/').pop().replace(/\.json$/,'');
    video.classList.add('c3-late-video');video.parentElement.classList.add('c3-late-media-column');
    const portrait=name==='nose-greeting'||name==='gift-giving';
    video.dataset.stableFormat=portrait?'portrait':'landscape';
    const slot=document.createElement('div');slot.className='c3-late-caption-slot';slot.setAttribute('data-bilingual-skip','');slot.setAttribute('translate','no');
    strip.before(slot);slot.append(strip);
  }
  for(const video of videos){stabilise(video);new MutationObserver(()=>stabilise(video)).observe(video.parentElement,{childList:true});}
})();
