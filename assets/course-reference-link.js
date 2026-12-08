(() => {
  const params = new URLSearchParams(location.search);
  const slide = params.get('slide');
  const step = params.get('step');
  if (!slide && !step) return;
  function openReference() {
    if (step && /^\d+$/.test(step)) {
      document.querySelector(`[data-step-jump="${step}"]`)?.click();
      return;
    }
    const slides = [...document.querySelectorAll('.slide[data-slide]')];
    const index = slides.findIndex(item => item.dataset.slide === slide);
    const select = document.querySelector('#pageSelect,#pageJump');
    if (index < 0 || !select || ![...select.options].some(option => option.value === String(index))) return;
    select.value = String(index);
    select.dispatchEvent(new Event('change', { bubbles:true }));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',openReference,{once:true});
  else openReference();
})();
