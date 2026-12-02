import { getRelativeLocaleUrl } from 'astro:i18n';
import type { Locale } from './messages';

export type PageName = 'home' | 'experience' | 'projects' | 'about';

const pagePaths = {
  it: {
    home: '',
    experience: 'esperienza/',
    projects: 'progetti/',
    about: 'su-di-me/',
  },
  en: {
    home: '',
    experience: 'experience/',
    projects: 'projects/',
    about: 'about/',
  },
} satisfies Record<Locale, Record<PageName, string>>;

export function getPageUrl(locale: Locale, page: PageName): string {
  return getRelativeLocaleUrl(locale, pagePaths[locale][page]);
}

export function getProjectUrl(locale: Locale, slug: string): string {
  return getRelativeLocaleUrl(locale, `${pagePaths[locale].projects}${slug}/`);
}

export function getContactSectionId(locale: Locale): 'contatti' | 'contact' {
  return locale === 'it' ? 'contatti' : 'contact';
}

export function getContactsUrl(locale: Locale): string {
  return `${getPageUrl(locale, 'about')}#${getContactSectionId(locale)}`;
}
