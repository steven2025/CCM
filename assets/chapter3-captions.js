(() => {
  const directory=new URL('./',document.currentScript.src);
  const labels={en:'English',zh:'中文',th:'ไทย',fr:'Français',id:'Bahasa Indonesia',lo:'ລາວ',ur:'اردو'};
  const loads=new Map();let localBundle;
  const style=document.createElement('style');
  style.textContent=`.chapter3-caption-toolbar{display:flex;align-items:center;justify-content:flex-end;gap:5px;margin:3px 0 5px;font:500 12px/1.2 Arial,sans-serif!important;color:#526174;min-width:0}.chapter3-caption-toolbar label{display:flex;align-items:center;gap:5px;min-width:0;white-space:nowrap}.chapter3-caption-toolbar select{width:130px;max-width:100%;min-width:0;height:26px;min-height:0!important;padding:3px 6px!important;border:1px solid #9aabc1;border-radius:7px;background:#fff;color:#26364a;font:500 12px/1.2 Arial,sans-serif!important}.chapter3-caption-toolbar option{background:#fff;color:#26364a}.chapter3-caption-status{font:11px/1.3 Arial,sans-serif!important;color:#9f1239}.chapter3-caption-status[hidden]{display:none!important}video::cue{background:rgba(10,18,32,.82);color:#fff;font-size:clamp(14px,2vw,24px);line-height:1.35}@media(max-width:600px){.chapter3-caption-toolbar select{width:116px;height:24px;font-size:11px!important}}`;
  document.head.append(style);
  function localData(){
    if(!localBundle)localBundle=new Promise((resolve,reject)=>{
      const script=document.createElement('script');script.src=new URL('chapter3-captions-local.js',directory).href;
      script.onload=()=>resolve(window.CCMChapter3CaptionBundles);
      script.onerror=()=>{localBundle=null;reject(new Error('Local subtitles unavailable'));};document.head.append(script);
    });
    return localBundle;
  }
  function load(url){
    const name=decodeURIComponent(url.pathname.split('/').pop()).replace(/\.json$/,'');
    if(!loads.has(name)){
      const request=url.protocol==='file:'?localData().then(all=>all?.[name]):fetch(url,{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('Subtitle file unavailable');return r.json();});
      loads.set(name,request.then(data=>{
        for(const language of Object.keys(labels)){
          const cues=data?.tracks?.[language];if(!cues?.length)throw Error('Incomplete subtitle file');
          for(const c of cues)if(!Number.isFinite(c.startMs)||!Number.isFinite(c.endMs)||c.endMs<=c.startMs||!c.text?.trim())throw Error('Invalid subtitle cue');
        }
        return data;
      }).catch(e=>{loads.delete(name);throw e;}));
    }
    return loads.get(name);
  }
  document.querySelectorAll('video[data-caption-json]').forEach(video=>{
    if(video.dataset.captionReady)return;
    const toolbar=document.createElement('div');toolbar.className='chapter3-caption-toolbar';toolbar.setAttribute('translate','no');
    const label=document.createElement('label');label.append(document.createTextNode('CC'));
    const select=document.createElement('select');select.setAttribute('aria-label','Video subtitle language');select.add(new Option('No subtitles','none',true,true));
    for(const [code,text]of Object.entries(labels))select.add(new Option(text,code));
    const status=document.createElement('span');status.className='chapter3-caption-status';status.setAttribute('role','status');status.textContent='Subtitles unavailable. Select again to retry.';status.hidden=true;
    label.append(select);toolbar.append(label,status);video.before(toolbar);
    const display=window.CCMCaptionDisplay.attach(video);
    let revision=0,track;video.dataset.captionReady='ready';video.dataset.captionLanguage='none';
    select.addEventListener('change',async()=>{
      const current=++revision,language=select.value;status.hidden=true;if(track)track.mode='disabled';
      if(language==='none'){display.off();video.dataset.captionLanguage='none';delete video.dataset.captionStatus;return;}
      try{
        const data=await load(new URL(video.dataset.captionJson,document.baseURI));if(current!==revision)return;
        if(!track)track=video.addTextTrack('subtitles','Course subtitles','en');
        track.mode='hidden';for(const cue of Array.from(track.cues||[]))track.removeCue(cue);
        for(const row of data.tracks[language]){
          const text=row.text.replace(/&/g,'&amp;').replace(/</g,'&lt;');const cue=new VTTCue(row.startMs/1000,row.endMs/1000,language==='ur'?'\u2067'+text+'\u2069':text);
          cue.line=8;cue.snapToLines=false;cue.position=50;cue.align='center';cue.size=92;track.addCue(cue);
        }
        display.bind(track,language);video.dataset.captionLanguage=language;delete video.dataset.captionStatus;
      }catch(error){if(current!==revision)return;display.off();video.dataset.captionStatus='unavailable';status.hidden=false;}
    });
  });
})();
