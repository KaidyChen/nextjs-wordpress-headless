import type { ReactNode } from 'react';
import './style.css';
import { siteChrome } from '../components/site-chrome';

export default async function Layout({ children }: {children: ReactNode}) {
  const chrome = await siteChrome();
  return <html lang={chrome?.lang || 'en'}><body>{chrome?.header}<main>{children}</main>{chrome?.footer}</body></html>;
}
