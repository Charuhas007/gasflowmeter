import type { MetadataRoute } from 'next';

const BASE_URL = 'https://gasflowmeter.net';

/**
 * Next.js App Router sitemap — auto-served at /sitemap.xml
 * Only includes real indexable pages. Redirect stubs are excluded.
 * Source: gasflowmeter.net_Site_Inventory_and_301_Redirect_Map.xlsx
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    // ── Homepage ─────────────────────────────────────────────
    {
      url: `${BASE_URL}/`,
      lastModified: new Date('2026-12-17'),
      changeFrequency: 'weekly',
      priority: 1.0,
    },

    // ── Product pages ────────────────────────────────────────
    {
      url: `${BASE_URL}/products/thermal-mass-flow-meter`,
      lastModified: new Date('2026-12-17'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/products/insertion-type-thermal-mass-flow-meter`,
      lastModified: new Date('2026-12-17'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/products/air-flow-meter`,
      lastModified: new Date('2026-12-17'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/products/steam-flow-meter`,
      lastModified: new Date('2026-12-17'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/products/gas-flow-meter`,
      lastModified: new Date('2026-12-17'),
      changeFrequency: 'monthly',
      priority: 0.85,
    },

    // ── Hubs, gas types and applications ─────────────────────
    {
      url: `${BASE_URL}/products`,
      lastModified: new Date('2026-12-17'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/applications`,
      lastModified: new Date('2026-12-17'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/gas-type/compressed-air-flow-meter`,
      lastModified: new Date('2026-12-17'),
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/gas-type/biogas-flow-meter`,
      lastModified: new Date('2026-12-17'),
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/gas-type/natural-gas-flow-meter`,
      lastModified: new Date('2026-12-17'),
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/gas-type/oxygen-flow-meter`,
      lastModified: new Date('2026-12-17'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/applications/compressed-air-audit`,
      lastModified: new Date('2026-12-17'),
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: `${BASE_URL}/applications/leak-detection`,
      lastModified: new Date('2026-12-17'),
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: `${BASE_URL}/applications/boiler-steam-monitoring`,
      lastModified: new Date('2026-12-17'),
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: `${BASE_URL}/applications/furnace-burner-control`,
      lastModified: new Date('2026-12-17'),
      changeFrequency: 'monthly',
      priority: 0.75,
    },

    // ── About pages ──────────────────────────────────────────
    {
      url: `${BASE_URL}/about/company-profile`,
      lastModified: new Date('2026-12-17'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/about/certificates`,
      lastModified: new Date('2026-12-17'),
      changeFrequency: 'yearly',
      priority: 0.7,
    },

    // ── Resources ────────────────────────────────────────────
    {
      url: `${BASE_URL}/resources/downloads`,
      lastModified: new Date('2026-12-17'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/resources/videos`,
      lastModified: new Date('2026-12-17'),
      changeFrequency: 'monthly',
      priority: 0.6,
    },

    // ── Contact ──────────────────────────────────────────────
    {
      url: `${BASE_URL}/contact`,
      lastModified: new Date('2026-12-17'),
      changeFrequency: 'yearly',
      priority: 0.7,
    },
  ];
}
