// Dữ liệu có cấu trúc (schema.org, JSON-LD) cho công cụ tìm kiếm.
import type { CollectionEntry } from 'astro:content';
import { personUrl, route, withBase, type Lang } from '../i18n/routes';
import { loc, type Settings } from './content';

type JsonLd = Record<string, unknown>;
const abs = (path: string, site: URL) => new URL(path, site).href;

/** Trang chủ: tổ chức nghiên cứu + website. */
export function homeJsonLd(settings: Settings, lang: Lang, site: URL): JsonLd[] {
  const url = abs(route('home', lang), site);
  const name = loc(settings, 'labName', lang).text;
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'ResearchOrganization',
      name,
      alternateName: 'Vietnam–Australia Medical Research and Innovation Lab',
      url,
      logo: abs(withBase('/brand/va-medri-icon-512.png'), site),
      description: loc(settings, 'affiliation', lang).text,
      ...(settings.contactEmail ? { email: settings.contactEmail } : {}),
      ...(settings.socials.length > 0 ? { sameAs: settings.socials.map((social) => social.url) } : {}),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name,
      url,
      inLanguage: lang,
    },
  ];
}

/** Trang hồ sơ: một người (ảnh chỉ khi đã đồng ý). */
export function personJsonLd(
  person: CollectionEntry<'people'>,
  lang: Lang,
  site: URL,
  options: { image?: string; jobTitle?: string; affiliation?: string; labName: string },
): JsonLd {
  const links = Object.values(person.data.links)
    .filter((value): value is string => Boolean(value))
    .map((value) => (value.startsWith('http') ? value : `https://orcid.org/${value}`));
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: person.data.name,
    url: abs(personUrl(person.id, lang), site),
    ...(options.image ? { image: abs(options.image, site) } : {}),
    ...(options.jobTitle ? { jobTitle: options.jobTitle } : {}),
    ...(options.affiliation ? { affiliation: { '@type': 'Organization', name: options.affiliation } } : {}),
    memberOf: { '@type': 'ResearchOrganization', name: options.labName, url: abs(route('home', lang), site) },
    ...(links.length > 0 ? { sameAs: links } : {}),
  };
}
