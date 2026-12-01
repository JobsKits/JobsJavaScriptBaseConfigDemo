import { button, el } from './dom.js';

const formatKey = 'jobs.javascript.worldClock.uses12HourFormat';
const preferredZones = [
  'Europe/Paris', 'America/New_York', 'Europe/London', 'Asia/Shanghai',
  'Asia/Tokyo', 'Australia/Sydney', 'Pacific/Auckland', 'America/Los_Angeles',
  'America/Chicago', 'America/Denver', 'Asia/Dubai', 'Asia/Kolkata',
  'Asia/Kathmandu', 'Asia/Karachi', 'Asia/Dhaka', 'Asia/Yangon', 'Asia/Bangkok',
  'Asia/Tehran', 'Asia/Kabul', 'Australia/Eucla', 'Australia/Darwin',
  'Australia/Lord_Howe', 'Pacific/Chatham', 'Pacific/Honolulu', 'Pacific/Marquesas',
  'Pacific/Gambier', 'America/Anchorage', 'America/Halifax', 'America/St_Johns',
  'America/Sao_Paulo', 'Atlantic/South_Georgia', 'Atlantic/Azores', 'Atlantic/Cape_Verde',
  'Africa/Cairo', 'Europe/Moscow', 'Pacific/Noumea', 'Pacific/Norfolk',
  'Pacific/Tongatapu', 'Pacific/Kiritimati', 'Pacific/Pago_Pago',
];
const availableZones = Intl.supportedValuesOf?.('timeZone') ?? [];
const zoneCandidates = new Set([...preferredZones, ...availableZones.sort(), 'UTC', 'Etc/GMT+12']);
const offsetFormatters = new Map();

function offsetMinutes(zone, date) {
  if (!offsetFormatters.has(zone)) {
    try {
      offsetFormatters.set(zone, new Intl.DateTimeFormat('en-US', {
        timeZone: zone, timeZoneName: 'longOffset',
      }));
    } catch {
      offsetFormatters.set(zone, null);
    }
  }
  const parts = offsetFormatters.get(zone)?.formatToParts(date);
  const label = parts?.find(part => part.type === 'timeZoneName')?.value;
  if (label === 'GMT') return 0;
  const match = label?.match(/^GMT([+-])(\d{2}):(\d{2})$/);
  if (!match) return undefined;
  return (match[1] === '-' ? -1 : 1) * (Number(match[2]) * 60 + Number(match[3]));
}

export function worldClockEntries(date) {
  const representatives = new Map();
  for (const zone of zoneCandidates) {
    const offset = offsetMinutes(zone, date);
    if (offset !== undefined && !representatives.has(offset)) representatives.set(offset, { zone, offset });
  }
  return [...representatives.values()].sort((left, right) => left.offset - right.offset);
}

function offsetLabel(offset) {
  const absolute = Math.abs(offset);
  const hours = String(Math.floor(absolute / 60)).padStart(2, '0');
  const minutes = String(absolute % 60).padStart(2, '0');
  return `UTC${offset < 0 ? '−' : '+'}${hours}:${minutes}`;
}

function usesTwelveHours() {
  try {
    return window.localStorage.getItem(formatKey) === 'true';
  } catch {
    return false;
  }
}

function createZoneDetails({ zone, offset }, language, t) {
  const city = zone === 'Etc/GMT+12' ? t('贝克岛（无人常住）') : zone.split('/').at(-1).replaceAll('_', ' ');
  const dateFormatter = new Intl.DateTimeFormat(language, { timeZone: zone, dateStyle: 'full' });
  const base = { timeZone: zone, hour: '2-digit', minute: '2-digit', second: '2-digit' };
  const time24 = new Intl.DateTimeFormat(language, { ...base, hourCycle: 'h23' });
  const time12 = new Intl.DateTimeFormat(language, { ...base, hourCycle: 'h12' });
  const heading = el('strong', {}, `${city} · ${offsetLabel(offset)}`);
  const identifier = el('span', {}, zone);
  const time = el('time', { class: 'world-clock-time' });
  const date = el('p', { class: 'world-clock-date' });

  function refresh(now, twelveHours, iso) {
    if (twelveHours) {
      const value = time12.formatToParts(now).filter(part => part.type !== 'dayPeriod').map(part => part.value).join('').trim();
      const localMinutes = (now.getUTCHours() * 60 + now.getUTCMinutes() + offset + 1440) % 1440;
      time.textContent = `${value} ${localMinutes < 720 ? 'AM' : 'PM'}`;
    } else {
      time.textContent = time24.format(now);
    }
    time.dateTime = iso;
    const day = dateFormatter.format(now);
    if (date.textContent !== day) date.textContent = day;
  }

  return { heading, identifier, time, date, refresh };
}

export function mountWorldClock(host, { t, locale }) {
  const language = locale();
  let twelveHours = usesTwelveHours();
  const formatText = el('span');
  const format = el('input', {
    type: 'checkbox', role: 'switch', checked: twelveHours, 'data-world-clock-format': '',
    onChange: event => {
      twelveHours = event.target.checked;
      try {
        window.localStorage.setItem(formatKey, String(twelveHours));
      } catch {
        // Browsers that restrict storage still apply the format for this visit.
      }
      refreshFormatLabel();
      tick();
    },
  });
  const formatControl = el('label', { class: 'world-clock-format' }, formatText,
    el('span', { class: 'world-clock-switch' }, format, el('span', { 'aria-hidden': 'true' })));
  const local = el('section', { class: 'world-clock-local', 'data-world-clock-local': '' });
  const localTitle = el('h2', {}, t('当前时区'));
  const zones = el('ul', { class: 'world-clock-zones' });
  const noZones = button(`${t('暂无时区')} · ${t('点击重新加载')}`, start, { class: 'world-clock-empty', hidden: true });
  host.append(el('section', { class: 'world-clock', 'aria-label': t('世界时钟'), 'data-world-clock': '' },
    formatControl, local, el('h2', { class: 'world-clock-heading' }, t('世界时区')), zones, noZones));

  let timer;
  let minute;
  let localZone;
  let localOffset;
  let localDetails;
  let rows = [];
  let signature;

  function refreshFormatLabel() {
    formatText.textContent = t(twelveHours ? '12小时制' : '24小时制');
  }

  function refreshZones(now) {
    const deviceZone = Intl.DateTimeFormat().resolvedOptions().timeZone ?? 'UTC';
    const deviceOffset = offsetMinutes(deviceZone, now) ?? 0;
    if (deviceZone !== localZone || deviceOffset !== localOffset) {
      localZone = deviceZone;
      localOffset = deviceOffset;
      localDetails = createZoneDetails({ zone: localZone, offset: localOffset }, language, t);
      local.replaceChildren(localTitle, localDetails.heading, localDetails.identifier, localDetails.time, localDetails.date);
    }

    const entries = worldClockEntries(now);
    const key = entries.map(({ zone, offset }) => `${zone}=${offset}`).join(',');
    if (key === signature) return;
    signature = key;
    rows = entries.map(entry => createZoneDetails(entry, language, t));
    zones.replaceChildren(...rows.map(({ heading, identifier, time, date }, index) =>
      el('li', { class: 'world-clock-zone', 'data-world-clock-zone': entries[index].zone },
        el('div', { class: 'world-clock-zone-name' }, heading, identifier), time, date)));
    noZones.hidden = entries.length > 0;
  }

  function tick() {
    const now = new Date();
    const currentMinute = Math.floor(now.getTime() / 60_000);
    if (currentMinute !== minute) {
      refreshZones(now);
      minute = currentMinute;
    }
    const iso = now.toISOString();
    localDetails?.refresh(now, twelveHours, iso);
    for (const row of rows) row.refresh(now, twelveHours, iso);
  }

  function start() {
    window.clearInterval(timer);
    if (document.hidden) return;
    minute = undefined;
    tick();
    timer = window.setInterval(tick, 1000);
  }

  refreshFormatLabel();
  start();
  document.addEventListener('visibilitychange', start);
  window.addEventListener('focus', start);
  return () => {
    window.clearInterval(timer);
    document.removeEventListener('visibilitychange', start);
    window.removeEventListener('focus', start);
  };
}
