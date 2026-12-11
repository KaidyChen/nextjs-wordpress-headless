import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import { headers } from 'next/headers';
import './style.css';
import './home.css';
import './pcb-manufacturing.css';
import './pcb-capabilities.css';
import './pcb-pcba-quote-file-requirements.css';
import './pcb-quote-and-pcb-assembly-quote.css';
import './pcb-quote.css';
import './pcb-assembly-quote.css';
import './pcb-surface-finishes.css';
import './pcb-stackup.css';
import './pcb-assembly.css';
import './pcb-design-engineering.css';
import './prototype-pcb.css';
import { siteChrome } from '../components/site-chrome';
import { normalizeLocale, routeLocale } from '../lib/i18n';

export const metadata: Metadata = {
  icons: { icon: '/media/2026/12/site-icon.png' },
};

export default async function Layout({ children }: {children: ReactNode}) {
  const requestHeaders = await headers();
  const locale = normalizeLocale(requestHeaders.get('x-site-locale'));
  const pathname = requestHeaders.get('x-site-pathname') || '/';
  const chrome = await siteChrome(locale, pathname);
  const documentLanguage = pathname.startsWith('/preview/') || !routeLocale(pathname).hasLocalePrefix
    ? chrome?.lang || locale
    : locale;
  return <html lang={documentLanguage}><body>{chrome?.header}<main>{children}</main>{chrome?.footer}</body></html>;
}
