import { el } from './dom.js';

export function mountRouteText(host, mode) {
  if (!['shrink', 'continuous', 'pingPong'].includes(mode)) return;
  const tracks = new Map();
  for (const viewport of host.querySelectorAll('.route-copy > span')) {
    const text = viewport.textContent;
    const label = el('span', {}, text);
    const repeat = mode === 'continuous' ? el('span', { 'aria-hidden': 'true' }, text) : null;
    const track = el('span', { class: 'route-text-track' }, label, repeat);
    viewport.replaceChildren(track);
    tracks.set(viewport, track);
  }
  if (!tracks.size) return;

  const observer = new ResizeObserver(entries => {
    for (const { target, contentRect } of entries) {
      const track = tracks.get(target);
      if (!contentRect.width) continue;
      track.style.removeProperty('font-size');
      const labelWidth = track.firstElementChild.getBoundingClientRect().width;
      const overflow = labelWidth - contentRect.width;
      target.classList.toggle('route-text-overflow', overflow > 1);

      if (mode === 'shrink' && overflow > 1) {
        const ratio = Math.max(.72, contentRect.width / labelWidth);
        track.style.fontSize = `${ratio * 100}%`;
      } else if (overflow > 1) {
        const travel = mode === 'continuous' ? labelWidth + 22 : overflow;
        track.style.setProperty('--route-text-travel', `${-travel}px`);
        track.style.setProperty('--route-text-duration', `${Math.max(2.4, travel / 27)}s`);
      }
    }
  });
  for (const viewport of tracks.keys()) observer.observe(viewport);
  return () => observer.disconnect();
}
