(() => {
  const stage=document.getElementById('stage');if(!stage)return;
  const style=document.createElement('style');
  style.textContent=`html[data-sihe-caption="none"] #subtitleBar,#subtitleBar[data-caption-empty="true"]{visibility:hidden!important}.sihe-caption-picker{display:inline-flex;align-items:center;gap:4px;flex:0 0 auto;color:#fff;font:500 12px/1.2 Arial,sans-serif!important;white-space:nowrap}.sihe-caption-picker select{width:130px;min-width:0;max-width:100%;height:26px;padding:3px 5px;border:1px solid #90a9ef;border-radius:7px;background:#f8fafc;color:#173b59;font:500 12px/1.2 Arial,sans-serif!important}.sihe-caption-picker option{background:#fff;color:#173b59}#sihePlayerToolbar{position:absolute;left:10px;right:10px;top:54px;z-index:10;display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:5px 7px;border-radius:8px;background:rgba(11,16,32,.72)}#sihePlayerToolbar #sceneTitle{position:static;flex:1 1 120px;min-width:0;font-size:13px;padding:4px 6px;overflow-wrap:anywhere}#sihePlayerToolbar #backBtn{position:static;padding:5px 7px;font-size:12px;white-space:normal}.sihe-caption-en,.sihe-caption-local{display:block;white-space:pre-line;overflow-wrap:anywhere;unicode-bidi:plaintext}.sihe-caption-en{direction:ltr}.sihe-caption-local[dir="rtl"]{direction:rtl}.sihe-caption-local[hidden]{display:none!important}.sihe-language-picker{width:144px!important;max-width:calc(100vw - 24px)!important;padding:4px 7px!important;font-size:12px!important;border-radius:8px!important}#subtitleBar{z-index:8!important;padding:10px 14px!important}html[data-sihe-caption]:not([data-sihe-caption="none"]) #subtitleText{display:block}@media(max-width:700px){#app.active{flex-direction:column;min-width:0}#navPanel{width:100%;min-width:0;max-height:90px;flex:0 0 auto;flex-direction:row;align-items:stretch;gap:5px;overflow-x:auto;overflow-y:hidden;padding:6px 8px}#navPanel h2{display:none}#navPanel .nav-btn{flex:0 0 126px;padding:6px 8px;font-size:11px;line-height:1.3}#navPanel .nav-btn .step{font-size:10px;margin-bottom:3px}#stage{min-width:0;min-height:0;overflow:hidden}#sihePlayerToolbar{left:6px;right:6px;top:42px;padding:4px;gap:4px}.sihe-caption-picker select{width:116px;height:24px;font-size:11px!important}#sihePlayerToolbar #sceneTitle{font-size:12px;padding:3px}}`;
  document.head.append(style);
  let language='none';document.documentElement.dataset.siheCaption=language;
  const toolbar=document.createElement('div');toolbar.id='sihePlayerToolbar';
  const title=document.getElementById('sceneTitle'),back=document.getElementById('backBtn');
  toolbar.append(title);
  const label=document.createElement('label');label.className='sihe-caption-picker';label.setAttribute('translate','no');label.append(document.createTextNode('CC'));
  const select=document.createElement('select');select.id='siheCaptionLanguage';select.setAttribute('aria-label','Video subtitle language');
  for(const[value,text]of [['none','No subtitles'],['EN','English'],['ZH','中文'],['TH','ไทย'],['FR','Français'],['ID','Bahasa Indonesia'],['LAO','ລາວ'],['UR','اردو']])select.add(new Option(text,value));
  label.append(select);toolbar.append(label,back);stage.append(toolbar);
  const visual = document.createElement('div');
  visual.id = 'siheVisual';
  const image = document.getElementById('stageImg');
  image.before(visual);
  visual.append(image, document.getElementById('subtitleBar'));

  const layout = document.createElement('style');
  layout.textContent = `
    #stage{display:grid!important;box-sizing:border-box;padding-block-start:54px;grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr);align-items:stretch!important;justify-content:stretch!important;min-width:0;min-height:0}
    #sihePlayerToolbar{position:static!important;inset:auto!important;grid-row:1;grid-column:1;margin:4px 6px}
    #siheVisual{position:relative;grid-row:2;grid-column:1;min-width:0;min-height:0}
    #stageImg{display:block;width:100%;height:100%;object-fit:contain}
    #subtitleBar{position:absolute;left:50%;right:auto;bottom:clamp(42px,14%,76px)!important;transform:translateX(-50%);box-sizing:border-box;width:max-content;max-width:min(90%,850px);min-height:0;max-height:none!important;overflow-wrap:anywhere;text-align:center;pointer-events:none;font:500 clamp(13px,1.55vw,17px)/1.4 system-ui,sans-serif!important;background:rgba(6,18,22,.83)!important;border-radius:8px;padding:6px 10px!important}
    #subtitleBar .cursor,.sihe-caption-en[hidden]{display:none!important}
    @media(max-width:700px){#stage{padding-block-start:42px}#subtitleBar{font-size:13px!important;padding:5px 8px!important}}
  `;
  document.head.append(layout);
  label.setAttribute('data-bilingual-skip','');
  const codes={EN:'en',ZH:'zh',TH:'th',FR:'fr',ID:'id',LAO:'lo',UR:'ur'};
  function render(source){
    const host=document.getElementById('subtitleText'),bar=document.getElementById('subtitleBar');
    document.documentElement.dataset.siheCaption=language;
    bar.dataset.captionEmpty = String(!source);
    if(language==='none'||!source){
      host.replaceChildren();
      delete bar.dataset.captionStatus;
      return;
    }
    const en=document.createElement('span');en.className='sihe-caption-en';en.lang='en';en.textContent=window.CCMSiheI18n?.translate(source,'en')||'';en.hidden=language!=='EN';
    const local=document.createElement('span');local.className='sihe-caption-local';local.lang=codes[language];local.dir=language==='UR'?'rtl':'ltr';local.hidden=language==='EN';
    local.textContent=language==='ZH'?source:language==='EN'?'':window.CCMSiheI18n?.translate(source,codes[language])||'';
    host.replaceChildren(en,local);bar.scrollTop=0;
    const hasCaption = Boolean(language === 'EN' ? en.textContent : local.textContent);
    bar.dataset.captionEmpty = String(!hasCaption);
    if (!hasCaption) bar.dataset.captionStatus = 'unavailable';
    else delete bar.dataset.captionStatus;
  }
  window.CCMSiheCaptions={render,getLanguage:()=>language};
  select.addEventListener('change',()=>{language=select.value;render(window.__siheActiveSubtitle||'');});
  render(window.__siheActiveSubtitle||'');
})();
