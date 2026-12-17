export const SITE = 'https://gasflowmeter.net';

export const ORGANIZATION = {
  '@type': 'Organization',
  '@id': `${SITE}/#organization`,
  name: 'Manas Microsystems Pvt. Ltd.',
  alternateName: 'Manas Microsystems',
  url: `${SITE}/`,
  logo: `${SITE}/logo.png`,
  foundingDate: '1998',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'EL-54, J Block, Electronic Zone, M.I.D.C., Bhosari',
    addressLocality: 'Pune',
    addressRegion: 'Maharashtra',
    postalCode: '411026',
    addressCountry: 'IN',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    telephone: '+91-20-27127044',
    email: 'response@gasflowmeter.net',
  },
  sameAs: [
    'https://www.linkedin.com/company/manas-microsystems-pvt-ltd',
    'https://www.youtube.com/channel/UCkAb1Hs4EImjuq_0WHJbdOg',
    'https://www.facebook.com/manasmicrosystems',
    'https://x.com/ManasMktg',
    'https://www.instagram.com/manas_microsystems',
  ],
};

type JsonLd = { '@context': string; '@graph': Record<string, unknown>[] };

/** Adds image, URL, manufacturer and breadcrumbs to a product page's JSON-LD. */
export function withProductSeo(data: JsonLd, path: string, name: string, image: string) {
  const url = `${SITE}${path}`;
  const graph = data['@graph'].map((node) =>
    node['@type'] === 'Product'
      ? { ...node, url, image: `${SITE}${image}`, manufacturer: { '@id': ORGANIZATION['@id'] } }
      : node,
  );
  const crumbs = [
    { name: 'Home', item: `${SITE}/` },
    { name: 'Products', item: `${SITE}/products` },
    { name, item: url },
  ];
  return {
    ...data,
    '@graph': [
      ...graph.filter((node) => node['@type'] !== 'Organization'),
      ORGANIZATION,
      {
        '@type': 'BreadcrumbList',
        itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, ...c })),
      },
    ],
  };
}
