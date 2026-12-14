import { ui } from './ui';
import { content } from './content';

export type Lang = 'en' | 'ar';
export const langs: Lang[] = ['en', 'ar'];
export const hreflang: Record<Lang, string> = { en: 'en-AE', ar: 'ar-AE' };

/** Clean public path: build output uses "file" format, so strip ".html", "/index" and trailing slashes. */
export const cleanPath = (pathname: string) =>
  pathname.replace(/\.html$/, '').replace(/\/index$/, '').replace(/\/$/, '') || '/';

/** Language from the URL: everything under /ar is Arabic. */
export const getLang = (url: URL): Lang => {
  const p = cleanPath(url.pathname);
  return p === '/ar' || p.startsWith('/ar/') ? 'ar' : 'en';
};

/** Path in a given language, from a language-neutral path like "/services". */
export const localePath = (lang: Lang, path: string) => {
  const p = path === '' ? '/' : path;
  if (lang === 'en') return p;
  return p === '/' ? '/ar' : `/ar${p}`;
};

/** Language-neutral path ("/ar/about" → "/about"). */
export const neutralPath = (pathname: string) => {
  const p = cleanPath(pathname);
  if (p === '/ar') return '/';
  return p.startsWith('/ar/') ? p.slice(3) : p;
};

/** Everything a component needs for the current page's language. */
export const useI18n = (url: URL) => {
  const lang = getLang(url);
  return {
    lang,
    dir: lang === 'ar' ? 'rtl' : 'ltr',
    t: ui[lang],
    c: content[lang],
    path: (p: string) => localePath(lang, p),
  } as const;
};
