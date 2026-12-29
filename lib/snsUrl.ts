export function isSafeHttpUrl(value?: string | null) {
  const trimmed = (value || '').trim();
  if (!trimmed) return false;
  try {
    const url = new URL(trimmed);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

export function toSafeHref(value?: string | null) {
  return isSafeHttpUrl(value) ? (value || '').trim() : '#';
}

export function normalizeSnsUrl(value?: string) {
  const trimmed = (value || '').trim();
  if (!trimmed) return '';
  if (/^(javascript|data|vbscript|file):/i.test(trimmed)) return '';
  if (trimmed.startsWith('@')) return `https://x.com/${trimmed.slice(1)}`;
  if (/^https?:\/\//i.test(trimmed)) return isSafeHttpUrl(trimmed) ? trimmed : '';
  if (/^(x\.com|twitter\.com|www\.)/i.test(trimmed)) {
    const withProtocol = `https://${trimmed}`;
    return isSafeHttpUrl(withProtocol) ? withProtocol : '';
  }
  const withProtocol = `https://${trimmed}`;
  return isSafeHttpUrl(withProtocol) ? withProtocol : '';
}

export function pickSnsUrl(record: {
  sns_url?: string | null;
  twitter_url?: string | null;
  blog_url?: string | null;
}) {
  return normalizeSnsUrl(record.sns_url || record.twitter_url || record.blog_url || '');
}

export function snsLinkLabel(url: string) {
  if (/x\.com|twitter\.com/i.test(url)) return 'X（旧Twitter）';
  return 'ブログ';
}
