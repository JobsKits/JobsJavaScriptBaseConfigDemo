const svgNamespace = 'http://www.w3.org/2000/svg';

// Draw the catalog's symbol meanings locally so the same icons work in browser and WebView.
const iconPaths = {
  'arrow.left.arrow.right': 'M4 8h16m-4-4 4 4-4 4M20 16H4m4-4-4 4 4 4',
  iphone: 'M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm2 3h4m-3 14h2',
  'rectangle.2.swap': 'M12 8H4a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h7a1 1 0 0 0 1-1v-4m0-8V4a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-8m-3-5 3-3-3-3m6 8-3 3 3 3',
  'square.grid.2x2': 'M4 4h6v6H4zm10 0h6v6h-6zM4 14h6v6H4zm10 0h6v6h-6z',
  'checkmark.shield': 'M12 3 4 6v6c0 4 3 7 8 9 5-2 8-5 8-9V6l-8-3zm-3 9 2 2 4-4',
  location: 'm21 3-6 18-4-8-8-4 18-6z',
  'cylinder.fill': 'M4 6c0-2 3.6-3.5 8-3.5s8 1.5 8 3.5-3.6 3.5-8 3.5S4 8 4 6zm0 0v12c0 2 3.6 3.5 8 3.5s8-1.5 8-3.5V6M4 10c0 2 3.6 3.5 8 3.5s8-1.5 8-3.5M4 14c0 2 3.6 3.5 8 3.5s8-1.5 8-3.5',
  cylinder: 'M4 6c0-2 3.6-3.5 8-3.5s8 1.5 8 3.5-3.6 3.5-8 3.5S4 8 4 6zm0 0v12c0 2 3.6 3.5 8 3.5s8-1.5 8-3.5V6',
  'cylinder.split.1x2': 'M4 6c0-2 3.6-3.5 8-3.5s8 1.5 8 3.5-3.6 3.5-8 3.5S4 8 4 6zm0 0v12c0 2 3.6 3.5 8 3.5s8-1.5 8-3.5V6M4 12c0 2 3.6 3.5 8 3.5s8-1.5 8-3.5',
  'doc.on.doc.fill': 'M8 6V4a1 1 0 0 1 1-1h7l4 4v10a1 1 0 0 1-1 1h-3M16 3v4h4M5 8h7l4 4v8a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1zm7 0v4h4m-9 5h6',
  camera: 'M4 6h4l2-3h4l2 3h4a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zm12 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0z',
  tortoise: 'M4 15a7 7 0 0 1 14 0H4zm1 0-2 2m4-2-1 4m9-4 1 4m2-4h2a2 2 0 0 0 0-4h-1m-7-3-2 4 2 3m-2-3H6',
  timer: 'M9 2h6m-3 0v3m6 2 2-2m0 9a8 8 0 1 1-16 0 8 8 0 0 1 16 0zm-8 0 3-3',
  'clock.arrow.circlepath': 'M3 14a9 9 0 1 0 2-8L2 9m0-5v5h5m5-2v5l4 2',
  'text.line.first.and.arrowtriangle.forward': 'M3 5h10M3 10h8m-8 5h8m-8 5h14m-2-14 6 4-6 4z',
  hourglass: 'M5 3h14M5 21h14M7 3v3c0 3 2 4 5 6-3 2-5 3-5 6v3M17 3v3c0 3-2 4-5 6 3 2 5 3 5 6v3M9 18h6',
  clock: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0zm-9-5v5l4 2',
  flame: 'M13 2c1 5 4 6 6 10 2 5-1 10-7 10s-9-5-7-9c1-2 2-3 3-5 0 2 1 4 2 4 2-3 3-6 3-10zm-1 20c-3-1-3-4-1-6l1-2 1 2c2 2 2 5-1 6z',
  'chart.bar': 'M3 21h18M4 21v-7h4v7m2 0V9h4v12m2 0V4h4v17',
  'hand.tap.fill': 'M9 13V7a1.5 1.5 0 0 1 3 0v4h4a4 4 0 0 1 4 4l-.8 5H9l-4-5a1.5 1.5 0 0 1 2-2.2L9 15m-4-7H3m3-4-2-2m9 2 2-2',
  'list.bullet.indent': 'M3 5h.01M7 5h14M7 12h.01m4 0h10M7 19h.01m4 0h10',
  calendar: 'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm2 5h10M8 3v4m8-4v4m-9 7h.01M12 14h.01M17 14h.01M7 17h.01M12 17h.01M17 17h.01',
  link: 'm10 7 2-2a4 4 0 0 1 6 6l-2 2m-2 4-2 2a4 4 0 0 1-6-6l2-2m1 4 6-6',
  'server.rack': 'M5 4h14a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm0 9h14a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2zM7 7.5h.01M7 16.5h.01m4-9h6m-6 9h6',
  'rectangle.stack': 'M6 6h12m-9-3h6M5 9h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z',
  'capsule.fill': 'M7 7h10a5 5 0 0 1 0 10H7A5 5 0 0 1 7 7zm0 5h10',
  textbox: 'M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm4 4h6m-3 0v6m-2 0h4',
  'text.cursor': 'M3 5h11m-11 5h7m-7 5h7m-7 5h11m3-15h4m-2 0v15m-2 0h4',
  magnifyingglass: 'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0zm-2 5 6 6',
  'hand.tap': 'M8 13V7a1.5 1.5 0 0 1 3 0v4h4a4 4 0 0 1 4 4l-.8 5H9l-4-5a1.5 1.5 0 0 1 2-2.2L8 15m5-11 2-2m0 5 3-1',
  'die.face.5': 'M6 3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3zm2 5h.01M16 8h.01m-4 4h.01M8 16h.01M16 16h.01',
  'calendar.badge.plus': 'M14 21H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7M3 10h18M8 3v4m8-4v4m-2 12h8m-4-4v8',
  'plusminus.circle': 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0zM9 9v6m-3-3h6m2 0h4',
  'rectangle.bottomthird.inset.filled': 'M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm-2 10h18M7 17h.01m5 0h.01m5 0h.01',
  'text.bubble.fill': 'M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-7l-5 4v-4H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm2 5h10m-10 4h7',
  'exclamationmark.triangle': 'M10.4 4.5a1.8 1.8 0 0 1 3.2 0l7.6 13.8a1.8 1.8 0 0 1-1.6 2.7H4.4a1.8 1.8 0 0 1-1.6-2.7l7.6-13.8zM12 9v5m0 3h.01',
  qrcode: 'M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm3-8h1v1H6zm11 0h1v1h-1zM6 17h1v1H6zm8-3h3v3h-3zm7 0v3m-3 1h3v3m-7-1h2',
  'person.text.rectangle': 'M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm6 5a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm-5 6c0-3 6-3 6 0m2-6h4m-4 4h4',
  envelope: 'M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm-2 3 9 6 9-6',
  textformat: 'M3 18 9 5l6 13m-9-5h6m3 0a3 3 0 0 1 6 0v5m0-3h-3a1.5 1.5 0 0 0 0 3h3',
  'character.book.closed': 'M7 3h13v18H7a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3zm-3 15a3 3 0 0 1 3-3h13m-12-3 3-6 3 6m-5-2h4',
  'archivebox.fill': 'M3 4h18v5H3zm2 5v11h14V9m-9 4h4m-2 0v4',
  'doc.text': 'M6 3h8l4 4v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm8 0v4h4m-9 4h5m-5 3h5m-5 3h3',
  'gearshape': 'm10 3-.5 2.4-1.9 1.1-2.3-.8-2 3.5 1.8 1.6v2.4l-1.8 1.6 2 3.5 2.3-.8 1.9 1.1.5 2.4h4l.5-2.4 1.9-1.1 2.3.8 2-3.5-1.8-1.6v-2.4l1.8-1.6-2-3.5-2.3.8-1.9-1.1L14 3h-4zm5 9a3 3 0 1 1-6 0 3 3 0 0 1 6 0z',
  'info.circle': 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0zm-9-4h.01M12 11v5',
  'code.square': 'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm5 6-3 3 3 3m4-6 3 3-3 3',
};

export function renderIcon(name, className = '') {
  const icon = document.createElementNS(svgNamespace, 'svg');
  for (const [attribute, value] of Object.entries({
    class: className,
    viewBox: '0 0 24 24',
    'aria-hidden': 'true',
    focusable: 'false',
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': '1.7',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
  })) icon.setAttribute(attribute, value);

  const path = document.createElementNS(svgNamespace, 'path');
  path.setAttribute('d', Object.hasOwn(iconPaths, name) ? iconPaths[name] : iconPaths['code.square']);
  icon.append(path);
  return icon;
}
