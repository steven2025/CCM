(() => {
  const config=window.CCMCourseLocale;
  const dictionary=config.translations;
  const lang=()=>document.getElementById('course-bilingual-language')?.value||'zh';
  const normalize=s=>String(s||'').replace(/\s+/g,' ').trim();
  const get=(key,language)=>language==='zh'?(/[\u3400-\u9fff]/.test(key)?key:''):dictionary[language]?.[normalize(key)]||'';
  const templates=[
    [/^学生：(.*?)\s+班级：(.*)$/u,'学生：{name}　班级：{class}',['name','class']],
    [/^对应项目：(.*)$/u,'对应项目：{project}',['project']],
    [/^选题变更记录（(\d+)）$/u,'选题变更记录（{count}）',['count']],
    [/^提交未完成：(.*)。可刷新记录后重试，已留存附件不会丢失。$/u,'提交未完成：{error}。可刷新记录后重试，已留存附件不会丢失。',['error']],
  ];
  function translate(source,language){
    const direct=get(source,language);if(direct)return direct;
    for(const [pattern,key,names]of templates){const m=source.match(pattern);if(!m)continue;let result=get(key,language);if(!result)return '';names.forEach((name,i)=>{const value=get(m[i+1],language)||m[i+1];result=result.replaceAll('{'+name+'}',value);});return result;}
    const bullet=source.match(/^([·／；]\s*)(.+)$/u);if(bullet){const value=translate(bullet[2],language);if(value)return bullet[1]+value;}
    const history=source.match(/^(\d{4}[^：]+)：(.+?) → (.+)$/u);if(history){const from=get(history[2],language),to=get(history[3],language);if(from&&to)return history[1]+': '+from+' → '+to;}
    for(const separator of [' · ','；','／'])if(source.includes(separator)){const parts=source.split(separator),rendered=parts.map(p=>translate(p,language)||p);if(rendered.some((p,i)=>p!==parts[i]))return rendered.join(separator===' · '?' · ':'; ');}
    // Translate variable prefixes without changing names, filenames or timestamps.
    for(const [key,value]of Object.entries(dictionary.en).filter(([k])=>k.endsWith('：'))){if(source.startsWith(key)&&source.length>key.length){const prefix=get(key,language);if(prefix)return prefix+' '+(translate(source.slice(key.length),language)||source.slice(key.length));}}
    return '';
  }
  window.CCMFinalLocale={translate,message(source){const en=translate(source,'en')||source,l=lang(),local=l==='zh'?source:translate(source,l);return en+(local&&local!==en?'\n'+local:'');},searchText(project){const l=lang();return [project.name,project.cat,project.scene,...project.features].flatMap(s=>[s,get(s,'en'),get(s,l)]).join(' ').toLocaleLowerCase();}};
})();
