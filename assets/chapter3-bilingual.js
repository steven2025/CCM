(() => {
  const translations = window.CCMChapter3Bilingual;
  if (!translations) return;
  const regions = '.slide, .topbar, #iwaoModal, #moonVideoModal, #tableModal, #readingModal, #caseWorkshopModal, .case-submit-dialog, #ccmNotesPanel, #ccmNotesLauncher';
  const excluded = '[data-bilingual-skip],.chapter3-caption-toolbar,.case-caption-control,.case-caption-output,script,style,video,audio,input,textarea,pre,code,noscript,svg,.c3-pair,.c3-line,[contenteditable],.case-workshop-cap,[data-identity],[data-previous] a';
  const han = /[\u3400-\u9fff]/u;
  const latin = /[A-Za-z]{2}/;
  const normalize = value => value.trim().replace(/\s+/g, ' ');

  function pair(en, zh) {
    const stack = document.createElement('span');
    stack.className = 'c3-pair';
    for (const [lang, value] of [['en', en], ['zh-CN', zh]]) {
      const line = document.createElement('span');
      line.className = 'c3-line';
      line.lang = lang;
      line.textContent = value;
      stack.append(line);
    }
    return stack;
  }

  function inlinePair(text) {
    const parts = text.split(/\s+[\/·|]\s+/).filter(Boolean);
    if (parts.length === 2) {
      const [first, second] = parts;
      if (han.test(first) && !han.test(second) && latin.test(second)) return [second, first];
      if (!han.test(first) && latin.test(first) && han.test(second)) return [first, second];
    }
    const round = text.match(/^(ROUND\s+\d+\s+·\s+[A-Z ]+)\s+([\u3400-\u9fff].+)$/);
    return round ? [round[1].trim(), round[2]] : null;
  }

  function labelFor(text) {
    const split = translations.pairs[text] || inlinePair(text);
    if (split) return split;
    if (translations.en[text]) return [translations.en[text], text];
    if (translations.zh[text]) return [text, translations.zh[text]];
    return null;
  }

  function translateElement(element) {
    if (element.closest(excluded)) return;
    if (element.matches('.en,.zh')) {
      const siblings = [element.previousElementSibling, element.nextElementSibling];
      const other = siblings.find(item => item?.matches(element.matches('.en') ? '.zh' : '.en'));
      if (other) {
        element.lang = element.matches('.en') ? 'en' : 'zh-CN';
        if (element.matches('.zh') && element.nextElementSibling === other) element.before(other);
        return;
      }
    }

    for (const node of [...element.childNodes]) {
      if (node.nodeType !== Node.TEXT_NODE) continue;
      const original = normalize(node.textContent);
      if (!original || !han.test(original) && !latin.test(original)) continue;

      if (element.matches('h1,h2,h3,h4,th,strong')) {
        const authoredEnglish = [...element.children].find(child => child.matches('.en') && latin.test(child.textContent));
        if (authoredEnglish && han.test(original)) {
          authoredEnglish.lang = 'en';
          const chinese = document.createElement('span');
          chinese.className = 'c3-line';
          chinese.lang = 'zh-CN';
          chinese.textContent = original;
          node.replaceWith(chinese);
          chinese.before(authoredEnglish);
          continue;
        }
      }

      const labels = labelFor(original);
      if (!labels) continue;
      if (element.matches('option')) {
        const value = labels.join(' / ');
        if (node.textContent !== value) node.textContent = value;
        continue;
      }
      node.replaceWith(pair(...labels));
    }
  }

  function scan(root) {
    if (!(root instanceof Element) || !root.closest(regions) || root.closest(excluded)) return;
    translateElement(root);
    for (const element of root.querySelectorAll('*')) translateElement(element);
  }

  document.querySelectorAll(regions).forEach(scan);
  const observer = new MutationObserver(records => {
    const affected = new Set();
    for (const record of records) {
      const target = record.target.nodeType === Node.TEXT_NODE ? record.target.parentElement : record.target;
      if (target?.closest(regions)) affected.add(target);
      for (const node of record.addedNodes) {
        if (node instanceof Element && node.closest(regions)) affected.add(node);
      }
    }
    affected.forEach(scan);
  });
  observer.observe(document.body, {subtree:true, childList:true, characterData:true});
})();
