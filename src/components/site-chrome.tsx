import { decode } from 'he';
import { connection } from 'next/server';
import { entryAt, graphql, localizedFrontPage } from '../lib/wordpress';
import { canonicalUrl, site } from '../lib/site';
import { mediaUrl } from '../lib/media';
import { projectHome, safeLink } from '../lib/homepage';
import { defaultLocale, languageTag, localizedHref, supportedLocales, type Locale } from '../lib/i18n';

type Item = { id: string; parentId: string | null; label: string; url: string };
type Menu = { menuItems: { nodes: Item[]; pageInfo: { hasNextPage: boolean } } };

function localizedLink(href: string, locale: Locale) {
  try {
    const url = new URL(href, site);
    if (url.origin !== site.origin) return href;
    url.pathname = localizedHref(url.pathname, locale);
    return url.href;
  } catch {
    return href;
  }
}

function MenuLinks({ menu, label, locale }: { menu: Menu; label: string; locale: Locale }) {
  if (menu.menuItems.pageInfo.hasNextPage) throw new Error(`${label} menu exceeds the 100-item template limit`);
  const nodes = menu.menuItems.nodes;
  function list(parent: string | null) {
    const items = nodes.filter(item => (item.parentId || null) === parent);
    return items.length ? <ul>{items.map(item => {
      const url = canonicalUrl(localizedLink(mediaUrl(item.url), locale));
      const link = ['http:', 'https:', 'mailto:', 'tel:'].includes(url.protocol) ? url.href : undefined;
      return <li key={item.id}><a href={link}>{decode(item.label)}</a>{list(item.id)}</li>;
    })}</ul> : null;
  }
  return <nav aria-label={label}>{list(null)}</nav>;
}

function HeaderIcon({ kind }: { kind: 'search' | 'account' | 'cart' | 'menu' }) {
  const paths = {
    search: <><circle cx="10.8" cy="10.8" r="6.4" /><path d="m15.5 15.5 4.2 4.2" /></>,
    account: <><circle cx="12" cy="8" r="3.5" /><path d="M4.5 20a7.5 7.5 0 0 1 15 0" /></>,
    cart: <><path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 1.9-1.4L21 8H6" /><circle cx="9.5" cy="20" r="1" /><circle cx="17.5" cy="20" r="1" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
  };
  const label = { search: 'Search', account: 'Account', cart: 'Shopping cart', menu: 'Open menu' }[kind];
  return <svg role="img" aria-label={label} aria-hidden={kind === 'menu'} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{paths[kind]}</svg>;
}

function LanguageLinks({ current, locale, pathname }: { current: Awaited<ReturnType<typeof entryAt>>; locale: Locale; pathname: string }) {
  if (!current || !('__typename' in current) || (current.__typename !== 'Page' && current.__typename !== 'Post')) return null;
  const options = [{ uri: current.uri, language: current.language }, ...(current.translations || [])]
    .filter((item) => item.language?.code)
    .filter((item, index, all) => all.findIndex((other) => other.language?.code === item.language?.code) === index);
  if (options.length < 2) return null;
  const segments = pathname.split('/').filter(Boolean);
  const isHome = segments.length === 0 || (segments.length === 1 && supportedLocales.includes(segments[0].toLowerCase()));
  return <nav aria-label={locale === 'fr' ? 'Langue' : 'Language'} className="site-language-switcher">{options.map((item) => {
    const code = languageTag(item.language!.code);
    const href = isHome ? localizedHref('/', code.toLowerCase().split('-')[0]) : canonicalUrl(item.uri).href;
    return <a key={code} href={href} lang={code}
      aria-current={code.toLowerCase().split('-')[0] === locale.toLowerCase().split('-')[0] ? 'page' : undefined}>{code.toUpperCase()}</a>;
  })}</nav>;
}

export async function siteChrome(locale: Locale = defaultLocale, pathname = '/') {
  if (!projectHome && process.env.CMS_SITE_CHROME !== 'true') return null;
  let current = null;
  try {
    const localizedHome = /^\/([a-z]{2}(?:-[a-z0-9]+)*)\/$/i.exec(pathname);
    current = localizedHome ? await localizedFrontPage(localizedHome[1]) : await entryAt(pathname);
  } catch { /* Language navigation is optional when CMS is unavailable. */ }
  if (projectHome) {
    await connection();
    let cmsLanguage = locale;
    let menuItems: Menu['menuItems'] = { nodes: [], pageInfo: { hasNextPage: false } };
    if (locale === defaultLocale) {
      const data=await graphql<{generalSettings:{language:string};menuItems:Menu['menuItems']}>(`query ProjectHeader{
        generalSettings{language} menuItems(first:100,where:{location:HEADLESS_PRIMARY}){nodes{id parentId label url}pageInfo{hasNextPage}}}`);
      cmsLanguage = data.generalSettings.language?.replaceAll('_','-') || locale;
      menuItems = data.menuItems;
    } else {
      const suffix = locale.toUpperCase().replaceAll('-', '_');
      const menuSlug = process.env[`CMS_PRIMARY_MENU_${suffix}`];
      const data = await graphql<{generalSettings:{language:string};primary?:Menu|null}>(`query ProjectLocalizedHeader($slug:ID!,$show:Boolean!){
        generalSettings{language} primary:menu(id:$slug,idType:SLUG) @include(if:$show){menuItems(first:100){nodes{id parentId label url}pageInfo{hasNextPage}}}}`,
      { slug: menuSlug || '', show: Boolean(menuSlug) });
      cmsLanguage = data.generalSettings.language?.replaceAll('_','-') || locale;
      if (menuSlug && !data.primary) throw new Error(`Configured localized menu not found: ${menuSlug}`);
      menuItems = data.primary?.menuItems || menuItems;
    }
    if(menuItems.pageInfo.hasNextPage) throw new Error('Headless primary exceeds the 100-item template limit');
    function tree(parent:string|null):React.ReactNode {
      const children=menuItems.nodes.filter(n=>(n.parentId||null)===parent);
      return children.length?<ul>{children.map(n=>{const nested=tree(n.id),rawHref=safeLink(mediaUrl(n.url)),href=rawHref?localizedLink(rawHref,locale):undefined,label=decode(n.label);
        return <li key={n.id}>{nested?<details><summary>{label}</summary>{href&&<a href={href}>{label}</a>}{nested}</details>:href?<a href={href}>{label}</a>:<span>{label}</span>}</li>;
      })}</ul>:null;
    }
    const menu=tree(null);
    return {lang:cmsLanguage,footer:null,header:<header className="project-header" id="site-navigation"><div className="home-wide">
      <a className="project-logo" href={localizedHref('/',locale)} aria-label={locale === 'fr' ? 'Accueil MOKOPCB' : 'MOKOPCB home'}><img src="/media/2026/12/mokopcb-logo.webp" width="148" height="46" alt="MOKOPCB"/></a>
      <nav className="desktop-menu" aria-label={locale === 'fr' ? 'Navigation principale' : 'Primary'}>{menu}</nav>
      <div className="header-actions">
        <span className="header-icon"><HeaderIcon kind="search"/></span>
        <span className="header-account">
          <span className="header-icon"><HeaderIcon kind="account"/></span>
          <span className="header-signin">Sign in</span>
          <span className="header-caret" aria-hidden="true"/>
        </span>
        <span className="header-icon"><HeaderIcon kind="cart"/></span>
        <LanguageLinks current={current} locale={locale} pathname={pathname}/>
        <details className="mobile-menu"><summary aria-label={locale === 'fr' ? 'Ouvrir le menu' : 'Open menu'}><HeaderIcon kind="menu"/></summary><nav aria-label={locale === 'fr' ? 'Navigation mobile' : 'Mobile primary'}>{menu}</nav></details>
      </div>
    </div></header>};
  }
  await connection();
  const suffix = locale.toUpperCase().replaceAll('-', '_');
  const primary = process.env[`CMS_PRIMARY_MENU_${suffix}`] || (locale === defaultLocale ? process.env.CMS_PRIMARY_MENU : '') || '';
  const footer = process.env[`CMS_FOOTER_MENU_${suffix}`] || (locale === defaultLocale ? process.env.CMS_FOOTER_MENU : '') || '';
  const fields = 'menuItems(first:100){nodes{id parentId label url} pageInfo{hasNextPage}}';
  const data = await graphql<{generalSettings:{title:string;language:string};headlessLogoUrl:string|null;primary?:Menu|null;footer?:Menu|null}>(`query Shell($p:ID!,$f:ID!,$showP:Boolean!,$showF:Boolean!){
    generalSettings{title language} headlessLogoUrl
    primary:menu(id:$p,idType:SLUG) @include(if:$showP){${fields}}
    footer:menu(id:$f,idType:SLUG) @include(if:$showF){${fields}}}`, {p:primary,f:footer,showP:!!primary,showF:!!footer});
  if ((primary && !data.primary) || (footer && !data.footer)) throw new Error('Configured CMS menu not found or not publicly visible');
  const title = decode(data.generalSettings.title);
  return { lang: data.generalSettings.language?.replaceAll('_','-') || locale,
    header: <header><a href={localizedHref('/',locale)}>{data.headlessLogoUrl ? <img src={mediaUrl(data.headlessLogoUrl)} alt={title} /> : title}</a>
      {data.primary && <MenuLinks menu={data.primary} label="Primary" locale={locale} />}<LanguageLinks current={current} locale={locale} pathname={pathname}/></header>,
    footer: data.footer && <footer><MenuLinks menu={data.footer} label="Footer" locale={locale} /></footer> };
}
