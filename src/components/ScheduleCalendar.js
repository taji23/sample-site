// @ts-check
import { html } from '../lib/html.js';
import { Icon } from './Icon.js';

const HOLIDAY_CALENDAR_ID = 'ja.japanese#holiday@group.v.calendar.google.com';

/**
 * @param {string} calendarId
 * @param {string} mode
 */
const embedUrl = (calendarId, mode) => {
  const params = new URLSearchParams({
    src: calendarId,
    ctz: 'Asia/Tokyo',
    hl: 'ja',
    mode,
    showTitle: '0',
    showPrint: '0',
    showTabs: '0',
    showCalendars: '0',
    showTz: '0',
    color: '#0054a7',
  });
  return `https://calendar.google.com/calendar/embed?${params}`;
};

/**
 * Google Calendar embed in a branded frame. Defaults to Japan's public holiday
 * calendar as a sample; pass a club calendar ID to switch over.
 * @param {{ calendarId?: string, title?: string, lead?: string, sample?: boolean, dark?: boolean }} [props]
 */
export function ScheduleCalendar({
  calendarId = HOLIDAY_CALENDAR_ID,
  title = 'クラブカレンダー',
  lead = '練習・試合・イベントの予定を月表示で確認できます。',
  sample = calendarId === HOLIDAY_CALENDAR_ID,
  dark = false,
} = {}) {
  const openUrl = `https://calendar.google.com/calendar/u/0/embed?src=${encodeURIComponent(calendarId)}&ctz=Asia%2FTokyo&hl=ja`;
  return html`<figure class="schedule-calendar${dark ? ' schedule-calendar--dark' : ''}" data-reveal>
  <figcaption class="schedule-calendar__head">
    <span class="schedule-calendar__icon" aria-hidden="true">${Icon('calendar', { size: 26 })}</span>
    <span class="schedule-calendar__text">
      <span class="schedule-calendar__title">${title}${sample && html`<span class="schedule-calendar__sample">サンプル：祝日カレンダー</span>`}</span>
      <span class="schedule-calendar__lead">${lead}</span>
    </span>
    <a class="schedule-calendar__open" href="${openUrl}" target="_blank" rel="noopener noreferrer">Google カレンダーで開く${Icon('arrow-up-right', { size: 16 })}<span class="visually-hidden">（新しいタブで開きます）</span></a>
  </figcaption>
  <div class="schedule-calendar__frame">
    <!-- TODO: クラブ専用カレンダーができたら calendarId を差し替えてください -->
    <iframe src="${embedUrl(calendarId, 'MONTH')}" title="${title}（Google カレンダー）" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
  </div>
</figure>`;
}
