(() => {
  const data = window.CCMSiheLocaleData || {};
  const languages = [
    ['zh', 'English / 中文'], ['th', 'English / ไทย'], ['fr', 'English / Français'],
    ['id', 'English / Bahasa Indonesia'], ['lo', 'English / ລາວ'], ['ur', 'English / اردو'],
  ];
  const han = /[\u3400-\u9fff]/;
  const ignored = 'script,style,option,svg,canvas,video,audio,iframe,code,pre,[contenteditable],.sihe-i18n-pair,.sihe-language-picker,.sihe-caption-picker,#subtitleText,#overlayTextInner';
  let lang = new URLSearchParams(location.search).get('lang');
  try { if (!languages.some(x => x[0] === lang)) lang = sessionStorage.getItem('ccm-course-bilingual-language'); } catch {}
  if (!languages.some(x => x[0] === lang)) lang = 'zh';

  const clean = s => String(s || '').replace(/\s+/g, ' ').trim();
  const originalTitle = document.title;
  function translate(source, target) {
    const value = clean(source);
    const direct = data[target]?.[value];
    if (direct) return direct;
    const scene = value.match(/^场景\s*(\d+)( 🔒)?$/u);
    if (scene && data[target]) return data[target]['场景'] + ' ' + scene[1] + (scene[2] || '');
    if (value.startsWith('✗ 提交失败：') && data[target]) {
      const reason = value.slice('✗ 提交失败：'.length).replace(/。请检查网络后重试。$/, '');
      return '✗ ' + data[target]['提交失败，请检查网络后重试。'] + (data[target][reason] ? ' ' + data[target][reason] : '');
    }
    const prefix = value.match(/^([A-Z][.)]\s*|[✓✗✅]\s*)(.+)$/u);
    if (prefix) {
      const rest = data[target]?.[clean(prefix[2])];
      if (rest) return prefix[1] + rest;
    }
    const answer = value.match(/^(✗\s*再想想。正确答案是：)([A-Z、, ]+)$/u);
    if (answer && target !== 'zh') {
      const heads = {en:'✗ Try again. Correct answer: ',th:'✗ ลองคิดอีกครั้ง คำตอบที่ถูกต้อง: ',fr:'✗ Réessayez. Bonne réponse : ',id:'✗ Coba lagi. Jawaban yang benar: ',lo:'✗ ລອງຄິດອີກຄັ້ງ. ຄຳຕອບທີ່ຖືກ: ',ur:'✗ دوبارہ سوچیں۔ درست جواب: '};
      return (heads[target] || answer[1]) + '\u2066' + answer[2].replace(/、/g, ', ') + '\u2069';
    }
    return '';
  }
  function pairText(source) {
    const original = clean(source);
    const english = translate(original, 'en');
    const local = lang === 'zh' ? original : translate(original, lang);
    if (!english) return original;
    return english + '\n' + (local || original);
  }
  window.CCMSiheI18n = {
    pairText,
    getLanguage: () => lang,
    translate,
  };

  const style = document.createElement('style');
  style.textContent = `
    .sihe-language-picker{position:fixed;right:14px;top:12px;z-index:300;padding:8px 12px;border:1px solid #90a9ef;border-radius:12px;background:#111a33;color:#fff;font:600 14px/1.2 "Segoe UI",sans-serif;box-shadow:0 5px 18px #0005;max-width:min(56vw,260px)}
    .sihe-i18n-pair{display:inline-flex;flex-direction:column;max-width:100%;vertical-align:middle;line-height:1.35;white-space:normal;gap:.08em}
    .sihe-i18n-en{display:block;direction:ltr;unicode-bidi:plaintext;overflow-wrap:anywhere}
    .sihe-i18n-local{display:block;direction:ltr;unicode-bidi:plaintext;overflow-wrap:anywhere}
    html[data-sihe-language="ur"] .sihe-i18n-local{direction:rtl;text-align:right}
    #subtitleBar{white-space:pre-line;overflow-wrap:anywhere}
    #subtitleText,#overlayTextInner{white-space:pre-line;unicode-bidi:plaintext;overflow-wrap:anywhere}
    #subtitleBar{max-height:calc(100% - 80px);overflow-y:auto;font-size:clamp(15px,1.25vw,19px);line-height:1.45}
    #overlay.show{justify-content:safe center}
    #overlayText{font-size:clamp(16px,1.5vw,22px);line-height:1.45;min-height:0;flex:none;margin-bottom:16px}
    #overlayBtns{flex:none}
    #quizBox{max-height:82vh;overflow-y:auto;overscroll-behavior:contain}
    #overlay{overflow-y:auto}
    @media(max-width:700px){.sihe-language-picker{top:8px;right:8px;padding:7px 9px;font-size:12px}.author-bar{padding-right:160px!important;gap:8px!important;flex-wrap:wrap}.sihe-i18n-pair{max-width:100%}#subtitleBar{padding:10px 14px!important;font-size:clamp(14px,3.7vw,19px)!important;bottom:64px!important}}
  `;
  document.head.appendChild(style);

  const picker = document.createElement('select');
  picker.className = 'sihe-language-picker';
  picker.setAttribute('aria-label', 'Choose language');
  languages.forEach(([code, label]) => {
    const option = document.createElement('option'); option.value = code; option.textContent = label; picker.appendChild(option);
  });
  picker.value = lang;
  document.body.appendChild(picker);

  function applyTextNode(node) {
    const parent = node.parentElement;
    const source = clean(node.nodeValue);
    if (!source || !parent || parent.closest(ignored) || !han.test(source)) return;
    const english = translate(source, 'en');
    if (!english) return;
    const local = lang === 'zh' ? source : (translate(source, lang) || source);
    const pair = document.createElement('span');
    pair.className = 'sihe-i18n-pair'; pair.dataset.sourceText = source;
    const en = document.createElement('span'); en.className = 'sihe-i18n-en'; en.lang = 'en'; en.textContent = english;
    const loc = document.createElement('span'); loc.className = 'sihe-i18n-local'; loc.lang = lang === 'zh' ? 'zh-CN' : lang; loc.dir = lang === 'ur' ? 'rtl' : 'ltr'; loc.textContent = local;
    pair.append(en, loc);
    node.replaceWith(pair);
  }
  function applyTree(root = document.body) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = []; for (let n; (n = walker.nextNode());) nodes.push(n);
    nodes.forEach(applyTextNode);
    for (const el of root.querySelectorAll?.('[placeholder],[title],[aria-label]') || []) {
      if (el.closest(ignored)) continue;
      for (const attr of ['placeholder', 'title', 'aria-label']) {
        const value = el.getAttribute(attr); if (!value) continue;
        const key = 'data-sihe-' + attr;
        if (!el.hasAttribute(key)) el.setAttribute(key, value);
        const source = el.getAttribute(key), en = translate(source, 'en');
        if (!en) continue;
        const local = lang === 'zh' ? source : (translate(source, lang) || source);
        el.setAttribute(attr, attr === 'placeholder' ? `${en}\n${local}` : `${en} / ${local}`);
      }
    }
  }
  function refresh() {
    document.documentElement.dataset.siheLanguage = lang;
    picker.value = lang;
    document.title = pairText(originalTitle).replace('\n', ' · ');
    document.querySelectorAll('.sihe-i18n-pair').forEach(pair => {
      const source = pair.dataset.sourceText;
      const en = pair.querySelector('.sihe-i18n-en'), loc = pair.querySelector('.sihe-i18n-local');
      en.textContent = translate(source, 'en') || source;
      loc.textContent = lang === 'zh' ? source : (translate(source, lang) || source);
      loc.lang = lang === 'zh' ? 'zh-CN' : lang;
      loc.dir = lang === 'ur' ? 'rtl' : 'ltr';
    });
    applyTree();
    window.dispatchEvent(new CustomEvent('sihe-language-change', {detail:{language:lang}}));
  }
  picker.addEventListener('change', () => {
    lang = picker.value;
    try { sessionStorage.setItem('ccm-course-bilingual-language', lang); } catch {}
    refresh();
  });
  document.documentElement.dataset.siheLanguage = lang;
  document.title = pairText(originalTitle).replace('\n', ' · ');
  applyTree();
  const observer = new MutationObserver(records => {
    const roots = new Set();
    for (const record of records) {
      if (record.type === 'characterData') {
        if (!record.target.parentElement?.closest(ignored)) roots.add(record.target.parentElement || document.body);
      } else for (const node of record.addedNodes) {
        if (node.nodeType === Node.ELEMENT_NODE && !node.matches('.sihe-i18n-pair') && !node.closest(ignored)) roots.add(node);
        else if (node.nodeType === Node.TEXT_NODE && !node.parentElement?.closest(ignored)) roots.add(node.parentElement || document.body);
      }
    }
    roots.forEach(applyTree);
  });
  observer.observe(document.body, {childList:true, subtree:true, characterData:true});
})();
