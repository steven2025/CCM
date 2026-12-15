(() => {
  const style=document.createElement('style');
  style.textContent=`.case-caption-control{display:inline-flex!important;align-items:center;gap:4px;font:500 12px/1.2 Arial,sans-serif!important;white-space:nowrap;z-index:20;max-width:100%}.case-caption-control select{width:130px;min-width:0;max-width:100%;height:26px;padding:3px 5px!important;border:1px solid #9aabc1;border-radius:7px;background:#f8fafc;color:#16324f;font:500 12px/1.2 Arial,sans-serif!important}.case-caption-control option{background:#fff;color:#16324f}#playerArea>.case-caption-control{position:absolute;right:8px;top:8px;padding:4px 5px;border-radius:7px;background:rgba(248,250,252,.92);color:#16324f}.player-top{flex-wrap:wrap;gap:6px}.player-top .case-caption-control{margin-left:auto;color:#dbeafe}.case-caption-output{position:absolute;z-index:5;left:50%;bottom:clamp(42px,16%,78px);transform:translateX(-50%);box-sizing:border-box;width:max-content;max-width:min(90%,850px);margin:0;padding:6px 10px;border-radius:8px;background:rgba(6,18,22,.83);color:#fff;text-align:center;white-space:pre-line;overflow-wrap:anywhere;unicode-bidi:plaintext;pointer-events:none;font:500 clamp(13px,1.55vw,17px)/1.4 system-ui,sans-serif}.case-caption-output>span{display:block;font:inherit}.case-caption-output[hidden],.case-caption-output>span[hidden]{display:none!important}.stage>.case-caption-output{bottom:clamp(26px,13%,65px)}body.c3-independent-captions #subtitle{display:none!important}@media(max-width:600px){.case-caption-control select{width:116px;height:24px;font-size:11px!important}.case-caption-output{font-size:13px;padding:5px 8px}}`;
  document.head.append(style);
  const host=document.getElementById('playerArea')||document.querySelector('.player-top');
  if(!host)return;
  window.CCMCaseCaptionLanguage='none';
  const label=document.createElement('label');label.className='case-caption-control';label.setAttribute('translate','no');label.append(document.createTextNode('CC'));
  const select=document.createElement('select');select.id='caseCaptionLanguage';select.setAttribute('aria-label','Video subtitle language');
  for(const[value,text]of [['none','No subtitles'],['en','English'],['zh-CN','中文'],['th','ไทย'],['fr','Français'],['id','Bahasa Indonesia'],['lo','ລາວ'],['ur','اردو']])select.add(new Option(text,value));
  label.append(select);if(host.id==='playerArea')host.before(label);else host.append(label);
  label.setAttribute('data-bilingual-skip','');
  if(!document.body.hasAttribute('data-c3-aie')){
    const output = document.createElement('div');
    output.className = 'case-caption-output';
    output.hidden = true;
    output.setAttribute('translate', 'no');
    output.setAttribute('data-bilingual-skip', '');
    host.append(output);
    const originalCaptionStyle = document.createElement('style');
    originalCaptionStyle.textContent = '#playerArea .subtitle-bar{display:none!important}';
    document.head.append(originalCaptionStyle);

    function refresh() {
      const bar = host.querySelector('.subtitle-bar');
      const lang = select.value;
      const text = lang === 'none' || !bar || bar.hidden
        ? ''
        : bar.children[lang === 'en' ? 0 : 1]?.textContent || '';
      output.hidden = !text;
      output.lang = lang;
      output.dir = lang === 'ur' ? 'rtl' : 'ltr';
      if (output.textContent !== text) output.textContent = text;
      output.dataset.captionLanguage = lang;
    }
    select.addEventListener('change', () => {
      window.CCMCaseCaptionLanguage = select.value;
      if (typeof refreshActiveSubtitle === 'function') refreshActiveSubtitle();
      refresh();
    });
    new MutationObserver(records => {
      if (records.some(record => !output.contains(record.target))) refresh();
    }).observe(host, {childList:true, subtree:true, characterData:true, attributes:true, attributeFilter:['hidden']});
    refresh();
    return;
  }
  document.body.classList.add('c3-independent-captions');
  const display = document.createElement('div');
  display.className = 'case-caption-output';
  display.hidden = true;
  display.setAttribute('translate', 'no');
  display.setAttribute('data-bilingual-skip', '');
  const en = document.createElement('span');
  en.lang = 'en';
  const local = document.createElement('span');
  display.append(en, local);
  document.getElementById('stage-frame').closest('.stage').append(display);
  const dictionaries=()=>({th:window.CCMChapter3Thai?.th,fr:window.CCMChapter3French,id:window.CCMChapter3Indonesian,lo:window.CCMChapter3Lao,ur:window.CCMChapter3Urdu});
  function refresh(){
    const scene=typeof activeCaptionScene==='undefined'?null:activeCaptionScene;const lang=select.value;
    display.hidden=lang==='none'||!scene;if(display.hidden)return;
    en.textContent=scene.en;en.hidden=lang!=='en';local.hidden=lang==='en';local.lang=lang;local.dir=lang==='ur'?'rtl':'ltr';
    const dict=dictionaries()[lang];const text=lang==='zh-CN'?scene.zh:dict?.[scene.zh]||dict?.[scene.zh.trim()];
    local.textContent=lang==='en'?'':text||'';
    display.hidden = !(lang === 'en' ? scene.en : text);
    display.dataset.captionLanguage=lang;
    if(lang!=='en'&&!text)display.dataset.captionStatus='unavailable';else delete display.dataset.captionStatus;
  }
  select.addEventListener('change',()=>{window.CCMCaseCaptionLanguage=select.value;refresh();});
  document.addEventListener('ccm-aie-caption-scene',refresh);
  new MutationObserver(refresh).observe(document.getElementById('subtitle'),{childList:true,subtree:true,characterData:true});
  refresh();
})();
