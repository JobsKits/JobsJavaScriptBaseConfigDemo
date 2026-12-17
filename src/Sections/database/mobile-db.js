import { loadDemo } from '@jobs/mobile-db';

export function mountMobileDB(content) {
  const host = document.createElement('div');
  content.append(host);
  let dispose;
  let active = true;
  loadDemo().then(({ mount }) => {
    if (active) dispose = mount(host, 'JavaScript', document.documentElement.lang);
  }).catch(error => {
    if (active) host.textContent = 'JobsMobileDB · ' + error.message;
  });
  return () => {
    active = false;
    dispose?.();
  };
}
