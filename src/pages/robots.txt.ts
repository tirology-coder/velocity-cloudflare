import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const sitemapUrl = site ? new URL('sitemap-index.xml', site).toString() : undefined;

  const robotsTxt = [
    'User-agent: *',
    'Allow: /',
    '',
    '# Block Astro Actions endpoints',
    'Disallow: /_actions/',
    ...(sitemapUrl ? ['', `Sitemap: ${sitemapUrl}`] : []),
  ].join('\n');

  return new Response(robotsTxt, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
