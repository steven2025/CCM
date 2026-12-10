(() => {
  const activity = document.querySelector('[data-slide="19"] [data-ranking]');
  if (!activity) return;
  const note = activity.querySelector('.interaction-note');
  const list = activity.querySelector('[data-rank-list]');
  const confirmation = activity.querySelector('.rank-confirm');
  const reasons = activity.querySelector('fieldset');
  const actions = activity.querySelector('.interaction-actions');
  const reset = activity.querySelector('[data-rank-reset]');
  if (!note || !list || !confirmation || !reasons || !actions || !reset) return;

  const nav = document.createElement('nav');
  nav.className = 'vote-subnav';
  nav.setAttribute('aria-label', 'Voting steps / 投票步骤');
  const labels = [
    ['1. Rank candidates', '候选人排序'],
    ['2. Choose a reason', '选择主要理由']
  ];
  const panels = [[note, list, confirmation], [reasons]].map((nodes, index) => {
    const panel = document.createElement('div');
    panel.className = 'vote-pane';
    panel.id = `chapter2-vote-pane-${index + 1}`;
    panel.append(...nodes);
    return panel;
  });
  const buttons = labels.map(([en, zh], index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-controls', panels[index].id);
    button.textContent = `${en} / ${zh}`;
    nav.append(button);
    return button;
  });
  function select(index) {
    panels.forEach((panel, i) => {
      panel.hidden = i !== index;
      panel.scrollTop = 0;
      buttons[i].setAttribute('aria-pressed', String(i === index));
    });
  }
  buttons.forEach((button, i) => { button.onclick = () => select(i); });
  reset.addEventListener('click', () => select(0), { capture:true });
  actions.before(nav, ...panels);
  activity.classList.add('vote-workspace');
  select(0);
})();
