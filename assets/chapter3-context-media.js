(() => {
  // Captions are created by chapter3-captions.js before this page-specific wrapper.
  function wrap() { for (const video of document.querySelectorAll('.c3-context-media-stack video')) {
    const strip=video.previousElementSibling;
    if (!strip?.classList.contains('ccm-video-caption-strip')) continue;
    const slot=document.createElement('div');
    slot.className='c3-context-caption-slot';
    slot.setAttribute('data-bilingual-skip','');
    strip.before(slot);slot.append(strip);
  } }
  wrap();
  // Subtitle controls may be inserted after the chapter's deferred scripts finish.
  for (const stack of document.querySelectorAll('.c3-context-media-stack')) {
    new MutationObserver(wrap).observe(stack,{childList:true});
  }
})();
