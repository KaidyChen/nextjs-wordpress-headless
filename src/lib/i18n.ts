import { codePageRoutes } from '../content/pages/routes';

export const defaultLocale = 'en';
export const supportedLocales = (process.env.SITE_LOCALES || 'en,fr')
  .split(',')
  .map((locale) => locale.trim().toLowerCase().replaceAll('_', '-'))
  .filter(Boolean);

export type Locale = string;

export function normalizeLocale(value: string | null | undefined): Locale {
  const candidate = value?.trim().toLowerCase().replaceAll('_', '-');
  return candidate && supportedLocales.includes(candidate) ? candidate : defaultLocale;
}

export function localeFromPath(pathname: string): Locale {
  const firstSegment = pathname.split('/').filter(Boolean)[0];
  return normalizeLocale(firstSegment);
}

export function routeLocale(pathname: string) {
  const segments = pathname.split('/').filter(Boolean);
  const firstSegment = segments[0]?.toLowerCase().replaceAll('_', '-');
  const hasLocalePrefix = Boolean(firstSegment && supportedLocales.includes(firstSegment));
  const locale = hasLocalePrefix ? firstSegment! : defaultLocale;
  const routeSegments = hasLocalePrefix ? segments.slice(1) : segments;
  return {
    locale,
    hasLocalePrefix,
    pathname: routeSegments.length ? `/${routeSegments.join('/')}/` : '/',
  };
}

export function languageTag(value: string) {
  return value.replaceAll('_', '-').split('-').map((part, index) =>
    index === 0 ? part.toLowerCase() : part.toUpperCase()
  ).join('-');
}

export function localizedHref(href: string, locale: Locale) {
  if (!href.startsWith('/') || href.startsWith('//')) return href;
  const normalizedLocale = normalizeLocale(locale);
  const match = href.match(/^([^?#]*)([?#].*)?$/);
  const pathname = match?.[1] || href;
  const suffix = match?.[2] || '';
  const segments = pathname.split('/').filter(Boolean);
  const firstSegment = segments[0]?.toLowerCase().replaceAll('_', '-');
  const hasLocalePrefix = Boolean(firstSegment && supportedLocales.includes(firstSegment));
  const baseSegments = hasLocalePrefix ? segments.slice(1) : segments;
  const trailingSlash = pathname.endsWith('/');
  const basePath = baseSegments.length
    ? `/${baseSegments.join('/')}${trailingSlash ? '/' : ''}`
    : '/';

  if (/^\/(?:media|api|_next|preview)(?:\/|$)/.test(basePath) || /\.[a-z0-9]+$/i.test(basePath)) {
    return href;
  }

  const matchingRoutes = Object.values(codePageRoutes).find((routes) =>
    Object.values(routes).some((route) => route.replace(/\/+$/, '') === basePath.replace(/\/+$/, ''))
  ) as Record<string, string> | undefined;
  const localized = matchingRoutes?.[normalizedLocale]
    || (normalizedLocale === defaultLocale
      ? basePath
      : basePath === '/' ? `/${normalizedLocale}/` : `/${normalizedLocale}${basePath}`);
  return `${localized}${suffix}`;
}

