(() => {
  'use strict';
  const translations = window.CCMChapter4English;
  const han = /[\u3400-\u9fff]/;
  const normalize = value => value.trim().replace(/\s+/g, ' ');
  const scope = '.slide,#dlgOverlay,#navLabel';
  const skip = '.ccm-video-caption-strip,script,style,iframe,video,audio,textarea,select,svg,.ch4-english,.ch4-localized,.ch4-source-zh,[contenteditable]';
  const headings = {'Lenovo-IBM':'联想—IBM','Walmart-Asda':'沃尔玛—阿斯达','Apple-NeXT':'苹果—NeXT','Geely-Volvo: Which Mode?':'吉利—沃尔沃：属于哪种模式？'};
  const translate = value => {
    const key = normalize(value);
    if (translations[key]) return translations[key];
    const placed = key.match(/^[✓✗]\s*".+"\s*(放对了！|再想想？)$/u);
    if (placed) return placed[1] === '放对了！' ? '✓ Correct placement!' : '✗ Try another placement.';
    const numbered = key.match(/^([A-Z][.．] |[✓✗✅]\s*)(.+)$/u);
    if (numbered && translations[numbered[2]]) return numbered[1] + translations[numbered[2]];
    const role = key.match(/^(.+?)\s+([A-Z]{2})$/);
    if (role && translations[role[1]]) return translations[role[1]] + ' ' + role[2];
    const progress = key.match(/^(进度|第)\s*(\d+\s*\/\s*\d+)\s*题?$/);
    if (progress) return (progress[1] === '进度' ? 'Progress ' : 'Question ') + progress[2];
    const task = key.match(/^(MBA学员|本科生)\s*·\s*任务\s+(\d+\s*\/\s*\d+)$/);
    if (task) return (task[1] === 'MBA学员' ? 'MBA students' : 'Undergraduates') + ' · Task ' + task[2];
    return '';
  };

  function decoration(text, lang, className) {
    const el = document.createElement('span');
    el.className = className;
    el.lang = lang;
    el.textContent = text;
    return el;
  }

  function headingsAndMenu() {
    const titles = [...document.querySelectorAll('.slide .slide-title')];
    for (const title of titles) {
      const en = title.querySelector('.en');
      const zh = title.querySelector('.zh');
      if (en && zh) zh.before(en);
      if (en && !zh && headings[normalize(en.textContent)]) {
        en.after(decoration(headings[normalize(en.textContent)],'zh-CN','zh'));
      }
    }
    const jump = document.querySelector('#pageJump');
    if (jump) for (const option of jump.options) {
      const title = titles[Number(option.value)];
      const en = title?.querySelector('.en')?.textContent.trim();
      const zh = title?.querySelector('.zh')?.textContent.trim();
      if (option.value === '-1') option.textContent = 'Jump to page… / 跳转页面…';
      else if (en && zh) option.textContent = (Number(option.value) + 1) + '. ' + en + ' / ' + zh;
    }
  }

  function diagramLabels() {
    const labels = {'绩效':'Performance','冲突程度':'Conflict intensity','非常低效':'Low performance','平均绩效':'Average','非常高效':'High performance','A国文化':'Culture A','B国文化':'Culture B','并购或合资（团队）':'Merger or joint venture'};
    for (const text of document.querySelectorAll('.slide svg text')) {
      const zh = normalize(text.textContent);
      if (!labels[zh] || !text.hasAttribute('y')) continue;
      const y = Number(text.getAttribute('y'));
      const x = text.getAttribute('x');
      const size = Math.min(13, Number(text.getAttribute('font-size')) || 13);
      const makeLine = (value, dy, lang) => {
        const line = document.createElementNS(text.namespaceURI, 'tspan');
        line.setAttribute('x', x);
        line.setAttribute('y', String(y + dy));
        line.setAttribute('lang', lang);
        line.textContent = value;
        return line;
      };
      text.setAttribute('font-size', size);
      text.replaceChildren(makeLine(labels[zh], -9, 'en'), makeLine(zh, 6, 'zh-CN'));
    }
  }

  function scan(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    for (let node; (node = walker.nextNode());) nodes.push(node);
    for (const node of nodes) {
      const parent = node.parentElement;
      if (!parent || parent.closest(skip) || !parent.closest(scope) || !han.test(node.data)) continue;
      const zh = parent.closest('.zh');
      const earlier = zh?.previousElementSibling;
      if (earlier?.matches('.en') && !han.test(earlier.textContent) && earlier.textContent.trim()) continue;
      if (node.previousSibling?.classList?.contains('ch4-english')) continue;
      const english = translate(node.data);
      if (!english || han.test(english)) continue;
      if (parent.closest('[draggable="true"]')) {
        parent.dataset.ch4English = english;
      } else {
        node.before(decoration(english,'en','ch4-english'));
      }
    }
    for (const field of root.querySelectorAll?.('textarea[placeholder],input[placeholder]') || []) {
      const english = translate(field.placeholder);
      if (english) field.placeholder = english + '\n' + field.placeholder;
    }
  }

  headingsAndMenu();
  diagramLabels();
  for (const [id, title] of Object.entries({btnPrev:'← Previous',btnNext:'Next →',btnClass:'Classroom',btnSelf:'Self-study'})) {
    document.getElementById(id).textContent = title;
  }
  document.querySelectorAll(scope).forEach(scan);
  const observer = new MutationObserver(records => {
    const changed = new Set();
    for (const {target, addedNodes} of records) {
      const el = target.nodeType === Node.TEXT_NODE ? target.parentElement : target;
      if (!el?.closest(scope) || el.closest(skip)) continue;
      if (addedNodes.length && [...addedNodes].every(node => node.classList?.contains('ch4-english'))) continue;
      changed.add(el);
    }
    changed.forEach(scan);
  });
  observer.observe(document.body,{subtree:true,childList:true,characterData:true});
})();

