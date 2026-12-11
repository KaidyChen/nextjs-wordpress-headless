import type { Locale } from './i18n';
import { pcbDesignEngineeringFrContent } from '../content/locales/fr/pages/pcb-design-engineering';

export type PageCopyKey = 'pcb-design-engineering';
type LocalizedPageContent = { copy: Record<string, string>; media?: Record<string, string> };

const localeDictionaries: Record<string, Partial<Record<PageCopyKey, LocalizedPageContent>>> = {
  fr: { 'pcb-design-engineering': pcbDesignEngineeringFrContent },
};

export function pageCopy(locale: Locale, page: PageCopyKey, value: string) {
  const baseLanguage = locale.toLowerCase().split(/[-_]/)[0];
  return localeDictionaries[baseLanguage]?.[page]?.copy[value] || value;
}

export function pageMedia(locale: Locale, page: PageCopyKey, asset: string, fallback: string) {
  const baseLanguage = locale.toLowerCase().split(/[-_]/)[0];
  return localeDictionaries[baseLanguage]?.[page]?.media?.[asset] || fallback;
}
