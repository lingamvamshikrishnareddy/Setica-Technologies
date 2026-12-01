import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://services.setica.in';
  const routes = [
    '',
    '/services',
    '/pricing',
    '/portfolio',
    '/about',
    '/book-consultation',
    '/contact',
    '/join-waitlist',
    '/privacy-policy',
    '/terms-conditions',
    '/refund-policy',
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' || route === '/services' ? 'weekly' : 'monthly',
    priority: route === '' || route === '/services' || route === '/pricing' ? 1.0 : 0.7,
  }));
}
