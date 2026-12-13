(() => {
  const chapter=document.currentScript.dataset.chapter;
  const header=document.querySelector('.topbar');if(!header)return;
  header.classList.add('ccm-compact-toolbar');
  header.setAttribute('data-bilingual-skip','');
  const title=document.getElementById('navLabel'),jump=document.getElementById('pageJump');
  const picker=header.querySelector('#chapter3Language,#chapter4-language,#course-bilingual-language');
  const nav=document.createElement('nav');nav.className='compact-page-nav';nav.setAttribute('aria-label','Chapter pages');
  for(const el of [document.getElementById('btnPrev'),jump,document.getElementById('btnNext')])if(el)nav.append(el);
  const actions=document.createElement('div');actions.className='compact-reader-actions';
  if(picker){picker.classList.add('compact-language');picker.setAttribute('data-bilingual-skip','');actions.append(picker);}
  const tools=document.createElement('details');tools.className='compact-tools';
  const summary=document.createElement('summary');summary.textContent='Tools';
  const panel=document.createElement('div');panel.className='compact-tools-panel';tools.append(summary,panel);
  const modes=header.querySelector('.mode-toggle');if(modes)panel.append(modes);
  actions.append(tools);header.append(nav,actions);
  const titles={3:'Cross-Cultural Communication',4:'Building a Cross-Cultural Team',5:'Cross-Cultural HRM',6:'Global Compensation'};
  const names={'zh-CN':'EN · 中文',zh:'EN · 中文',th:'EN · ไทย',fr:'EN · FR',id:'EN · ID',lo:'EN · ລາວ',ur:'EN · اردو'};
  const set=(el,text)=>{if(el&&el.textContent!==text)el.textContent=text;};
  const media=matchMedia('(min-width:701px)');const fitTools=()=>tools.open=media.matches;media.addEventListener('change',fitTools);fitTools();
  function render(){
    set(title,'Chapter '+chapter+(innerWidth>700?' · '+titles[chapter]:''));
    set(document.getElementById('btnPrev'),'← Previous');set(document.getElementById('btnNext'),'Next →');
    set(document.getElementById('btnClass'),'Classroom');set(document.getElementById('btnSelf'),'Self-study');
    const notes=document.getElementById('ccmNotesLauncher');
    if(notes){if(notes.parentElement!==actions)actions.insertBefore(notes,tools);set(notes,'Notes');}
    if(picker)for(const option of picker.options){if(!option.dataset.fullLabel)option.dataset.fullLabel=option.textContent;set(option,names[option.value]||option.textContent);}
    if(picker){picker.title=picker.selectedOptions[0]?.dataset.fullLabel||'Chapter language';picker.setAttribute('aria-label','Chapter language');}
    const height=Math.ceil(header.getBoundingClientRect().height);
    for(const key of ['--chapter-toolbar-height','--chapter4-toolbar-height'])if(document.documentElement.style.getPropertyValue(key)!==height+'px')document.documentElement.style.setProperty(key,height+'px');
  }
  let scheduled=false;function schedule(){if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{scheduled=false;render();});}
  new MutationObserver(schedule).observe(header,{childList:true,subtree:true,characterData:true});
  new MutationObserver(schedule).observe(document.body,{childList:true});
  new ResizeObserver(schedule).observe(header);addEventListener('resize',schedule);
  header.addEventListener('click',render);header.addEventListener('change',render);render();
})();
