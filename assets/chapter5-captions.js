(() => {
  const directory=new URL('./',document.currentScript.dataset.resourceBase || document.currentScript.src);
  const labels={EN:'English',ZH:'中文',TH:'ไทย',FR:'Français',ID:'Bahasa Indonesia',LAO:'ລາວ',UR:'اردو'};
  const loads=new Map(),players=[];let localBundle;
  function localData(){
    if(!localBundle)localBundle=new Promise((resolve,reject)=>{
      const script=document.createElement('script');script.src=new URL('chapter5-captions-local.js',directory).href;
      script.onload=()=>resolve(window.CCMChapter5CaptionBundles);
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
          const cues=data?.subtitles?.[language];if(!cues?.length)throw Error('Incomplete subtitle file');
          for(const c of cues)if(!Number.isFinite(c.start)||!Number.isFinite(c.end)||c.end<=c.start||!c.text?.trim())throw Error('Invalid subtitle cue');
        }
        return data;
      }).catch(e=>{loads.delete(name);throw e;}));
    }
    return loads.get(name);
  }
  document.querySelectorAll('video[data-caption-json]').forEach(video=>{
    if(video.dataset.ch5CaptionReady)return;
    const toolbar=document.createElement('div');toolbar.className='chapter5-caption-toolbar';toolbar.setAttribute('translate','no');toolbar.setAttribute('data-bilingual-skip','');
    const label=document.createElement('label');label.append(document.createTextNode('CC'));
    const select=document.createElement('select');select.className='c5-captions';select.setAttribute('aria-label','Video subtitle language');select.add(new Option('No subtitles','none',true,true));
    for(const [code,text]of Object.entries(labels))select.add(new Option(text,code));
    const status=document.createElement('span');status.className='chapter5-caption-status';status.setAttribute('role','status');status.textContent='Subtitles unavailable. Select again to retry.';status.hidden=true;
    label.append(select);toolbar.append(label,status);video.before(toolbar);
    const display=window.CCMCaptionDisplay.attach(video);
    display.strip.classList.add('chapter5-stable-caption');
    display.strip.setAttribute('role','region');
    display.strip.setAttribute('aria-label','Video subtitles');
    let revision=0,track;video.dataset.ch5CaptionReady='ready';video.dataset.captionLanguage='none';
    const key=new URL(video.dataset.captionJson,document.baseURI).href;
    const apply=async language=>{
      select.value=language;const current=++revision;status.hidden=true;if(track)track.mode='disabled';
      if(language==='none'){display.off();video.dataset.captionLanguage='none';delete video.dataset.captionStatus;return;}
      try{
        const data=await load(new URL(video.dataset.captionJson,document.baseURI));if(current!==revision)return;
        if(!track)track=video.addTextTrack('subtitles','Course subtitles','en');
        track.mode='hidden';for(const cue of Array.from(track.cues||[]))track.removeCue(cue);
        const offset=Number(video.dataset.cueOffset || 0);
        const length=Number(video.dataset.cueLength || Infinity);
        for(const row of data.subtitles[language]){
          const start=Math.max(0,row.start-offset);
          const end=Math.min(length,row.end-offset);
          if(end<=start)continue;
          const text=row.text.replace(/&/g,'&amp;').replace(/</g,'&lt;');const cue=new VTTCue(start,end,language==='UR'?'\u2067'+text+'\u2069':text);
          cue.line=8;cue.snapToLines=false;cue.position=50;cue.align='center';cue.size=92;track.addCue(cue);
        }
        display.bind(track,({EN:'en',ZH:'zh',TH:'th',FR:'fr',ID:'id',LAO:'lo',UR:'ur'})[language]);video.dataset.captionLanguage=language;delete video.dataset.captionStatus;
      }catch(error){if(current!==revision)return;display.off();video.dataset.captionStatus='unavailable';status.hidden=false;}
    };
    video.addEventListener('ccm:caption-window',()=>apply(select.value));
    players.push({key,apply,select});
    select.addEventListener('change',()=>{for(const player of players)if(player.key===key)player.apply(select.value);});
  });
})();
