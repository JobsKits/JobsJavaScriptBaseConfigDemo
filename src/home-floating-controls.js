import { asset, button, el } from './dom.js';

const CLOCK_HOLD = 450;
const ROUND_HOLD = 800;
const DRAG_DISTANCE = 12;

export function createHomeFloatingControls({ t, locale, openWorldClock, hideClock, announce }) {
  const clockTitle = el('span');
  const clockTime = el('time');
  const spinValue = el('span', { 'aria-hidden': 'true' }, '0');
  const clock = button([clockTitle, clockTime], openWorldClock, { class: 'home-floating-button home-floating-clock' });
  const fuse = button('', activateFuse, { class: 'home-floating-button home-floating-round home-floating-fuse' });
  const spin = button(spinValue, activateSpin, { class: 'home-floating-button home-floating-round home-floating-spin' });
  const controls = [clock, fuse, spin];
  const element = el('div', { class: 'home-floating-controls', hidden: true }, controls);
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const positions = new Map();
  let format;
  let ticker;
  let press;
  let suppressedClick;
  let sound;
  let jumpToBottom = true;
  let spinning = true;
  let spinElapsed = 0;
  let spinStartedAt;

  function refreshClock() {
    const time = format.format(new Date());
    clockTime.textContent = time;
    clock.setAttribute('aria-label', `${clockTitle.textContent} ${time} · ${t('世界时钟')}`);
  }

  function updateSpinValue() {
    const elapsed = spinElapsed + (spinStartedAt === undefined ? 0 : performance.now() - spinStartedAt);
    const value = String(Math.floor(elapsed / 1000));
    if (spinValue.textContent !== value) spinValue.textContent = value;
  }

  function tick() {
    if (!clock.hidden) refreshClock();
    if (spinning) updateSpinValue();
  }

  function syncTicker() {
    const active = !element.hidden && !document.hidden;
    if (active && spinning) {
      spinStartedAt ??= performance.now();
    } else if (spinStartedAt !== undefined) {
      spinElapsed += performance.now() - spinStartedAt;
      spinStartedAt = undefined;
      updateSpinValue();
    }
    window.clearInterval(ticker);
    if (active) {
      tick();
      if (spinning || !clock.hidden) ticker = window.setInterval(tick, 1000);
    }
  }

  function refreshLanguage() {
    format = new Intl.DateTimeFormat(locale(), {
      hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23',
    });
    clockTitle.textContent = t('当前时间');
    fuse.textContent = t('按');
    spin.setAttribute('aria-label', t('暂停旋转和计时'));
    syncLabels();
    refreshClock();
    keepOnScreen();
  }

  function syncLabels() {
    fuse.setAttribute('aria-label', t(jumpToBottom ? '跳到底部' : '返回顶部'));
    spin.setAttribute('aria-pressed', String(!spinning));
    spin.title = t(spinning ? '暂停旋转和计时' : '继续旋转和计时');
  }

  function activateFuse() {
    sound ??= new Audio(asset('home-fuse.wav'));
    sound.currentTime = 0;
    sound.play()?.catch(() => {});
    const page = document.scrollingElement;
    const bottom = Math.max(0, page.scrollHeight - page.clientHeight);
    window.scrollTo({ top: jumpToBottom ? bottom : 0, behavior: motion.matches ? 'instant' : 'smooth' });
    jumpToBottom = !jumpToBottom;
    syncLabels();
  }

  function activateSpin() {
    spinning = !spinning;
    syncTicker();
    syncLabels();
    announce(t(spinning ? '继续旋转 & 计时' : '已暂停旋转 & 计时'));
  }

  function startPress(event) {
    if (!event.isPrimary || event.button !== 0 || press) return;
    const control = event.currentTarget;
    const { pointerId, clientX, clientY } = event;
    suppressedClick = undefined;
    press = {
      control, pointerId, clientX, clientY, x: control.offsetLeft, y: control.offsetTop,
      timer: window.setTimeout(() => {
        suppressedClick = control;
        if (control === clock) {
          control.dataset.dragging = '';
        } else if (control === fuse) {
          control.dataset.charging = '';
        } else {
          announce(t('长按了悬浮按钮'));
        }
      }, control === clock ? CLOCK_HOLD : ROUND_HOLD),
    };
    control.setPointerCapture(pointerId);
  }

  function movePress(event) {
    if (event.pointerId !== press?.pointerId) return;
    const { control } = press;
    const dx = event.clientX - press.clientX;
    const dy = event.clientY - press.clientY;
    press.moved ||= Math.hypot(dx, dy) > DRAG_DISTANCE;
    if (!control.hasAttribute('data-dragging') && press.moved) {
      window.clearTimeout(press.timer);
      suppressedClick = control;
      if (control !== clock) {
        control.dataset.dragging = '';
        delete control.dataset.charging;
      }
    }
    if (press.moved && control.hasAttribute('data-dragging')) place(control, press.x + dx, press.y + dy);
  }

  function endPress(event) {
    if (!press || (event && event.pointerId !== press.pointerId)) return;
    const { control, pointerId, timer, moved, clientX, clientY } = press;
    const releasedHere = event?.type === 'pointerup' && !moved
      && Math.hypot(event.clientX - clientX, event.clientY - clientY) <= DRAG_DISTANCE;
    if (control === clock && !releasedHere) suppressedClick = clock;
    press = undefined;
    window.clearTimeout(timer);
    if (control.hasPointerCapture(pointerId)) control.releasePointerCapture(pointerId);
    delete control.dataset.charging;
    if (control.hasAttribute('data-dragging')) {
      delete control.dataset.dragging;
      if (control === clock && releasedHere) {
        hideClock();
      } else if (moved && positions.has(control) && !element.hidden && !control.hidden) {
        dock(control);
      }
    }
  }

  function bounds(control) {
    return {
      right: Math.max(0, element.clientWidth - control.offsetWidth),
      bottom: Math.max(0, element.clientHeight - control.offsetHeight),
    };
  }

  function place(control, x, y, edge, animate = false) {
    const { right, bottom } = bounds(control);
    x = edge === 'left' ? 0 : edge === 'right' ? right : Math.max(0, Math.min(x, right));
    y = edge === 'top' ? 0 : edge === 'bottom' ? bottom : Math.max(0, Math.min(y, bottom));
    positions.set(control, { x, y, edge });
    control.toggleAttribute('data-docking', animate);
    control.style.left = `${x}px`;
    control.style.top = `${y}px`;
    control.dataset.positioned = '';
  }

  function dock(control) {
    const { x, y } = positions.get(control);
    const centerX = x + control.offsetWidth / 2;
    const centerY = y + control.offsetHeight / 2;
    const distances = [
      ['left', centerX], ['right', element.clientWidth - centerX],
      ['top', centerY], ['bottom', element.clientHeight - centerY],
    ];
    const [nearest] = distances.reduce((current, candidate) => candidate[1] < current[1] ? candidate : current);
    place(control, x, y, nearest, true);
  }

  function keepOnScreen() {
    if (element.hidden) return;
    for (const [control, position] of positions) {
      if (!control.hidden) place(control, position.x, position.y, position.edge);
    }
  }

  function update({ visible, showClock = true }) {
    if (element.hidden === !visible && clock.hidden === !showClock) return;
    if (!visible || (!showClock && press?.control === clock)) endPress();
    element.hidden = !visible;
    clock.hidden = !showClock;
    if (!visible) sound?.pause();
    syncTicker();
    keepOnScreen();
  }

  for (const control of controls) {
    control.addEventListener('pointerdown', startPress);
    control.addEventListener('pointermove', movePress);
    control.addEventListener('pointerup', endPress);
    control.addEventListener('pointercancel', endPress);
    control.addEventListener('lostpointercapture', endPress);
    control.addEventListener('contextmenu', event => event.preventDefault());
    control.addEventListener('click', event => {
      if (suppressedClick !== control || event.detail === 0) return;
      suppressedClick = undefined;
      event.stopImmediatePropagation();
      event.preventDefault();
    }, { capture: true });
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) endPress();
    syncTicker();
  });
  window.addEventListener('blur', () => endPress());
  window.addEventListener('resize', keepOnScreen);
  refreshLanguage();
  return { element, update, refreshLanguage };
}
