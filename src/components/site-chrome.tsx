import { decode } from 'he';
import { connection } from 'next/server';
import { graphql } from '../lib/wordpress';
import { canonicalUrl } from '../lib/site';
import { mediaUrl } from '../lib/media';

type Item = { id: string; parentId: string | null; label: string; url: string };
type Menu = { menuItems: { nodes: Item[]; pageInfo: { hasNextPage: boolean } } };

function MenuLinks({ menu, label }: { menu: Menu; label: string }) {
  if (menu.menuItems.pageInfo.hasNextPage) throw new Error(`${label} menu exceeds the 100-item template limit`);
  const nodes = menu.menuItems.nodes;
  function list(parent: string | null) {
    const items = nodes.filter(item => (item.parentId || null) === parent);
    return items.length ? <ul>{items.map(item => {
      const url = canonicalUrl(mediaUrl(item.url));
      const link = ['http:', 'https:', 'mailto:', 'tel:'].includes(url.protocol) ? url.href : undefined;
      return <li key={item.id}><a href={link}>{decode(item.label)}</a>{list(item.id)}</li>;
    })}</ul> : null;
  }
  return <nav aria-label={label}>{list(null)}</nav>;
}

export async function siteChrome() {
  if (process.env.CMS_SITE_CHROME !== 'true') return null;
  await connection();
  const primary = process.env.CMS_PRIMARY_MENU || '', footer = process.env.CMS_FOOTER_MENU || '';
  const fields = 'menuItems(first:100){nodes{id parentId label url} pageInfo{hasNextPage}}';
  const data = await graphql<{generalSettings:{title:string;language:string};headlessLogoUrl:string|null;primary?:Menu|null;footer?:Menu|null}>(`query Shell($p:ID!,$f:ID!,$showP:Boolean!,$showF:Boolean!){
    generalSettings{title language} headlessLogoUrl
    primary:menu(id:$p,idType:SLUG) @include(if:$showP){${fields}}
    footer:menu(id:$f,idType:SLUG) @include(if:$showF){${fields}}}`, {p:primary,f:footer,showP:!!primary,showF:!!footer});
  if ((primary && !data.primary) || (footer && !data.footer)) throw new Error('Configured CMS menu not found or not publicly visible');
  const title = decode(data.generalSettings.title);
  return { lang: data.generalSettings.language?.replaceAll('_','-') || 'en',
    header: <header><a href="/">{data.headlessLogoUrl ? <img src={mediaUrl(data.headlessLogoUrl)} alt={title} /> : title}</a>
      {data.primary && <MenuLinks menu={data.primary} label="Primary" />}</header>,
    footer: data.footer && <footer><MenuLinks menu={data.footer} label="Footer" /></footer> };
}
