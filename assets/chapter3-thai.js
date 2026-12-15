(() => {
  const locale = {...window.CCMChapter3Thai, fr:window.CCMChapter3French, id:window.CCMChapter3Indonesian, lo:window.CCMChapter3Lao, ur:window.CCMChapter3Urdu};
  const supports = lang => ['th','fr','id','lo','ur'].includes(lang) && Boolean(locale[lang]);
  const picker = document.getElementById('chapter3Language');
  const embedded = document.body.hasAttribute('data-c3-aie');
  const requested = new URLSearchParams(location.search).get('lang');
  if (!locale.th || (!picker && !embedded)) return;
  const selected = () => picker?.value || (supports(requested) ? requested : 'zh-CN');
  const embeddedChinese = () => embedded && selected() === 'zh-CN';

  const roots = embedded ? 'body' : '.slide,.topbar,#pageFootLabel,[role="dialog"],dialog,#iwaoModal,#moonVideoModal,#tableModal,#readingModal,#caseWorkshopModal,.case-submit-dialog,#ccmNotesPanel,#ccmNotesLauncher';
  const skipped = '[data-bilingual-skip],.chapter3-caption-toolbar,.case-caption-control,.case-caption-output,script,style,video,audio,img,pre,code,noscript,input,textarea,[contenteditable],[data-identity],.case-workshop-cap,.avatar,#chapter3Language,.topbar button,.c3-local-line';
  const chineseLine = '.zh,[lang="zh-CN"],.bi-zh';
  const englishLine = '.en,[lang="en"],.bi-en';
  const normalize = text => text.trim().replace(/\s+/g, ' ');
  const han = /[\u3400-\u9fff]/u;
  const thai = /[\u0e00-\u0e7f]/u;
  const renderedLines = new WeakMap();
  const originalOptions = new WeakMap();
  const placeholderSources = new WeakMap();

  function lookup(text, language = selected()) {
    const dictionary = locale[language];
    if (!dictionary) return '';
    if (Object.hasOwn(dictionary,text)) return dictionary[text];
    const score = text.match(/^(同性|异性)平均得分：([\d.]+ \/ 5)$/u);
    if (score) {
      const label = language === 'en'
        ? (score[1] === '同性' ? 'Same-gender' : 'Opposite-gender') + ' average: '
        : language === 'fr'
          ? 'Moyenne — contacts avec des personnes ' + (score[1] === '同性' ? 'du même genre : ' : 'd’un autre genre : ')
          : language === 'id'
            ? 'Rata-rata kontak dengan ' + (score[1] === '同性' ? 'sesama gender: ' : 'gender berbeda: ')
            : language === 'lo'
              ? 'ຄະແນນສະເລ່ຍດ້ານການສຳຜັດກັບຄົນ' + (score[1] === '同性' ? 'ເພດດຽວກັນ: ' : 'ຕ່າງເພດ: ')
                : language === 'ur'
                ? (score[1] === '同性' ? 'ہم جنس افراد سے جسمانی رابطے کا اوسط: ' : 'مخالف جنس کے افراد سے جسمانی رابطے کا اوسط: ')
                : 'คะแนนเฉลี่ยสำหรับ'  + (score[1] === '同性' ? 'เพศเดียวกัน: ' : 'เพศตรงข้าม: ');
      return label + score[2];
    }
    const checked = text.match(/^✓\s+(.+)$/u);
    if (checked && dictionary[checked[1]]) return '✓ ' + dictionary[checked[1]];
    const parts = text.split(/(?<=[。！？])\s*|(?<=[.?!])\s+(?=[A-Z])/u).filter(Boolean);
    if (parts.length > 1 && parts.every(part => dictionary[part])) {
      return parts.map(part => dictionary[part]).join(' ');
    }
    return '';
  }

  function updateLocaleLine(line, text) {
    const language = selected();
    line.lang = language;
    if (language === 'ur') line.dir = 'rtl';
    else line.removeAttribute('dir');

    // Keep Latin names, percentages, ranges and ratios in left-to-right order.
    const displayed = language === 'ur'
      ? text.replace(/(?:[$€£]\s*)?[A-Za-z0-9]+(?:[.,:/–−+%-][A-Za-z0-9%]+|\s*[/–−+×=]\s*[A-Za-z0-9]+|[ \u00a0]+[A-Za-z][A-Za-z0-9]*)*%?/g, part => '\u2066' + part + '\u2069')
      : text;
    if (line.textContent !== displayed) line.textContent = displayed;
  }

  function localizedLine(text) {
    const span = document.createElement('span');
    span.className = 'c3-local-line c3-line';
    updateLocaleLine(span, text);
    return span;
  }

  function peerOf(line, selector) {
    return [line.previousElementSibling, line.nextElementSibling].find(el => el?.matches(selector));
  }

  function addTranslation(chinese) {
    if (chinese.closest(skipped) || chinese.closest('.c3-local-added') || chinese.querySelector(chineseLine)) return;
    const source = normalize(chinese.textContent);
    if (!source) return;
    const english = peerOf(chinese, englishLine) || chinese.closest('.c3-pair')?.querySelector(englishLine);
    const translated = lookup(source) || (han.test(source) ? lookup(normalize(english?.textContent || '')) : '');
    const rendered = renderedLines.get(chinese);
    if (rendered?.isConnected) {
      if (translated) updateLocaleLine(rendered, translated);
      if (!translated) {
        rendered.remove();
        renderedLines.delete(chinese);
        chinese.classList.remove('c3-local-source');
      }
      return;
    }
    if (!translated) return;
    let prior = english;
    if (!prior) {
      const text = lookup(source, 'en');
      if (!text) return;
      prior = document.createElement('span');
      prior.className = 'c3-line c3-local-only';
      prior.lang = 'en';
      prior.textContent = text;
      chinese.before(prior);
    }
    const line = localizedLine(translated);
    renderedLines.set(chinese,line);
    if (prior.parentElement === chinese.parentElement && prior.nextElementSibling === chinese) {
      chinese.after(line);
    } else {
      prior.after(line);
    }
    chinese.classList.add('c3-local-source');
  }

  function decorateText(element) {
    if (element.closest(skipped) || element.closest('.c3-pair,.zh,.bi-zh,[lang="zh-CN"]:not(html),.c3-line')) return;
    if (element.matches('.en,.bi-en,[lang="en"]') && peerOf(element, chineseLine)) return;
    for (const node of [...element.childNodes]) {
      if (node.nodeType !== Node.TEXT_NODE) continue;
      const source = normalize(node.data);
      if (!source || thai.test(source) || element.matches('option') || element.matches('.lang')) continue;
      // Stage controls often already have a Chinese and English label in one text node.
      if (embedded && element.matches('button:not(.chip),h4,h5,summary,.dz-empty,.hint')) {
        const parts = source.split(/\s+(?:\/|·)\s+/u);
        if (parts.length === 2 && han.test(parts[0]) && !han.test(parts[1]) && /[A-Za-z]/.test(parts[1])) {
          const [chinese,english] = parts;
          const translated = supports(selected()) && (lookup(chinese) || lookup(english));
          const pair = document.createElement('span');
          pair.className = 'c3-pair';
          const en = document.createElement('span');
          en.className = 'c3-line';
          en.lang = 'en';
          en.textContent = english;
          const other = document.createElement('span');
          other.className = 'c3-line';
          if (translated) updateLocaleLine(other,translated);
          else {
            other.lang = 'zh-CN';
            other.textContent = chinese;
          }
          pair.append(en,other);
          node.replaceWith(pair);
          continue;
        }
      }
      if (embeddedChinese()) {
        const english = han.test(source) && lookup(source,'en');
        if (!english) continue;
        const pair = document.createElement('span');
        pair.className = 'c3-pair';
        for (const [lang,value] of [['en',english],['zh-CN',node.data]]) {
          const line = document.createElement('span');
          line.className = 'c3-line';
          line.lang = lang;
          line.textContent = value;
          pair.append(line);
        }
        node.replaceWith(pair);
        continue;
      }
      const translation = lookup(source);
      if (!translation) continue;
      const bilingual = document.createElement('span');
      bilingual.className = 'c3-pair c3-local-added';
      bilingual.dataset.c3Text = source;
      const base = document.createElement('span');
      base.className = 'c3-line';
      base.textContent = node.data;
      if (han.test(source)) {
        const en = lookup(source, 'en');
        if (!en) continue;
        base.lang = 'zh-CN';
        base.classList.add('c3-local-source');
        const english = document.createElement('span');
        english.className = 'c3-line c3-local-only';
        english.lang = 'en';
        english.textContent = en;
        bilingual.append(english, localizedLine(translation), base);
      } else {
        base.lang = 'en';
        bilingual.append(base, localizedLine(translation));
      }
      node.replaceWith(bilingual);
    }
  }

  function refreshGenerated() {
    for (const pair of document.querySelectorAll('.c3-local-added')) {
      const line = pair.querySelector('.c3-local-line');
      const translation = lookup(pair.dataset.c3Text);
      if (!supports(selected()) || !line) continue;
      line.hidden = !translation;
      if (translation) {
        updateLocaleLine(line, translation);
      }
      pair.classList.toggle('c3-local-untranslated',!translation);
    }
  }

  function refreshPlaceholders(root) {
    for (const input of [root, ...root.querySelectorAll('[placeholder]')]) {
      if (!input.hasAttribute('placeholder')) continue;
      const previous = placeholderSources.get(input);
      const current = input.getAttribute('placeholder');
      const original = previous && current === previous.rendered ? previous.original : current;
      const english = locale.en[original];
      const translated = lookup(original);
      const rendered = supports(selected()) && translated ? [english, translated].filter(Boolean).join(' / ') : original;
      placeholderSources.set(input, {original, rendered});
      if (rendered !== current) input.setAttribute('placeholder', rendered);
    }
  }

  function refreshContextQuizOptions() {
    for (const option of document.querySelectorAll('#quizA option,#quizB option,#quizC option')) {
      const source=option.dataset.c3OptionSource;
      if (!source) continue;
      const en=locale.en[source] || window.CCMChapter3Bilingual?.en[source];
      const second=supports(selected()) ? lookup(source) : source;
      const text=[en,second].filter(Boolean).join(' / ');
      if (option.textContent!==text) option.textContent=text;
    }
  }

  function refreshPageJump() {
    const options = document.querySelectorAll('#pageJump option');
    const slides = document.querySelectorAll('.slide');
    for (const option of options) {
      if (!originalOptions.has(option)) originalOptions.set(option, option.textContent);
      const original = originalOptions.get(option);
      const page = Number(option.value);
      const heading = slides[page]?.querySelector('.slide-title');
      const en = normalize(heading?.querySelector(englishLine)?.textContent || '');
      const zh = normalize(heading?.querySelector(chineseLine)?.textContent || '');
      const translated = lookup(zh) || lookup(en);
      const prompt = {th:'ไปยังหน้า…', fr:'Aller à la page…', id:'Lompat ke halaman…', lo:'ໄປຫາໜ້າ…', ur:'صفحے پر جائیں…'}[selected()];
      const next = supports(selected())
        ? page === -1 ? 'Jump to page… / ' + prompt : en ? (page + 1) + '. ' + en + (translated ? ' / ' + translated : '') : String(page + 1)
        : original;
      if (option.textContent !== next) option.textContent = next;
    }
  }

  function scan(root) {
    if (!(root instanceof Element) || !root.isConnected || root.closest(skipped)) return;
    if (!root.closest(roots)) return;
    if (root.matches(chineseLine)) addTranslation(root);
    for (const line of root.querySelectorAll(chineseLine)) addTranslation(line);
    for (const element of [root, ...root.querySelectorAll('*')]) decorateText(element);
    refreshPlaceholders(root);
  }

  function apply() {
    document.documentElement.dataset.c3Language = selected();
    if (supports(selected()) || embeddedChinese()) document.querySelectorAll(roots).forEach(scan);
    else document.querySelectorAll(roots).forEach(refreshPlaceholders);
    refreshGenerated();
    refreshContextQuizOptions();
    refreshPageJump();
  }

  if (picker) {
    window.CCMChapter3RefreshNavigation = () => {
      if (!supports(selected())) return;
      for (const id of ['navLabel','pageFootLabel']) {
        const label = document.getElementById(id);
        if (label) decorateText(label);
      }
    };
    picker.value = supports(requested) ? requested : 'zh-CN';
    picker.addEventListener('change', apply);
  }
  apply();

  // Course interactions rebuild controls and feedback. Scan only the changed subtrees.
  const observer = new MutationObserver(records => {
    if (!supports(selected()) && !embeddedChinese()) return;
    const affected = new Set();
    for (const record of records) {
      const target = record.target.nodeType === Node.TEXT_NODE ? record.target.parentElement : record.target;
      if (target?.closest(roots) && !target.closest(skipped) && !target.closest('#pageJump')) affected.add(target);
      for (const added of record.addedNodes) {
        if (!(added instanceof Element)) continue;
        if (added.closest(roots)) affected.add(added);
        else added.querySelectorAll(roots).forEach(root => affected.add(root));
      }
    }
    for (const root of affected) scan(root);
  });
  observer.observe(document.body,{subtree:true,childList:true,characterData:true});
})();
