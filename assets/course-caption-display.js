(() => {
  if(window.CCMCaptionDisplay)return;
  const style=document.createElement('style');
  style.textContent=`video[data-caption-language]::cue{background:rgba(10,18,32,.84);color:#fff;font-size:clamp(14px,2vw,24px);line-height:1.35}.ccm-video-caption-strip{box-sizing:border-box;flex:0 0 auto;min-width:0;width:100%;min-height:42px;max-height:110px;overflow:auto;padding:7px 12px;margin:0 0 4px;border-radius:7px;background:#102536;color:#fff;text-align:center;white-space:pre-line;overflow-wrap:anywhere;font:500 clamp(14px,1.2vw,18px)/1.4 system-ui,sans-serif;unicode-bidi:plaintext}.mosuo-video-body:has(>.ccm-video-caption-strip),.brag-video-frame:has(>.ccm-video-caption-strip),.work-video-frame:has(>.ccm-video-caption-strip){display:flex!important;flex-direction:column!important;min-height:0}.mosuo-video-body:has(>.ccm-video-caption-strip)>video,.brag-video-frame:has(>.ccm-video-caption-strip)>video,.work-video-frame:has(>.ccm-video-caption-strip)>video{flex:1 1 0!important;min-height:0!important;height:0!important;object-fit:contain!important}video:fullscreen{height:100%!important;width:100%!important}.ccm-video-caption-strip[hidden]{display:none!important}.ccm-video-caption-strip[dir=rtl]{text-align:center}@media(max-width:600px){.ccm-video-caption-strip{font-size:14px;min-height:38px;padding:6px 9px}}`;
  document.head.append(style);
  const instances=new WeakMap();
  window.CCMCaptionDisplay={attach(video,{nativeOverlay=false}={}){
    if(instances.has(video))return instances.get(video);
    const strip=document.createElement('div');strip.className='ccm-video-caption-strip';strip.hidden=true;strip.setAttribute('translate','no');strip.setAttribute('data-bilingual-skip','');strip.setAttribute('data-topic-localized','');
    if(!nativeOverlay)video.before(strip);
    let track,language='none';
    function render(){
      const full=document.fullscreenElement===video||video.webkitDisplayingFullscreen;
      if(track){const mode=language==='none'?'disabled':(full||nativeOverlay)?'showing':'hidden';if(track.mode!==mode)track.mode=mode;}
      strip.hidden=language==='none'||full||nativeOverlay;
      if(strip.hidden){strip.textContent='';return;}
      const rows=Array.from(track?.cues||[]).filter(c=>c.startTime<=video.currentTime&&video.currentTime<c.endTime);
      // Cue markup is escaped when constructing VTTCue. Render its plain text only.
      const value=rows.map(c=>c.getCueAsHTML().textContent).join('\n');
      if(strip.textContent!==value)strip.textContent=value;
    }
    const api={strip,bind(next,lang){if(track!==next){track?.removeEventListener('cuechange',render);track=next;track.addEventListener('cuechange',render);}language=lang;strip.lang=lang;strip.dir=lang==='ur'?'rtl':'ltr';render();},off(){language='none';render();}};
    for(const type of ['timeupdate','seeked','loadedmetadata','play','pause','ratechange','webkitbeginfullscreen','webkitendfullscreen'])video.addEventListener(type,render);
    document.addEventListener('fullscreenchange',render);instances.set(video,api);return api;
  }};
})();
