(() => {
  const header=document.querySelector('.topbar'),actions=header?.querySelector('.reader-actions'),nav=header?.querySelector('.navbar');
  if(!header||!actions||!nav)return;
  header.insertBefore(nav,actions);
  const tools=document.createElement('details');tools.className='chapter2-toolbar-tools';
  const summary=document.createElement('summary');summary.textContent='Tools';summary.setAttribute('aria-label','More chapter tools');
  const panel=document.createElement('div');panel.className='chapter2-tools-panel';tools.append(summary,panel);
  for(const id of ['picturesBtn','modeBtn','revealBtn','editBtn','exportBtn']){const button=document.getElementById(id);if(button)panel.append(button);}
  actions.append(tools);
  const english=(el,text)=>{if(el&&el.textContent!==text)el.textContent=text;};
  const media=matchMedia('(min-width:701px)');
  const compact=()=>{tools.open=media.matches;};media.addEventListener('change',compact);compact();
  const names={zh:'EN · 中文',th:'EN · ไทย',fr:'EN · FR',id:'EN · ID',lo:'EN · ລາວ',ur:'EN · اردو'};
  function render(){
    const mobile=innerWidth<=700;
    english(document.getElementById('topbarTitle'),mobile?'Chapter 2':'Chapter 2 · Dimensions of Culture');
    const active=document.querySelector('.slide:not([hidden])');const source=active?.dataset.theory||'';
    const topic=source.split(/\s*\/\s*/).at(-1)?.trim()||'';
    const family=source.includes('Hofstede')?'2.1 Hofstede':source.includes('Trompenaars')?'2.2 Trompenaars':source.includes('GLOBE')?'2.3 GLOBE':'Introduction';
    const path=document.getElementById('theoryPath');english(path,topic&&topic!==family?family+' · '+topic:family);if(path)path.title=path.textContent;
    english(document.getElementById('prevBtn'),'← Previous');
    const next=document.getElementById('nextBtn');if(next)english(next,/下一步|Next Step/i.test(next.textContent)?'Next Step →':'Next →');
    const page=nav.querySelector('.page-picker');if(page){const text=[...page.childNodes].find(n=>n.nodeType===Node.TEXT_NODE);if(text&&text.data!=='Page ')text.data='Page ';}
    const pictures=document.getElementById('picturesBtn'),count=document.getElementById('pictureCount');
    if(pictures){if(count){let text=[...pictures.childNodes].find(n=>n.nodeType===Node.TEXT_NODE);if(!text)pictures.prepend(text=document.createTextNode(''));if(text.data!=='Page Images ')text.data='Page Images ';}else english(pictures,'Page Images');}
    const mode=document.getElementById('modeBtn');english(mode,mode?.getAttribute('aria-pressed')==='true'?'Self-study':'Class Mode');
    english(document.getElementById('revealBtn'),'Reveal Page');
    const full=document.getElementById('fullscreenBtn');english(full,document.fullscreenElement?'Exit Fullscreen':'Fullscreen');if(full){full.title=full.textContent;full.setAttribute('aria-label',full.textContent);}
    const edit=document.getElementById('editBtn');english(edit,edit?.getAttribute('aria-pressed')==='true'?'Finish Editing':'Edit Locally');
    english(document.getElementById('exportBtn'),'Export HTML');
    const notes=document.getElementById('ccmNotesLauncher');if(notes){if(notes.parentElement!==actions)actions.insertBefore(notes,tools);english(notes,'Notes');}
    const picker=header.querySelector('.chapter2-language-choice');if(picker){picker.setAttribute('aria-label','Chapter language');for(const option of picker.options){if(!option.dataset.fullLabel)option.dataset.fullLabel=option.textContent;const text=names[option.value];if(text&&option.textContent!==text)option.textContent=text;}picker.title=picker.selectedOptions[0]?.dataset.fullLabel||'Chapter language';}
    document.documentElement.style.setProperty('--reader-top',Math.ceil(header.getBoundingClientRect().height)+'px');
  }
  let scheduled=false;const schedule=()=>{if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{scheduled=false;render();});};
  new MutationObserver(schedule).observe(header,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['aria-pressed']});
  new ResizeObserver(schedule).observe(header);addEventListener('resize',schedule);document.addEventListener('fullscreenchange',schedule);
  render();
})();
