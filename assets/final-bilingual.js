
(() => {
  'use strict';

  const config = window.CCMCourseLocale;
  const translations = config.translations || {};
  const picker = document.querySelector('#course-bilingual-language');
  const roots = config.roots;
  const han = /[\u3400-\u9fff]/;
  const latin = /[A-Za-z]{2}/;
  const normalized = value => value.trim().replace(/\s+/g,' ');
  const englishMark = '.en,.t-en,.th-en';
  const chineseMark = '.zh,.t-zh,.th-zh';
  const ignored = 'script,style,video,audio,iframe,svg,canvas,select,textarea,input,code,pre,[contenteditable],[data-bilingual-skip],.ccm-translation,.ccm-original,#course-bilingual-language';
  const processed = new WeakSet();
  const originals = new WeakMap();
  const optionText = new WeakMap();
  const svgText = new WeakMap();

  function translate(text, lang) {
    const dynamic = window.CCMFinalLocale?.translate(normalized(text),lang);
    if(dynamic)return dynamic;
    const dictionary = translations[lang];
    if (!dictionary) return '';
    const key = normalized(text);
    if (dictionary[key]) return dictionary[key];
    const score = key.match(/^(📊\s*)?你答对\s*(\d+\s*\/\s*\d+)[。．]?\s*(.*)$/u);
    if (score && lang !== 'zh') {
      const summary = {
        en:'Correct: ', th:'ตอบถูก ', fr:'Bonnes réponses : ', id:'Jawaban benar: ',
        lo:'ຕອບຖືກ ', ur:'درست جوابات: ',
      }[lang];
      const tableNote = {
        en:'The red cells show your mistakes and now display the correct answers.',
        th:'ช่องสีแดงคือข้อที่ตอบผิด และแสดงคำตอบที่ถูกต้องแล้ว',
        fr:'Les cases rouges signalent les erreurs et affichent désormais les bonnes réponses.',
        id:'Sel merah menandai kesalahan dan kini menampilkan jawaban yang benar.',
        lo:'ຊ່ອງສີແດງໝາຍເຖິງຂໍ້ທີ່ຕອບຜິດ ແລະ ສະແດງຄຳຕອບທີ່ຖືກແລ້ວ.',
        ur:'سرخ خانے غلطیاں دکھاتے ہیں اور اب ان میں درست جواب درج ہے۔',
      }[lang];
      const note = score[3].includes('红格') ? tableNote : dictionary[normalized(score[3])] || '';
      if (summary) return (score[1] || '') + summary + score[2] + (note ? ' · ' + note : '');
    }
    const group = key.split(' · ');
    if (group.length > 1 && group.every(item=>dictionary[normalized(item)])) {
      return group.map(item=>dictionary[normalized(item)]).join(' · ');
    }
    const list = key.split('、');
    if (list.length > 1 && list.every(item=>dictionary[normalized(item)])) {
      return list.map(item=>dictionary[normalized(item)]).join(lang === 'zh' ? '、' : ', ');
    }
    const preview = key.match(/^分段视频 · (S\d+)（([\d:–-]+)，本段范围内可拖动回看，段尾自动暂停）$/u);
    if (preview) {
      const text = {
        en:'Video segment · $time. You can seek within the segment; playback pauses at the end.',
        th:'ช่วงวิดีโอ · $time เลื่อนดูภายในช่วงนี้ได้ วิดีโอจะหยุดเมื่อจบช่วง',
        fr:'Segment vidéo · $time. Vous pouvez parcourir le segment ; la lecture s’arrête à la fin.',
        id:'Segmen video · $time. Anda dapat menggeser posisi dalam segmen; video dijeda di akhir.',
        lo:'ຊ່ວງວິດີໂອ · $time. ສາມາດເລື່ອນເວລາພາຍໃນຊ່ວງໄດ້ ແລະ ວິດີໂອຈະຢຸດເມື່ອຈົບຊ່ວງ.',
        ur:'ویڈیو کا حصہ · $time۔ آپ اس حصے میں آگے پیچھے جا سکتے ہیں۔ حصہ ختم ہونے پر ویڈیو رک جاتی ہے۔',
      }[lang];
      if (text) return text.replace('$time',preview[1]+' ('+preview[2]+')');
    }
    const prefix = key.match(/^([A-Z][.．]\s*|[✓✗✅]\s*)(.+)$/u);
    if (prefix && dictionary[prefix[2]]) return prefix[1] + dictionary[prefix[2]];
    const suffix = key.match(/^(.+?)([：:]?\s*\d+(?:\s*[/–-]\s*\d+)?(?:[、,\s]*[A-Z])*)$/u);
    if (suffix && dictionary[normalized(suffix[1])]) return dictionary[normalized(suffix[1])] + ' ' + suffix[2];
    return '';
  }

  function direction(text, lang) {
    return lang === 'ur'
      ? text.replace(/[A-Za-z0-9]+(?:[.,:/–−+%&-][A-Za-z0-9]+|\s*[/–−+×=]\s*[A-Za-z0-9]+|[ \u00a0]+[A-Za-z][A-Za-z0-9]*)*%?/g,
          value => '\u2066' + value + '\u2069')
      : text;
  }

  function line(text, lang, className = 'ccm-translation') {
    const node = document.createElement('span');
    node.className = className;
    node.lang = lang;
    if (lang === 'ur') node.dir = 'rtl';
    node.textContent = direction(text,lang);
    return node;
  }

  function existingEnglish(parent) {
    const zh = parent.closest(chineseMark);
    if (!zh) return '';
    const en = [...zh.parentElement.children].find(node => node.matches(englishMark) && !han.test(node.textContent));
    if (!en) return '';
    if (zh.compareDocumentPosition(en) & Node.DOCUMENT_POSITION_FOLLOWING) zh.before(en);
    return normalized(en.textContent);
  }

  function reorder(root) {
    for (const cell of root.querySelectorAll?.('td,th') || []) {
      const br = [...cell.children].find(el=>el.tagName==='BR');
      const before = br?.previousSibling;
      const after = br?.nextSibling;
      if (before?.nodeType !== Node.TEXT_NODE || !after ||
          !han.test(before.data) || han.test(after.textContent) || !latin.test(after.textContent)) continue;
      const en = line(normalized(after.textContent),'en','en');
      const zh = line(normalized(before.data),'zh-CN','zh');
      before.before(en,zh);
      before.remove(); br.remove(); after.remove();
    }
    for (const explain of root.querySelectorAll?.('.explain') || []) {
      const next = explain.nextElementSibling;
      if (next?.matches('.explain') && han.test(explain.textContent) && latin.test(next.textContent) && !han.test(next.textContent)) {
        next.classList.add('en');
        explain.classList.add('zh');
        explain.before(next);
      }
    }
  }

  function isFlexOrGrid(node) {
    return /flex|grid/.test(getComputedStyle(node).display);
  }

  function decorate(text) {
    const parent = text.parentElement;
    if (!parent || parent.closest(ignored) || processed.has(text)) return;
    const source = normalized(text.data);
    if (!source || !han.test(source) && !latin.test(source)) return;
    const hasChinese = han.test(source);
    const authoredEnglish = hasChinese ? existingEnglish(parent) : '';
    if (!hasChinese) {
      const authored = parent.closest(englishMark);
      if (authored && [...authored.parentElement.children].some(el=>el.matches(chineseMark))) return;
      if (source.length < 3) return;
    }
    let chinese = hasChinese ? source : translate(source,'zh');
    const parts = hasChinese && (source.match(/^(.+)\s+(?:·|｜|\/)\s+(.+)$/u) ||
      (parent.closest('td,th') && source.match(/^([\u3400-\u9fff][\u3400-\u9fff、/（）\s]{1,26}) ([A-Za-z][A-Za-z \/-]+)$/u)));
    const inlinePair = parts && !authoredEnglish && (han.test(parts[1]) !== han.test(parts[2])) && latin.test(han.test(parts[1]) ? parts[2] : parts[1]);
    let english = authoredEnglish || (hasChinese ? translate(source,'en') : source);
    if (inlinePair) {
      english = han.test(parts[1]) ? parts[2] : parts[1];
      chinese = han.test(parts[1]) ? parts[1] : parts[2];
    }
    const peers = Object.keys(translations).filter(lang=>lang !== 'en').flatMap(lang => {
      if (lang === 'zh') return !hasChinese && chinese ? [line(chinese,'zh-CN')] : [];
      const translated = translate(source,lang) || (chinese ? translate(chinese,lang) : '') || (english ? translate(english,lang) : '');
      return translated ? [line(translated,lang)] : [];
    });
    if (!english && !peers.length) return;
    if (!hasChinese && !peers.length) return;
    if (hasChinese && authoredEnglish && !peers.length) return;
    processed.add(text);
    if (!hasChinese) {
      if (isFlexOrGrid(parent)) {
        const pair = document.createElement('span');
        pair.className = 'ccm-pair';
        text.before(pair);
        pair.append(text,...peers);
      } else text.after(...peers);
      return;
    }
    const original = line(text.data,'zh-CN','ccm-original');
    original.dataset.locales = peers.map(node=>node.lang).join(' ');
    if (inlinePair) original.textContent = chinese;
    const addition = english && !authoredEnglish ? [line(english,'en')] : [];
    if (isFlexOrGrid(parent)) {
      const pair = document.createElement('span');
      pair.className = 'ccm-pair';
      pair.append(...addition,original,...peers);
      text.replaceWith(pair);
    } else text.replaceWith(...addition,original,...peers);
  }

  function options(root) {
    for (const option of root.querySelectorAll?.('select option') || []) {
      if (option.closest('#course-bilingual-language,[data-bilingual-skip]')) continue;
      if (!option.hasAttribute('value')) option.value = option.value;
      const src = optionText.get(option) || normalized(option.textContent);
      if (!optionText.has(option)) optionText.set(option,src);
      const number = src.match(/^(\d+[.．]\s*)(.*)$/u);
      const key = number?.[2] || src;
      const english = han.test(key) ? translate(key,'en') : key;
      const lang = picker?.value || 'zh';
      const localized = lang === 'zh' && han.test(key) ? key : translate(key,lang);
      const next = english ? (number?.[1] || '') + [english,localized].filter(Boolean).join(' / ') : src;
      if (next !== option.textContent) option.textContent = next;
    }
  }

  function diagrams(root) {
    const lang = picker?.value || 'zh';
    for (const label of root.querySelectorAll?.('svg text[x][y]') || []) {
      if (label.children.length && !svgText.has(label)) continue;
      const source = svgText.get(label) || normalized(label.textContent);
      if (!han.test(source)) continue;
      const english = translate(source,'en');
      const local = lang === 'zh' ? source : translate(source,lang);
      if (!english || !local || label.dataset.ccmLabel === lang) continue;
      svgText.set(label,source);
      label.dataset.ccmLabel = lang;
      const x = label.getAttribute('x');
      const y = Number(label.getAttribute('y'));
      if (!Number.isFinite(y)) continue;
      const size = Math.min(11,Number(label.getAttribute('font-size')) || 10);
      const make = (value, dy, language) => {
        const span = document.createElementNS(label.namespaceURI,'tspan');
        span.setAttribute('x',x);
        span.setAttribute('y',String(y+dy));
        span.setAttribute('lang',language);
        span.style.fontSize = size+'px';
        if (language === 'ur') span.setAttribute('direction','rtl');
        span.textContent = direction(value,language);
        return span;
      };
      label.replaceChildren(make(english,-4,'en'),make(local,6,lang==='zh'?'zh-CN':lang));
    }
  }

  function scan(root) {
    reorder(root);
    if (!root?.isConnected) return;
    const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    for(let text; (text=walk.nextNode());) nodes.push(text);
    nodes.forEach(decorate);
    options(root);
    diagrams(root);
    for(const element of root.querySelectorAll?.('[aria-label]')||[]){
      if(element.closest('[data-bilingual-skip],#course-bilingual-language'))continue;
      const key='finalAriaSource';element.dataset[key]??=element.getAttribute('aria-label');
      const source=element.dataset[key],en=translate(source,'en'),lang=picker?.value||'zh',local=lang==='zh'?source:translate(source,lang);
      if(en)element.setAttribute('aria-label',[en,local].filter(Boolean).join(' / '));
    }
    for (const field of root.querySelectorAll?.('[placeholder]') || []) {
      if (!originals.has(field)) originals.set(field,field.placeholder);
      const value = originals.get(field);
      const lang = picker?.value || 'zh';
      const english = han.test(value) ? translate(value,'en') : value;
      const local = lang === 'zh' ? (han.test(value) ? value : translate(value,'zh')) : translate(value,lang);
      field.placeholder = [english,local].filter(Boolean).join(field.tagName==='TEXTAREA' ? '\n' : ' / ') || value;
    }
  }

  function update() {
    const lang = picker?.value || 'zh';
    document.documentElement.dataset.ccmLocale = lang;
    document.querySelectorAll(roots).forEach(scan);
  }

  if (picker) {
    const selected = new URLSearchParams(location.search).get('lang');
    let saved;
    try { saved = sessionStorage.getItem('ccm-course-bilingual-language'); } catch {}
    const modes = [...picker.options].map(option=>option.value);
    if (modes.includes(selected)) picker.value=selected;
    else if (modes.includes(saved)) picker.value=saved;
    picker.addEventListener('change',() => {
      try { sessionStorage.setItem('ccm-course-bilingual-language',picker.value); } catch {}
      update();
    });
  }
  update();
  const observer = new MutationObserver(records => {
    const changed = new Set();
    for (const record of records) {
      for (const item of record.addedNodes) if (item.matches?.(roots)) changed.add(item);
      const el = record.target.nodeType === Node.TEXT_NODE ? record.target.parentElement : record.target;
      if (!el?.closest(roots)) continue;
      if (el.matches('select') && !el.closest('#course-bilingual-language')) { options(el); continue; }
      if (el.closest(ignored)) continue;
      if (record.addedNodes.length && [...record.addedNodes].every(node=>node.matches?.('.ccm-translation,.ccm-original'))) continue;
      changed.add(el);
    }
    changed.forEach(scan);
  });
  observer.observe(document.body,{childList:true,subtree:true,characterData:true});
})();

