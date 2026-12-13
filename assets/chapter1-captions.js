(() => {
  'use strict';
  const directory = new URL('chapter1-captions/', document.currentScript.src);
  const names = new Map([
    ['yingsu.mp4', 'yingsu'], ['1.1brag.mp4', 'brag'],
    ['Mosuo Culture.mp4', 'mosuo'], ['1.5-American in Korea.mp4', 'korea'],
    ['culture shock-study in US.mp4', 'us'],
    ['1.3-work place-china-vs-europe.mp4', 'workplace'],
    ['1.2 culture interpretor.mp4', 'interpreter'],
  ]);
  const languages = {enZh:'ZH', enTh:'TH', enFr:'FR', enId:'ID', enLo:'LAO', enUr:'UR'};
  const labels = {ZH:'中文', TH:'ไทย', FR:'Français', ID:'Bahasa Indonesia', LAO:'ລາວ', UR:'اردو'};
  const loads = new Map();
  const players = [];

  function load(name) {
    if (!loads.has(name)) {
      loads.set(name, fetch(new URL(name + '.json', directory)).then(response => {
        if (!response.ok) throw new Error('Subtitle file unavailable');
        return response.json();
      }).then(window.CCMSubtitleJson.parse).catch(error => {
        loads.delete(name);
        throw error;
      }));
    }
    return loads.get(name);
  }

  function bilingualCues(english, companion, language) {
    const edges = [...new Set([...english, ...companion].flatMap(cue => [cue.start, cue.end]))].sort((a,b) => a-b);
    const result = [];
    let en = 0, other = 0;
    const at = (rows, index, time) => rows[index]?.start <= time ? rows[index].text : '';
    const safe = line => line.replace(/&/g,'&amp;').replace(/</g,'&lt;');
    for (let i = 0; i < edges.length - 1; i++) {
      const start = edges[i], end = edges[i+1];
      while (english[en]?.end <= start) en++;
      while (companion[other]?.end <= start) other++;
      const top = at(english,en,start), bottom = at(companion,other,start);
      const text = [safe(top), bottom && (language === 'UR' ? '\u2067' + safe(bottom) + '\u2069' : safe(bottom))].filter(Boolean).join('\n');
      if (!text) continue;
      const previous = result.at(-1);
      if (previous?.text === text && previous.end === start) previous.end = end;
      else result.push({start,end,text});
    }
    return result;
  }

  async function show(player) {
    const revision = ++player.revision;
    const language = languages[window.CCMChapterLanguage?.get()] || 'ZH';
    const bundle = await load(player.name);
    if (player.revision !== revision) return;
    const english = bundle.languages.find(track => track.code === 'EN')?.cues || [];
    const companion = bundle.languages.find(track => track.code === language)?.cues || [];
    if (!player.track) {
      player.track = player.video.addTextTrack('subtitles', 'Course subtitles', 'en');
      player.track.mode = 'hidden';
    }
    const track = player.track;
    const enabled = !player.ready || track.mode === 'showing';
    track.mode = 'hidden';
    for (const cue of Array.from(track.cues || [])) track.removeCue(cue);
    for (const cue of bilingualCues(english,companion,language)) {
      track.addCue(new VTTCue(cue.start,cue.end,cue.text));
    }
    player.video.dataset.captionLanguage = language;
    player.video.dataset.captionLabel = 'English / ' + labels[language];
    track.mode = enabled ? 'showing' : 'disabled';
    delete player.video.dataset.captionStatus;
    player.ready = true;
  }

  function refresh(player) {
    show(player).catch(() => { player.video.dataset.captionStatus = 'unavailable'; });
  }

  const visible = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      visible.unobserve(entry.target);
      const player = players.find(candidate => candidate.video === entry.target);
      if (!player.revision) refresh(player);
    }
  });
  for (const video of document.querySelectorAll('video')) {
    const source = video.querySelector('source')?.src || video.src;
    if (!source) continue;
    const name = names.get(decodeURIComponent(new URL(source).pathname.split('/').pop()));
    if (!name) continue;
    const player = {video,name,revision:0};
    players.push(player);
    visible.observe(video);
    video.addEventListener('play', () => { if (!player.ready) refresh(player); });
  }
  window.addEventListener('ccm-language-change', () => players.filter(player => player.ready || player.revision).forEach(refresh));
})();

