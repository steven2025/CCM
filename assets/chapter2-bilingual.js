(() => {
  const han = /[\u3400-\u9fff]/;
  const english = /[a-z]{2}/i;
  const translations = new Map([
    ['查询国家与地区的文化维度指数，作为后续分析基础。', 'Look up cultural dimension scores for countries and regions to support your analysis.'],
    ['正在加载…', 'Loading…'],
    ['弹出失败，请使用新窗口打开', 'The panel could not load. Open it in a new window.'],
    ['如内容未显示，请点击“新窗口打开”', 'If the content does not appear, choose Open new window.'],
    ['输入会自动保存为本机草稿，点击“保存本页”同步 COS。', 'Typing saves a local draft. Choose Save page to sync it to COS.'],
    ['写满后点击“新增手写页”；调整弹框大小不会丢失当前笔迹。', 'Add a drawing page when you run out of room. Resizing keeps your strokes.'],
    ['可上传纸笔照片；单张不超过8MB。', 'Upload photos of handwritten notes, up to 8 MB each.'],
    ['← 上一页', '← Previous page'],
    ['下一页 →', 'Next page →'],
    ['＋ 新增手写页', '＋ Add drawing page'],
    ['请允许弹出窗口后再导出', 'Allow pop-up windows, then try exporting again.'],
    ['✓ 草稿已保存在本机；正在准备同步云端', '✓ Draft saved locally. Preparing to sync.'],
    ['图片不能超过8MB', 'Images must be 8 MB or smaller.'],
    ['✓ 笔记已自动同步到 COS', '✓ Notes synced to COS.'],
    ['未连接主程序账号，当前仅保存到本机', 'No course account connected. Notes are saved locally.'],
    ['✓ 云端笔记已加载', '✓ Cloud notes loaded.'],
    ['正在同步 COS…', 'Syncing to COS…'],
    ['✓ 本页草稿已保存并同步到 COS', '✓ Page draft saved and synced to COS.'],
    ['本页图片', 'Page images'],
    ['本页全部展开', 'Show all on this page'],
    ['课堂模式', 'Classroom mode'],
    ['自主阅读', 'Self-study'],
    ['自主阅读 · 全部展开', 'Self-study · All content shown'],
    ['下一步 →', 'Next step →'],
    ['全屏', 'Fullscreen'],
    ['退出全屏', 'Exit fullscreen'],
    ['本机编辑', 'Edit locally'],
    ['结束本机编辑', 'Finish local editing'],
    ['请填写程序名称并选择 HTML 文件', 'Enter a program name and choose an HTML file.'],
    ['请从主程序登录后再提交', 'Sign in to the course platform before submitting.'],
    ['✓ 提交成功，等待教师审核公开', '✓ Submitted. Awaiting teacher review.'],
    ['提交失败', 'Submission failed.'],
    ['HTML 上传失败', 'HTML upload failed.'],
    ['导出含图片的 HTML', 'Export HTML with images']
  ]);
  const sourceNote = '圆圈比例仅作示意，不是测量值。';
  const scope = '.slide[data-slide], .topbar, #learningReference, .c2-task-modal, .c2-research-modal, #ccmNotesPanel, #ccmNotesLauncher, #mediaDrawer, #readerZoom';
  const controls = 'button,h1,h2,h3,h4,p,strong,label,a,span,output,option,.section-label,#topbarTitle,#theoryPath,#drawerTitle,[role="status"],[data-task-status],[data-rn-status]';
  const protectedText = 'script,style,svg,pre,.en,.zh,.c2-language-line';
  const paired = (en, zh) => {
    const fragment = document.createDocumentFragment();
    for (const [lang, value] of [['en', en], ['zh-CN', zh]]) {
      const line = document.createElement('span');
      line.className = 'c2-language-line';
      line.lang = lang;
      line.textContent = value;
      fragment.append(line);
    }
    return fragment;
  };

  function translate(element) {
    if(element.closest(".topbar"))return;
    if (element.closest(protectedText)) return;
    const direct = [...element.childNodes].filter(node => node.nodeType === Node.TEXT_NODE && node.textContent.trim());
    for (const node of direct) {
      const original = node.textContent.trim();
      const fixed = translations.get(original);
      const step = original.match(/^课堂分步 (.+)$/);
      const imagePage = original.match(/^第 (\d+) 页 · 本页图片$/);
      if (step || imagePage) {
        node.replaceWith(paired(step ? 'Classroom step ' + step[1] : 'Page ' + imagePage[1] + ' · Images', original));
        continue;
      }
      if (element.id === 'theoryPath') {
        const chunks = original.split(/ (·|→) /);
        const pairs = chunks.filter((_, index) => index % 2 === 0).map(value => value.split(' / '));
        if (pairs.every(pair => pair.length === 2)) {
          const path = index => pairs.map((pair, i) => (i ? ' ' + chunks[i * 2 - 1] + ' ' : '') + pair[index]).join('');
          node.replaceWith(paired(path(1), path(0)));
          continue;
        }
      }
      if (fixed) {
        node.replaceWith(paired(fixed, original));
        continue;
      }
      const drawPage = original.match(/^手写第 (\d+) 页(?: \/ Page \d+ of (\d+))?$/);
      if (drawPage) {
        node.replaceWith(paired(drawPage[2] ? `Drawing page ${drawPage[1]} of ${drawPage[2]}` : `Drawing page ${drawPage[1]}`, original.split(' / ')[0]));
        continue;
      }
      const cloudError = original.match(/^⚠ (云端同步失败|云端笔记读取失败)：/);
      if (cloudError) {
        const message = cloudError[1] === '云端同步失败' ? '⚠ Sync failed. Notes are saved locally.' : '⚠ Could not load cloud notes. Check your sign-in.';
        node.replaceWith(paired(message, original));
        continue;
      }
      const separator = original.match(/\s+\/\s+|\s+·\s+/);
      if (!separator) continue;
      let split = original.lastIndexOf(' / ');
      let length = 3;
      if (split < 0) {
        split = separator.index;
        length = separator[0].length;
      }
      let first = original.slice(0, split).trim();
      let second = original.slice(split + length).trim();
      if (second.endsWith(sourceNote)) {
        second = second.slice(0, -sourceNote.length).trim() + ' Circle proportions are illustrative.';
        first += ' · ' + sourceNote;
      }
      if (!(han.test(first) && !han.test(second) && english.test(second)) &&
          !(!han.test(first) && english.test(first) && han.test(second))) continue;
      let [en, zh] = han.test(first) ? [second, first] : [first, second];
      if (element.id === 'topbarTitle') en = 'Chapter 2 · ' + en;
      if (element.id === 'learningReferenceTitle') {
        const page = zh.match(/^第 (\d+) 页/);
        if (page) en = 'Page ' + page[1] + ' · ' + en;
      }
      if (element.matches('option')) {
        if (element.matches('option') && original !== en + ' / ' + zh) node.textContent = en + ' / ' + zh;
        continue;
      }
      node.replaceWith(paired(en, zh));
    }
  }

  const taskPage = document.querySelector('[data-slide="7"]');
  if (taskPage) {
    const title = taskPage.querySelector('.slide-title');
    title.prepend(title.querySelector('.en'));
    for (const heading of taskPage.querySelectorAll('.c2-task-card h2')) {
      const [zh, en] = [...heading.childNodes].filter(node => node.nodeType === Node.TEXT_NODE).map(node => node.textContent.trim());
      if (en && zh) heading.replaceChildren(paired(en, zh));
    }
  }
  const noteInput = document.querySelector('#ccmNotesPanel textarea');
  if (noteInput) {
    noteInput.placeholder = 'Write notes for this page… / 记录本页课堂笔记…';
    noteInput.setAttribute('aria-label', 'Text notes / 文字笔记');
  }
  function scan(root) {
    if (!(root instanceof Element) || !root.closest(scope)) return;
    if (root.matches(controls)) translate(root);
    root.querySelectorAll(controls).forEach(translate);
  }
  document.querySelectorAll(scope).forEach(scan);
  const observer = new MutationObserver(records => {
    for (const record of records) {
      const target = record.target.nodeType === Node.TEXT_NODE ? record.target.parentElement : record.target;
      if (target?.closest(scope) && target.matches(controls)) translate(target);
      for (const node of record.addedNodes) scan(node);
    }
  });
  observer.observe(document.body, { childList:true, subtree:true, characterData:true });
})();

