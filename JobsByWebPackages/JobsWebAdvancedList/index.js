export class JobsAdvancedListModel {
  entries = [];

  byEntries(entries) {
    this.entries = [...entries];
    return this;
  }

  byPinning(id, pinned) {
    this.entries = this.entries.map(item => item.id === id ? { ...item, pinned } : item);
    return this;
  }

  byDeleting(ids) {
    const removed = new Set(ids);
    return this.byEntries(this.entries.filter(item => !removed.has(item.id)));
  }
}

export class JobsAdvancedListConfig {
  checkboxes = true;
  longPress = true;
  grid = false;
  swipeActions;

  byCheckboxes(value) {
    this.checkboxes = value;
    return this;
  }

  byGrid(value) {
    this.grid = value;
    return this;
  }

  byLongPress(value) {
    this.longPress = value;
    return this;
  }

  bySwipeActions(builder) {
    this.swipeActions = builder;
    return this;
  }
}

function node(tag, className, ...children) {
  const element = document.createElement(tag);
  element.className = className;
  element.append(...children);
  return element;
}

function action(text, click, className = '', label) {
  const button = node('button', className, text);
  button.type = 'button';
  if (label) button.setAttribute('aria-label', label);
  button.onclick = click;
  return button;
}

export class JobsAdvancedList {
  #model;
  #labels;
  #config = new JobsAdvancedListConfig();
  #cell = item => item.title;
  #onOpen;
  #edit = false;
  #selected = new Set();
  #revealed;
  #prompt;
  #timer;
  #gesture;
  #swiped = false;

  constructor(model, labels) {
    this.#model = model;
    this.#labels = labels;
    this.dialog = node('dialog', 'advanced-list-dialog');
    this.dialog.setAttribute('aria-label', labels.title);
    this.dialog.onclick = event => {
      if (event.target === this.dialog) this.dialog.close();
    };
    this.dialog.onclose = () => clearTimeout(this.#timer);
    this.dialog.oncancel = event => {
      if (!this.#prompt) return;
      event.preventDefault();
      this.#clearPrompt();
    };
  }

  byConfig(config) {
    this.#config = config;
    return this;
  }

  byCellBuilder(builder) {
    this.#cell = builder;
    return this;
  }

  byOpen(callback) {
    this.#onOpen = callback;
    return this;
  }

  show() {
    this.#edit = false;
    this.#selected.clear();
    this.#prompt = undefined;
    this.#revealed = undefined;
    this.#render();
    this.dialog.showModal();
  }

  dispose() {
    clearTimeout(this.#timer);
    this.dialog.close();
  }

  #render() {
    const previousScrollTop = this.dialog.querySelector('.advanced-list-scroll')?.scrollTop ?? 0;
    const labels = this.#labels;
    const edit = this.#config.checkboxes
      ? action(this.#edit ? '✓' : '✎', () => {
        this.#edit = !this.#edit;
        this.#selected.clear();
        this.#revealed = undefined;
        this.#render();
      }, 'advanced-icon', this.#edit ? labels.done : labels.edit)
      : node('span', '');
    const erase = action('🗑︎', () => this.#askToDelete([...this.#selected]),
      'advanced-icon advanced-delete', labels.delete);
    erase.disabled = this.#selected.size === 0;
    const header = node('header', 'advanced-list-toolbar', edit,
      node('span', 'advanced-list-toolbar-title', labels.title),
      this.#edit ? erase : node('span', ''));
    const rows = this.#model.entries;
    const ordered = [...rows.filter(item => item.pinned), ...rows.filter(item => !item.pinned)];
    const cells = node('div', 'advanced-list-cells' + (this.#config.grid ? ' grid' : ''),
      ...ordered.map(item => this.#row(item)));
    const scroll = node('div', 'advanced-list-scroll',
      rows.length ? cells : node('p', 'advanced-list-empty', labels.empty));
    const footer = node('footer', 'advanced-list-footer',
      action(this.#config.grid ? labels.list : labels.grid, () => {
        this.#config.byGrid(!this.#config.grid);
        this.#revealed = undefined;
        this.#render();
      }),
      action(labels.select, () => {
        this.#config.byCheckboxes(!this.#config.checkboxes);
        this.#edit = false;
        this.#selected.clear();
        this.#render();
      }));
    const body = node('section', 'advanced-list-body', header, scroll, footer);
    if (this.#prompt) body.append(this.#prompt);
    this.dialog.replaceChildren(body);
    scroll.scrollTop = previousScrollTop;
  }

  #row(item) {
    const open = this.#revealed === item.id;
    const controls = node('div', 'advanced-list-swipe');
    const checked = this.#selected.has(item.id);
    const selected = node('span', 'advanced-check' + (checked ? ' checked' : ''), checked ? '✓' : '');
    selected.setAttribute('aria-hidden', 'true');
    const cell = action('', () => {
      if (this.#swiped) {
        this.#swiped = false;
        return;
      }
      if (this.#revealed !== undefined) {
        this.#revealed = undefined;
        this.#render();
        return;
      }
      if (this.#edit) {
        if (checked) this.#selected.delete(item.id);
        else this.#selected.add(item.id);
        this.#render();
      } else {
        this.#onOpen?.(item);
      }
    }, 'advanced-list-content');
    if (this.#edit) {
      cell.append(selected);
      cell.setAttribute('aria-pressed', checked);
    }
    if (item.pinned) cell.append(node('span', '', '📌'));
    cell.append(this.#cell(item));
    this.#bindGesture(cell, item);
    if (!open || this.#edit) return node('div', 'advanced-list-cell', cell);

    const erase = {
      label: this.#labels.delete, icon: '🗑︎', destructive: true,
      run: () => this.#askToDelete([item.id]),
    };
    const items = this.#config.swipeActions?.(item, erase) ?? [erase];
    const width = Math.min(items.length * 60, 260);
    controls.style.width = width + 'px';
    controls.style.maxWidth = '72%';
    controls.style.overflowX = 'auto';
    controls.append(node('div', 'advanced-list-actions',
      ...items.map(item => action(item.icon, () => {
        this.#revealed = undefined;
        item.run();
        this.#render();
      }, 'advanced-icon' + (item.destructive ? ' advanced-delete' : ''), item.label))));
    cell.style.transform = 'translateX(max(-72%, -' + width + 'px))';
    return node('div', 'advanced-list-cell', controls, cell);
  }

  #bindGesture(cell, item) {
    function cancelGesture(list) {
      clearTimeout(list.#timer);
      list.#gesture = undefined;
    }
    cell.onpointerdown = event => {
      this.#gesture = { x: event.clientX, y: event.clientY };
      this.#swiped = false;
      if (this.#config.longPress && !this.#edit) {
        clearTimeout(this.#timer);
        this.#timer = setTimeout(() => this.#showMenu(item), 500);
      }
    };
    cell.onpointermove = event => {
      const start = this.#gesture;
      if (start && Math.hypot(event.clientX - start.x, event.clientY - start.y) > 10) {
        clearTimeout(this.#timer);
      }
    };
    cell.onpointercancel = () => cancelGesture(this);
    cell.onpointerup = event => {
      const start = this.#gesture;
      cancelGesture(this);
      if (!start || this.#edit) return;
      const dx = event.clientX - start.x;
      const dy = event.clientY - start.y;
      if (Math.abs(dx) < 28 || Math.abs(dx) < Math.abs(dy)) return;
      this.#swiped = true;
      this.#revealed = dx < 0 ? item.id : undefined;
      this.#render();
    };
    cell.oncontextmenu = event => {
      if (this.#edit || !this.#config.longPress) return;
      event.preventDefault();
      cancelGesture(this);
      this.#showMenu(item);
    };
  }

  #clearPrompt() {
    this.#prompt = undefined;
    this.#render();
  }

  #setPrompt(content, label) {
    content.setAttribute('role', 'alertdialog');
    content.setAttribute('aria-label', label);
    this.#prompt = node('div', 'advanced-list-prompt-mask', content);
    this.#prompt.onpointerdown = event => {
      if (event.target === this.#prompt) this.#clearPrompt();
    };
    this.#render();
  }

  #askToDelete(ids) {
    if (!ids.length) return;
    const labels = this.#labels;
    const erase = action(labels.delete, () => {
      this.#model.byDeleting(ids);
      for (const id of ids) this.#selected.delete(id);
      this.#clearPrompt();
    }, 'advanced-delete');
    const cancel = action(labels.cancel, () => this.#clearPrompt());
    this.#setPrompt(node('div', 'advanced-list-prompt',
      node('p', '', labels.confirm),
      node('div', 'advanced-list-prompt-actions', erase, cancel)), labels.confirm);
    cancel.focus();
  }

  #showMenu(item) {
    const labels = this.#labels;
    this.#revealed = undefined;
    this.#setPrompt(node('div', 'advanced-list-prompt advanced-list-menu',
      action(labels.delete, () => this.#askToDelete([item.id])),
      action(item.pinned ? labels.unpin : labels.pin, () => {
        this.#model.byPinning(item.id, !item.pinned);
        this.#clearPrompt();
      })), item.title);
  }
}
