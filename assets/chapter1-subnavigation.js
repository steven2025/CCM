(() => {
  const mount = (container, panels) => {
    const nav = document.createElement('div');
    nav.className = 'chapter1-subnav';
    nav.setAttribute('role', 'group');
    nav.setAttribute('aria-label', 'Section navigation / 页内导航');
    const buttons = panels.map(([english, chinese, panel]) => {
      const button = document.createElement('button');
      button.type = 'button';
      const label = document.createElement('span');
      label.lang = 'en';
      label.textContent = english;
      const translation = document.createElement('span');
      translation.lang = 'zh-CN';
      translation.textContent = chinese;
      button.append(label, translation);
      button.setAttribute('aria-controls', panel.id);
      nav.append(button);
      return button;
    });
    const select = index => {
      panels.forEach(([, , panel], i) => {
        panel.hidden = i !== index;
        buttons[i].setAttribute('aria-pressed', String(i === index));
        if (panel.hidden) panel.querySelectorAll('video').forEach(video => video.pause());
      });
    };
    buttons.forEach((button, i) => { button.onclick = () => select(i); });
    container.before(nav);
    select(0);
    return select;
  };

  const makeClassification = (panel, categories) => {
    const grid = panel.querySelector('.culture-compare-grid');
    const byCategory = ['.cultural', '.natural'].map(selector => [...grid.querySelectorAll(selector + ' li')]);
    const questions = byCategory.flatMap((items, answer) => items.map(item => ({ item, answer })));
    for (let i = questions.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [questions[i], questions[j]] = [questions[j], questions[i]];
    }
    if (questions[0].answer === questions[1].answer) {
      const different = questions.findIndex(question => question.answer !== questions[0].answer);
      [questions[1], questions[different]] = [questions[different], questions[1]];
    }
    const list = document.createElement('ol');
    list.className = 'culture-classification';
    const choices = questions.map(({ item }, index) => {
      const content = document.createElement('div');
      content.className = 'culture-statement';
      content.append(...item.childNodes);
      const select = document.createElement('select');
      select.setAttribute('aria-label', `Statement ${index + 1} classification / 陈述 ${index + 1} 的分类`);
      select.append(new Option('Choose / 请选择', ''), ...categories.map(([en, zh], value) => new Option(`${en} / ${zh}`, String(value))));
      const feedback = document.createElement('p');
      feedback.className = 'culture-answer';
      feedback.hidden = true;
      item.append(content, select, feedback);
      list.append(item);
      return { select, feedback };
    });
    const actions = document.createElement('div');
    actions.className = 'culture-classification-actions';
    const submit = document.createElement('button');
    submit.type = 'button';
    submit.textContent = 'Submit / 提交';
    submit.disabled = true;
    const status = document.createElement('span');
    status.setAttribute('role', 'status');
    actions.append(submit, status);
    grid.replaceWith(list, actions);
    list.addEventListener('change', () => {
      submit.disabled = choices.some(({ select }) => select.value === '');
      choices.forEach(({ feedback }) => { feedback.hidden = true; });
      status.textContent = '';
    });
    submit.onclick = () => {
      if (choices.some(({ select }) => select.value === '')) return;
      let correct = 0;
      choices.forEach(({ select, feedback }, i) => {
        const answer = questions[i].answer;
        const [en, zh] = categories[answer];
        const matches = Number(select.value) === answer;
        correct += Number(matches);
        feedback.textContent = matches ? `✓ Correct: ${en} / 正确：${zh}` : `Suggested answer: ${en} / 参考答案：${zh}`;
        feedback.hidden = false;
      });
      status.textContent = `${correct}/4 correct / 答对 ${correct}/4 项`;
    };
  };

  const comparison = document.querySelector('[data-slide="12"] .culture-compare');
  const dimensions = comparison?.querySelectorAll('.culture-compare-group');
  if (dimensions?.length === 2) {
    dimensions[0].id = 'culture-dimension-one';
    dimensions[1].id = 'culture-dimension-two';
    makeClassification(dimensions[0], [['Human-made', '人造'], ['Innate', '天生']]);
    makeClassification(dimensions[1], [['Learned', '习得'], ['Instinctive', '本能']]);
    mount(dimensions[0], [
      ['Human-made vs. innate', '人造与天生', dimensions[0]],
      ['Learned vs. instinctive', '习得与本能', dimensions[1]]
    ]);
  }

  const caseExercise = document.querySelector('[data-slide="21"] .brag-practice');
  const caseQuestions = caseExercise?.querySelectorAll(':scope > .brag-task');
  if (caseQuestions?.length === 3) {
    const labels = [
      ['1. Fact or inference', '事实或推测'],
      ['2. Explanations', '解释与求证'],
      ['3. Next action', '下一步做法']
    ];
    const panels = Array.from(caseQuestions, (panel, index) => {
      panel.id = `jane-case-question-${index + 1}`;
      return [...labels[index], panel];
    });
    mount(caseQuestions[0], panels);
  }

  const workshop = document.querySelector('[data-slide="9"] .brag-workshop');
  const videoPane = workshop?.querySelector('.brag-watch');
  const exercisePane = workshop?.querySelector('.brag-practice');
  const reference = document.querySelector('.brag-reference main');
  if (videoPane && exercisePane && reference) {
    const tablePane = document.createElement('div');
    tablePane.id = 'brag-table-pane';
    tablePane.className = 'brag-table-pane';
    tablePane.append(...reference.childNodes);
    videoPane.id = 'brag-video-pane';
    exercisePane.id = 'brag-exercise-pane';
    workshop.insertBefore(tablePane, exercisePane);
    workshop.classList.add('brag-subnav-workshop');
    const select = mount(workshop, [
      ['Video', '视频', videoPane],
      ['Comparison table', '对照表', tablePane],
      ['Practice', '互动练习', exercisePane]
    ]);
    const referenceButton = videoPane.querySelector('button:not(#openBragVideo)');
    if (referenceButton) {
      referenceButton.onclick = () => {
        select(1);
        tablePane.tabIndex = -1;
        tablePane.focus({ preventScroll:true });
      };
    }
  }
})();
