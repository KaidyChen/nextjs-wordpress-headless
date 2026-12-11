export const codePageRoutes = {
  'pcb-design-engineering': {
    en: '/pcb-design-engineering/',
    fr: '/fr/pcb-design-engineering/',
  },
} as const;

export type CodePageKey = keyof typeof codePageRoutes;

export function resolveCodePage(pathname: string): { key: CodePageKey; locale: string } | null {
  for (const [key, routes] of Object.entries(codePageRoutes) as [CodePageKey, Record<string, string>][]) {
    const locale = Object.entries(routes).find(([, route]) => route === pathname)?.[0];
    if (locale) return { key, locale };
  }
  return null;
}
