import Link from 'next/link';
import type { Metadata } from 'next';
import {
  BRAND,
  LAST_REVIEWED,
  LAST_REVIEWED_LABEL,
  LEGAL_NAME,
  PAGES,
  REVIEWED_BY,
  SITE_URL,
  type PageContent,
} from '@/content/landing-pages';

/** Build page metadata (title, description, canonical, Open Graph) from the content file. */
export function buildMetadata(slug: string): Metadata {
  const page = PAGES[slug];
  return {
    title: page.title,
    description: page.description,
    keywords: page.keywords,
    alternates: { canonical: `${SITE_URL}${page.path}` },
    openGraph: {
      title: page.title,
      description: page.description,
      url: `${SITE_URL}${page.path}`,
      siteName: BRAND,
      type: 'article',
      images: [{ url: `${SITE_URL}${page.heroImage}`, alt: page.heroImageAlt }],
    },
    twitter: { card: 'summary_large_image', title: page.title, description: page.description },
  };
}

function buildJsonLd(page: PageContent) {
  const url = `${SITE_URL}${page.path}`;
  const orgRef = { '@id': `${SITE_URL}/#organization` };

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: LEGAL_NAME,
        alternateName: BRAND,
        url: SITE_URL,
        logo: `${SITE_URL}/logo.png`,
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
      },
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: page.title,
        description: page.description,
        inLanguage: 'en',
        isPartOf: { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: SITE_URL, name: BRAND },
        about: page.keywords[0],
        author: { '@type': 'Organization', name: REVIEWED_BY, parentOrganization: orgRef },
        publisher: orgRef,
        dateModified: LAST_REVIEWED,
        primaryImageOfPage: `${SITE_URL}${page.heroImage}`,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: page.breadcrumb.map((b, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: b.label,
          ...(b.href ? { item: `${SITE_URL}${b.href === '/' ? '' : b.href}` } : i === page.breadcrumb.length - 1 ? { item: url } : {}),
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: page.faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
    ],
  };
}

export default function ContentPage({ slug }: { slug: string }) {
  const page = PAGES[slug];
  const jsonLd = buildJsonLd(page);

  return (
    <div className="min-h-screen bg-[#F4F7FB] text-slate-900 font-sans overflow-x-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <section className="relative flex items-center overflow-hidden border-b border-slate-200" style={{ minHeight: '300px' }}>
        <div className="absolute inset-0 bg-[var(--accent)]/50 z-10 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent z-10" />
        <img src={page.heroImage} alt={page.heroImageAlt} className="absolute inset-0 w-full h-full object-cover z-0 grayscale" />
        <div className="container mx-auto px-6 max-w-7xl relative z-20 py-12">
          <p className="text-cyan-400 font-light text-sm tracking-widest uppercase mb-3">{page.kicker}</p>
          <h1 className="text-3xl md:text-5xl font-thin text-white tracking-wide drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)]" style={{ color: 'white' }}>
            {page.h1}
          </h1>
        </div>
      </section>

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="pt-8 pb-2">
        <div className="container mx-auto px-6 max-w-5xl">
          <ol className="bg-white border border-slate-200 shadow-sm rounded-lg py-3 px-5 flex flex-wrap items-center text-sm font-medium text-slate-500 gap-2">
            {page.breadcrumb.map((b, i) => (
              <li key={b.label} className="flex items-center gap-2">
                {i > 0 && <span className="text-slate-400">/</span>}
                {b.href ? <Link href={b.href} className="hover:text-cyan-600">{b.label}</Link> : <span className="text-cyan-700">{b.label}</span>}
              </li>
            ))}
          </ol>
        </div>
      </nav>

      <main className="container mx-auto px-6 max-w-5xl py-10 space-y-12">
        {/* Intro + byline (E-E-A-T) */}
        <section>
          <p className="text-lg md:text-xl text-slate-700 font-light leading-relaxed" style={{ fontSize: '1.2rem' }}>{page.intro}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-500 border-l-4 border-cyan-500 pl-4">
            <span>Prepared by <strong className="text-slate-700">{REVIEWED_BY}</strong>, {LEGAL_NAME}, Pune, India</span>
            <span>Last updated: <time dateTime={LAST_REVIEWED}>{LAST_REVIEWED_LABEL}</time></span>
          </div>
        </section>

        {/* Quick answer: written to be quoted */}
        <section aria-labelledby="quick-answer" className="bg-white border border-cyan-200 rounded-2xl p-6 md:p-8 shadow-sm">
          <h2 id="quick-answer" className="text-xl md:text-2xl font-semibold text-[#1c2c5b] mb-3" style={{ fontSize: '1.4rem' }}>{page.quickAnswer.question}</h2>
          <p className="text-slate-700 leading-relaxed" style={{ fontSize: '1.05rem', marginBottom: 0 }}>{page.quickAnswer.answer}</p>
        </section>

        {/* Body sections */}
        {page.sections.map((s) => (
          <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`}>
            <h2 id={`${s.id}-h`} className="font-semibold text-[#1c2c5b] mb-4" style={{ fontSize: '1.6rem' }}>{s.heading}</h2>
            {s.paragraphs?.map((p, i) => (
              <p key={i} className="text-slate-700 leading-relaxed" style={{ fontSize: '1.05rem' }}>{p}</p>
            ))}
            {s.bullets && (
              <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-4" style={{ fontSize: '1.05rem' }}>
                {s.bullets.map((b) => <li key={b}>{b}</li>)}
              </ul>
            )}
            {s.table && (
              <div className="overflow-x-auto my-5 bg-white border border-slate-200 rounded-xl shadow-sm">
                <table className="w-full text-left text-sm">
                  {s.table.caption && <caption className="text-left px-4 pt-4 pb-2 text-slate-500 text-sm">{s.table.caption}</caption>}
                  <thead className="bg-slate-50 text-slate-700">
                    <tr>{s.table.head.map((h) => <th key={h} scope="col" className="px-4 py-3 font-semibold">{h}</th>)}</tr>
                  </thead>
                  <tbody>
                    {s.table.rows.map((r) => (
                      <tr key={r[0]} className="border-t border-slate-100 align-top">
                        {r.map((c, i) => <td key={i} className={`px-4 py-3 ${i === 0 ? 'font-medium text-slate-800' : 'text-slate-600'}`}>{c}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {s.callout && (
              <aside className="bg-amber-50 border border-amber-200 rounded-xl p-5 my-5">
                <p className="font-semibold text-amber-900 mb-1" style={{ fontSize: '1rem' }}>{s.callout.title}</p>
                <p className="text-amber-900/90" style={{ fontSize: '0.98rem', marginBottom: 0 }}>{s.callout.text}</p>
              </aside>
            )}
          </section>
        ))}

        {/* Hub cards */}
        {page.cards && (
          <section aria-labelledby="cards-h">
            <h2 id="cards-h" className="font-semibold text-[#1c2c5b] mb-5" style={{ fontSize: '1.6rem' }}>{page.cardsHeading}</h2>
            <div className="grid sm:grid-cols-2 gap-5">
              {page.cards.map((c) => (
                <Link key={c.href} href={c.href} className="group bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:border-cyan-400 transition-colors flex flex-col">
                  {c.image && (
                    <div className="h-44 bg-slate-100 flex items-center justify-center overflow-hidden">
                      <img src={c.image} alt={c.imageAlt ?? c.title} className="w-full h-full object-cover" loading="lazy" />
                    </div>
                  )}
                  <div className="p-5">
                    <h3 className="text-lg font-semibold text-[#1c2c5b] mb-2" style={{ fontSize: '1.1rem' }}>{c.title}</h3>
                    <p className="text-slate-600" style={{ fontSize: '0.95rem', marginBottom: 0 }}>{c.text}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Recommended products */}
        {page.products && (
          <section aria-labelledby="products-h">
            <h2 id="products-h" className="font-semibold text-[#1c2c5b] mb-5" style={{ fontSize: '1.6rem' }}>Recommended {BRAND} meters</h2>
            <ul className="space-y-4">
              {page.products.map((p) => (
                <li key={p.href} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
                  <Link href={p.href} className="font-semibold text-[#1c2c5b] hover:text-cyan-600" style={{ fontSize: '1.05rem' }}>{p.name}</Link>
                  <p className="text-slate-600 mt-1" style={{ fontSize: '0.98rem', marginBottom: 0 }}>{p.why}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Checklist + CTA */}
        {page.checklist && (
          <section aria-labelledby="checklist-h" className="bg-[#1c2c5b] rounded-2xl p-6 md:p-8">
            <h2 id="checklist-h" className="font-semibold mb-4" style={{ fontSize: '1.4rem', color: 'white' }}>{page.checklistHeading}</h2>
            <ul className="list-disc pl-6 space-y-2" style={{ color: '#dbe4ff', fontSize: '1rem' }}>
              {page.checklist.map((c) => <li key={c}>{c}</li>)}
            </ul>
            <Link href="/contact" className="inline-block mt-6 bg-white text-[#1c2c5b] font-semibold px-6 py-3 rounded-lg hover:bg-cyan-100" style={{ color: '#1c2c5b' }}>
              Talk to a {BRAND} engineer
            </Link>
          </section>
        )}

        {/* FAQ (visible text matches the FAQPage JSON-LD) */}
        <section aria-labelledby="faq-h">
          <h2 id="faq-h" className="font-semibold text-[#1c2c5b] mb-5" style={{ fontSize: '1.6rem' }}>Frequently asked questions</h2>
          <div className="space-y-3">
            {page.faqs.map((f) => (
              <details key={f.question} className="group bg-white border border-slate-200 rounded-xl shadow-sm">
                <summary className="cursor-pointer select-none p-5 font-medium text-slate-900" style={{ fontSize: '1.02rem' }}>{f.question}</summary>
                <p className="px-5 pb-5 text-slate-600 leading-relaxed" style={{ fontSize: '0.98rem', marginBottom: 0 }}>{f.answer}</p>
              </details>
            ))}
          </div>
        </section>

        {/* References */}
        <section aria-labelledby="refs-h">
          <h2 id="refs-h" className="font-semibold text-[#1c2c5b] mb-3" style={{ fontSize: '1.2rem' }}>Standards and references</h2>
          <ul className="list-disc pl-6 space-y-1 text-slate-600" style={{ fontSize: '0.95rem' }}>
            {page.references.map((r) => <li key={r}>{r}</li>)}
          </ul>
          <p className="text-slate-500 mt-4" style={{ fontSize: '0.9rem' }}>
            General guidance only. Product specifications are those published on each {BRAND} product page, and final selection should be confirmed against your process conditions.
          </p>
        </section>

        {/* Related */}
        <section aria-labelledby="related-h">
          <h2 id="related-h" className="font-semibold text-[#1c2c5b] mb-3" style={{ fontSize: '1.2rem' }}>Related pages</h2>
          <ul className="flex flex-wrap gap-3">
            {page.related.map((r) => (
              <li key={r.href}>
                <Link href={r.href} className="inline-block bg-white border border-slate-200 rounded-full px-4 py-2 text-sm text-[#1c2c5b] hover:border-cyan-400">{r.label}</Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
