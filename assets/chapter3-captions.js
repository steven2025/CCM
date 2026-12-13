(() => {
  const style = document.createElement('style');
  style.textContent = `
    .chapter3-caption-toolbar{display:flex;align-items:center;justify-content:flex-end;gap:.4rem;margin:.18rem 0 .32rem;font:500 .72rem/1.2 system-ui,sans-serif;color:#526174}
    .chapter3-caption-toolbar label{white-space:nowrap}
    .chapter3-caption-toolbar select{max-width:9.5rem;min-height:1.75rem;padding:.18rem .45rem;border:1px solid #9aabc1;border-radius:.5rem;background:#fff;color:#26364a;font:inherit}
    video::cue{background:rgba(10,18,32,.82);color:#fff;font-size:clamp(14px,2vw,24px);line-height:1.35}
    @media(max-width:600px){.chapter3-caption-toolbar{font-size:.68rem}.chapter3-caption-toolbar select{max-width:8.4rem}}
  `;
  document.head.appendChild(style);

  const labels = { en: 'English', zh: '中文', th: 'ไทย', fr: 'Français', id: 'Bahasa Indonesia', lo: 'ລາວ', ur: 'اردو' };
  const formatTime = ms => {
    const hours = Math.floor(ms / 3600000);
    const minutes = Math.floor((ms % 3600000) / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const millis = ms % 1000;
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${String(millis).padStart(3, '0')}`;
  };
  const toVtt = (cues, language) => `WEBVTT\n\n${cues.map(cue => {
    const text = String(cue.text).replace(/-->/g, '→').replace(/\r?\n/g, ' ');
    const displayText = language === 'ur' ? `\u200f${text}\u200f` : text;
    return `${formatTime(cue.startMs)} --> ${formatTime(cue.endMs)} line:8% position:50% align:middle\n${displayText}`;
  }
  ).join('\n\n')}\n`;

  document.querySelectorAll('video[data-caption-json]').forEach(async video => {
    if (video.dataset.captionReady) return;
    video.dataset.captionReady = 'loading';
    try {
      const response = await fetch(new URL(video.dataset.captionJson, document.baseURI));
      if (!response.ok) throw new Error(`字幕数据读取失败 (${response.status})`);
      const data = await response.json();
      const toolbar = document.createElement('div');
      toolbar.className = 'chapter3-caption-toolbar';
      const label = document.createElement('label');
      label.textContent = '字幕';
      const select = document.createElement('select');
      select.setAttribute('aria-label', '选择字幕语言');
      const none = new Option('无字幕', 'none', true, true);
      select.add(none);
      const tracks = new Map();
      Object.entries(data.tracks || {}).forEach(([code, cues]) => {
        if (!Array.isArray(cues) || !cues.length) return;
        const track = document.createElement('track');
        track.kind = 'subtitles';
        track.label = labels[code] || code;
        track.srclang = code;
        track.src = URL.createObjectURL(new Blob([toVtt(cues, code)], { type: 'text/vtt;charset=utf-8' }));
        video.appendChild(track);
        tracks.set(code, track);
        select.add(new Option(labels[code] || code, code));
      });
      select.addEventListener('change', () => {
        for (const track of tracks.values()) track.track.mode = 'disabled';
        const chosen = tracks.get(select.value);
        if (chosen) chosen.track.mode = 'showing';
      });
      label.appendChild(select);
      toolbar.appendChild(label);
      video.parentNode.insertBefore(toolbar, video);
      video.dataset.captionReady = 'ready';
    } catch (error) {
      video.dataset.captionReady = 'error';
      console.warn('Chapter 3 captions unavailable:', error);
    }
  });
})();
