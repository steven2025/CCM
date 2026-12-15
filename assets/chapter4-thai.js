(() => {
  'use strict';

  const locales = {
    th: {dictionary:window.CCMChapter4Thai, jump:'ไปยังหน้า…', progress:'ความคืบหน้า ', question:'ข้อที่ ', mba:'นักศึกษา MBA', undergraduate:'นักศึกษาปริญญาตรี', task:'งานที่ ', correct:'✓ วางถูกตำแหน่งแล้ว', retry:'✗ ลองเลือกตำแหน่งอื่น'},
    id: {dictionary:window.CCMChapter4Indonesian, jump:'Ke halaman…', progress:'Kemajuan ', question:'Soal ', mba:'Mahasiswa MBA', undergraduate:'Mahasiswa sarjana', task:'Tugas ', correct:'✓ Penempatan benar!', retry:'✗ Coba tempat lain.'},
    lo: {dictionary:window.CCMChapter4Lao, jump:'ໄປຫາໜ້າ…', progress:'ຄວາມຄືບໜ້າ ', question:'ຂໍ້ທີ ', mba:'ນັກສຶກສາ MBA', undergraduate:'ນັກສຶກສາປະລິນຍາຕີ', task:'ວຽກທີ ', correct:'✓ ວາງຖືກບ່ອນແລ້ວ!', retry:'✗ ລອງເລືອກບ່ອນອື່ນ.'},
    ur: {dictionary:window.CCMChapter4Urdu, jump:'صفحے پر جائیں…', progress:'پیش رفت ', question:'سوال ', mba:'ایم بی اے کے طلبہ', undergraduate:'انڈرگریجویٹ طلبہ', task:'مشق ', correct:'✓ درست جگہ پر رکھا ہے!', retry:'✗ کوئی اور جگہ آزمائیں۔'},
    fr: {dictionary:window.CCMChapter4French, jump:'Aller à la page…', progress:'Progression ', question:'Question ', mba:'Étudiants en MBA', undergraduate:'Étudiants en licence', task:'Exercice ', correct:'✓ Placement correct !', retry:'✗ Essayez un autre emplacement.'},
  };
  const picker = document.getElementById('chapter4-language');
  const han = /[\u3400-\u9fff]/;
  const latin = /[A-Za-z]{2}/;
  const scope = '.slide,#dlgOverlay,#navLabel';
  const ignore = '.ccm-video-caption-strip,script,style,video,audio,iframe,svg,select,textarea,[contenteditable],.ch4-english,.ch4-localized,.ch4-source-zh';
  const normalize = value => value.trim().replace(/\s+/g, ' ');
  const displayLang = () => picker.value;
  const processed = new WeakSet();
  const mode = () => document.documentElement.dataset.chapter4Language;

  function translation(value, lang) {
    const locale = locales[lang];
    if (!locale?.dictionary) return '';
    const dictionary = locale.dictionary;
    const key = normalize(value);
    const direct = dictionary[key];
    if (direct) return direct;
    const prefix = key.match(/^([A-Z][.．] |[✓✗✅]\s*)(.+)$/u);
    if (prefix && dictionary[prefix[2]]) return prefix[1] + dictionary[prefix[2]];
    const role = key.match(/^(.+?)\s+([A-Z]{2})$/);
    if (role && dictionary[role[1]]) return dictionary[role[1]] + ' ' + role[2];
    const progress = key.match(/^(进度|第)\s*(\d+\s*\/\s*\d+)\s*题?$/);
    if (progress) return (progress[1] === '进度' ? locale.progress : locale.question) + progress[2];
    const task = key.match(/^(MBA学员|本科生)\s*·\s*任务\s+(\d+\s*\/\s*\d+)$/);
    if (task) return (task[1] === 'MBA学员' ? locale.mba : locale.undergraduate) + ' · ' + locale.task + task[2];
    const placed = key.match(/^[✓✗]\s*".+"\s*(放对了！|再想想？)$/u);
    if (placed) return placed[1] === '放对了！' ? locale.correct : locale.retry;
    return '';
  }

  function isolateMixedText(value, lang) {
    if (lang !== 'ur') return value;
    // Keep Latin names, acronyms, ranges, fractions and percentages left to right.
    return value.replace(/[A-Za-z0-9]+(?:[.,:/–−+%&-][A-Za-z0-9]+|\s*[/–−+×=]\s*[A-Za-z0-9]+|[ \u00a0]+[A-Za-z][A-Za-z0-9]*)*%?/g,
      part => '\u2066' + part + '\u2069');
  }

  function append(node) {
    if (processed.has(node)) return;
    const parent = node.parentElement;
    const source = normalize(node.data);
    if (!source || !parent || parent.closest(ignore)) return;
    const chinese = han.test(source);
    if (!chinese) {
      const authored = parent.closest('.en');
      if ((authored?.nextElementSibling?.matches('.zh')) ||
          parent.querySelector(':scope > .zh') || !latin.test(source)) return;
    }
    const entries = Object.keys(locales).map(lang => [lang, translation(source, lang)]).filter(([,value]) => value);
    if (!entries.length) return;
    processed.add(node);
    const draggable = parent.closest('[draggable="true"]');
    const lines = entries.map(([lang, translated]) => {
      const line = document.createElement('span');
      line.className = 'ch4-localized';
      line.lang = lang;
      if (lang === 'ur') line.dir = 'rtl';
      const displayed = isolateMixedText(translated,lang);
      if (draggable) line.dataset.localized = displayed;
      else line.textContent = displayed;
      return line;
    });
    if (chinese) {
      const original = document.createElement('span');
      original.className = 'ch4-source-zh';
      original.lang = 'zh-CN';
      original.dataset.locales = entries.map(([lang]) => lang).join(' ');
      node.before(original);
      original.append(node);
      original.after(...lines);
    } else {
      node.after(...lines);
    }
  }

  function scan(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    for (let node; (node = walker.nextNode());) nodes.push(node);
    nodes.forEach(append);
  }

  const jump = document.getElementById('pageJump');
  const originalOptions = [...jump.options].map(option => option.textContent);
  const slideTitles = [...document.querySelectorAll('.slide .slide-title')].map(title => {
    const en = normalize(title.querySelector('.en')?.textContent || '');
    const zh = normalize(title.querySelector('.zh')?.textContent || '');
    return {en, zh};
  });

  function update() {
    document.documentElement.dataset.chapter4Language = displayLang();
    [...jump.options].forEach((option,i) => {
      if (!locales[mode()]) option.textContent = originalOptions[i];
      else if (option.value === '-1') option.textContent = 'Jump to page… / ' + locales[mode()].jump;
      else {
        const title = slideTitles[Number(option.value)];
        if (title.en) option.textContent = (Number(option.value) + 1) + '. ' + [title.en,isolateMixedText(translation(title.en,mode()) || translation(title.zh,mode()),mode())].filter(Boolean).join(' / ');
      }
    });
    for (const input of document.querySelectorAll('.slide [placeholder]')) {
      input.dataset.ch4Placeholder ??= input.placeholder;
      const parts = input.dataset.ch4Placeholder.split('\n');
      const localized = translation(parts.at(-1),mode());
      input.placeholder = localized ? parts[0] + '\n' + isolateMixedText(localized,mode()) : input.dataset.ch4Placeholder;
    }
  }

  const diagram = {
    '绩效':'ผลการทำงาน','冲突程度':'ระดับความขัดแย้ง','非常低效':'ผลการทำงานต่ำมาก',
    '平均绩效':'ผลการทำงานเฉลี่ย','非常高效':'ผลการทำงานสูงมาก','A国文化':'วัฒนธรรม A',
    'B国文化':'วัฒนธรรม B','并购或合资（团队）':'การควบรวมกิจการหรือการร่วมทุน',
  };
  const frenchDiagram = {
    '绩效':'Performance','冲突程度':'Intensité du conflit','非常低效':'Très faible',
    '平均绩效':'Moyenne','非常高效':'Très élevée','A国文化':'Culture A',
    'B国文化':'Culture B','并购或合资（团队）':'Fusion-acquisition ou coentreprise',
  };
  const indonesianDiagram = {
    '绩效':'Kinerja','冲突程度':'Tingkat konflik','非常低效':'Sangat rendah',
    '平均绩效':'Rata-rata','非常高效':'Sangat tinggi','A国文化':'Budaya A',
    'B国文化':'Budaya B','并购或合资（团队）':'Merger, akuisisi, atau usaha patungan',
  };
  const laoDiagram = {
    '绩效':'ຜົນການເຮັດວຽກ','冲突程度':'ລະດັບຄວາມຂັດແຍ່ງ','非常低效':'ຕ່ຳຫຼາຍ',
    '平均绩效':'ສະເລ່ຍ','非常高效':'ສູງຫຼາຍ','A国文化':'ວັດທະນະທຳ A',
    'B国文化':'ວັດທະນະທຳ B','并购或合资（团队）':'ການຄວບລວມ ຫຼື ຮ່ວມທຶນ',
  };
  const urduDiagram = {
    '绩效':'کارکردگی','冲突程度':'اختلاف کی شدت','非常低效':'بہت کم',
    '平均绩效':'اوسط','非常高效':'بہت زیادہ','A国文化':'ثقافت A',
    'B国文化':'ثقافت B','并购或合资（团队）':'انضمام، حصول یا مشترکہ منصوبہ',
  };
  for (const chinese of document.querySelectorAll('.slide svg tspan[lang="zh-CN"]')) {
    chinese.classList.add('ch4-svg-zh');
    for (const [lang, labels] of Object.entries({th:diagram, fr:frenchDiagram, id:indonesianDiagram, lo:laoDiagram, ur:urduDiagram})) {
      const text = labels[chinese.textContent];
      if (!text) continue;
      const line = chinese.cloneNode(false);
      line.classList.remove('ch4-svg-zh');
      line.classList.add('ch4-svg-localized');
      line.setAttribute('lang', lang);
      line.setAttribute('font-size','11');
      if (lang === 'ur') {
        line.setAttribute('direction','rtl');
        if (!line.parentElement?.hasAttribute('text-anchor') && !chinese.parentElement.hasAttribute('text-anchor')) line.setAttribute('text-anchor','end');
      }
      line.textContent = isolateMixedText(text,lang);
      chinese.after(line);
    }
  }

  const queryLang = new URLSearchParams(location.search).get('lang');
  let saved;
  try { saved = localStorage.getItem('ccm-chapter4-language'); } catch {}
  picker.value = queryLang === 'zh' || locales[queryLang] ? queryLang : locales[saved] ? saved : 'zh';
  picker.addEventListener('change', () => {
    try { localStorage.setItem('ccm-chapter4-language', displayLang()); } catch {}
    update();
  });
  document.querySelectorAll(scope).forEach(scan);
  update();
  const observer = new MutationObserver(records => {
    const roots = new Set();
    for (const record of records) {
      const el = record.target.nodeType === Node.TEXT_NODE ? record.target.parentElement : record.target;
      if (!el?.closest(scope) || el.closest(ignore)) continue;
      if (record.addedNodes.length && [...record.addedNodes].every(node => node.classList?.contains('ch4-localized') || node.classList?.contains('ch4-source-zh'))) continue;
      roots.add(el);
    }
    roots.forEach(scan);
  });
  observer.observe(document.body,{subtree:true,childList:true,characterData:true});
})();

