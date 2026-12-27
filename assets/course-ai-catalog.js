(() => {
  const categories = {app:'师生自研APP展示', video:'AI应用开发培训视频', practice:'AI应用开发实践育人小分队'};
  function mount(container, {builtInGrid, openApp, request, canManage}) {
    let filter = 'all';
    let category = null, entries = [], loaded = false, error = '', sequence = 0;

    const button = (label, action, className = 'btn-ghost') => {
      const element = document.createElement('button');
      element.type = 'button';
      element.className = className;
      element.textContent = label;
      element.onclick = action;
      return element;
    };

    function stopVideos() {
      container.querySelectorAll('video').forEach(video => window.CCMOnDemandMedia.stop(video));
    }

    function render() {
      stopVideos();
      container.replaceChildren();
      if (!category) {
        const grid = document.createElement('div');
        grid.className = 'course-ai-catalog-home';
        for (const [type, title] of Object.entries(categories)) {
          const card = button(title, () => { category = type; filter = 'all'; render(); if (!loaded) load(); }, 'course-ai-category-card');
          card.dataset.category = type;
          const icon = document.createElement('span');
          icon.className = 'course-ai-category-icon';
          icon.setAttribute('aria-hidden', 'true');
          icon.textContent = {app:'▦', video:'▶', practice:'◈'}[type];
          const label = document.createElement('span');
          label.className = 'course-ai-category-title';
          if (type === 'practice') {
            card.setAttribute('aria-label', title);
            for (const line of ['AI应用开发', '实践育人小分队']) {
              const segment = document.createElement('span');
              segment.textContent = line;
              label.append(segment);
            }
          } else {
            label.textContent = title;
          }
          const arrow = document.createElement('span');
          arrow.className = 'course-ai-category-arrow';
          arrow.setAttribute('aria-hidden', 'true');
          arrow.textContent = '→';
          card.replaceChildren(icon, label, arrow);
          card.addEventListener('pointermove', event => {
            if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
            const rect = card.getBoundingClientRect();
            const x = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
            const y = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
            card.style.setProperty('--light-x', x * 100 + '%');
            card.style.setProperty('--light-y', y * 100 + '%');
            card.style.setProperty('--tilt-x', (0.5 - y) * 14 + 'deg');
            card.style.setProperty('--tilt-y', (x - 0.5) * 14 + 'deg');
          });
          const reset = () => {
            ['--light-x','--light-y','--tilt-x','--tilt-y'].forEach(name => card.style.removeProperty(name));
          };
          card.addEventListener('pointerleave', reset);
          card.addEventListener('pointercancel', reset);
          grid.append(card);
        }
        container.append(grid);
        return;
      }
      const title = document.createElement('h2');
      title.textContent = categories[category];
      const controls = document.createElement('div');
      controls.className = 'gallery-preview-tools';
      controls.append(button('← 返回分类', () => { category = null; render(); }));
      if (canManage && loaded) controls.append(button('新增', () => edit()));
      container.append(controls, title);
      if (category === 'app') container.append(builtInGrid);
      if (!loaded || error) {
        const status = document.createElement('p');
        status.setAttribute('role', 'status');
        status.textContent = error || '正在加载教师新增内容…';
        container.append(status);
        if (error) container.append(button('重试', load));
      }
      if (category === 'practice') {
        const filters = document.createElement('div');
        filters.className = 'gallery-preview-tools';
        for (const [value, label] of [['all','全部'], ['photo','照片'], ['video','视频']]) {
          const option = button(label, () => { filter = value; render(); });
          option.setAttribute('aria-pressed', String(filter === value));
          filters.append(option);
        }
        container.append(filters);
      }
      const list = document.createElement('div');
      list.className = 'about-apps-grid';
      const rows = entries.filter(entry => entry.type === category && (canManage || entry.active)
        && (category !== 'practice' || filter === 'all' || entry.mediaType === filter));
      for (const entry of rows) {
        const card = document.createElement('article');
        card.className = 'gallery-item';
        const heading = document.createElement('h3');
        heading.textContent = entry.name;
        card.append(heading);
        if (entry.active && entry.type === 'app') {
          card.append(button('打开应用', () => openApp({id:'course-catalog-'+entry.id, title:entry.name, url:entry.url})));
        } else if (entry.active && entry.mediaType === 'photo') {
          const photo = document.createElement('img');
          photo.className = 'course-ai-practice-photo';
          photo.alt = entry.name;
          photo.loading = 'lazy';
          photo.decoding = 'async';
          photo.src = entry.url;
          const link = document.createElement('a');
          link.href = entry.url;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          link.append(photo);
          card.append(link);
        } else if (entry.active && (entry.type === 'video' || entry.mediaType === 'video')) {
          const video = document.createElement('video');
          video.controls = true;
          video.playsInline = true;
          video.style.cssText = 'display:block;width:100%;max-height:60vh;';
          video.setAttribute('aria-label', entry.name);
          card.append(video);
          window.CCMOnDemandMedia.prepare(video, entry.url);
          card.addEventListener('click', event => {
            if (!event.target.closest('.ccm-media-launch')) return;
            list.querySelectorAll('video').forEach(other => {
              if (other !== video) window.CCMOnDemandMedia.stop(other);
            });
          }, true);
        } else {
          const state = document.createElement('p');
          state.textContent = '已下架';
          card.append(state);
        }
        if (canManage) {
          card.append(button('编辑', () => edit(entry)));
          if (entry.active) card.append(button('下架', () => edit(entry, true)));
        }
        list.append(card);
      }
      if (loaded && category !== 'app' && !rows.length) {
        const empty = document.createElement('p');
        empty.textContent = category === 'video' ? '暂无培训视频' : '暂无符合条件的照片或视频';
        list.append(empty);
      }
      container.append(list);
    }

    async function load() {
      const operation = ++sequence;
      loaded = false;
      error = '';
      render();
      try {
        const data = await request({action:'course-ai-catalog-list'});
        if (operation !== sequence) return;
        entries = data.entries || [];
        loaded = true;
      } catch (err) {
        if (operation !== sequence) return;
        error = err.message;
      }
      render();
    }

    function edit(entry, unpublish = false) {
      const type = category;
      const entryId = entry?.id || crypto.randomUUID();
      const form = document.createElement('form');
      form.className = 'gallery-item';
      const heading = document.createElement('h2');
      heading.textContent = unpublish ? '确认下架：' + entry.name : (entry ? '编辑' : '新增') + categories[type];
      form.append(heading);
      const fields = {};
      if (!unpublish) {
        if (type === 'practice') {
          const label = document.createElement('label');
          label.textContent = '内容类型 ';
          const select = document.createElement('select');
          select.add(new Option('照片', 'photo'));
          select.add(new Option('视频', 'video'));
          select.value = entry?.mediaType || 'photo';
          label.append(select);
          form.append(label);
          fields.mediaType = select;
        }
        for (const [key, label, max] of [['name','名称',120],['url','HTTPS 链接',2048]]) {
          const wrapper = document.createElement('label');
          wrapper.style.cssText = 'display:block;margin:.8rem 0;';
          wrapper.append(label);
          const input = document.createElement('input');
          input.type = key === 'url' ? 'url' : 'text';
          input.required = true;
          input.maxLength = max;
          input.value = entry?.[key] || '';
          input.style.cssText = 'display:block;width:100%;max-width:42rem;';
          wrapper.append(input);
          form.append(wrapper);
          fields[key] = input;
        }
      }
      const submit = document.createElement('button');
      submit.type = 'submit';
      submit.className = 'btn-ghost';
      submit.textContent = unpublish ? '确认下架' : '保存';
      const cancel = button('取消', render);
      const status = document.createElement('p');
      status.setAttribute('role', 'status');
      form.append(submit, cancel, status);
      stopVideos();
      container.replaceChildren(form);
      form.onsubmit = async event => {
        event.preventDefault();
        if (submit.disabled) return;
        submit.disabled = cancel.disabled = true;
        status.textContent = '正在保存…';
        try {
          const {entry: saved} = await request({
            action: unpublish ? 'course-ai-catalog-unpublish' : 'course-ai-catalog-save',
            entryId, revision:entry?.revision || 0, type,
            ...(unpublish ? {} : {
              name:fields.name.value, url:fields.url.value,
              ...(fields.mediaType ? {mediaType:fields.mediaType.value} : {})
            })
          });
          entries = [saved, ...entries.filter(item => item.id !== saved.id)];
          render();
        } catch (err) {
          status.textContent = err.message;
          submit.disabled = cancel.disabled = false;
        }
      };
    }
    render();
  }
  window.CCMCourseAiCatalog = {mount};
})();