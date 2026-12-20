(() => {
  const players = new WeakMap();
  const style = document.createElement('style');
  style.textContent = '.ccm-media-launch{display:block;margin:.5rem 0;padding:.55rem .9rem;border:1px solid #5077a4;border-radius:.55rem;background:#17365d;color:#fff;font:inherit;font-size:.92rem;font-weight:600;cursor:pointer}.ccm-media-launch:focus-visible{outline:3px solid #56b8ef;outline-offset:2px}.ccm-media-launch[hidden],video[data-ccm-waiting]:not([poster]){display:none!important}';
  document.head.append(style);

  function attach(video) {
    if (players.has(video)) return;
    const sources = [...video.querySelectorAll('source[data-ccm-src]')];
    if (!video.dataset.ccmSrc && !sources.length) return;
    video.preload = 'none';
    video.setAttribute('data-ccm-waiting', '');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'ccm-media-launch';
    button.textContent = '▶ 播放视频 / Play video';
    button.setAttribute('aria-label', [button.textContent, video.getAttribute('aria-label') || video.title].filter(Boolean).join(' · '));
    video.before(button);
    const state = { button, sources, loaded: false, position: 0 };
    players.set(video, state);
    button.addEventListener('click', () => {
      if (state.loaded) return;
      state.loaded = true;
      button.hidden = true;
      video.removeAttribute('data-ccm-waiting');
      video.controls = true;
      if (video.dataset.ccmSrc) {
        video.src = video.dataset.ccmSrc;
      } else {
        sources.forEach(source => { source.src = source.dataset.ccmSrc; });
        video.load();
      }
      video.play().catch(() => {});
    });
    video.addEventListener('loadedmetadata', () => {
      if (!/(?:Full|Seg)Vid$/.test(video.id) && state.position > 0 && state.position < video.duration) video.currentTime = state.position;
    });
    video.addEventListener('ended', () => { state.position = 0; });
    video.addEventListener('error', () => {
      if (!state.loaded) return;
      button.textContent = '重新加载视频 / Retry video';
      stop(video);
    });
  }

  function stop(video) {
    const state = players.get(video);
    if (!state) { video.pause(); return; }
    if (!state.loaded) return;
    state.loaded = false;
    state.position = video.ended ? 0 : video.currentTime || state.position;
    video.pause();
    video.removeAttribute('src');
    state.sources.forEach(source => source.removeAttribute('src'));
    video.load();
    video.setAttribute('data-ccm-waiting', '');
    state.button.hidden = false;
  }

  function prepare(video, url) {
    if (url) video.dataset.ccmSrc = url;
    attach(video);
  }

  window.CCMOnDemandMedia = { prepare, stop };
  const scan = () => document.querySelectorAll('video').forEach(attach);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scan, { once: true });
  else scan();
  new MutationObserver(changes => {
    for (const change of changes) {
      for (const node of change.removedNodes) {
        if (node.nodeType !== 1 || node.isConnected) continue;
        if (node.matches('video') && players.has(node)) stop(node);
        node.querySelectorAll('video').forEach(video => { if (players.has(video)) stop(video); });
      }
    }
  }).observe(document.documentElement, { childList: true, subtree: true });
})();