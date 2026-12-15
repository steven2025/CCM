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
  const labels = {ZH:'中文', TH:'ไทย', FR:'Français', ID:'Bahasa Indonesia', LAO:'ລາວ', UR:'اردو'};
  const loads = new Map();
  const players = [];
  let localBundle;

  function loadLocalBundle() {
    if (!localBundle) localBundle = new Promise((resolve,reject) => {
      const script = document.createElement('script');
      script.src = new URL('../chapter1-captions-local.js', directory).href;
      script.onload = () => resolve(window.CCMChapter1CaptionBundles);
      script.onerror = () => { localBundle = null; reject(new Error('Local subtitle bundle unavailable')); };
      document.head.append(script);
    });
    return localBundle;
  }

  function load(name) {
    if (!loads.has(name)) {
      const request = directory.protocol === 'file:'
        ? loadLocalBundle().then(bundles => {
            if (!bundles?.[name]) throw new Error('Local subtitles missing');
            return bundles[name];
          })
        : fetch(new URL(name + '.json', directory), {cache:'no-cache'}).then(response => {
        if (!response.ok) throw new Error('Subtitle file unavailable');
        return response.json();
      });
      loads.set(name, request.then(window.CCMSubtitleJson.parse).catch(error => {
        loads.delete(name);
        throw error;
      }));
    }
    return loads.get(name);
  }

  async function show(player) {
    const revision = ++player.revision;
    const language = player.language;
    if (language === 'OFF') {
      if (player.track) player.track.mode = 'disabled';
      player.display.off();
      player.video.dataset.captionLanguage = 'OFF';
      delete player.video.dataset.captionStatus;
      player.status.hidden = true;
      player.ready = true;
      return;
    }
    const bundle = await load(player.name);
    if (player.revision !== revision) return;
    const selected = bundle.languages.find(track => track.code === language)?.cues || [];
    if(!selected.length)throw new Error('Selected subtitles unavailable');
    if (!player.track) {
      player.track = player.video.addTextTrack('subtitles', 'Course subtitles', 'en');
      player.track.mode = 'hidden';
    }
    const track = player.track;
    track.mode = 'hidden';
    for (const cue of Array.from(track.cues || [])) track.removeCue(cue);
    for (const cue of selected) {
      const safe=cue.text.replace(/&/g,'&amp;').replace(/</g,'&lt;');
      const row=new VTTCue(cue.start,cue.end,language==='UR'?'\u2067'+safe+'\u2069':safe);
      row.line=player.name==='yingsu'?78:8;row.snapToLines=false;row.position=50;row.align='center';row.size=92;track.addCue(row);
    }
    player.video.dataset.captionLanguage = language;
    player.video.dataset.captionLabel = language === 'EN' ? 'English' : labels[language];
    player.display.bind(track,({EN:'en',ZH:'zh',TH:'th',FR:'fr',ID:'id',LAO:'lo',UR:'ur'})[language]);
    delete player.video.dataset.captionStatus;
    player.status.hidden = true;
    player.ready = true;
  }

  function refresh(player) {
    const revision = player.revision + 1;
    show(player).catch(() => {
      if (player.language === 'OFF' || player.revision !== revision) return;
      if (player.track) player.track.mode = 'disabled';
      player.display.off();
      player.video.dataset.captionStatus = 'unavailable';
      player.status.hidden = false;
    });
  }

  const style = document.createElement('style');
  style.textContent = `.ccm-caption-head{flex-wrap:wrap;gap:6px!important}.ccm-caption-head>strong{flex:1;min-width:100px}.ccm-caption-control{display:inline-flex;align-items:center;gap:4px;flex:0 1 auto;margin-left:auto;color:inherit;font-size:12px!important;line-height:1.2;white-space:nowrap}.ccm-caption-control select{width:130px;max-width:100%;min-width:0;padding:4px 6px!important;border:1px solid #94b4cc;border-radius:7px;background:#f8fafc;color:#173b59;font:600 12px/1.25 Arial,sans-serif!important}.ccm-caption-control option{background:#fff;color:#173b59}.ccm-caption-error{font-size:11px!important;line-height:1.3;color:#b91c1c;background:#fff1f2;padding:3px 5px;border-radius:4px}.ccm-caption-error[hidden]{display:none!important}@media(max-width:480px){.ccm-caption-control select{width:116px;font-size:11px!important}}`;
  document.head.append(style);

  function addControl(player) {
    const video = player.video;
    const box = video.closest('.mosuo-video-box,.reading-win');
    const header = box?.querySelector('.mosuo-video-head,.reading-head');
    const control = document.createElement('label');
    control.className = 'ccm-caption-control';
    control.setAttribute('data-topic-localized','');
    control.append(document.createTextNode('CC'));
    const select = document.createElement('select');
    select.setAttribute('aria-label','Video subtitle language');
    select.dataset.captionFor = video.id || player.name;
    for (const [value,label] of [
      ['OFF','No subtitles'],['EN','English'],['ZH','中文'],['TH','ไทย'],
      ['FR','Français'],['ID','Bahasa Indonesia'],['LAO','ລາວ'],['UR','اردو']
    ]) {
      const option = document.createElement('option');
      option.value = value; option.textContent = label; select.append(option);
    }
    select.value = 'OFF';
    const status = document.createElement('span');
    status.className = 'ccm-caption-error';
    status.setAttribute('role','status');
    status.textContent = 'Subtitles unavailable. Select again to retry.';
    status.hidden = true;
    control.append(select,status);
    if (header) {
      header.classList.add('ccm-caption-head');
      header.insertBefore(control, header.querySelector('button,.brag-video-head-actions'));
    } else video.before(control);
    player.select = select; player.status = status;
    player.display=window.CCMCaptionDisplay.attach(video,{nativeOverlay:player.name==='yingsu'});
    player.display.strip.classList.add('chapter1-stable-caption');
    player.display.strip.setAttribute('role','region');
    player.display.strip.setAttribute('aria-label','Video subtitles');
    select.addEventListener('change', () => { player.language = select.value; refresh(player); });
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
    const player = {video,name,revision:0,language:'OFF'};
    addControl(player);
    players.push(player);
    visible.observe(video);
    video.addEventListener('play', () => { if (!player.ready) refresh(player); });
  }
  // A video's menu controls its captions independently of the course text language.
})();

