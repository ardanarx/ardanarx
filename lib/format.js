import { SITE } from './site';

export function formatDate(value) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: SITE.timeZone,
  }).format(date);
}

/** Hanya izinkan URL http(s) untuk link/gambar yang berasal dari database. */
export function safeHttpUrl(value) {
  const url = String(value ?? '').trim();
  return /^https?:\/\/\S+$/i.test(url) ? url : '';
}
