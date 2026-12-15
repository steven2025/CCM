(() => {
  const style=document.createElement('style');
  style.textContent=`.case-caption-control{display:inline-flex!important;align-items:center;gap:4px;font:500 12px/1.2 Arial,sans-serif!important;white-space:nowrap;z-index:20;max-width:100%}.case-caption-control select{width:130px;min-width:0;max-width:100%;height:26px;padding:3px 5px!important;border:1px solid #9aabc1;border-radius:7px;background:#f8fafc;color:#16324f;font:500 12px/1.2 Arial,sans-serif!important}.case-caption-control option{background:#fff;color:#16324f}#playerArea>.case-caption-control{position:absolute;right:8px;top:8px;padding:4px 5px;border-radius:7px;background:rgba(248,250,252,.92);color:#16324f}.player-top{flex-wrap:wrap;gap:6px}.player-top .case-caption-control{margin-left:auto;color:#dbeafe}.case-caption-output{position:absolute;left:10px;right:10px;top:8px;bottom:auto;z-index:5;padding:10px 12px;border-radius:8px;background:rgba(6,18,22,.86);color:#fff;pointer-events:none}.case-caption-output>span{display:block;overflow-wrap:anywhere;font:500 clamp(13px,1.8vw,17px)/1.45 system-ui,sans-serif}.case-caption-output>span+span{margin-top:4px}.case-caption-output[hidden],.case-caption-output>span[hidden]{display:none!important}body.c3-independent-captions #subtitle{display:none!important}@media(max-width:600px){.case-caption-control select{width:116px;height:24px;font-size:11px!important}.case-caption-output{position:relative;left:auto;right:auto;bottom:auto;margin:0;padding:9px}.case-caption-output>span{font-size:13px}}`;
  document.head.append(style);
  // The slot remains in document flow even when captions are off or between cues.
  const stableStyle=document.createElement('style');
  stableStyle.textContent=`.case-caption-slot{position:relative;box-sizing:border-box;flex:0 0 104px;height:104px;min-height:104px;width:100%;max-width:1040px;margin:3px auto 5px}.case-caption-slot .case-caption-output{box-sizing:border-box;height:100%!important;max-height:100%!important;min-height:0!important;margin:0!important;overflow-y:auto!important;scrollbar-gutter:stable;overscroll-behavior:contain;pointer-events:auto!important}.case-caption-slot .case-caption-output[hidden]{display:none!important}@media(max-width:600px){.case-caption-slot{height:136px;min-height:136px;flex-basis:136px}}`;
  document.head.append(stableStyle);
  function stableSlot(output){const slot=document.createElement('div');slot.className='case-caption-slot';slot.setAttribute('data-bilingual-skip','');output.before(slot);slot.append(output);return slot;}
  const host=document.getElementById('playerArea')||document.querySelector('.player-top');
  if(!host)return;
  window.CCMCaseCaptionLanguage='none';
  const label=document.createElement('label');label.className='case-caption-control';label.setAttribute('translate','no');label.append(document.createTextNode('CC'));
  const select=document.createElement('select');select.id='caseCaptionLanguage';select.setAttribute('aria-label','Video subtitle language');
  for(const[value,text]of [['none','No subtitles'],['en','English'],['zh-CN','中文'],['th','ไทย'],['fr','Français'],['id','Bahasa Indonesia'],['lo','ລາວ'],['ur','اردو']])select.add(new Option(text,value));
  label.append(select);if(host.id==='playerArea')host.before(label);else host.append(label);
  label.setAttribute('data-bilingual-skip','');
  if(!document.body.hasAttribute('data-c3-aie')){
    const output=document.createElement('div');output.className='case-caption-output';output.hidden=true;output.setAttribute('translate','no');host.before(output);stableSlot(output);
    const extra=document.createElement('style');extra.textContent='.subtitle-bar{display:none!important}.case-caption-output{position:relative!important;inset:auto!important;transform:none!important;width:100%!important;max-width:100%!important;margin:3px 0 5px!important;padding:8px 12px!important;box-sizing:border-box;white-space:pre-line;overflow-wrap:anywhere;font:500 clamp(14px,1.2vw,18px)/1.4 system-ui,sans-serif!important;background:#102536;color:white}';document.head.append(extra);
    function refresh(){const bar=host.querySelector('.subtitle-bar'),lang=select.value;output.hidden=lang==='none'||!bar||bar.hidden;output.lang=lang;output.dir=lang==='ur'?'rtl':'ltr';const text=output.hidden?'':bar.children[lang==='en'?0:1]?.textContent||'';if(output.textContent!==text)output.textContent=text;output.dataset.captionLanguage=lang;}
    select.addEventListener('change',()=>{window.CCMCaseCaptionLanguage=select.value;if(typeof refreshActiveSubtitle==='function')refreshActiveSubtitle();refresh();});
    new MutationObserver(refresh).observe(host,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['hidden']});refresh();return;
  }
  document.body.classList.add('c3-independent-captions');
  const display=document.createElement('div');display.className='case-caption-output';display.hidden=true;
  const en=document.createElement('span');en.lang='en';const local=document.createElement('span');display.append(en,local);document.getElementById('stage-frame').closest('.stage').before(display);stableSlot(display);
  const extra=document.createElement('style');extra.textContent='.case-caption-output{position:relative!important;inset:auto!important;margin:0 auto!important;width:100%;max-width:1040px;box-sizing:border-box;min-height:40px;background:#102536;color:white;padding:8px 12px!important}.case-caption-output>span{font-size:clamp(14px,1.2vw,18px)!important}';document.head.append(extra);
  const dictionaries=()=>({th:window.CCMChapter3Thai?.th,fr:window.CCMChapter3French,id:window.CCMChapter3Indonesian,lo:window.CCMChapter3Lao,ur:window.CCMChapter3Urdu});
  function refresh(){
    const scene=typeof activeCaptionScene==='undefined'?null:activeCaptionScene;const lang=select.value;
    display.hidden=lang==='none'||!scene;if(display.hidden)return;
    en.textContent=scene.en;en.hidden=lang!=='en';local.hidden=lang==='en';local.lang=lang;local.dir=lang==='ur'?'rtl':'ltr';
    const dict=dictionaries()[lang];const text=lang==='zh-CN'?scene.zh:dict?.[scene.zh]||dict?.[scene.zh.trim()];
    local.textContent=lang==='en'?'':text||'';
    display.dataset.captionLanguage=lang;
    if(lang!=='en'&&!text)display.dataset.captionStatus='unavailable';else delete display.dataset.captionStatus;
  }
  select.addEventListener('change',()=>{window.CCMCaseCaptionLanguage=select.value;refresh();});
  document.addEventListener('ccm-aie-caption-scene',refresh);
  new MutationObserver(refresh).observe(document.getElementById('subtitle'),{childList:true,subtree:true,characterData:true});
  refresh();
})();
