import type { MetadataRoute } from 'next';

/**
 * Next.js App Router robots — auto-served at /robots.txt
 *
 * Policy:
 *  - Allow all legitimate crawlers on all public pages
 *  - Block Next.js internals and any admin/private paths
 *  - Allow AI search and assistant crawlers; block bulk dataset crawlers
 *  - Reference the sitemap for discovery
 */
export default function robots(): MetadataRoute.Robots {
  const disallow = [
    '/_next/',          // Next.js build assets
    '/api/',            // Internal API routes
    '/portallogin/',    // Private portal
    '/portallogin',
    '/admin/',          // Legacy admin
    '/admin',
    '/*.json$',         // JSON data files
    '/404',             // Error pages
    '/500',
  ];

  return {
    rules: [
      // Search engines and AI assistants. A named group replaces the '*' group
      // for that bot, so the private paths are repeated for each of them.
      {
        userAgent: [
          '*',
          'GPTBot',
          'ChatGPT-User',
          'OAI-SearchBot',
          'ClaudeBot',
          'PerplexityBot',
          'Google-Extended',
        ],
        allow: '/',
        disallow,
      },

      // Bulk dataset and legacy crawlers stay blocked.
      {
        userAgent: ['CCBot', 'anthropic-ai', 'Claude-Web'],
        disallow: '/',
      },
    ],

    // ── Sitemap location ─────────────────────────────────────
    sitemap: 'https://gasflowmeter.net/sitemap.xml',

    // ── Canonical host ───────────────────────────────────────
    host: 'https://gasflowmeter.net',
  };
}
